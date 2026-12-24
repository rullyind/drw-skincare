-- DRW Skincare: separate shipping payment choice (prepaid or COD).
alter table public.orders
  add column if not exists shipping_payment_method text not null default 'prepaid';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'orders_shipping_payment_method_check'
  ) then
    alter table public.orders
      add constraint orders_shipping_payment_method_check
      check (shipping_payment_method in ('prepaid','cod'));
  end if;
end $$;

create or replace function public.drw_create_order(p_customer jsonb, p_items jsonb, p_payment_method text)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_id uuid;
  v_number text;
  v_role text := case when public.drw_current_role() = 'admin' then 'Umum' else coalesce(public.drw_current_role(),'Umum') end;
  v_subtotal numeric(14,2) := 0;
  v_shipping numeric(14,2);
  v_price numeric(14,2);
  v_shipping_payment text;
  v_item jsonb;
  v_pid text;
  v_name text;
  v_qty integer;
  v_customer_name text;
  v_email text;
  v_phone text;
  v_address text;
  v_city text;
begin
  if p_customer is null or p_items is null
     or jsonb_typeof(p_customer) <> 'object' or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 50 then
    raise exception 'Data checkout tidak valid';
  end if;
  if p_payment_method is null or p_payment_method not in ('bank','cod','ewallet') then
    raise exception 'Metode pembayaran tidak valid';
  end if;

  v_shipping_payment := coalesce(nullif(btrim(p_customer->>'shipping_payment_method'),''),'prepaid');
  if v_shipping_payment not in ('prepaid','cod') then
    raise exception 'Metode pembayaran ongkir tidak valid';
  end if;

  v_customer_name := nullif(btrim(p_customer->>'name'),'');
  v_email := nullif(btrim(p_customer->>'email'),'');
  v_phone := nullif(btrim(p_customer->>'phone'),'');
  v_address := nullif(btrim(p_customer->>'address'),'');
  v_city := nullif(btrim(p_customer->>'city'),'');
  if v_customer_name is null or v_email is null or v_phone is null or v_address is null or v_city is null then
    raise exception 'Mohon lengkapi nama, email, nomor telepon, alamat, dan kota/kabupaten';
  end if;

  v_shipping := case when v_city = 'Kota Padang' then 6000 else 10000 end;
  if auth.uid() is null then v_role := 'Umum'; end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_pid := nullif(btrim(v_item->>'id'),'');
    v_name := nullif(btrim(v_item->>'name'),'');
    v_qty := coalesce(nullif(v_item->>'quantity','')::integer,nullif(v_item->>'qty','')::integer,1);
    if v_pid is null or v_name is null or v_qty < 1 or v_qty > 100 then
      raise exception 'Data produk/jumlah tidak valid';
    end if;
    select amount into v_price from public.product_prices where product_id=v_pid and price_role=v_role;
    if v_price is null then raise exception 'Harga % untuk posisi % tidak ditemukan',v_name,v_role; end if;
    v_subtotal := v_subtotal + v_price * v_qty;
  end loop;

  v_number := 'DRW-' || to_char(now(),'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
  insert into public.orders(
    order_number,user_id,customer_name,customer_email,customer_phone,
    shipping_address,shipping_city,payment_method,shipping_payment_method,
    subtotal,shipping_cost,total
  )
  values(
    v_number,auth.uid(),v_customer_name,v_email,v_phone,v_address,v_city,
    p_payment_method,v_shipping_payment,v_subtotal,v_shipping,v_subtotal+v_shipping
  )
  returning id into v_id;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_pid := btrim(v_item->>'id');
    v_name := btrim(v_item->>'name');
    v_qty := coalesce(nullif(v_item->>'quantity','')::integer,nullif(v_item->>'qty','')::integer,1);
    select amount into v_price from public.product_prices where product_id=v_pid and price_role=v_role;
    insert into public.order_items(order_id,product_id,product_name,product_category,product_image,quantity,unit_price,line_total)
    values(v_id,v_pid,v_name,coalesce(v_item->>'category',''),coalesce(v_item->>'image',''),v_qty,v_price,v_price*v_qty);
  end loop;

  return jsonb_build_object(
    'id',v_id,'order_number',v_number,'subtotal',v_subtotal,
    'shipping_cost',v_shipping,'shipping_payment_method',v_shipping_payment,
    'total',v_subtotal+v_shipping,'status','pending'
  );
end; $$;

revoke all on function public.drw_create_order(jsonb,jsonb,text) from public;
grant execute on function public.drw_create_order(jsonb,jsonb,text) to anon, authenticated;

create or replace function public.drw_admin_list_orders()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_result jsonb;
begin
  if auth.uid() is null or public.drw_current_role() <> 'admin' then
    raise exception 'Hanya Admin yang dapat melihat semua pesanan';
  end if;
  select coalesce(jsonb_agg(x.order_data order by x.created_at desc),'[]'::jsonb)
    into v_result
  from (
    select o.created_at, jsonb_build_object(
      'id',o.id,'order_number',o.order_number,'customer_name',o.customer_name,
      'customer_email',o.customer_email,'customer_phone',o.customer_phone,
      'shipping_address',o.shipping_address,'shipping_city',o.shipping_city,
      'postal_code',o.postal_code,'payment_method',o.payment_method,
      'shipping_payment_method',o.shipping_payment_method,
      'subtotal',o.subtotal,'shipping_cost',o.shipping_cost,'total',o.total,
      'status',o.status,'payment_status',o.payment_status,
      'tracking_number',o.tracking_number,'shipped_at',o.shipped_at,
      'created_at',o.created_at,'updated_at',o.updated_at,
      'items',(select coalesce(jsonb_agg(jsonb_build_object(
        'product_name',i.product_name,'quantity',i.quantity,
        'unit_price',i.unit_price,'line_total',i.line_total
      )),'[]'::jsonb) from public.order_items i where i.order_id=o.id)
    ) as order_data
    from public.orders o
    order by o.created_at desc
    limit 100
  ) x;
  return v_result;
end; $$;
revoke all on function public.drw_admin_list_orders() from public, anon;
grant execute on function public.drw_admin_list_orders() to authenticated;
