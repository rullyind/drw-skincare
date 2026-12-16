-- DRW Skincare News: standardize the three reader-facing categories.
-- Preserve recognizable legacy sports/world labels; map other generic legacy labels to DRW Skincare.
update public.news
set category = case
  when lower(trim(coalesce(category,''))) in ('berita olahraga','olahraga','sport','sports') then 'Berita Olahraga'
  when lower(trim(coalesce(category,''))) in ('berita dunia','dunia','world','internasional','international') then 'Berita Dunia'
  else 'DRW Skincare'
end
where category not in ('DRW Skincare','Berita Olahraga','Berita Dunia')
   or category is null;
