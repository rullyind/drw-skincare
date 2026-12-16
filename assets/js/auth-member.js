/* DRW SKINCARE — Supabase Auth + RLS-protected member data. */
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
  let clientPromise;

  function client() {
    if (!clientPromise) clientPromise = new Promise(function (resolve, reject) {
      if (window.DRW_SUPABASE) return resolve(window.DRW_SUPABASE);
      const timeout = window.setTimeout(function () {
        reject(new Error("Supabase belum berhasil dimuat. Periksa koneksi internet atau pemblokir CDN."));
      }, 12000);
      window.addEventListener("drwSupabaseReady", function () {
        window.clearTimeout(timeout);
        if (window.DRW_SUPABASE) resolve(window.DRW_SUPABASE);
        else reject(new Error("Supabase gagal diinisialisasi."));
      }, { once: true });
    });
    return clientPromise;
  }
  function notify() {
    window.dispatchEvent(new CustomEvent("drwAuthChanged"));
    window.dispatchEvent(new Event("drwPriceChanged"));
  }
  function fail(error) {
    const e = new Error(error && error.message ? error.message : "Permintaan ke Supabase gagal.");
    e.status = error && error.status;
    return e;
  }
  async function loadPrices(supabase, role) {
    const result = await supabase.from("product_prices").select("product_id,price_role,amount");
    if (result.error) throw fail(result.error);
    const visible = role === "admin" || role === "Manager"
      ? ["Manager", "Supervisor", "Consultant", "Umum"]
      : role === "Supervisor" ? ["Supervisor", "Consultant", "Umum"]
      : role === "Consultant" ? ["Consultant", "Umum"] : ["Umum"];
    const products = {};
    (result.data || []).forEach(function (row) {
      if (!products[row.product_id]) products[row.product_id] = {};
      products[row.product_id][row.price_role] = Number(row.amount);
    });
    return { currency: "IDR", role: role, price_role: role === "admin" ? "Umum" : role,
      visible_prices: visible, products: products };
  }
  async function refresh() {
    const supabase = await client();
    if (!supabase) throw new Error("Supabase belum berhasil dimuat. Periksa koneksi internet.");
    const sessionResult = await supabase.auth.getSession();
    if (sessionResult.error) throw fail(sessionResult.error);
    const user = sessionResult.data.session && sessionResult.data.session.user;
    if (!user) {
      state.member = null;
      state.prices = null;
    } else {
      const profileResult = await supabase.from("profiles")
        .select("id,email,full_name,whatsapp,role,requested_position,request_status,requested_at,created_at")
        .eq("id", user.id).single();
      if (profileResult.error) throw fail(profileResult.error);
      const p = profileResult.data;
      state.member = {
        user_id: p.id, email: p.email || user.email || "", name: p.full_name || "",
        whatsapp: p.whatsapp || "", role: p.role || "Umum",
        requested_position: p.requested_position, request_status: p.request_status,
        requested_at: p.requested_at, created_at: p.created_at
      };
      state.prices = await loadPrices(supabase, state.member.role);
    }
    state.loaded = true;
    notify();
    return state.member;
  }
  const ready = client().then(async function (supabase) {
    supabase.auth.onAuthStateChange(function () {
      // Avoid doing Supabase network work inside the auth callback.
      Promise.resolve().then(refresh).catch(function (e) { console.warn("DRW auth refresh:", e); });
    });
    return refresh();
  }).catch(function (error) {
    state.loaded = true;
    state.member = null;
    state.prices = null;
    console.error("DRW Supabase:", error);
    notify();
    return null;
  });
  async function requestPosition(position) {
    if (!POSITIONS.includes(position) || position === "Umum") throw new Error("Posisi tidak valid.");
    const supabase = await client();
    const result = await supabase.rpc("drw_request_position", { position_name: position });
    if (result.error) throw fail(result.error);
    await refresh();
    return state.member;
  }
  async function signOut() {
    const supabase = await client();
    const result = await supabase.auth.signOut();
    if (result.error) throw fail(result.error);
    window.location.href = "portal.html";
  }
  async function listUsers() {
    const supabase = await client();
    const result = await supabase.from("profiles")
      .select("id,email,full_name,whatsapp,role,requested_position,request_status,requested_at,created_at")
      .order("created_at", { ascending: false }).limit(2000);
    if (result.error) throw fail(result.error);
    return {
      roles: ["admin", "Manager", "Supervisor", "Consultant", "Umum"],
      users: (result.data || []).map(function (p) {
        return { user_id: p.id, email: p.email, name: p.full_name, whatsapp: p.whatsapp,
          role: p.role, requested_position: p.requested_position, request_status: p.request_status,
          requested_at: p.requested_at, created_at: p.created_at };
      })
    };
  }
  async function setRole(userId, role) {
    const supabase = await client();
    const result = await supabase.rpc("drw_admin_set_role", { member_id: userId, new_role: role });
    if (result.error) throw fail(result.error);
    await refresh();
    return result.data;
  }
  async function rejectRequest(userId) {
    const supabase = await client();
    const result = await supabase.rpc("drw_admin_reject_request", { member_id: userId });
    if (result.error) throw fail(result.error);
    await refresh();
    return result.data;
  }
  window.DRW_AUTH = {
    POSITIONS: POSITIONS, ROLE_META: ROLE_META, ready: ready, refresh: refresh,
    isLoaded: function () { return state.loaded; },
    getCurrentUser: function () { return state.member; },
    getPrices: function () { return state.prices; },
    requestPosition: requestPosition, signOut: signOut, listUsers: listUsers,
    setRole: setRole, rejectRequest: rejectRequest,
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
      loginButton.textContent = member ? "Akun Beauty Consultan" : "Login";
      if (loginButton.tagName === "A") loginButton.href = member ? "portal.html" : "masuk.html";
      else loginButton.onclick = function () { window.location.href = member ? "portal.html" : "masuk.html"; };
    }
    if (registerButton) {
      const target = member ? (member.role === "admin" ? "portal.html#admin" : "portal.html") : "daftar.html";
      registerButton.textContent = member ? (member.role === "admin" ? "Admin" : member.role) : "Daftar";
      if (registerButton.tagName === "A") registerButton.href = target;
      else registerButton.onclick = function () { window.location.href = target; };
    }
    document.querySelectorAll(".nav-actions, .header-actions").forEach(function (container) {
      let link = container.querySelector('[data-testid="portal-nav-link"]');
      if (!link) {
        link = document.createElement("a");
        link.className = "nav-icon portal-account-link";
        link.setAttribute("data-testid", "portal-nav-link");
        link.setAttribute("aria-label", "Akun Beauty Consultan");
        container.appendChild(link);
      }
      link.href = member ? "portal.html" : "masuk.html";
      link.title = member ? "Akun Beauty Consultan" : "Login / Daftar";
      link.textContent = member ? "✦" : "♙";
    });
  }
  document.addEventListener("DOMContentLoaded", updateAccountLinks);
  window.addEventListener("drwAuthChanged", updateAccountLinks);
})();
