-- DRW Skincare: Supabase Auth + member profiles + protected tier prices
-- Run this script in Supabase SQL Editor. It is additive; it does not delete Clerk/Mongo data.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  full_name text not null default '',
  whatsapp text not null default '',
  role text not null default 'Umum'
    check (role in ('admin', 'Manager', 'Supervisor', 'Consultant', 'Umum')),
  requested_position text
    check (requested_position in ('Manager', 'Supervisor', 'Consultant')),
  request_status text
    check (request_status in ('pending', 'approved', 'rejected')),
  requested_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_created_at_idx on public.profiles (created_at desc);

-- Price rows are private by tier. Import the existing price-tiers.json into this table
-- after creating products/price rows with product_id + price_role + amount.
create table if not exists public.product_prices (
  product_id text not null,
  price_role text not null
    check (price_role in ('Manager', 'Supervisor', 'Consultant', 'Umum')),
  amount numeric(14,2) not null check (amount >= 0),
  updated_at timestamptz not null default now(),
  primary key (product_id, price_role)
);

create or replace function public.drw_current_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select p.role from public.profiles p where p.id = auth.uid()), 'Umum');
$$;

create or replace function public.drw_can_see_price(price_tier text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select case public.drw_current_role()
    when 'admin' then price_tier in ('Manager', 'Supervisor', 'Consultant', 'Umum')
    when 'Manager' then price_tier in ('Manager', 'Supervisor', 'Consultant', 'Umum')
    when 'Supervisor' then price_tier in ('Supervisor', 'Consultant', 'Umum')
    when 'Consultant' then price_tier in ('Consultant', 'Umum')
    else price_tier = 'Umum'
  end;
$$;

create or replace function public.drw_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, whatsapp, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'whatsapp', ''),
    'Umum'
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end,
    whatsapp = case when public.profiles.whatsapp = '' then excluded.whatsapp else public.profiles.whatsapp end;
  return new;
end;
$$;

drop trigger if exists drw_on_auth_user_created on auth.users;
create trigger drw_on_auth_user_created
after insert on auth.users
for each row execute function public.drw_handle_new_user();

alter table public.profiles enable row level security;
alter table public.product_prices enable row level security;

drop policy if exists "Members read own profile or admins read all" on public.profiles;
create policy "Members read own profile or admins read all"
on public.profiles for select to authenticated
using (id = auth.uid() or public.drw_current_role() = 'admin');

-- Members may edit only their contact details. Role and approval fields are not granted.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, whatsapp) on public.profiles to authenticated;

drop policy if exists "Members update own contact details" on public.profiles;
create policy "Members update own contact details"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

grant select on public.product_prices to anon, authenticated;
drop policy if exists "Read only permitted price tiers" on public.product_prices;
create policy "Read only permitted price tiers"
on public.product_prices for select to anon, authenticated
using (public.drw_can_see_price(price_role));

-- A new account can only become Umum. Admin promotion is a SQL/admin-only operation
-- until the secure admin RPCs below are used from the portal.
create or replace function public.drw_request_position(position_name text)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare updated_profile public.profiles;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;
  if public.drw_current_role() = 'admin' then raise exception 'Admin tidak perlu mengajukan posisi'; end if;
  if position_name not in ('Manager', 'Supervisor', 'Consultant') then raise exception 'Posisi tidak valid'; end if;
  update public.profiles
     set requested_position = position_name, request_status = 'pending',
         requested_at = now(), updated_at = now()
   where id = auth.uid()
   returning * into updated_profile;
  return updated_profile;
end;
$$;
revoke all on function public.drw_request_position(text) from public, anon;
grant execute on function public.drw_request_position(text) to authenticated;

create or replace function public.drw_admin_set_role(member_id uuid, new_role text)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare updated_profile public.profiles;
begin
  if public.drw_current_role() <> 'admin' then raise exception 'Not allowed'; end if;
  if new_role not in ('admin', 'Manager', 'Supervisor', 'Consultant', 'Umum') then raise exception 'Role tidak valid'; end if;
  -- Serialize admin-role changes so two concurrent requests cannot remove the last admin.
  perform pg_advisory_xact_lock(hashtext('drw_admin_role_change'));
  if new_role <> 'admin' then
    if exists (select 1 from public.profiles where id = member_id and role = 'admin')
       and (select count(*) from public.profiles where role = 'admin') <= 1 then
      raise exception 'Minimal harus ada satu admin';
    end if;
  end if;
  update public.profiles
     set role = new_role,
         request_status = case when request_status = 'pending' then 'approved' else request_status end,
         updated_at = now()
   where id = member_id
   returning * into updated_profile;
  if not found then raise exception 'Anggota tidak ditemukan'; end if;
  return updated_profile;
end;
$$;
revoke all on function public.drw_admin_set_role(uuid, text) from public, anon;
grant execute on function public.drw_admin_set_role(uuid, text) to authenticated;

create or replace function public.drw_admin_reject_request(member_id uuid)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare updated_profile public.profiles;
begin
  if public.drw_current_role() <> 'admin' then raise exception 'Not allowed'; end if;
  update public.profiles
     set request_status = 'rejected', updated_at = now()
   where id = member_id and request_status = 'pending'
   returning * into updated_profile;
  if not found then raise exception 'Pengajuan tidak ditemukan'; end if;
  return updated_profile;
end;
$$;
revoke all on function public.drw_admin_reject_request(uuid) from public, anon;
grant execute on function public.drw_admin_reject_request(uuid) to authenticated;

-- One-time admin bootstrap, run manually only after the owner has registered:
-- update public.profiles set role = 'admin' where email = 'OWNER_EMAIL';
