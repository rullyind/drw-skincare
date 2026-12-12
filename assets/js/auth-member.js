/* DRW SKINCARE — Member state from the server (role, position request, visible prices).
 * window.DRW_AUTH keeps the signed-in member and the prices the server allows them to see.
 * Visitors and signed-out users only ever have the public Umum prices.
 */
(function () {
    "use strict";

    const POSITIONS = ["Manager", "Supervisor", "Consultant", "Umum"];
    const ROLE_META = {
        admin: { note: "Akses admin: semua harga posisi" },
        Manager: { note: "Melihat harga Manager, Supervisor, Consultant & Umum" },
        Supervisor: { note: "Melihat harga Supervisor, Consultant & Umum" },
        Consultant: { note: "Melihat harga Consultant & Umum" },
        Umum: { note: "Harga konsumen normal" }
    };

    const state = { member: null, prices: null, loaded: false };

    function notify() {
        window.dispatchEvent(new CustomEvent("drwAuthChanged"));
        window.dispatchEvent(new Event("drwPriceChanged"));
    }

    async function refresh() {
        const clerk = await window.DRW_CLERK.ready;
        if (!clerk || !clerk.user) {
            state.member = null;
            state.prices = null;
        } else {
            try {
                const results = await Promise.all([
                    window.DRW_CLERK.api("/api/me"),
                    window.DRW_CLERK.api("/api/prices")
                ]);
                state.member = results[0];
                state.prices = results[1];
            } catch (error) {
                console.warn("DRW: gagal memuat data anggota", error);
                state.member = null;
                state.prices = null;
            }
        }
        state.loaded = true;
        notify();
        return state.member;
    }

    const ready = (async function () {
        const clerk = await window.DRW_CLERK.ready;
        let lastUserId = clerk && clerk.user ? clerk.user.id : null;
        if (clerk) {
            clerk.addListener(function (resources) {
                const userId = resources.user ? resources.user.id : null;
                if (userId !== lastUserId) {
                    lastUserId = userId;
                    refresh();
                }
            });
        }
        return refresh();
    })();

    async function requestPosition(position) {
        state.member = await window.DRW_CLERK.api("/api/me/position-request", { method: "POST", body: { position: position } });
        notify();
        return state.member;
    }

    async function signOut() {
        const clerk = await window.DRW_CLERK.ready;
        if (clerk) await clerk.signOut({ redirectUrl: "/portal.html" });
    }

    window.DRW_AUTH = {
        POSITIONS: POSITIONS,
        ROLE_META: ROLE_META,
        ready: ready,
        refresh: refresh,
        isLoaded: function () { return state.loaded; },
        getCurrentUser: function () { return state.member; },
        getPrices: function () { return state.prices; },
        requestPosition: requestPosition,
        signOut: signOut,
        listUsers: function () { return window.DRW_CLERK.api("/api/users"); },
        setRole: function (userId, role) {
            return window.DRW_CLERK.api("/api/users/" + encodeURIComponent(userId) + "/role", { method: "PATCH", body: { role: role } });
        },
        rejectRequest: function (userId) {
            return window.DRW_CLERK.api("/api/users/" + encodeURIComponent(userId) + "/reject-request", { method: "POST" });
        },
        roleMeta: function (role) { return ROLE_META[role] || ROLE_META.Umum; }
    };

    function updateAccountLinks() {
        const member = state.member;
        document.querySelectorAll('a[href="login.html"]').forEach(function (link) {
            link.href = member ? "portal.html" : "masuk.html";
        });
        const loginButton = document.getElementById("loginButton");
        const registerButton = document.getElementById("registerButton");
        if (loginButton) {
            loginButton.textContent = member ? "Portal Anggota" : "Login";
            if (loginButton.tagName === "A") loginButton.href = member ? "portal.html" : "masuk.html";
            else loginButton.onclick = function () { window.location.href = member ? "portal.html" : "masuk.html"; };
        }
        if (registerButton) {
            const registerTarget = member ? (member.role === "admin" ? "portal.html#admin" : "portal.html") : "daftar.html";
            registerButton.textContent = member ? (member.role === "admin" ? "Admin" : member.role) : "Daftar";
            if (registerButton.tagName === "A") registerButton.href = registerTarget;
            else registerButton.onclick = function () { window.location.href = registerTarget; };
        }
        document.querySelectorAll(".nav-actions, .header-actions").forEach(function (container) {
            let link = container.querySelector('[data-testid="portal-nav-link"]');
            if (!link) {
                link = document.createElement("a");
                link.className = "nav-icon portal-account-link";
                link.setAttribute("data-testid", "portal-nav-link");
                link.setAttribute("aria-label", "Portal anggota");
                container.appendChild(link);
            }
            link.href = member ? "portal.html" : "masuk.html";
            link.title = member ? "Portal Anggota" : "Login / Daftar";
            link.textContent = member ? "✦" : "♙";
        });
    }

    document.addEventListener("DOMContentLoaded", updateAccountLinks);
    window.addEventListener("drwAuthChanged", updateAccountLinks);
})();
