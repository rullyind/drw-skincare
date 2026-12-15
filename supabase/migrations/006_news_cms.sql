-- DRW Skincare News CMS
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null default 'Berita',
  excerpt text not null default '',
  content text not null,
  source_url text,
  cover_image_url text,
  is_published boolean not null default false,
  published_at timestamptz,
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.news add column if not exists source_url text;\ncreate index if not exists news_published_date_idx on public.news (published_at desc) where is_published = true;
alter table public.news enable row level security;
drop policy if exists "Public read published news" on public.news;
create policy "Public read published news" on public.news for select to anon, authenticated
using (is_published = true or public.drw_current_role() = 'admin');
drop policy if exists "Admins insert news" on public.news;
create policy "Admins insert news" on public.news for insert to authenticated
with check (public.drw_current_role() = 'admin' and created_by = auth.uid());
drop policy if exists "Admins update news" on public.news;
create policy "Admins update news" on public.news for update to authenticated
using (public.drw_current_role() = 'admin') with check (public.drw_current_role() = 'admin');
drop policy if exists "Admins delete news" on public.news;
create policy "Admins delete news" on public.news for delete to authenticated
using (public.drw_current_role() = 'admin');
grant select on public.news to anon, authenticated;
grant insert, update, delete on public.news to authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('news-images','news-images',true,5242880,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];
drop policy if exists "Public read DRW news images" on storage.objects;
create policy "Public read DRW news images" on storage.objects for select to anon, authenticated
using (bucket_id='news-images');
drop policy if exists "Admins upload DRW news images" on storage.objects;
create policy "Admins upload DRW news images" on storage.objects for insert to authenticated
with check (bucket_id='news-images' and public.drw_current_role()='admin');
drop policy if exists "Admins update DRW news images" on storage.objects;
create policy "Admins update DRW news images" on storage.objects for update to authenticated
using (bucket_id='news-images' and public.drw_current_role()='admin')
with check (bucket_id='news-images' and public.drw_current_role()='admin');
drop policy if exists "Admins delete DRW news images" on storage.objects;
create policy "Admins delete DRW news images" on storage.objects for delete to authenticated
using (bucket_id='news-images' and public.drw_current_role()='admin');