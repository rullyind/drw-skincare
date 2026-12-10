/* DRW SKINCARE - PENCARIAN PRODUK */
(function () {
  'use strict';

  function normalize(value) {
    return String(value || '')
      .toLocaleLowerCase('id-ID')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function rupiah(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(Number(value) || 0);
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function getProducts() {
    if (Array.isArray(window.DRW_PRODUCTS)) return window.DRW_PRODUCTS;
    if (Array.isArray(window.PRODUCT_DATA)) return window.PRODUCT_DATA;
    if (Array.isArray(window.produk)) return window.produk;
    return [];
  }

  function buildModal() {
    if (document.getElementById('drwSearchModal')) return;

    var modal = document.createElement('div');
    modal.id = 'drwSearchModal';
    modal.className = 'drw-search-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="drw-search-backdrop" data-search-close></div>
      <section class="drw-search-panel" role="dialog" aria-modal="true" aria-labelledby="drwSearchTitle">
        <button type="button" class="drw-search-close" aria-label="Tutup pencarian" data-search-close>&times;</button>
        <div class="drw-search-kicker">DRW SKINCARE OFFICIAL STORE</div>
        <h2 id="drwSearchTitle">Cari Produk</h2>
        <label class="drw-search-field">
          <span aria-hidden="true">⌕</span>
          <input id="drwSearchInput" type="search" placeholder="Ketik nama atau kategori produk..." autocomplete="off">
        </label>
        <div id="drwSearchStatus" class="drw-search-status" aria-live="polite">Ketik nama produk yang ingin dicari.</div>
        <div id="drwSearchResults" class="drw-search-results"></div>
      </section>`;
    document.body.appendChild(modal);

    var style = document.createElement('style');
    style.textContent = `
      .drw-search-modal{position:fixed;inset:0;z-index:100000;display:none;align-items:flex-start;justify-content:center;padding:8vh 16px 24px}
      .drw-search-modal.is-open{display:flex}
      .drw-search-backdrop{position:absolute;inset:0;background:rgba(48,20,34,.58);backdrop-filter:blur(5px)}
      .drw-search-panel{position:relative;width:min(680px,100%);max-height:84vh;overflow:auto;padding:30px;border:1px solid #f2d4e1;border-radius:24px;background:#fffafd;box-shadow:0 25px 80px rgba(70,20,45,.28)}
      .drw-search-close{position:absolute;right:18px;top:16px;width:36px;height:36px;border:0;border-radius:50%;background:#ffedf4;color:#bd286b;font-size:25px;cursor:pointer}
      .drw-search-kicker{color:#c92d70;font-size:10px;font-weight:800;letter-spacing:.18em}
      .drw-search-panel h2{margin:8px 0 20px;color:#51283c;font:600 30px Georgia,serif}
      .drw-search-field{display:flex;align-items:center;gap:10px;padding:13px 16px;border:1px solid #e9c7d7;border-radius:14px;background:white;color:#d63880}
      .drw-search-field span{font-size:26px;line-height:1}
      .drw-search-field input{width:100%;border:0;outline:0;background:transparent;color:#432b36;font:inherit;font-size:14px}
      .drw-search-status{margin:14px 2px 10px;color:#806d77;font-size:12px}
      .drw-search-results{display:grid;gap:10px}
      .drw-search-item{display:flex;align-items:center;gap:14px;padding:11px;border:1px solid #f1dce6;border-radius:14px;background:white;color:#492b3b;text-decoration:none;transition:.2s ease}
      .drw-search-item:hover{border-color:#e778a1;transform:translateY(-2px);box-shadow:0 8px 22px rgba(190,60,110,.10)}
      .drw-search-item img{width:64px;height:64px;flex:0 0 64px;object-fit:contain;border-radius:10px;background:#fff5f9}
      .drw-search-info{min-width:0;flex:1}.drw-search-name{display:block;font-size:13px;font-weight:700}.drw-search-category{display:block;margin-top:4px;color:#927084;font-size:11px}.drw-search-price{display:block;margin-top:6px;color:#c92d70;font-size:12px;font-weight:800}
      .drw-search-empty{padding:22px;text-align:center;border:1px dashed #e9c7d7;border-radius:14px;color:#806d77;font-size:13px}
      @media(max-width:560px){.drw-search-panel{padding:24px 16px}.drw-search-panel h2{font-size:25px}.drw-search-item img{width:52px;height:52px;flex-basis:52px}}
    `;
    document.head.appendChild(style);
  }

  function init() {
    var trigger = document.getElementById('searchButton') || document.querySelector('.search-btn');
    if (!trigger) return;

    buildModal();
    var modal = document.getElementById('drwSearchModal');
    var input = document.getElementById('drwSearchInput');
    var results = document.getElementById('drwSearchResults');
    var status = document.getElementById('drwSearchStatus');

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    function open() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      window.setTimeout(function () { input.focus(); }, 30);
      render(input.value);
    }

    function render(keyword) {
      var term = normalize(keyword);
      var products = getProducts();
      if (!products.length) {
        status.textContent = 'Data produk belum berhasil dimuat. Periksa lokasi file products-data.js.';
        results.innerHTML = '';
        return;
      }
      if (!term) {
        status.textContent = 'Tersedia ' + products.length + ' produk. Ketik nama atau kategori untuk mencari.';
        results.innerHTML = '';
        return;
      }

      var found = products.filter(function (product) {
        var searchable = [product.name, product.category, product.id, product.badge]
          .map(normalize).join(' ');
        return searchable.includes(term);
      });

      status.textContent = found.length
        ? 'Ditemukan ' + found.length + ' produk.'
        : 'Produk "' + keyword.trim() + '" tidak ditemukan. Coba kata kunci lain.';

      results.innerHTML = found.slice(0, 50).map(function (product) {
        var href = 'product-detail.html?id=' + encodeURIComponent(product.id || '');
        var image = product.image || 'assets/images/products/product-placeholder.png';
        return `<a class="drw-search-item" href="${escapeHTML(href)}">
          <img src="${escapeHTML(image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.style.visibility='hidden'">
          <span class="drw-search-info">
            <span class="drw-search-name">${escapeHTML(product.name)}</span>
            <span class="drw-search-category">${escapeHTML(product.category || 'Produk DRW Skincare')}</span>
            <span class="drw-search-price">${rupiah(product.price)}</span>
          </span>
        </a>`;
      }).join('');
    }

    trigger.addEventListener('click', open);
    input.addEventListener('input', function () { render(input.value); });
    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-search-close]')) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) close();
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); open();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
