-- DRW Skincare: persistent checkout orders (additive migration)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address text not null,
  shipping_city text not null,
  postal_code text not null,
  payment_method text not null check (payment_method in ('bank','cod','ewallet')),
  subtotal numeric(14,2) not null check (subtotal >= 0),
  shipping_cost numeric(14,2) not null check (shipping_cost >= 0),
  total numeric(14,2) not null check (total = subtotal + shipping_cost),
  status text not null default 'pending' check (status in ('pending','confirmed','processing','shipped','completed','cancelled')),
  created_at timestamptz not null default now()
);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_user_id_idx on public.orders(user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  product_category text not null default '',
  product_image text not null default '',
  quantity integer not null check (quantity between 1 and 100),
  unit_price numeric(14,2) not null check (unit_price >= 0),
  line_total numeric(14,2) not null check (line_total = unit_price * quantity)
);
create index if not exists order_items_order_id_idx on public.order_items(order_id);

-- Product not present in the original tier-price import: retain its catalog price.
insert into public.product_prices(product_id, price_role, amount)
values
  ('bloome-micellar-water-100-ml','Manager',90000),
  ('bloome-micellar-water-100-ml','Supervisor',90000),
  ('bloome-micellar-water-100-ml','Consultant',90000),
  ('bloome-micellar-water-100-ml','Umum',90000)
on conflict (product_id, price_role) do nothing;

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
drop policy if exists "Customers read own orders or admins read all" on public.orders;
create policy "Customers read own orders or admins read all" on public.orders
for select to authenticated using (user_id = auth.uid() or public.drw_current_role() = 'admin');
drop policy if exists "Read items for visible orders" on public.order_items;
create policy "Read items for visible orders" on public.order_items
for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_items.order_id
    and (o.user_id = auth.uid() or public.drw_current_role() = 'admin'))
);
revoke all on public.orders, public.order_items from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;

create or replace function public.drw_create_order(p_customer jsonb, p_items jsonb, p_payment_method text)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_id uuid; v_number text; v_role text := case when public.drw_current_role() = 'admin' then 'Umum' else coalesce(public.drw_current_role(),'Umum') end;
  v_subtotal numeric(14,2) := 0; v_shipping numeric(14,2); v_price numeric(14,2);
  v_item jsonb; v_pid text; v_name text; v_qty integer;
  v_customer_name text; v_email text; v_phone text; v_address text; v_city text; v_postal text;
begin
  if p_customer is null or p_items is null
     or jsonb_typeof(p_customer) <> 'object' or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 50 then
    raise exception 'Data checkout tidak valid';
  end if;
  if p_payment_method is null or p_payment_method not in ('bank','cod','ewallet') then raise exception 'Metode pembayaran tidak valid'; end if;

  v_customer_name := nullif(btrim(p_customer->>'name'),'');
  v_email := nullif(btrim(p_customer->>'email'),'');
  v_phone := nullif(btrim(p_customer->>'phone'),'');
  v_address := nullif(btrim(p_customer->>'address'),'');
  v_city := nullif(btrim(p_customer->>'city'),'');
  v_postal := nullif(btrim(p_customer->>'postal'),'');
  if v_customer_name is null or v_email is null or v_phone is null or v_address is null or v_city is null or v_postal is null then
    raise exception 'Mohon lengkapi seluruh informasi pelanggan dan pengiriman';
  end if;

  v_shipping := case when v_city = 'Kota Padang' then 6000 else 10000 end;
  if auth.uid() is null then v_role := 'Umum'; end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_pid := nullif(btrim(v_item->>'id'),'');
    v_name := nullif(btrim(v_item->>'name'),'');
    v_qty := coalesce(nullif(v_item->>'quantity','')::integer,nullif(v_item->>'qty','')::integer,1);
    if v_pid is null or v_name is null or v_qty < 1 or v_qty > 100 then raise exception 'Data produk/jumlah tidak valid'; end if;
    select amount into v_price from public.product_prices where product_id=v_pid and price_role=v_role;
    if v_price is null then raise exception 'Harga % untuk posisi % tidak ditemukan',v_name,v_role; end if;
    v_subtotal := v_subtotal + v_price * v_qty;
  end loop;

  v_number := 'DRW-' || to_char(now(),'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
  insert into public.orders(order_number,user_id,customer_name,customer_email,customer_phone,shipping_address,shipping_city,postal_code,payment_method,subtotal,shipping_cost,total)
  values(v_number,auth.uid(),v_customer_name,v_email,v_phone,v_address,v_city,v_postal,p_payment_method,v_subtotal,v_shipping,v_subtotal+v_shipping)
  returning id into v_id;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_pid := btrim(v_item->>'id'); v_name := btrim(v_item->>'name');
    v_qty := coalesce(nullif(v_item->>'quantity','')::integer,nullif(v_item->>'qty','')::integer,1);
    select amount into v_price from public.product_prices where product_id=v_pid and price_role=v_role;
    insert into public.order_items(order_id,product_id,product_name,product_category,product_image,quantity,unit_price,line_total)
    values(v_id,v_pid,v_name,coalesce(v_item->>'category',''),coalesce(v_item->>'image',''),v_qty,v_price,v_price*v_qty);
  end loop;
  return jsonb_build_object('id',v_id,'order_number',v_number,'subtotal',v_subtotal,'shipping_cost',v_shipping,'total',v_subtotal+v_shipping,'status','pending');
end; $$;
revoke all on function public.drw_create_order(jsonb,jsonb,text) from public;
grant execute on function public.drw_create_order(jsonb,jsonb,text) to anon, authenticated;

create or replace function public.drw_admin_list_orders()
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare v_result jsonb;
begin
  if auth.uid() is null or public.drw_current_role() <> 'admin' then raise exception 'Hanya Admin yang dapat melihat semua pesanan'; end if;
  select coalesce(jsonb_agg(x.order_data order by x.created_at desc),'[]'::jsonb) into v_result
  from (
    select o.created_at, jsonb_build_object(
      'id',o.id,'order_number',o.order_number,'customer_name',o.customer_name,'customer_email',o.customer_email,
      'customer_phone',o.customer_phone,'shipping_address',o.shipping_address,'shipping_city',o.shipping_city,
      'postal_code',o.postal_code,'payment_method',o.payment_method,'subtotal',o.subtotal,
      'shipping_cost',o.shipping_cost,'total',o.total,'status',o.status,'created_at',o.created_at,
      'items',(select coalesce(jsonb_agg(jsonb_build_object('product_name',i.product_name,'quantity',i.quantity,'unit_price',i.unit_price,'line_total',i.line_total)),'[]'::jsonb) from public.order_items i where i.order_id=o.id)
    ) as order_data
    from public.orders o order by o.created_at desc limit 100
  ) x;
  return v_result;
end; $$;
revoke all on function public.drw_admin_list_orders() from public, anon;
grant execute on function public.drw_admin_list_orders() to authenticated;
