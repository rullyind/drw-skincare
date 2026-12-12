/* DRW SKINCARE — Price lookup by position.
 * Public: Umum prices (assets/js/price-umum-data.js).
 * Members: only the columns the server returned for their role (/api/prices).
 */
(function () {
    "use strict";

    const ROLES = ["Manager", "Supervisor", "Consultant", "Umum"];

    // The sheet's Umum price is the public catalog price.
    const umum = window.DRW_UMUM_PRICES || {};
    (Array.isArray(window.DRW_PRODUCTS) ? window.DRW_PRODUCTS : []).forEach(function (product) {
        const price = Number(umum[String(product.id)]);
        if (price > 0) product.price = price;
    });

    function serverPrices() {
        return window.DRW_AUTH && window.DRW_AUTH.getPrices ? window.DRW_AUTH.getPrices() : null;
    }

    function getRole() {
        const prices = serverPrices();
        return prices && ROLES.includes(prices.price_role) ? prices.price_role : "Umum";
    }

    function visibleRoles() {
        const prices = serverPrices();
        return prices && Array.isArray(prices.visible_prices) ? prices.visible_prices : ["Umum"];
    }

    /* Price for a position, or null when this visitor may not see that position. */
    function getTierPrice(product, role) {
        if (!product) return null;
        const selectedRole = ROLES.includes(role) ? role : getRole();
        const base = Number(product.price ?? product.harga) || 0;
        if (selectedRole === "Umum") return base;
        const prices = serverPrices();
        if (!prices || !visibleRoles().includes(selectedRole)) return null;
        const row = prices.products ? prices.products[String(product.id)] : null;
        // Products missing from the price sheet keep the catalog price for every position.
        return row && Number(row[selectedRole]) > 0 ? Number(row[selectedRole]) : base;
    }

    function getProductPrice(product) {
        const price = getTierPrice(product, getRole());
        return price === null ? Number(product && product.price) || 0 : price;
    }

    function getProduct(productId) {
        if (typeof window.getDRWProduct === "function") return window.getDRWProduct(productId);
        const list = Array.isArray(window.DRW_PRODUCTS) ? window.DRW_PRODUCTS : [];
        return list.find(function (product) { return String(product.id) === String(productId); }) || null;
    }

    function formatRupiah(value) {
        return "Rp " + Number(value || 0).toLocaleString("id-ID");
    }

    function repriceCart() {
        let cart = [];
        try { cart = JSON.parse(localStorage.getItem("drwCart") || "[]"); } catch (error) { cart = []; }
        if (!Array.isArray(cart) || !cart.length) return;
        cart.forEach(function (item) {
            const product = getProduct(item.id);
            if (product) item.price = getProductPrice(product);
        });
        localStorage.setItem("drwCart", JSON.stringify(cart));
    }

    function refreshPagePrices() {
        const role = getRole();
        document.documentElement.setAttribute("data-price-level", role.toLowerCase());
        document.querySelectorAll(".product-price[data-product-id], [data-price-value][data-product-id]").forEach(function (element) {
            const product = getProduct(element.dataset.productId);
            if (product) element.textContent = formatRupiah(getProductPrice(product));
        });
        document.querySelectorAll(".drw-price-level").forEach(function (element) {
            element.textContent = "Harga " + role;
        });
        repriceCart();
    }

    window.DRW_PRICE = {
        ROLES: ROLES,
        getLevel: getRole,
        getLevelName: getRole,
        visibleRoles: visibleRoles,
        getMainPrice: function (productId) { return getProductPrice(getProduct(productId)); },
        getProductPrice: getProductPrice,
        getTierPrice: getTierPrice,
        getProduct: getProduct,
        formatRupiah: formatRupiah,
        refreshPagePrices: refreshPagePrices,
        setLevel: function () { refreshPagePrices(); }
    };

    document.addEventListener("DOMContentLoaded", refreshPagePrices);
    window.addEventListener("drwPriceChanged", refreshPagePrices);
})();
