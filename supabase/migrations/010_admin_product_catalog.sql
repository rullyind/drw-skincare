-- DRW Skincare: admin-managed product catalog and image storage.
create table if not exists public.products (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 180),
  category text not null default 'Perawatan Wajah',
  image_url text not null default '',
  description text not null default '',
  badge text not null default '',
  rating numeric(2,1) not null default 0 check (rating >= 0 and rating <= 5),
  sold_count integer not null default 0 check (sold_count >= 0),
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_active_name_idx on public.products(is_active, name);
alter table public.products enable row level security;
drop policy if exists "Public read active DRW products" on public.products;
create policy "Public read active DRW products" on public.products
for select to anon, authenticated using (is_active = true or public.drw_current_role() = 'admin');
drop policy if exists "Admins insert DRW products" on public.products;
create policy "Admins insert DRW products" on public.products
for insert to authenticated with check (public.drw_current_role() = 'admin' and created_by = auth.uid());
drop policy if exists "Admins update DRW products" on public.products;
create policy "Admins update DRW products" on public.products
for update to authenticated using (public.drw_current_role() = 'admin')
with check (public.drw_current_role() = 'admin');
drop policy if exists "Admins delete DRW products" on public.products;
create policy "Admins delete DRW products" on public.products
for delete to authenticated using (public.drw_current_role() = 'admin');
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

-- Allow only admins to manage the tier prices of products.
drop policy if exists "Admins insert DRW product prices" on public.product_prices;
create policy "Admins insert DRW product prices" on public.product_prices
for insert to authenticated with check (public.drw_current_role() = 'admin');
drop policy if exists "Admins update DRW product prices" on public.product_prices;
create policy "Admins update DRW product prices" on public.product_prices
for update to authenticated using (public.drw_current_role() = 'admin')
with check (public.drw_current_role() = 'admin');
drop policy if exists "Admins delete DRW product prices" on public.product_prices;
create policy "Admins delete DRW product prices" on public.product_prices
for delete to authenticated using (public.drw_current_role() = 'admin');
grant insert, update, delete on public.product_prices to authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];
drop policy if exists "Public read DRW product images" on storage.objects;
create policy "Public read DRW product images" on storage.objects
for select to anon, authenticated using (bucket_id='product-images');
drop policy if exists "Admins upload DRW product images" on storage.objects;
create policy "Admins upload DRW product images" on storage.objects
for insert to authenticated with check (bucket_id='product-images' and public.drw_current_role()='admin');
drop policy if exists "Admins update DRW product images" on storage.objects;
create policy "Admins update DRW product images" on storage.objects
for update to authenticated using (bucket_id='product-images' and public.drw_current_role()='admin')
with check (bucket_id='product-images' and public.drw_current_role()='admin');
drop policy if exists "Admins delete DRW product images" on storage.objects;
create policy "Admins delete DRW product images" on storage.objects
for delete to authenticated using (bucket_id='product-images' and public.drw_current_role()='admin');
