(function () {
  "use strict";

  const root = document.getElementById("homeNewsPreview");
  if (!root) return;

  const esc = value => String(value ?? "").replace(/[&<>'"]/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  }[char]));

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function waitForSupabase() {
    if (window.DRW_SUPABASE) return window.DRW_SUPABASE;

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        window.removeEventListener("drwSupabaseReady", onReady);
        reject(new Error("Layanan berita belum siap. Silakan muat ulang halaman."));
      }, 15000);

      function onReady() {
        clearTimeout(timeout);
        if (window.DRW_SUPABASE) resolve(window.DRW_SUPABASE);
        else reject(new Error("Koneksi layanan berita belum berhasil disiapkan."));
      }

      window.addEventListener("drwSupabaseReady", onReady, { once: true });
    });
  }

  async function fetchLatestNews(db) {
    let lastError;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const result = await db
          .from("news")
          .select("title,slug,category,excerpt,cover_image_url,published_at")
          .eq("is_published", true)
          .order("published_at", { ascending: false })
          .limit(3);

        if (result.error) throw result.error;
        return result.data || [];
      } catch (error) {
        lastError = error;
        console.warn("Gagal memuat berita beranda (percobaan " + attempt + "/3):", error);

        if (attempt < 3) {
          await delay(attempt * 1200);
        }
      }
    }

    throw lastError || new Error("Berita terbaru belum dapat dimuat.");
  }

  function renderNews(data) {
    if (!data.length) {
      root.innerHTML = "<p>Berita terbaru akan segera hadir.</p>";
      return;
    }

    root.innerHTML = data.map(news =>
      '<article class="home-news-card">' +
        (news.cover_image_url
          ? '<img loading="lazy" decoding="async" src="' + esc(news.cover_image_url) + '" alt="' + esc(news.title) + '">'
          : "") +
        '<div class="home-news-body">' +
          '<small>' + esc(news.category) + " · " +
            (news.published_at ? new Date(news.published_at).toLocaleDateString("id-ID") : "") +
          '</small>' +
          '<h3>' + esc(news.title) + '</h3>' +
          '<p>' + esc(news.excerpt || "") + '</p>' +
          '<a href="news.html?slug=' + encodeURIComponent(news.slug) + '">Baca selengkapnya →</a>' +
        '</div>' +
      '</article>'
    ).join("");
  }

  async function init() {
    root.innerHTML = "<p>Memuat berita terbaru…</p>";

    try {
      const db = await waitForSupabase();
      const news = await fetchLatestNews(db);
      renderNews(news);
    } catch (error) {
      console.error("Berita beranda gagal dimuat:", error);
      root.innerHTML = "<p>Berita sedang sulit dimuat. Silakan coba muat ulang halaman beberapa saat lagi.</p>";
    }
  }

  init();
})();
