/**
 * DRW Skincare — social preview for News articles.
 *
 * Configure Worker variables:
 *   SUPABASE_URL = https://<project-ref>.supabase.co
 *   SUPABASE_ANON_KEY = Supabase publishable/anon key (never service_role)
 *
 * Route:
 *   raradrwskincare.site/news.html*
 *   www.raradrwskincare.site/news.html*
 *
 * Human visitors are passed through to the GitHub Pages project-site origin.
 * Social crawlers receive server-rendered Open Graph metadata.
 */
const ORIGIN = "https://rullyind.github.io";
const BASE_PATH = "/drw-skincare";
const BOT_UA = /WhatsApp|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|TelegramBot|Discordbot|Slackbot|Pinterest|SkypeUriPreview|Google-InspectionTool|Googlebot/i;

const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
}[char]));

function passthrough(request) {
  const source = new URL(request.url);
  // Use GitHub Pages' project URL directly so this fetch cannot re-enter
  // the Cloudflare route on raradrwskincare.site.
  const target = new URL(BASE_PATH + source.pathname + source.search, ORIGIN);
  return fetch(new Request(target, request));
}

function responseHtml(article, pageUrl) {
  const title = escapeHtml(article.title);
  const description = escapeHtml(article.excerpt || article.title);
  const image = escapeHtml(article.cover_image_url);
  const canonical = escapeHtml(pageUrl);
  const content = escapeHtml(article.content).replace(/\r?\n/g, "<br>");
  const published = article.published_at ? new Date(article.published_at).toISOString() : "";
  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | DRW Skincare</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="DRW Skincare News">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:secure_url" content="${image}">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
${published ? '<meta property="article:published_time" content="' + published + '">' : ""}
<style>body{font:16px/1.7 system-ui,sans-serif;max-width:780px;margin:40px auto;padding:0 18px;color:#222}img{width:100%;height:auto;border-radius:12px}a{color:#8b315c}</style>
</head>
<body>
<main><p><a href="/news.html">DRW Skincare News</a></p>
<img src="${image}" alt="${title}">
<h1>${title}</h1><p>${description}</p><article>${content}</article>
</main></body></html>`;
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=300",
      "x-content-type-options": "nosniff"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const slug = url.pathname === "/news.html" ? url.searchParams.get("slug") : null;
    const ua = request.headers.get("user-agent") || "";

    if (request.method !== "GET" || !slug || !BOT_UA.test(ua)) {
      return passthrough(request);
    }
    if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
      return passthrough(request);
    }

    const api = new URL("/rest/v1/news", env.SUPABASE_URL);
    api.searchParams.set("select", "title,slug,excerpt,content,cover_image_url,published_at");
    api.searchParams.set("slug", "eq." + slug);
    api.searchParams.set("is_published", "eq.true");
    api.searchParams.set("limit", "1");

    try {
      const result = await fetch(api, {
        headers: {
          apikey: env.SUPABASE_ANON_KEY,
          Authorization: "Bearer " + env.SUPABASE_ANON_KEY,
          Accept: "application/json"
        }
      });
      if (!result.ok) return passthrough(request);
      const rows = await result.json();
      const article = rows && rows[0];
      if (!article || !article.cover_image_url) return passthrough(request);
      const imageUrl = new URL(article.cover_image_url);
      if (imageUrl.protocol !== "https:") return passthrough(request);
      return responseHtml(article, url.origin + url.pathname + url.search);
    } catch (error) {
      return passthrough(request);
    }
  }
};
