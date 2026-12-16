-- DRW Skincare News view counter
-- Counts one article view per browser tab session (client-side deduplication).
alter table public.news
  add column if not exists views_count bigint not null default 0;

create or replace function public.increment_news_view(p_slug text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_count bigint;
begin
  update public.news
     set views_count = views_count + 1
   where slug = p_slug
     and is_published = true
  returning views_count into updated_count;

  return coalesce(updated_count, 0);
end;
$$;

revoke all on function public.increment_news_view(text) from public;
grant execute on function public.increment_news_view(text) to anon, authenticated;

comment on column public.news.views_count is
  'Total article views counted by the public news page.';
