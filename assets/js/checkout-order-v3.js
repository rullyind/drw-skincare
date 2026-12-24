/* =========================================
   DRW SKINCARE - CHECKOUT
========================================= */

document.addEventListener("DOMContentLoaded", async function () {

    if (window.DRW_DYNAMIC_PRODUCTS_READY) await window.DRW_DYNAMIC_PRODUCTS_READY;
    if (window.DRW_AUTH && window.DRW_AUTH.ready) await window.DRW_AUTH.ready;

    /* =========================================
       GET CART
    ========================================== */

    let cart = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem("drwCart")
            ) || [];

    } catch (error) {

        console.error(
            "Data cart rusak:",
            error
        );

        cart = [];

    }


    /* =========================================
       FALLBACK
       Jika drwCart belum tersedia
    ========================================== */

    if (!cart.length) {

        const oldProduct =
            localStorage.getItem("drwProduct");

        if (oldProduct) {

            try {

                const product =
                    JSON.parse(oldProduct);

                cart = [product];

            } catch (error) {

                console.error(
                    "Data produk rusak:",
                    error
                );

            }

        }

    }


    // Jangan hentikan seluruh script ketika cart kosong.
    // Listener PLACE ORDER tetap harus aktif agar pengguna mendapat pesan yang jelas.
    if (!cart.length) {
        console.log("Tidak ada produk di cart. Tombol PLACE ORDER tetap diaktifkan untuk menampilkan pesan.");
    }


    /* =========================================
       FORMAT RUPIAH
    ========================================== */

    function formatRupiah(number) {

        return "Rp " +
            Number(number)
                .toLocaleString("id-ID");

    }


    /* =========================================
       CALCULATE CART
    ========================================== */

    let subtotal = 0;

    let totalQuantity = 0;


    cart.forEach(function (product) {

        const price =
            parseInt(product.price) || 0;

        const quantity =
            parseInt(product.quantity) || 1;


        subtotal +=
            price * quantity;

        totalQuantity +=
            quantity;

    });


    /* =========================================
       SHIPPING
    ========================================== */

    const shippingCost = 15000;

    const total =
        subtotal + shippingCost;


    /* =========================================
       ELEMENTS
    ========================================== */

    const productName =
        document.querySelector(
            ".checkout-product-info h3"
        );


    const productQuantity =
        document.querySelector(
            ".checkout-product-info p"
        );


    const productPrice =
        document.querySelector(
            ".checkout-product > strong"
        );


    const summaryRows =
        document.querySelectorAll(
            ".checkout-summary-row"
        );


    const totalElement =
        document.querySelector(
            ".checkout-total strong"
        );


    /* =========================================
       PRODUCT DISPLAY
    ========================================== */

    /*
       Karena desain checkout saat ini
       menampilkan satu produk utama,
       kita tampilkan produk pertama.
    */

    const firstProduct =
        cart[0];


    if (productName) {

        productName.textContent =
            firstProduct.name ||
            "DRW Skincare Product";

    }


    if (productQuantity) {

        if (cart.length === 1) {

            productQuantity.textContent =
                "Qty: " +
                (parseInt(
                    firstProduct.quantity
                ) || 1);

        } else {

            productQuantity.textContent =
                "Qty: " +
                (parseInt(
                    firstProduct.quantity
                ) || 1) +
                " • " +
                cart.length +
                " produk";

        }

    }


    /*
       Harga produk yang ditampilkan
       adalah harga total item pertama.
    */

    if (productPrice) {

        const firstPrice =
            parseInt(
                firstProduct.price
            ) || 0;

        const firstQuantity =
            parseInt(
                firstProduct.quantity
            ) || 1;


        productPrice.textContent =
            formatRupiah(
                firstPrice *
                firstQuantity
            );

    }


    /* =========================================
       SUBTOTAL
    ========================================== */

    if (summaryRows.length >= 1) {

        const subtotalElement =
            summaryRows[0]
                .querySelector("strong");


        if (subtotalElement) {

            subtotalElement.textContent =
                formatRupiah(
                    subtotal
                );

        }

    }


    /* =========================================
       SHIPPING
    ========================================== */

    if (summaryRows.length >= 2) {

        const shippingElement =
            summaryRows[1]
                .querySelector("strong");


        if (shippingElement) {

            shippingElement.textContent =
                formatRupiah(
                    shippingCost
                );

        }

    }


    /* =========================================
       TOTAL
    ========================================== */

    if (totalElement) {

        totalElement.textContent =
            formatRupiah(
                total
            );

    }


   /* =========================================
      PLACE ORDER - SUPABASE
   ========================================== */
   const placeOrderButton = document.querySelector(".place-order-btn");

   function getShippingCost() {
       const city = document.querySelector("#city")?.value || "";
       return city === "Kota Padang" ? 6000 : 10000;
   }

   function refreshShippingDisplay() {
       const shippingRow = summaryRows.length >= 2 ? summaryRows[1] : null;
       let shippingElement = shippingRow ? shippingRow.querySelector("strong") : null;
       if (shippingRow && !shippingElement) {
           shippingElement = document.createElement("strong");
           shippingRow.appendChild(shippingElement);
       }
       const shipping = getShippingCost();
       const shippingIsCod = document.querySelector('input[name="shipping-payment"]:checked')?.value === "cod";
       const shippingLabel = shippingRow ? shippingRow.querySelector("span") : null;
       if (shippingLabel) shippingLabel.textContent = shippingIsCod ? "Ongkir (dibayar ke kurir)" : "Ongkir";
       if (shippingElement) shippingElement.textContent = formatRupiah(shipping);
       if (totalElement) totalElement.textContent = formatRupiah(subtotal + (shippingIsCod ? 0 : shipping));
   }

   const citySelect = document.querySelector("#city");
   if (citySelect) citySelect.addEventListener("change", refreshShippingDisplay);
   document.querySelectorAll('input[name="shipping-payment"]').forEach((input) => {
       input.addEventListener("change", refreshShippingDisplay);
   });
   refreshShippingDisplay();

   function waitForSupabase() {
       if (window.DRW_SUPABASE) return Promise.resolve(window.DRW_SUPABASE);
       return new Promise((resolve, reject) => {
           const timeout = setTimeout(() => reject(new Error("Koneksi Supabase belum siap. Muat ulang halaman.")), 12000);
           window.addEventListener("drwSupabaseReady", () => {
               clearTimeout(timeout);
               if (window.DRW_SUPABASE) resolve(window.DRW_SUPABASE);
               else reject(new Error("Koneksi Supabase gagal dimuat."));
           }, { once: true });
       });
   }

   if (placeOrderButton) {
       placeOrderButton.addEventListener("click", async function () {
           const value = (selector) => document.querySelector(selector)?.value.trim() || "";
           const customer = {
               name: value("#customer-name"),
               email: value("#customer-email"),
               phone: value("#customer-phone"),
               address: value("#address"),
               city: value("#city"),
               shipping_payment_method: document.querySelector('input[name="shipping-payment"]:checked')?.value || "prepaid"
            };
           const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || "bank";

           const missingFields = [];
           if (!customer.name) missingFields.push("Nama lengkap");
           if (!customer.email) missingFields.push("Email");
           if (!customer.phone) missingFields.push("Nomor telepon");
           if (!customer.address) missingFields.push("Alamat lengkap");
           if (!customer.city) missingFields.push("Kota/Kabupaten");

           if (missingFields.length) {
               alert("Mohon lengkapi data berikut sebelum PLACE ORDER:\\n\\n• " + missingFields.join("\\n• "));
               const firstMissing = !customer.name ? "#customer-name" :
                   !customer.email ? "#customer-email" :
                   !customer.phone ? "#customer-phone" :
                   !customer.address ? "#address" : "#city";
               document.querySelector(firstMissing)?.focus();
               return;
           }
           if (!Array.isArray(cart) || !cart.length) {
               alert("Keranjang belanja kosong. Silakan pilih produk terlebih dahulu.");
               return;
           }

           placeOrderButton.disabled = true;
           placeOrderButton.setAttribute("aria-busy", "true");
           const originalText = placeOrderButton.innerText;
           placeOrderButton.innerText = "MEMPROSES PESANAN...";

           try {
               const supabase = await waitForSupabase();
               const items = cart.map((product) => ({
                   id: String(product.id || ""),
                   name: String(product.name || "Produk DRW Skincare"),
                   category: String(product.category || ""),
                   image: String(product.image || ""),
                   quantity: Math.max(1, parseInt(product.quantity || product.qty, 10) || 1)
               }));

               const { data, error } = await supabase.rpc("drw_create_order", {
                   p_customer: customer,
                   p_items: items,
                   p_payment_method: paymentMethod
               });
               if (error) throw error;
               if (!data || !data.order_number) throw new Error("Pesanan belum mendapatkan nomor order.");

               const orderData = {
                   orderNumber: data.order_number,
                   customer,
                   products: cart,
                   subtotal: Number(data.subtotal),
                   shipping: Number(data.shipping_cost),
                   total: Number(data.total),
                   paymentMethod,
                   paymentMethodLabel: ({
                       bank: "Transfer Bank",
                       cod: "Bayar di Tempat (COD)",
                       ewallet: "E-Wallet"
                   }[paymentMethod] || paymentMethod) +
                   (customer.shipping_payment_method === "cod" ? " • Ongkir dibayar di tempat (COD)" : " • Ongkir dibayar bersama pesanan"),
                   shippingPaymentMethod: customer.shipping_payment_method,
                   status: data.status,
                   createdAt: new Date().toISOString()
               };
               localStorage.setItem("drwOrder", JSON.stringify(orderData));
               localStorage.setItem("drwOrderNumber", data.order_number);
               localStorage.removeItem("drwCart");
               localStorage.removeItem("drwProduct");

               alert("Pesanan berhasil disimpan!\n\nNomor Pesanan: " + data.order_number +
                   "\nTotal: " + formatRupiah(data.total) +
                   "\n\nTerima kasih telah berbelanja di DRW Skincare.");
               window.location.href = "order-success.html";
           } catch (error) {
               console.error("Gagal membuat pesanan:", error);
               alert("Pesanan belum berhasil disimpan. Keranjang Anda tetap aman.\n\n" +
                   (error.message || "Terjadi kesalahan. Silakan coba kembali."));
               placeOrderButton.disabled = false;
               placeOrderButton.removeAttribute("aria-busy");
               placeOrderButton.innerText = originalText || "PLACE ORDER";
           }
       });
   }

}); // tutup DOMContentLoaded
