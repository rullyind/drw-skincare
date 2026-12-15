/**
 * DRW Skincare weather proxy for Cloudflare Workers.
 * Add OPENWEATHER_API_KEY as a Worker secret; never expose it to the browser.
 */
const LOCATIONS = [
  { city: "Palembang", query: "Palembang,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Jakarta", query: "Jakarta,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Surabaya", query: "Surabaya,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Medan", query: "Medan,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Makassar", query: "Makassar,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Denpasar", query: "Denpasar,ID", country: "Indonesia", group: "Indonesia" },
  { city: "Singapore", query: "Singapore,SG", country: "Singapore", group: "Dunia" },
  { city: "Tokyo", query: "Tokyo,JP", country: "Jepang", group: "Dunia" },
  { city: "London", query: "London,GB", country: "Inggris", group: "Dunia" },
  { city: "New York", query: "New York,US", country: "Amerika Serikat", group: "Dunia" }
];
const ALLOWED_ORIGINS = new Set(["https://raradrwskincare.site", "https://www.raradrwskincare.site"]);
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
function cors(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://raradrwskincare.site",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}
function json(data, status, origin, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...cors(origin), ...extra } });
}
async function cityWeather(location, apiKey) {
  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", location.query);
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "id");
  const response = await fetch(url.toString(), { cf: { cacheTtl: 900, cacheEverything: true } });
  if (!response.ok) throw new Error("Provider status " + response.status);
  const data = await response.json();
  return {
    city: location.city, country: location.country, group: location.group,
    temperature: Math.round(data.main.temp), feelsLike: Math.round(data.main.feels_like),
    description: data.weather?.[0]?.description || "Kondisi tidak tersedia",
    humidity: data.main.humidity, windSpeed: Math.round((data.wind?.speed || 0) * 10) / 10,
    iconUrl: data.weather?.[0]?.icon ? "https://openweathermap.org/img/wn/" + data.weather[0].icon + "@2x.png" : null
  };
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url), origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "GET" || url.pathname !== "/weather") return json({ error: "Not found" }, 404, origin);
    if (!env.OPENWEATHER_API_KEY) return json({ error: "Weather API belum dikonfigurasi." }, 503, origin);
    const cache = caches.default;
    const key = new Request(new URL("/_cache/weather-v1", url.origin), { method: "GET" });
    const cached = await cache.match(key);
    if (cached) {
      const headers = new Headers(cached.headers);
      Object.entries(cors(origin)).forEach(([name, value]) => headers.set(name, value));
      return new Response(cached.body, { status: cached.status, headers });
    }
    const results = await Promise.allSettled(LOCATIONS.map((location) => cityWeather(location, env.OPENWEATHER_API_KEY)));
    const locations = results.filter((item) => item.status === "fulfilled").map((item) => item.value);
    if (!locations.length) return json({ error: "Data cuaca sementara tidak tersedia." }, 502, origin, { "Cache-Control": "no-store" });
    const payload = {
      provider: "OpenWeather", updatedAt: new Date().toISOString(), locations,
      unavailable: results.filter((item) => item.status === "rejected").length
    };
    const response = new Response(JSON.stringify(payload), {
      headers: { ...JSON_HEADERS, ...cors(origin), "Cache-Control": "public, max-age=900, s-maxage=900" }
    });
    await cache.put(key, response.clone());
    return response;
  }
};
