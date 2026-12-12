-- DRW Skincare: secure member order history (additive migration)
-- Members can retrieve only orders attached to their authenticated user ID.
create or replace function public.drw_member_list_orders()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_result jsonb;
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Silakan masuk untuk melihat riwayat pesanan';
  end if;

  select coalesce(jsonb_agg(x.order_data order by x.created_at desc), '[]'::jsonb)
    into v_result
  from (
    select o.created_at, jsonb_build_object(
      'id', o.id,
      'order_number', o.order_number,
      'total', o.total,
      'status', o.status,
      'payment_method', o.payment_method,
      'payment_status', o.payment_status,
      'tracking_number', o.tracking_number,
      'shipped_at', o.shipped_at,
      'created_at', o.created_at,
      'updated_at', o.updated_at,
      'items', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'product_name', i.product_name,
          'quantity', i.quantity,
          'unit_price', i.unit_price,
          'line_total', i.line_total
        ) order by i.id), '[]'::jsonb)
        from public.order_items i
        where i.order_id = o.id
      )
    ) as order_data
    from public.orders o
    where o.user_id = v_user_id
    order by o.created_at desc
    limit 100
  ) x;

  return v_result;
end;
$$;

revoke all on function public.drw_member_list_orders() from public, anon;
grant execute on function public.drw_member_list_orders() to authenticated;
