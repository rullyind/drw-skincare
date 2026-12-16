# News social preview (Open Graph)

This Worker makes each published DRW News article return server-rendered Open Graph/Twitter metadata to social preview crawlers. Normal visitors continue to receive the existing GitHub Pages page and existing News JavaScript.

## 1. Create the Worker

In Cloudflare Dashboard, open **Workers & Pages → Create → Worker**, name it (for example) `drw-news-social-preview`, and paste the contents of `cloudflare/news-social-preview-worker.js`.

## 2. Add Worker variables

In the Worker settings, add these environment variables (not secrets are required for these public client values, but keep settings scoped to this Worker):

- `SUPABASE_URL`: `https://kbojppwbmhrxbgzqeigi.supabase.co`
- `SUPABASE_ANON_KEY`: the project's publishable/anon key. Use only the publishable key; NEVER use a Supabase `service_role` key.

The Worker reads only published rows through the existing public RLS policy.

## 3. Add routes

Under Worker **Settings → Domains & Routes → Routes**, add:

- `raradrwskincare.site/news.html*`
- `www.raradrwskincare.site/news.html*`

Do not add a catch-all route. This Worker should only intercept News URLs.

## 4. Test

Share a published article URL such as `https://raradrwskincare.site/news.html?slug=YOUR-ARTICLE-SLUG`. Test the URL with Meta Sharing Debugger and WhatsApp. Meta may need **Scrape Again** to refresh an old preview.

If a preview still shows the site logo, confirm the article has a public HTTPS `cover_image_url`, the Worker variables/routes are configured, and the Supabase public SELECT policy for published news is active.

## Notes

- This does not change the public News CMS, authentication, membership, products, cart, orders, or AdSense code.
- Human browser requests pass through to the GitHub Pages origin.
- The Worker falls back to the original page if a slug, image, or Supabase response is unavailable.
