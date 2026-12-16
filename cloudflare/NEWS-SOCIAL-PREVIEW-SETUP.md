# News social preview (Open Graph)

This Worker returns server-rendered Open Graph/Twitter metadata for published DRW News articles. Normal visitors continue to receive the existing GitHub Pages page and News JavaScript.

## 1. Create the Worker

In Cloudflare Dashboard, open **Workers & Pages → Create → Worker**, name it (for example) `drw-news-social-preview`, and paste the contents of `cloudflare/news-social-preview-worker.js`.

## 2. Add Worker variables

In the Worker settings, add:

- `SUPABASE_URL`: `https://kbojppwbmhrxbgzqeigi.supabase.co`
- `SUPABASE_ANON_KEY`: the project's publishable/anon key. Use only the publishable key; NEVER use a Supabase `service_role` key.

The Worker reads only published rows through the existing public RLS policy.

## 3. Why the pass-through origin uses this URL

The repository is a GitHub Pages project site. Its working default Pages URL is `https://rullyind.github.io/drw-skincare/news.html`. The Worker therefore forwards normal visitor requests to `https://rullyind.github.io/drw-skincare` plus the original path and query. This uses a different hostname from the custom-domain route and avoids a request loop.

## 4. Add routes only after deploying the corrected Worker

Under Worker **Settings → Domains & Routes → Routes**, add:

- `raradrwskincare.site/news.html*`
- `www.raradrwskincare.site/news.html*`

Do not add a catch-all route.

## 5. Test

Share a published article URL such as `https://raradrwskincare.site/news.html?slug=YOUR-ARTICLE-SLUG`. Test with Meta Sharing Debugger; use **Scrape Again** to refresh an old preview.

If a preview still shows the site logo, confirm the article has a public HTTPS `cover_image_url`, the Worker variables/routes are configured, and the Supabase public SELECT policy for published news is active.

## Notes

- This does not change the public News CMS, authentication, membership, products, cart, orders, or AdSense code.
- The Worker falls back to the original GitHub Pages page if a slug, image, or Supabase response is unavailable.
