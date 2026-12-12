-- DRW Skincare: admin order workflow (additive migration)
alter table public.orders
  add column if not exists payment_status text not null default 'unpaid',
  add column if not exists tracking_number text,
  add column if not exists shipped_at timestamptz,
  add column if not exists updated_at timestamptz not null default now();

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'orders_payment_status_check') then
    alter table public.orders add constraint orders_payment_status_check
      check (payment_status in ('unpaid','paid','failed','refunded'));
  end if;
end $$;

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  changed_by uuid references auth.users(id) on delete set null,
  old_status text,
  new_status text not null,
  old_payment_status text,
  new_payment_status text not null,
  tracking_number text,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists order_status_history_order_idx
  on public.order_status_history(order_id, created_at desc);
alter table public.order_status_history enable row level security;
revoke all on public.order_status_history from anon, authenticated;

create or replace function public.drw_admin_update_order(
  p_order_id uuid,
  p_status text,
  p_payment_status text,
  p_tracking_number text default null,
  p_note text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_old_status text;
  v_old_payment text;
  v_old_tracking text;
  v_tracking text;
begin
  if auth.uid() is null or public.drw_current_role() <> 'admin' then
    raise exception 'Hanya Admin yang dapat mengubah pesanan';
  end if;
  if p_status not in ('pending','confirmed','processing','shipped','completed','cancelled') then
    raise exception 'Status pesanan tidak valid';
  end if;
  if p_payment_status not in ('unpaid','paid','failed','refunded') then
    raise exception 'Status pembayaran tidak valid';
  end if;

  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'Pesanan tidak ditemukan'; end if;

  v_old_status := v_order.status;
  v_old_payment := v_order.payment_status;
  v_old_tracking := v_order.tracking_number;
  v_tracking := coalesce(nullif(btrim(p_tracking_number),''), v_order.tracking_number);

  update public.orders
     set status = p_status,
         payment_status = p_payment_status,
         tracking_number = v_tracking,
         shipped_at = case when p_status = 'shipped' then coalesce(shipped_at, now()) else shipped_at end,
         updated_at = now()
   where id = p_order_id
   returning * into v_order;

  if v_old_status is distinct from p_status
     or v_old_payment is distinct from p_payment_status
     or v_old_tracking is distinct from v_tracking then
    insert into public.order_status_history(
      order_id, changed_by, old_status, new_status,
      old_payment_status, new_payment_status, tracking_number, note
    ) values (
      p_order_id, auth.uid(), v_old_status, p_status,
      v_old_payment, p_payment_status, v_tracking, nullif(btrim(p_note),'')
    );
  end if;

  return jsonb_build_object(
    'id',v_order.id,'order_number',v_order.order_number,'status',v_order.status,
    'payment_status',v_order.payment_status,'tracking_number',v_order.tracking_number,
    'shipped_at',v_order.shipped_at,'updated_at',v_order.updated_at
  );
end;
$$;
revoke all on function public.drw_admin_update_order(uuid,text,text,text,text) from public, anon;
grant execute on function public.drw_admin_update_order(uuid,text,text,text,text) to authenticated;

create or replace function public.drw_admin_list_orders()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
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
end;
$$;
revoke all on function public.drw_admin_list_orders() from public, anon;
grant execute on function public.drw_admin_list_orders() to authenticated;
