-- DRW Skincare News: standardize the ten reader-facing categories.
-- Preserve existing categories that are part of the new editorial structure.
update public.news
set category = case
  when lower(trim(coalesce(category,''))) in ('drw skincare','tentang drw skincare','drw') then 'DRW Skincare'
  when lower(trim(coalesce(category,''))) in ('nasional','national') then 'Nasional'
  when lower(trim(coalesce(category,''))) in ('internasional','international','internasional') then 'Internasional'
  when lower(trim(coalesce(category,''))) in ('ekonomi & bisnis','ekonomi dan bisnis','ekonomi','bisnis','business','economy') then 'Ekonomi & Bisnis'
  when lower(trim(coalesce(category,''))) in ('olahraga','sport','sports','berita olahraga') then 'Olahraga'
  when lower(trim(coalesce(category,''))) in ('teknologi','technology','tech') then 'Teknologi'
  when lower(trim(coalesce(category,''))) in ('hiburan','entertainment') then 'Hiburan'
  when lower(trim(coalesce(category,''))) in ('lifestyle','gaya hidup') then 'Lifestyle'
  when lower(trim(coalesce(category,''))) in ('pendidikan','education') then 'Pendidikan'
  when lower(trim(coalesce(category,''))) in ('otomotif','automotive','automotive') then 'Otomotif'
  else 'DRW Skincare'
end
where category is null
   or category not in ('DRW Skincare','Nasional','Internasional','Ekonomi & Bisnis','Olahraga','Teknologi','Hiburan','Lifestyle','Pendidikan','Otomotif');
