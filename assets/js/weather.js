(function () {
  "use strict";
  const WEATHER_API_URL = ""; // Isi URL Worker aktif, misalnya https://drw-weather-api.<akun>.workers.dev/weather
  const status = document.getElementById("weatherStatus");
  const indonesia = document.getElementById("weatherIndonesiaGrid");
  const world = document.getElementById("weatherWorldGrid");
  const refresh = document.getElementById("weatherRefresh");
  if (!status || !indonesia || !world) return;
  const esc = (value) => String(value ?? "").replace(/[&<>'"]/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  }[c]));
  function card(item) {
    return '<article class="weather-card"><strong>' + esc(item.city) + '</strong><small>' + esc(item.country) +
      '</small>' + (item.iconUrl ? '<img loading="lazy" alt="" src="' + esc(item.iconUrl) + '">' : '') +
      '<div class="weather-temp">' + esc(item.temperature) + '°C</div><div class="weather-desc">' +
      esc(item.description) + '</div><div class="weather-extra">Terasa ' + esc(item.feelsLike) +
      '°C<br>Kelembapan ' + esc(item.humidity) + '%<br>Angin ' + esc(item.windSpeed) + ' m/s</div></article>';
  }
  async function load() {
    if (!WEATHER_API_URL) {
      status.textContent = "Informasi cuaca otomatis segera tersedia setelah Cloudflare Worker diaktifkan.";
      return;
    }
    if (refresh) refresh.disabled = true;
    status.textContent = "Memperbarui data cuaca…";
    try {
      const response = await fetch(WEATHER_API_URL, { headers: { "Accept": "application/json" } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Data cuaca tidak dapat dimuat.");
      indonesia.innerHTML = data.locations.filter((item) => item.group === "Indonesia").map(card).join("");
      world.innerHTML = data.locations.filter((item) => item.group === "Dunia").map(card).join("");
      status.textContent = "Diperbarui " + new Date(data.updatedAt).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }) +
        (data.unavailable ? " · " + data.unavailable + " lokasi sementara tidak tersedia." : "");
    } catch (error) {
      status.textContent = error.message || "Informasi cuaca belum dapat dimuat.";
    } finally {
      if (refresh) refresh.disabled = false;
    }
  }
  if (refresh) refresh.addEventListener("click", load);
  load();
})();
