/* DRW SKINCARE — Emergent-managed sign-in (Clerk) for the static site.
 * Loads Clerk's browser build from the backend's runtime config and exposes
 * window.DRW_CLERK = { ready: Promise<Clerk|null>, api(path, options) }.
 */
(function () {
    "use strict";

    const appearance = {
        variables: {
            colorPrimary: "#e83d88",
            colorForeground: "#30202a",
            colorBackground: "#ffffff",
            fontFamily: "'DM Sans', Arial, sans-serif",
            borderRadius: "14px"
        }
    };

    function frontendApiHost(publishableKey) {
        const encoded = String(publishableKey).split("_")[2] || "";
        return atob(encoded).replace(/\$$/, "");
    }

    function loadScript(src, attributes) {
        return new Promise(function (resolve, reject) {
            const script = document.createElement("script");
            script.src = src;
            script.async = true;
            script.crossOrigin = "anonymous";
            Object.keys(attributes).forEach(function (name) { script.setAttribute(name, attributes[name]); });
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    let failure = "";

    async function fetchConfig() {
        for (let attempt = 0; attempt < 20; attempt += 1) {
            try {
                const response = await fetch("/api/clerk/config");
                const type = response.headers.get("content-type") || "";
                // A static file host (VS Code Live Server, GitHub Pages, …) has no /api server.
                if (response.status === 404 || response.status === 405 || (response.ok && !type.includes("json"))) {
                    failure = "no-server";
                    return null;
                }
                const config = await response.json();
                if (config.enabled) return config;
            } catch (error) { /* backend restarting */ }
            await new Promise(function (resolve) { setTimeout(resolve, 1500); });
        }
        failure = "unavailable";
        return null;
    }

    const ready = (async function () {
        const config = await fetchConfig();
        if (!config) return null;
        const proxyUrl = config.proxy_url ? window.location.origin + config.proxy_url : "";
        const base = proxyUrl || "https://" + frontendApiHost(config.publishable_key);
        const attributes = { "data-clerk-publishable-key": config.publishable_key };
        if (proxyUrl) attributes["data-clerk-proxy-url"] = proxyUrl;
        await loadScript(base + "/npm/@clerk/ui@1/dist/ui.browser.js", {});
        await loadScript(base + "/npm/@clerk/clerk-js@6/dist/clerk.browser.js", attributes);
        await window.Clerk.load({
            ui: { ClerkUI: window.__internal_ClerkUICtor },
            appearance: appearance,
            signInUrl: "/masuk.html",
            signUpUrl: "/daftar.html",
            signInFallbackRedirectUrl: "/portal.html",
            signUpFallbackRedirectUrl: "/portal.html",
            afterSignOutUrl: "/portal.html"
        });
        return window.Clerk;
    })().catch(function (error) {
        console.warn("DRW login belum bisa dimuat:", error);
        return null;
    });

    async function api(path, options) {
        const clerk = await ready;
        const token = clerk && clerk.session ? await clerk.session.getToken() : null;
        const settings = Object.assign({ method: "GET" }, options || {});
        const headers = Object.assign({ "Content-Type": "application/json" }, settings.headers || {});
        if (token) headers.Authorization = "Bearer " + token;
        const response = await fetch(path, {
            method: settings.method,
            headers: headers,
            body: settings.body ? JSON.stringify(settings.body) : undefined
        });
        const data = await response.json().catch(function () { return {}; });
        if (!response.ok) {
            const error = new Error(data.detail || ("Permintaan gagal (" + response.status + ")"));
            error.status = response.status;
            throw error;
        }
        return data;
    }

    function unavailableMessage(action) {
        if (failure === "no-server") {
            return "<div class='form-note' data-testid='login-no-server-note'><strong>Form " + action + " tidak bisa dimuat di sini.</strong><br>" +
                "Halaman ini dibuka dari alamat <code>" + window.location.host + "</code> yang hanya berisi file website (misalnya VS Code Live Server), tanpa server login. " +
                "Buka website lewat link preview Emergent atau versi yang sudah di-deploy agar login dan daftar berfungsi.</div>";
        }
        return "<div class='form-note' data-testid='login-unavailable-note'>Form " + action + " belum bisa dimuat. Periksa koneksi lalu muat ulang halaman.</div>";
    }

    window.DRW_CLERK = { ready: ready, api: api, appearance: appearance, getFailure: function () { return failure; }, unavailableMessage: unavailableMessage };
})();
