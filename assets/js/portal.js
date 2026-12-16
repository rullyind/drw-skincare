(function () {
    "use strict";

    const $ = (id) => document.getElementById(id);
    const views = { loading: $("loadingView"), auth: $("authView"), dashboard: $("dashboardView"), admin: $("adminView") };

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
    }

    function slug(value) {
        return String(value || "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    }

    function show(name) {
        Object.keys(views).forEach((key) => { if (views[key]) views[key].classList.toggle("hidden", key !== name); });
    }

    function tierClass(role) {
        return role === "admin" ? "tier-manager" : "tier-" + String(role || "umum").toLowerCase();
    }

    function setMessage(id, text, success) {
        const element = $(id);
        element.textContent = text || "";
        element.classList.toggle("success", Boolean(success));
    }

    /* ---------------- Member dashboard ---------------- */
    function renderDashboard(member) {
        $("dashboardWelcome").textContent = "Halo, " + (member.name || "anggota DRW");
        $("dashboardEmail").textContent = member.email || "";
        const tier = $("dashboardTier");
        tier.textContent = member.role === "admin" ? "Admin" : member.role;
        tier.className = "tier-badge " + tierClass(member.role);

        const privilegeCard = $("memberPrivilegeCard");
        if (privilegeCard) privilegeCard.classList.toggle("hidden", member.request_status !== "approved");
        
        const visible = window.DRW_PRICE.visibleRoles();
        $("dashboardVisible").textContent = visible.join(" · ");
        $("dashboardVisibleText").textContent = window.DRW_AUTH.roleMeta(member.role).note;

        const status = $("dashboardStatus");
        const labels = { pending: "Pengajuan " + member.requested_position + " ditinjau", rejected: "Pengajuan ditolak", approved: "Posisi disetujui" };
        if (member.request_status && labels[member.request_status]) {
            status.textContent = labels[member.request_status];
            status.className = "status-badge status-" + member.request_status;
        } else {
            status.className = "status-badge hidden";
        }

        const requestCard = $("requestCard");
        requestCard.classList.toggle("hidden", member.role === "admin" || member.role === "Manager");
        $("requestHint").textContent = member.request_status === "pending"
            ? "Pengajuan " + member.requested_position + " sedang ditinjau admin. Sementara ini harga mengikuti posisi aktif Anda (" + member.role + ")."
            : "Pilih posisi Anda. Admin akan memeriksa dan menyetujuinya.";

        renderPriceTable(visible);
    }


    /* ---------------- Member order history ---------------- */
    async function renderMemberOrders() {
        const container = $("memberOrders");
        if (!container) return;
        container.textContent = "Memuat riwayat pesanan…";
        setMessage("memberOrdersMessage", "");
        try {
            const client = window.DRW_SUPABASE;
            if (!client) throw new Error("Koneksi Supabase belum siap.");
            const { data, error } = await client.rpc("drw_member_list_orders");
            if (error) throw error;
            const orders = Array.isArray(data) ? data : [];
            if (!orders.length) {
                container.innerHTML = "<p class=\"form-subtitle\">Belum ada pesanan dari akun ini.</p>";
                return;
            }
            const statusLabels = {
                pending: "Menunggu konfirmasi", confirmed: "Dikonfirmasi",
                processing: "Diproses", shipped: "Dikirim",
                completed: "Selesai", cancelled: "Dibatalkan"
            };
            const paymentLabels = {
                unpaid: "Belum dibayar", paid: "Sudah dibayar",
                failed: "Pembayaran gagal", refunded: "Dana dikembalikan"
            };
            container.innerHTML = orders.map((order) => {
                const items = (Array.isArray(order.items) ? order.items : []).map((item) =>
                    "<li>" + escapeHtml(item.product_name) + " × " + Number(item.quantity || 0) +
                    " <span>" + window.DRW_PRICE.formatRupiah(item.line_total) + "</span></li>"
                ).join("");
                const status = statusLabels[order.status] || order.status;
                const payment = paymentLabels[order.payment_status] || order.payment_status || "Belum diketahui";
                const tracking = order.tracking_number
                    ? "<div class=\"member-order-tracking\"><strong>Nomor resi:</strong> " + escapeHtml(order.tracking_number) + "</div>"
                    : "";
                return "<article class=\"member-order-row\">" +
                    "<div class=\"member-order-top\"><div><strong>" + escapeHtml(order.order_number) + "</strong>" +
                    "<small>" + new Date(order.created_at).toLocaleString("id-ID") + "</small></div>" +
                    "<strong class=\"member-order-total\">" + window.DRW_PRICE.formatRupiah(order.total) + "</strong></div>" +
                    "<div class=\"member-order-statuses\"><span>Status pesanan: <b>" + escapeHtml(status) + "</b></span>" +
                    "<span>Pembayaran: <b>" + escapeHtml(payment) + "</b></span></div>" +
                    "<ul class=\"member-order-items\">" + items + "</ul>" + tracking +
                    (order.shipped_at ? "<small class=\"member-order-shipped\">Dikirim pada " + new Date(order.shipped_at).toLocaleString("id-ID") + "</small>" : "") +
                    "</article>";
            }).join("");
        } catch (error) {
            container.textContent = "Riwayat pesanan belum dapat dimuat.";
            setMessage("memberOrdersMessage", error.message || "Gagal memuat riwayat pesanan.");
        }
    }

    function renderPriceTable(visible) {
        const columns = window.DRW_PRICE.ROLES.filter((role) => visible.includes(role));
        const own = window.DRW_PRICE.getLevel();
        $("priceTableHead").innerHTML = "<th>Produk</th>" + columns.map((role) =>
            "<th data-testid=\"price-column-" + role.toLowerCase() + "\">" + role + (role === own ? " (Anda)" : "") + "</th>").join("");
        const products = Array.isArray(window.DRW_PRODUCTS) ? window.DRW_PRODUCTS : [];
        $("priceTableBody").innerHTML = products.map((product) => {
            const id = slug(product.id);
            const cells = columns.map((role) => {
                const price = window.DRW_PRICE.getTierPrice(product, role);
                const css = role === own ? "current-price" : (role === "Umum" ? "retail-price" : "");
                return "<td><span class=\"" + css + "\" data-testid=\"price-" + role.toLowerCase() + "-" + id + "\">" + window.DRW_PRICE.formatRupiah(price) + "</span></td>";
            }).join("");
            return "<tr data-testid=\"price-table-row-" + id + "\"><td><div class=\"product-cell\"><img src=\"" + escapeHtml(product.image) + "\" alt=\"" + escapeHtml(product.name) + "\" loading=\"lazy\"><span><strong>" + escapeHtml(product.name) + "</strong><small>" + escapeHtml(product.category) + "</small></span></div></td>" + cells + "</tr>";
        }).join("");
    }

    /* ---------------- Admin ---------------- */
    let adminRoles = [];

    function roleOptions(selected) {
        return adminRoles.map((role) => "<option value=\"" + role + "\"" + (role === selected ? " selected" : "") + ">" + (role === "admin" ? "Admin" : role) + "</option>").join("");
    }

    async function renderAdmin() {
        setMessage("adminMessage", "");
        let data;
        try {
            data = await window.DRW_AUTH.listUsers();
        } catch (error) {
            setMessage("adminMessage", error.message);
            return;
        }
        adminRoles = data.roles;
        const pending = data.users.filter((u) => u.request_status === "pending");
        $("adminQueue").innerHTML = pending.length ? pending.map((u) => {
            const id = escapeHtml(u.user_id);
            return "<div class=\"approval-row\" data-testid=\"admin-approval-row-" + id + "\"><div><strong>" + escapeHtml(u.name) + "</strong><small>" + escapeHtml(u.email) + "</small></div>" +
                "<span class=\"tier-badge " + tierClass(u.requested_position) + "\" data-testid=\"admin-requested-tier-" + id + "\">Minta " + escapeHtml(u.requested_position) + "</span>" +
                "<small>Sekarang: " + escapeHtml(u.role) + "</small>" +
                "<div class=\"approval-actions\"><button type=\"button\" data-action=\"approve\" data-id=\"" + id + "\" data-role=\"" + escapeHtml(u.requested_position) + "\" data-testid=\"admin-approve-btn-" + id + "\">Setujui</button>" +
                "<button type=\"button\" data-action=\"reject\" data-id=\"" + id + "\" data-testid=\"admin-reject-btn-" + id + "\">Tolak</button></div></div>";
        }).join("") : "<p class=\"form-subtitle\" data-testid=\"admin-empty-state\">Tidak ada pengajuan baru.</p>";

        const allMembersCard = $("allMembersCard");
        if (allMembersCard) allMembersCard.style.display = "";
        const membersHeading = $("membersHeading");
        if (membersHeading) membersHeading.textContent = "Semua Anggota Terdaftar (" + data.users.length + ")";
        $("adminMembers").innerHTML = data.users.length ? data.users.map((u) => {
            const id = escapeHtml(u.user_id);
            const displayName = u.name && String(u.name).trim() ? u.name : "Nama belum diisi";
            return "<div class=\"approval-row\" data-testid=\"admin-member-row-" + id + "\"><div><strong>" + escapeHtml(displayName) + "</strong><small>" + escapeHtml(u.email || "-") + "</small></div>" +
                "<span class=\"tier-badge " + tierClass(u.role) + "\" data-testid=\"admin-member-role-" + id + "\">" + (u.role === "admin" ? "Admin" : escapeHtml(u.role)) + "</span>" +
                "<small>" + (u.created_at ? "Bergabung " + new Date(u.created_at).toLocaleDateString("id-ID") : "") + "</small>" +
                "<div class=\"approval-actions\"><select id=\"role-" + id + "\" data-testid=\"admin-role-select-" + id + "\">" + roleOptions(u.role) + "</select>" +
                "<button type=\"button\" data-action=\"set\" data-id=\"" + id + "\" data-testid=\"admin-save-role-btn-" + id + "\">Simpan</button></div></div>";
        }).join("") : "<p class=\"form-subtitle\">Belum ada akun anggota yang terdaftar.</p>";
    }

    async function handleAdminClick(event) {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const id = button.dataset.id;
        button.disabled = true;
        try {
            if (button.dataset.action === "approve") await window.DRW_AUTH.setRole(id, button.dataset.role);
            if (button.dataset.action === "reject") await window.DRW_AUTH.rejectRequest(id);
            if (button.dataset.action === "set") await window.DRW_AUTH.setRole(id, $("role-" + id).value);
            await renderAdmin();
            setMessage("adminMessage", "Perubahan disimpan.", true);
        } catch (error) {
            setMessage("adminMessage", error.status === 409 ? "Minimal harus ada satu admin." : error.message);
            button.disabled = false;
        }
    }

    async function renderAdminOrders() {
        const container = $("adminOrders");
        if (!container) return;
        container.textContent = "Memuat pesanan…";
        setMessage("ordersMessage", "");
        try {
            const client = window.DRW_SUPABASE;
            if (!client) throw new Error("Koneksi Supabase belum siap.");
            const { data, error } = await client.rpc("drw_admin_list_orders");
            if (error) throw error;
            const orders = Array.isArray(data) ? data : [];
            if (!orders.length) {
                container.innerHTML = "<p class=\"form-subtitle\">Belum ada pesanan tersimpan.</p>";
                return;
            }
            const statusOptions = [
                ["pending", "Pending"], ["confirmed", "Dikonfirmasi"],
                ["processing", "Diproses"], ["shipped", "Dikirim"],
                ["completed", "Selesai"], ["cancelled", "Dibatalkan"]
            ];
            const paymentOptions = [
                ["unpaid", "Belum dibayar"], ["paid", "Sudah dibayar"],
                ["failed", "Gagal"], ["refunded", "Dikembalikan"]
            ];
            container.innerHTML = orders.map((order) => {
                const id = escapeHtml(order.id);
                const items = Array.isArray(order.items) ? order.items : [];
                const itemText = items.map((item) =>
                    escapeHtml(item.product_name) + " × " + Number(item.quantity || 0) +
                    " — " + window.DRW_PRICE.formatRupiah(item.line_total)
                ).join("<br>");
                const statusSelect = statusOptions.map(([value, label]) =>
                    "<option value=\"" + value + "\"" + (order.status === value ? " selected" : "") + ">" + label + "</option>"
                ).join("");
                const paymentSelect = paymentOptions.map(([value, label]) =>
                    "<option value=\"" + value + "\"" + ((order.payment_status || "unpaid") === value ? " selected" : "") + ">" + label + "</option>"
                ).join("");
                return "<article class=\"order-admin-row\" data-order-id=\"" + id + "\">" +
                    "<div class=\"order-admin-summary\"><div><strong>" + escapeHtml(order.order_number) + " · " + escapeHtml(order.customer_name) + "</strong>" +
                    "<small>" + escapeHtml(order.customer_email) + " · " + escapeHtml(order.customer_phone) + "</small>" +
                    "<small>" + escapeHtml(order.shipping_address) + ", " + escapeHtml(order.shipping_city) + " " + escapeHtml(order.postal_code) + "</small></div>" +
                    "<div><strong>" + window.DRW_PRICE.formatRupiah(order.total) + "</strong><small>" + escapeHtml(order.payment_method) + " · " + escapeHtml(order.status) + "</small></div>" +
                    "<div class=\"order-admin-items\">" + itemText + "</div><small>" + new Date(order.created_at).toLocaleString("id-ID") + "</small></div>" +
                    "<div class=\"order-admin-controls\"><label>Status pesanan<select data-field=\"status\">" + statusSelect + "</select></label>" +
                    "<label>Status pembayaran<select data-field=\"payment_status\">" + paymentSelect + "</select></label>" +
                    "<label>Nomor resi<input data-field=\"tracking_number\" type=\"text\" maxlength=\"100\" value=\"" + escapeHtml(order.tracking_number || "") + "\" placeholder=\"Masukkan nomor resi\"></label>" +
                    "<label>Catatan<input data-field=\"note\" type=\"text\" maxlength=\"250\" placeholder=\"Catatan perubahan (opsional)\"></label>" +
                    "<button type=\"button\" class=\"btn-secondary order-save-btn\" data-action=\"save-order\" data-id=\"" + id + "\">Simpan perubahan</button></div>" +
                    (order.tracking_number ? "<small class=\"order-tracking-current\">Resi tersimpan: " + escapeHtml(order.tracking_number) + "</small>" : "") +
                    "</article>";
            }).join("");
        } catch (error) {
            container.textContent = "Pesanan belum dapat dimuat.";
            setMessage("ordersMessage", error.message || "Gagal memuat pesanan.");
        }
    }

    async function handleOrderAction(event) {
        const button = event.target.closest("button[data-action='save-order']");
        if (!button) return;
        const row = button.closest("[data-order-id]");
        if (!row) return;
        const read = (field) => row.querySelector("[data-field='" + field + "']")?.value || "";
        button.disabled = true;
        button.textContent = "Menyimpan…";
        try {
            const { error } = await window.DRW_SUPABASE.rpc("drw_admin_update_order", {
                p_order_id: button.dataset.id,
                p_status: read("status"),
                p_payment_status: read("payment_status"),
                p_tracking_number: read("tracking_number"),
                p_note: read("note")
            });
            if (error) throw error;
            setMessage("ordersMessage", "Perubahan pesanan berhasil disimpan.", true);
            await renderAdminOrders();
        } catch (error) {
            setMessage("ordersMessage", error.message || "Gagal menyimpan perubahan pesanan.");
            button.disabled = false;
            button.textContent = "Simpan perubahan";
        }
    }

    /* ---------------- Routing ---------------- */
    function isAdminMember(member) {
        return Boolean(member && String(member.role || "").trim().toLowerCase() === "admin");
    }

    function render() {
        if (!window.DRW_AUTH.isLoaded()) { show("loading"); return; }
        const member = window.DRW_AUTH.getCurrentUser();
        const isAdmin = isAdminMember(member);
        $("portalLogout").classList.toggle("hidden", !member);
        $("adminMenuContainer")?.classList.toggle("hidden", !isAdmin);
        $("dashboardNavLink")?.classList.toggle("hidden", !isAdmin);
        const adminPage = document.body.dataset.adminPage;
        const adminHash = window.location.hash.startsWith("#admin");
        if (!member) { show("auth"); return; }

        // Halaman Admin terpisah: setiap halaman hanya memuat fitur miliknya.
        if (adminPage) {
            if (!isAdmin) { show("auth"); return; }
            show("admin");
            if (adminPage === "anggota") renderAdmin();
            if (adminPage === "pesanan") renderAdminOrders();
            // admin-news.html dikelola oleh assets/js/news-admin.js.
            return;
        }

        // Kompatibilitas tautan lama jika ada yang membuka hash Admin dari Portal.
        if (adminHash && isAdmin) {
            show("admin");
            if (window.location.hash === "#adminMembersCard") renderAdmin();
            if (window.location.hash === "#adminOrdersCard") renderAdminOrders();
            if (window.location.hash !== "#admin") {
                window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
            }
            return;
        }

        show("dashboard");
        renderDashboard(member);
        renderMemberOrders();
    }

    const requestForm = $("requestForm");
    if (requestForm) requestForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        setMessage("requestMessage", "Mengirim…");
        try {
            await window.DRW_AUTH.requestPosition($("requestPosition").value);
            setMessage("requestMessage", "Pengajuan terkirim. Admin akan meninjau.", true);
        } catch (error) {
            setMessage("requestMessage", error.message);
        }
    });
    $("portalLogout")?.addEventListener("click", () => window.DRW_AUTH.signOut());
    const refreshMemberOrdersButton = $("refreshMemberOrders");
    if (refreshMemberOrdersButton) refreshMemberOrdersButton.addEventListener("click", renderMemberOrders);
    $("refreshAdmin")?.addEventListener("click", renderAdmin);
    const refreshOrdersButton = $("refreshOrders");
    if (refreshOrdersButton) refreshOrdersButton.addEventListener("click", renderAdminOrders);
    const adminOrdersContainer = $("adminOrders");
    if (adminOrdersContainer) adminOrdersContainer.addEventListener("click", handleOrderAction);
    $("adminQueue")?.addEventListener("click", handleAdminClick);
    $("adminMembers")?.addEventListener("click", handleAdminClick);
    window.addEventListener("drwAuthChanged", render);
    window.addEventListener("hashchange", render);
    render();
})();
