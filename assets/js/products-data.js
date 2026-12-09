
/* =========================================================
   RARA DRW SKINCARE
   PRODUCTS-DATA.JS
   SISTEM DATA CARA PAKAI & MANFAAT PER PRODUK
   =========================================================
   DIPAKAI OLEH:
   - products.html
   - product-detail.html
   - cart.html
   - checkout.html

   FITUR:
   - Data setiap produk terpisah berdasarkan ID
   - Cara pakai berbeda untuk setiap produk
   - Manfaat berbeda untuk setiap produk
   - Badge produk tetap dipertahankan
   - Harga dan data produk tetap dipertahankan
   ========================================================= */


/* =====================================================
   FOLDER FOTO
===================================================== */

const IMAGE_FOLDER = "assets/images/products/";

const PLACEHOLDER =
    IMAGE_FOLDER + "product-placeholder.png";


/* =====================================================
   DATA PRODUK
===================================================== */

const PRODUCTS = [

    {
        id: "3-in-1-exfoliating-gel-100-ml",
        name: "3 in 1 Exfoliating Gel 100 ml",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "3 in 1 Exfoliating Gel 100 ml 2.webp",
        price: 130000,
        badge: "Best Seller",
        rating: 4.9,
        reviews: 191,
    },

    {
        id: "acne-cream-3",
        name: "Acne Cream 3",
        category: "Cream Malam",
        image: IMAGE_FOLDER + "Acne Cream 3.webp",
        price: 100000,
        rating: 4.7,
        reviews: 92
    },

    {
        id: "bamboo-charcoal-soap-premium",
        name: "Bamboo Charcoal Soap Premium",
        category: "Body Care",
        image: IMAGE_FOLDER + "Bamboo Charcoal Soap Premium.webp",
        price: 55000,
        rating: 4.8,
        reviews: 89,
    },

    {
        id: "bb-cream-air-cushion-shade-ivory",
        name: "BB Cream Air Cushion Shade Ivory",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "BB Cream Air Cushion Shade Ivory TO.webp",
        price: 125000,
        rating: 4.9,
        reviews: 394,
    },

    {
        id: "brightening-cream",
        name: "Brightening Cream",
        category: "Cream Malam",
        image: IMAGE_FOLDER + "Brightening Cream.webp",
        price: 100000,
        rating: 4.8,
        reviews: 184,
    },

    {
        id: "brightening-peel-off-mask-with-charcoal-60-ml",
        name: "Brightening Peel Off Mask with Charcoal 60 ml",
        category: "Masker",
        image: IMAGE_FOLDER + "Brightening Peel Off Mask with Charcoal 60 ml.webp",
        price: 110000,
        rating: 4.9,
        reviews: 351,
    },

    {
        id: "cleansing-milk-with-green-tea-110-ml",
        name: "Cleansing Milk With Green Tea 110 ml",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Milk Cleanser 110 ml.webp",
        price: 80000,
        rating: 4.7,
        reviews: 123,
    },

    {
        id: "cleansing-milk-with-green-tea-63-ml",
        name: "Cleansing Milk With Green Tea 63 ml",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Milk Cleanser 60 ml.webp",
        price: 60000,
        rating: 4.7,
        reviews: 98,
    },

    {
        id: "skinlush-compact-powder-natural-bulat",
        name: "Skinlush Compact Powder Natural Bulat",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "bedak padat bulat.jpg",
        price: 100000,
        rating: 4.8,
        reviews: 350,
            },

      {
        id: "skinlush-compact-powder-natural-petak",
        name: "Skinlush Compact Powder Natural Petak",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "bedak padat petak.jpg",
        price: 100000,
        rating: 4.8,
        reviews: 350,
    
    },

    {
        id: "day-acne-cream-1",
        name: "Day Acne Cream 1",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Day Cream Acne 1.webp",
        price: 100000,
        rating: 4.9,
        reviews: 1451,
        badge: "Best Seller"
    },

    {
        id: "day-acne-cream-2",
        name: "Day Acne Cream 2",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Day Cream Acne 2.webp",
        price: 100000,
        rating: 4.8,
        reviews: 123,
    },

    {
        id: "day-pink-cream",
        name: "Day Pink Cream",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Day Cream Pink.webp",
        price: 100000,
        rating: 4.7,
        reviews: 98,
    },

    {
        id: "day-white-cream",
        name: "Day White Cream",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Day Cream White 2.2.png",
        price: 100000,
        rating: 4.8,
        reviews: 1247,
    },

    {
        id: "flawless-bb-cushion",
        name: "Flawless BB Cushion",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Flawless BB Cushion.webp",
        price: 65000,
        rating: 4.9,
        reviews: 814,
    },

    {
        id: "exfoliating-apple-gel",
        name: "Exfoliating Apple Gel",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Peeling Gel Apel.webp",
        price: 100000,
        rating: 4.7,
        reviews: 67,
    },

    {
        id: "exfoliating-strawberry-gel",
        name: "Exfoliating Strawberry Gel",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Peeling Gel Strawberry.webp",
        price: 100000,
        rating: 4.7,
        reviews: 54,
    },

    {
        id: "paket-radiant-acne-repair",
        name: "Paket Radiant Acne Repair",
        category: "Paket Perawatan",
        image: IMAGE_FOLDER + "Paket Radiant Acne Repair.gif",
        price: 270000,
        rating: 4.9,
        reviews: 1647,
    },

    {
        id: "paket-radiant-bright-ultimate",
        name: "Paket Radiant Bright Ultimate",
        category: "Paket Perawatan",
        image: IMAGE_FOLDER + "Paket RBU Kulit Kering 2.webp",
        price: 270000,
        rating: 4.9,
        reviews: 2194,
    },

    {
        id: "paket-radiant-glow-platinum",
        name: "Paket Radiant Glow Platinum",
        category: "Paket Perawatan",
        image: IMAGE_FOLDER + "Paket Radiant Glow Platinum.jpg",
        price: 275000,
        rating: 4.9,
        reviews: 2957,
    },

    {
        id: "silky-soft-face-powder-beige",
        name: "Silky Soft Face Powder Beige",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Silky Soft Powder Beige.webp",
        price: 100000,
        rating: 4.7,
        reviews: 715,
    },

    {
        id: "silky-soft-face-powder-natural",
        name: "Silky Soft Face Powder Natural",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Silky Soft Powder Natural.webp",
        price: 100000,
        rating: 4.8,
        reviews: 914,
    },

    {
        id: "silky-soft-face-powder-ivory",
        name: "Silky Soft Face Powder Ivory",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Silky Soft Powder Ivory Rara Drw Skincare 2.jpg",
        price: 100000,
        badge: "Bedak Tabur",
        rating: 4.8,
        reviews: 1331,
    },


    {
        id: "sunscreen-glowing",
        name: "Sunscreen Glowing",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Sunscreen Glowing 2026.jpg",
        price: 100000,
        badge: "Best Seller",
        rating: 4.9,
        reviews: 4519,
    },

    {
        id: "sunscreen-for-oily-and-acne-new",
        name: "Sunscreen For Oily And Acne",
        category: "Cream Siang",
        image: IMAGE_FOLDER + "Sunscreen Oily & Acne.webp",
        price: 105000,
        badge: "Best Seller",
        rating: 4.9,
        reviews: 7141,
    },

    /* =================================================
       FACIAL WASH
    ================================================= */

    {
        id: "facial-wash-for-normal-skin-110-ml",
        name: "Facial Wash For Normal Skin 110 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash for Normal Skin Rara Drw Skincare.webp",
        price: 100000,
        badge: "Best Seller",
        rating: 4.9,
        reviews: 7141,
    },

    {
        id: "facial-wash-for-normal-skin-63-ml",
        name: "Facial Wash For Normal Skin 63 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash Normal Skin 60 ml.webp",
        price: 80000,
        badge: "Drw Skincare",
        rating: 4.9,
        reviews: 5147,
    },

    {
        id: "facial-wash-oily-acne-110-ml",
        name: "Facial Wash Oily Acne 110 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash Oily & Acne 110 ml TO.webp",
        price: 105000,
        badge: "Best Seller",
        rating: 4.9,
        reviews: 9146,
    },

    {
        id: "facial-wash-oily-acne-63-ml",
        name: "Facial Wash Oily Acne 63 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash Oily & Acne 63 ml.webp",
        price: 85000,
        badge: "Drw Skincare",
        rating: 4.9,
        reviews: 5540,

    },

    {
        id: "facial-wash-pink-brightening-110-ml",
        name: "Facial Wash Pink Brightening 110 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash Brightening Pink 110 ml.webp",
        price: 100000,
        badge: "Kulit Sensitif",
        rating: 4.8,
        reviews: 3589,

    },

    {
        id: "facial-wash-pink-brightening-63-ml",
        name: "Facial Wash Pink Brightening 63 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "Facial Wash Brightening Pink 63 ml.webp",
        price: 80000,
        badge: "Kulit Sensitif",
        rating: 4.8,
        reviews: 1491,

    },

    {
        id: "facial-wash-tea-tree-oil-110-ml",
        name: "Facial Wash Tea Tree Oil 110 ml",
        category: "Facial Wash",
        image: IMAGE_FOLDER + "facial wash tea tree oil 100 ml new.webp",
        price: 100000,
        badge: "Kulit Kombinasi",
        rating: 4.9,
        reviews: 6952,

    },

    /* =================================================
       PRODUK LAIN
    ================================================= */

    {
        id: "beauty-dna-salmon-spray",
        name: "Beauty DNA Salmon Spray",
        category: "Spray",
        image: IMAGE_FOLDER + "Beauty DNA Salmond.webp",
        price: 90000,
        badge: "Spray Wajah",
        rating: 4.8,
        reviews: 814,
    },

    {
        id: "breast-cream",
        name: "Breast Cream",
        category: "Body Care",
        image: IMAGE_FOLDER + "Breast Cream.webp",
        price: 100000,
        badge: "Payudara",
        rating: 4.7,
        reviews: 510,
    },

    {
        id: "daily-ceramoist-hydra-gel",
        name: "Daily Ceramoist Hydra Gel",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Daily Ceramoist Hydra Gel.png",
        price: 120000,
        badge: "Pelembab & Nutrisi",
        rating: 4.8,
        reviews: 1922,
    },

    {
        id: "day-body-foundation-premium",
        name: "Day Body Foundation Premium",
        category: "Body Care",
        image: IMAGE_FOLDER + "Day Body Foundation Premium Rara Drw Skincare.webp",
        price: 80000,
        badge: "Hand Body",
        rating: 4.7,
        reviews: 2163,
    },

    {
        id: "day-body-lotion-premium-110-ml",
        name: "Day Body Lotion Premium 110 ml",
        category: "Body Care",
        image: IMAGE_FOLDER + "day body lotion Premium Rara Drw Skincare.webp",
        price: 80000,
        badge: "Hand Body",
        rating: 4.7,
        reviews: 4134,
    },

    {
        id: "dna-salmon-extra-marine-collagen-and-hyaluronic-acid-30-ml",
        name: "DNA Salmon Extra Marine Collagen and Hyaluronic Acid 30 ml",
        category: "Serum",
        image: IMAGE_FOLDER + "Dna Salmon Extra Marine Collagen and Hyaluronic Acid 30ml.png",
        price: 155000,
        badge: "Serum",
        rating: 4.9,
        reviews: 695,

    },

    {
        id: "drw-kapsul-gemuk-badan-isi-60",
        name: "DRW Kapsul Gemuk Badan Isi 60",
        category: "Supplement",
        image: IMAGE_FOLDER + "Drw Kapsul Gemuk Badan Rara Drw Skincare.webp",
        price: 225000,
        badge: "Suplemen",
        rating: 4.7,
        reviews: 496,

    },

    {
        id: "drw-slimming-capsule-isi-60",
        name: "DRW Slimming Capsule Isi 60",
        category: "Supplement",
        image: IMAGE_FOLDER + "DRW Slimming Capsule Rara Drw Skincare.webp",
        price: 225000,
        badge: "Suplemen",
        rating: 4.8,
        reviews: 4734,

    },

    {
        id: "face-mist-centella-asiatica",
        name: "Face Mist Centella Asiatica",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "face mist centella asiatica.webp",
        price: 75000,
        badge: "Spray",
        rating: 4.7,
        reviews: 892,

    },

    {
        id: "body-firming-cream",
        name: "Body Firming Cream",
        category: "Body Care",
        image: IMAGE_FOLDER + "Body Firming Green.jpg",
        price: 100000,
        badge: "Program Diet",
        rating: 4.7,
        reviews: 2034,

    },

    {
        id: "green-tea-face-mask-premium",
        name: "Green Tea Face Mask Premium",
        category: "Masker",
        image: IMAGE_FOLDER + "Masker Green Tea.jpg",
        price: 75000,
        badge: "Masker",
        rating: 4.7,
        reviews: 934,

    },

    {
        id: "hair-tonic-normal-220-ml",
        name: "Hair Tonic Normal 220 ml",
        category: "Hair Care",
        image: IMAGE_FOLDER + "Hair Tonic Normal.jpeg",
        price: 120000,
        badge: "Perawatan Rambut",
        rating: 4.7,
        reviews: 411,

    },

    {
        id: "hb-dosting-75-gram",
        name: "HB Dosting 75 Gram",
        category: "Body Care",
        image: IMAGE_FOLDER + "hb dosting Rara Drw skincare 2.png",
        price: 120000,
        badge: "Handbody",
        rating: 4.8,
        reviews: 834,

    },

    {
        id: "kojic-acid-milk-soap",
        name: "Kojic Acid Milk Soap",
        category: "Body Care",
        image: IMAGE_FOLDER + "Kojic Acid Milk.png",
        price: 80000,
        badge: "Sabun Mandi",
        rating: 4.8,
        reviews: 3934,

    },

    {
        id: "lipgloss-beauty-pink",
        name: "Lipgloss Beauty Pink Vit E",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Lipgloss Beauty Pink.jpg",
        price: 110000,
        badge: "Lip Tahan Lama",
        rating: 4.8,
        reviews: 2534,

    },

    {
        id: "lipgloss-beauty-gold-vit-e",
        name: "Lipgloss Beauty Gold Vit E",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "Lipgloss Beauty Gold.jpg",
        price: 110000,
        badge: "Lip Tahan Lama",
        rating: 4.8,
        reviews: 2334,

    },

    {
        id: "lipscare",
        name: "Lipscare",
        category: "Make up & Riasan",
        image: IMAGE_FOLDER + "lipscare.png",
        price: 135000,
        badge: "Best Seller Lipstik",
        rating: 4.9,
        reviews: 5634,

    },

    {
        id: "luminous-brightening-vitamin-c-plus-collagen-serum",
        name: "Luminous Brightening Vitamin C Plus Collagen Serum",
        category: "Serum",
        image: IMAGE_FOLDER + "Serum Luminous.jpg",
        price: 120000,
        badge: "Serum",
        rating: 4.8,
        reviews: 434,

    },

    {
        id: "radiant-glow-platinum",
        name: "Radiant Glow Platinum",
        category: "Cream Malam",
        image: IMAGE_FOLDER + "Radiant Glow Platinum.gif",
        price: 115000,
        badge: "Cream Malam",
        rating: 4.9,
        reviews: 516,
    },

    {
        id: "serum-aha-bha",
        name: "Serum AHA BHA",
        category: "Serum",
        image: IMAGE_FOLDER + "Serum AHA BHA.png",
        price: 110000,
        badge: "Serum",
        rating: 4.9,
        reviews: 5114,

    },

    {
        id: "serum-brightening-with-vit-c-e",
        name: "Serum Brightening With Vit C E",
        category: "Serum",
        image: IMAGE_FOLDER + "Serum Brightening Vit CE.jpg",
        price: 100000,
        badge: "Serum",
        rating: 4.8,
        reviews: 3334,

    },

    {
        id: "serum-for-acne-skin",
        name: "Serum For Acne Skin",
        category: "Serum",
        image: IMAGE_FOLDER + "Serum for Acne Skin.jpg",
        price: 113000,
        badge: "Serum",
        rating: 4.8,
        reviews: 6334,
    },

    {
        id: "serum-retinol",
        name: "Serum Retinol",
        category: "Serum",
        image: IMAGE_FOLDER + "serum retinol 3.jpg",
        price: 105000,
        badge: "Serum",
        rating: 4.8,
        reviews: 434,
    },

    {
        id: "snail-cream-anti-aging",
        name: "Snail Cream Anti Aging",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Snail Cream Anti Aging.jpg",
        price: 120000,
        badge: "Anti Aging",
        rating: 4.9,
        reviews: 6334,
    },

    {
        id: "bloome-micellar-water-100-ml",
        name: "Bloome Micellar Water 100 ml",
        category: "Perawatan Wajah",
        image: IMAGE_FOLDER + "Bloome Micellar Water.jpg",
        price: 90000,
        badge: "Cleansing",
        rating: 4.8,
        reviews: 1934,
    },

    {
        id: "stretchmark-cream-with-olive-oil",
        name: "Stretchmark Cream With Olive Oil",
        category: "Body Care",
        image: IMAGE_FOLDER + "streatchmark.jpg",
        price: 130000,
        badge: "Perawatan Badan",
        rating: 4.7,
        reviews: 318,
    },

    {
        id: "sulfur-soap-plus-milk",
        name: "Sulfur Soap Plus Milk",
        category: "Body Care",
        image: IMAGE_FOLDER + "Sulfur Soap Plus Milk.png",
        price: 80000,
        badge: "Sabun Mandi",
        rating: 4.8,
        reviews: 4933,
    },

    {
        id: "toner-honey-premium-110-ml-new",
        name: "Toner Honey Premium 110 ml",
        category: "Toner",
        image: IMAGE_FOLDER + "Toner Honey 110 ml 2.jpg",
        price: 90000,
        badge: "Toner",
        rating: 4.9,
        reviews: 5934,
    },

    {
        id: "toner-honey-premium-63-ml",
        name: "Toner Honey Premium 63 ml",
        category: "Toner",
        image: IMAGE_FOLDER + "Toner Honey 63 ml.jpg",
        price: 70000,
                badge: "Toner",
        rating: 4.9,
        reviews: 2137,

    },

    {
        id: "toner-lime-premium-110-ml",
        name: "Toner Lime Premium 110 ml",
        category: "Toner",
        image: IMAGE_FOLDER + "Toner Lime 110 ml.jpeg",
        price: 90000,
                badge: "Toner",
        rating: 4.9,
        reviews: 6234,

    },

    {
        id: "toner-lime-premium-63-ml",
        name: "Toner Lime Premium 63 ml",
        category: "Toner",
        image: IMAGE_FOLDER + "Toner Lime Premium 63 ml .png",
        price: 70000,
                badge: "Toner",
        rating: 4.9,
        reviews: 2934,

    },

];


/* =====================================================
   DATA CARA PAKAI & MANFAAT PER PRODUK
   =====================================================
   PENTING:
   - Gunakan ID produk yang sama persis dengan PRODUCTS.
   - Setiap produk dapat memiliki caraPakai dan manfaat sendiri.
   - Isi dengan informasi resmi dari kemasan/panduan produk.
   - Produk yang belum diisi akan menampilkan keterangan kosong.
===================================================== */

const PRODUCT_DETAILS = {

"facial-wash-oily-acne-110-ml": {
    caraPakai: [
        "Langkah penggunaan pertama.",
        "Langkah penggunaan kedua.",
        "Langkah penggunaan ketiga.",
        "Bilas wajah hingga bersih."
    ],

    manfaat: [
        "Manfaat pertama sesuai informasi resmi produk.",
        "Manfaat kedua sesuai informasi resmi produk.",
        "Manfaat ketiga sesuai informasi resmi produk."
    ]
},

    "3-in-1-exfoliating-gel-100-ml": {
        caraPakai: [
            "Ambil secukupnya exfoliating gel",
            "Keluarkan gel secukupnya ke ujung jari",
            "Oleskan ke wajah",
            "Ratakan ke seluruh wajah hindari area mata dan bibir",
            "Pijat dengan lembut",
            "Gosok perlahan dengan gerakan memutar selama beberapa menit",
            "Sel-sel kulit mati akan terlihat seperti daki yang terangkat",
            "Bilas dengan air bersih",
            "Setelah selesai memijat, bilas wajah dengan air hingga bersih, lalu keringkan"
        ],
         manfaat: [
        "Membantu mengangkat sel kulit mati.",
        "Membantu mencerahkan kulit yang kusam.",
        "Membantu menghidrasi dan melembapkan kulit.",
        "Membantu Mengecilkan Pori - Pori.",
        "Kandungan Yuzu Water, Niacinamide, DNA Salmon, AHA BHA PHA-nya bekerja secara maksimal untuk angkat daki dan menutrisi kulitmu!",
        "Siapkah tampil lebih berani dan percaya diri dengan kulit idamanmu?"
    ],
"description":[
    "Exfoliating Gel 3-in-1 DRW Skincare adalah gel exfoliasi yang diformulasikan khusus untuk membantu mengangkat sel kulit mati, mencerahkan kulit, dan menghidrasi kulit.",
    "Dengan kandungan bahan aktif seperti AHA, BHA, dan PHA, gel ini bekerja secara efektif untuk membersihkan pori-pori, mengurangi tampilan noda hitam, dan memberikan efek cerah yang alami.",
    "Cocok untuk semua jenis kulit, terutama bagi mereka yang ingin mendapatkan kulit yang lebih halus dan sehat."
],

},

"acne-cream-3": {
    caraPakai: [
        "Gunakan setelah membersihkan wajah di malam hari.",
 "Aplikasikan tipis-tipis secara merata di area wajah yang berjerawat.",
 "Biarkan meresap semalaman ( Maksimal 8 Jam )  lalu bilas di pagi hari dengan Facial Wash Oily & Acne.",
 "Gunakan secara rutin untuk hasil yang maksimal",
        
    ],

    manfaat: [
        "Mengobati & Mengeringkan Jerawat.",
"Mengandung bahan aktif yang membantu mengempiskan jerawat, mengeringkan jerawat meradang, dan mempercepat proses penyembuhan.",
"Mengontrol Produksi Minyak Berlebih",
"Membantu menyeimbangkan sebum agar pori-pori tidak tersumbat, mengurangi risiko jerawat baru muncul.",
"Memudarkan Bekas Jerawat",
"Dapat membantu mencerahkan bekas jerawat dan menyamarkan noda hitam akibat hiperpigmentasi.",
"Mengecilkan Pori-Pori & Meratakan Tekstur Kulit",
"Mengurangi tampilan pori-pori besar dan membantu kulit menjadi lebih halus serta bebas dari bruntusan.",
"Mengurangi Kemerahan & Peradangan.",
"Mengandung zat anti-inflamasi yang menenangkan kulit dan mengurangi kemerahan akibat jerawat.",
"Menjaga Kelembapan Kulit .",
"Meskipun fokusnya mengatasi jerawat, tetap mengandung bahan yang menjaga kulit tidak kering dan tetap lembap.",
 ],

},

"bamboo-charcoal-soap-premium" : {
caraPakai: [
    "Basahi wajah terlebih dahulu menggunakan air bersih",
    "Basahi sabun, lalu gosok perlahan hingga menghasilkan busa",
    "Usapkan busa sabun secara merata ke seluruh wajah",
    "Pijat lembut dengan gerakan memutar, hindari area mata",
    "Bilas wajah hingga bersih menggunakan air",
    "Keringkan wajah dengan handuk bersih secara perlahan",
    "Lanjutkan dengan rangkaian skincare DRW sesuai kebutuhan kulit",

],

manfaat: [
"detoksifikasi kulit dan membantu mengangkat sel kulit mati",
"Membersihkan kotoran, minyak berlebih dan membuat kulit tampak segar",
"Membuat kulit menjadi lembut, kencang dan mengecilkan pori-pori", 
"Membersihkan kotoran, minyak berlebih dan membuat kulit tampak segar",
"Membuat kulit menjadi lembut, kencang dan mengecilkan pori-pori",
"menghilangkan alergi pada kulit.",
"Melembutkan kulit.",
"Sifat anti-radang yang terkandung pada charcoal membuatnya menjadi obat untuk membantu menyembuhkan jerawat."
],
},


"bb-cream-air-cushion-shade-ivory" : {
caraPakai: [
    "Gunakan setelah membersihkan wajah dan menggunakan pelembap.",
    "Ambil sedikit BB Cream dengan spons atau jari.",
    "Oleskan secara merata ke seluruh wajah, mulai dari dahi, pipi, hidung, dan dagu.",
    "Ratakan dengan gerakan memutar atau menepuk-nepuk hingga merata.",
    "Pastikan tidak ada garis atau bekas yang terlihat.",
    "Gunakan sesuai kebutuhan untuk hasil yang diinginkan."
],  

manfaat: [
    "Memberikan coverage ringan hingga sedang untuk menyamarkan noda dan ketidaksempurnaan kulit.",
    "Melembapkan kulit dan memberikan efek glowing.",
    "Menutupi area yang tidak rata, noda dan bekas sun spot dengan baik, terlihat rata sempurna",
    "Melembabkan kulit sehingga nyaman dan tidak kaku",     
    "Menutrisi kulit",
    "Melindungi kulit dari pengaruh sinar matahari - SPF 50",
    "Tahan Lama ( hingga 8 jam ), sweat proof, kontrol kilap berlebih",
    "Shade yang natural dan cocok untuk kulit wanita asia",
    "Tidak berat dan terasa ringan di kulit" ],
},

"brightening-cream" : {
    caraPakai: [
        "Gunakan setelah membersihkan wajah di malam hari.", 
        "Bersihkan wajah terlebih dahulu menggunakan Facial Wash DRW Skincare.",
        "Jika Menggunakan Toner Semprotkan atau Oleskan dulu ",
        "Jika Menggunakan Serum, aplikasikan terlebih dahulu Serum Setelah Pakai Toner dan tunggu hingga meresap.",
        "Jika tidak Pakai Toner dan Serum, Setelah Cuci Wajah dengan Facial Wash Langsung saja Oleskan Cream Malam Radiant Glow Booster DRW Skincare secara tipis dan merata pada wajah, hindari area mata dan bibir.",
        "Gunakan setiap malam secara rutin di malam hari untuk hasil yang optimal",
    ],
"manfaat": [
    "Anti inflamasi & menenangkan kulit",
    "Komponen seperti Allantoin serta zat anti peradangan lainnya membantu meredakan iritasi dan kemerahan serta mempercepat pemulihan kulit",
    "Melembapkan kulit",
    "Brightening cream malam biasanya juga mengandung bahan pelembap agar kulit tetap kelembapannya selama malam hari — yang penting untuk mendukung proses regenerasi kulit.",
    "Mencerahkan kulit",
    "Beberapa cream malam mengandung bahan aktif pencerah kulit, seperti vitamin C, niacinamide, atau ekstrak tanaman tertentu. Bahan-bahan ini dapat membantu mengurangi hiperpigmentasi dan memberikan efek cerah pada kulit.",
    "Meningkatkan produksi kolagen",
    "Beberapa cream malam mengandung bahan yang merangsang produksi kolagen, yang penting untuk menjaga elastisitas kulit dan mencegah tanda-tanda penuaan.41",
    "Regenerasi / perbaikan kulit saat tidur",
    "Karena cream malam dipakai di waktu tidur, memberi waktu bagi bahan aktif bekerja memperbaiki sel-sel kulit yang rusak akibat paparan sehari-hari",   
],
"description":[
    "Brightening Cream Malam DRW Skincare adalah krim malam yang diformulasikan khusus untuk membantu mencerahkan kulit wajah, mengurangi noda hitam, dan memberikan kelembapan yang optimal saat tidur.",
    "Dengan kandungan bahan aktif seperti Niacinamide, Vitamin C, dan ekstrak tanaman alami, krim ini bekerja secara efektif untuk meratakan warna kulit, mengurangi hiperpigmentasi, dan memberikan efek cerah yang alami.",
    "Cocok untuk semua jenis kulit, terutama bagi mereka yang ingin mendapatkan kulit yang lebih cerah dan sehat."
],

},

"brightening-peel-off-mask-with-charcoal-60-ml" : {
    caraPakai: [
        "Bersihkan wajah terlebih dahulu menggunakan Facial Wash DRW Skincare.",
        "Aplikasikan masker secara merata",
        "Oleskan masker secara merata ke seluruh wajah, hindari area sensitif seperti mata dan bibir.",
        "Diamkan hingga masker mengering",
        "Tunggu sekitar 15–20 menit atau hingga masker benar-benar kering. Jangan biarkan terlalu lama karena dapat menyebabkan iritasi.",
        "Kelupas masker dengan lembut",
        "Mulai dari bagian bawah wajah, kelupas masker secara perlahan ke arah atas. Hindari menarik masker dengan kasar untuk mencegah iritasi.",
        "Bilas sisa masker",
        "Jika masih ada sisa masker yang menempel, bilas wajah dengan air dingin untuk menutup pori-pori dan menyegarkan kulit.",
    ],

    "manfaat": [
        "Membantu mengangkat sel kulit mati.",
        "Membantu mencerahkan kulit yang kusam.",
        "Membantu menghidrasi dan melembapkan kulit.",
        "Membantu Mengecilkan Pori - Pori.",
    ],

    "description":[ 
    "Segarkan kulit wajahmu dengan Brightening Peel Off Mask yang baru", 
"Diperkaya dengan Charcoal, Vitamin E, dan Aloe Vera, mask ini bekerja secara mendalam untuk membersihkan kulit, mengangkat sel kulit mati, dan memberikan efek cerah yang alami",
"Cocok untuk semua jenis kulit, hasilnya kulit lebih bersih, segar, dan cerah! "
    ],

},
"Skinlush-cleansing-milk-with-green-tea-110-ml" : {
    caraPakai: [
        "Tuangkan secukupnya ke kapas",
        "Usapkan ke seluruh wajah dan leher dengan gerakan memutar",
        "Bersihkan hingga bersih, ulangi jika perlu",
        "Gunakan secara rutin untuk hasil yang optimal"
    ],
    manfaat: [
        "Mengangkat kotoran dan sisa make-up.",
        "Melembapkan dan menghidrasi kulit.",
        "Membantu menenangkan kulit yang iritasi."
    ],
    description: [
        "Cleansing Milk with Green Tea 110 ml",
        "Diperkaya dengan Green Tea Extract, mask ini bekerja secara lembut untuk membersihkan kulit tanpa mengganggu barier alami."
    ],
},

"Skinlush-cleansing-milk-with-green-tea-63-ml" : {
    caraPakai: [
        "Tuangkan secukupnya ke kapas",
        "Usapkan ke seluruh wajah dan leher dengan gerakan memutar",
        "Bersihkan hingga bersih, ulangi jika perlu",
        "Gunakan secara rutin untuk hasil yang optimal"
    ],
    manfaat: [
        "Mengangkat kotoran dan sisa make-up.",
        "Melembapkan dan menghidrasi kulit.",
        "Membantu menenangkan kulit yang iritasi."
    ],
    description: [
        "Cleansing Milk with Green Tea 63 ml",
        "Diperkaya dengan Green Tea Extract, mask ini bekerja secara lembut untuk membersihkan kulit tanpa mengganggu barier alami."
    ],

},

"skinlush-compact-powder-natural-bulat" : {
    caraPakai: [
        "Gunakan setelah membersihkan wajah dan menggunakan pelembap.",
        "Ambil sedikit compact powder dengan spons atau kuas.",
        "Oleskan secara merata ke seluruh wajah, mulai dari dahi, pipi, hidung, dan dagu.",
        "Ratakan dengan gerakan memutar atau menepuk-nepuk hingga merata.",
    ],
    manfaat: [
        "Menyamarkan pori-pori.",
        "Menghaluskan tekstur kulit.",
        "Memberikan efek tabur yang alami",
    ],
    "description": [
        "KEMASAN BULAT Bedak Padat ini diperuntukkan untuk memberikan hasil akhir yang halus dan natural pada kulit wajah.",
        "Diperkaya dengan bahan alami, powder ini memberikan tabur yang alami dan membuat kulit terlihat lebih halus",
        "Bedak ini disarankan untuk jenis kulit normal atau kering",
    ],
},

"skinlush-compact-powder-natural-petak" : {
    caraPakai: [
        "Gunakan setelah membersihkan wajah dan menggunakan pelembap.",
        "Ambil sedikit compact powder dengan spons atau kuas.",
        "Oleskan secara merata ke seluruh wajah, mulai dari dahi, pipi, hidung, dan dagu.",
        "Ratakan dengan gerakan memutar atau menepuk-nepuk hingga merata.",
    ],
    manfaat: [
        "Menyamarkan pori-pori.",
        "Menghaluskan tekstur kulit.",
        "Memberikan efek tabur yang alami.",
    ],
    "description": [
        "KEMASAN PETAK Bedak Padat ini diperuntukkan untuk memberikan hasil akhir yang halus dan natural pada kulit wajah.",
        "Diperkaya dengan bahan alami, powder ini memberikan tabur yang alami dan membuat kulit terlihat lebih halus",
        "Bedak ini disarankan untuk jenis kulit normal atau kering",
    ],
},
"day-acne-cream-1" : {
    caraPakai: [
        "Gunakan setelah mencuci wajah di pagi hari.", 
        "Oleskan Day Cream secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas.",
        "Ratakan hingga menyatu dengan warna kulit.",
        "Gunakan kembali setiap 2–3 jam, terutama jika banyak beraktivitas di luar ruangan, berkeringat, atau setelah mencuci wajah."
    ],

    manfaat: [
        "Memberikan perlindungan terhadap sinar UV dan polusi.",
        "Membantu mengontrol produksi minyak berlebih pada kulit.",
        "Membantu mencegah timbulnya jerawat baru.",
        "Membantu menjaga kelembapan kulit sepanjang hari.",
        "Memberikan efek ringan dan nyaman di kulit.",
        "Membantu mencerahkan kulit secara bertahap dengan penggunaan rutin."
    ],

    "description": [
        "Day Acne Cream 1 DRW Skincare adalah krim siang yang diformulasikan khusus untuk kulit berjerawat dan berminyak.",
        "Dengan kandungan bahan aktif seperti SPF, niacinamide, dan ekstrak tanaman alami, krim ini bekerja untuk melindungi kulit dari sinar UV, mengontrol minyak berlebih, dan mencegah timbulnya jerawat baru.",
        "Cocok untuk digunakan setiap hari sebagai bagian dari rutinitas perawatan kulit",
        "Cream Siang ini khusus untuk jenis kulit berminyak dan sedikit berjerawat,"
        ],
    },

"day-acne-cream-2" : {
    caraPakai: [
        "Gunakan setelah mencuci wajah di pagi hari.", 
        "Oleskan Day Cream secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas.",
        "Ratakan hingga menyatu dengan warna kulit.",
        "Gunakan kembali setiap 2–3 jam, terutama jika banyak beraktivitas di luar ruangan, berkeringat, atau setelah mencuci wajah."
    ],

    manfaat: [
        "Memberikan perlindungan terhadap sinar UV dan polusi.",
        "Membantu mengontrol produksi minyak berlebih pada kulit.",
        "Membantu mencegah timbulnya jerawat baru.",
        "Membantu menjaga kelembapan kulit sepanjang hari.",
        "Memberikan efek ringan dan nyaman di kulit.",
        "Membantu mencerahkan kulit secara bertahap dengan penggunaan rutin."
    ],

    "description": [
        "Day Acne Cream 2 DRW Skincare adalah krim siang yang diformulasikan khusus untuk kulit berjerawat dan berminyak.",
        "Dengan kandungan bahan aktif seperti SPF, niacinamide, dan ekstrak tanaman alami, krim ini bekerja untuk melindungi kulit dari sinar UV, mengontrol minyak berlebih, dan mencegah timbulnya jerawat baru.",
        "Cocok untuk digunakan setiap hari sebagai bagian dari rutinitas perawatan kulit",
        "Cream Siang ini khusus untuk jenis kulit berminyak dan sedikit berjerawat,"
        ],
    },

"day-pink-cream" : {
    caraPakai: [
        "Gunakan setelah mencuci wajah di pagi hari.", 
        "Oleskan Day Cream secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas.",
        "Ratakan hingga menyatu dengan warna kulit.",
        "Gunakan kembali setiap 2–3 jam, terutama jika banyak beraktivitas di luar ruangan, berkeringat, atau setelah mencuci wajah."
    ],
    manfaat: [
        "Memberikan perlindungan terhadap sinar UV dan polusi.",
        "Membantu mengontrol produksi minyak berlebih pada kulit.",
        "Membantu mencegah timbulnya jerawat baru.",
        "Membantu menjaga kelembapan kulit sepanjang hari.",
        "Memberikan efek ringan dan nyaman di kulit.",
        "Membantu mencerahkan kulit secara bertahap dengan penggunaan rutin."
    ],
    description: [
        "Day Cream Pink DRW Skincare adalah krim siang yang diformulasikan khusus untuk kulit berminyak dan sedikit berjerawat.",
        "Dengan kandungan bahan aktif seperti SPF, niacinamide, dan ekstrak tanaman alami, krim ini bekerja untuk melindungi kulit dari sinar UV, mengontrol minyak berlebih, dan mencegah timbulnya jerawat baru.",
        "Cocok untuk digunakan setiap hari sebagai bagian dari rutinitas perawatan kulit",
        "Cream Siang ini khusus untuk jenis kulit berminyak dan sedikit berjerawat,"
        ],

    },
"day-white-cream" : {
    caraPakai: [
        "Gunakan setelah mencuci wajah di pagi hari.", 
        "Oleskan Day Cream secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas.",
        "Ratakan hingga menyatu dengan warna kulit.",
        "Gunakan kembali setiap 2–3 jam, terutama jika banyak beraktivitas di luar ruangan, berkeringat, atau setelah mencuci wajah.",
    ],
    manfaat: [
        "Memberikan perlindungan terhadap sinar UV dan polusi.",
        "Membantu mengontrol produksi minyak berlebih pada kulit.",
        "Membantu mencegah timbulnya jerawat baru.",
        "Membantu menjaga kelembapan kulit sepanjang hari.",
        "Memberikan efek ringan dan nyaman di kulit.",
        "Membantu mencerahkan kulit secara bertahap dengan penggunaan rutin.",
    ],
    description: [
        "Krim Siang dengan Hasil Cerah, Natural, dan Siap Beraktivitas",
        "Day Cream White DRW Skincare merupakan krim siang yang diformulasikan untuk membantu menjaga kelembapan kulit sekaligus memberikan tampilan wajah yang lebih cerah, halus, dan segar. Memiliki foundation berwarna putih (tone-up) yang membantu meratakan tampilan warna kulit sehingga wajah tampak lebih bersih, cerah, dan siap digunakan sebagai dasar makeup.",
        "Teksturnya lembut, mudah diratakan, tidak terasa berat, serta nyaman digunakan untuk aktivitas sehari-hari. Cocok digunakan sebagai bagian dari rutinitas perawatan kulit di pagi hari.",
        "Cocok Digunakan Untuk",
        "Kulit normal.",
        "Kulit normal cenderung kering.",
        "Pengguna yang menginginkan tampilan wajah lebih cerah dan glowing.",
        "Pengguna yang menyukai hasil akhir tone-up dengan foundation berwarna putih.",
    ],

},

"flawless-bb-cushion" : {
"caraPakai": [
    "Bersihkan wajah terlebih dahulu.",
    "Gunakan rangkaian skincare dan sunscreen DRW Skincare.",
    "Tekan puff secara perlahan pada cushion hingga produk menempel secukupnya.",
    "Tepuk-tepuk lembut ke seluruh wajah mulai dari bagian tengah ke arah luar.",
    "Tambahkan lapisan tipis pada area yang membutuhkan coverage lebih tinggi.",
    "Gunakan kembali saat touch-up agar makeup tetap segar sepanjang hari.",
    ],
"manfaat": [
    "Memberikan coverage ringan hingga sedang untuk menyamarkan noda dan ketidaksempurnaan kulit.",
    "Melembapkan kulit dan memberikan efek glowing.",
    "Membantu meratakan warna kulit wajah.",
 "Menyamarkan noda hitam, bekas jerawat, dan kemerahan",
    "Memberikan hasil makeup yang halus (flawless finish).",
    "Membuat wajah tampak lebih cerah secara natural.",
    "Tekstur ringan, nyaman dipakai sepanjang hari.",
    "Membantu mengontrol tampilan wajah agar tidak mudah kusam.",
    "Mudah diaplikasikan dan menyatu dengan kulit.",
    "Praktis untuk touch-up kapan saja.",
    "Cocok digunakan untuk aktivitas sehari-hari maupun acara formal.",
],
},

"exfoliating-apple-gel" : {
    caraPakai: [
        "Bersihkan wajah terlebih dahulu menggunakan Facial Wash DRW Skincare.",
        "Ambil secukupnya exfoliating gel dengan ujung jari.",
        "Oleskan gel secara merata ke seluruh wajah, hindari area mata dan bibir.",
        "Pijat dengan lembut menggunakan gerakan memutar selama beberapa menit.",
        "Bilas wajah dengan air bersih hingga bersih.",
    ],
    manfaat: [
        "Mengangkat sel kulit mati secara lembut.",
        "Membantu meratakan tekstur kulit dan mengurangi tampilan pori-pori.",
        "Memberikan efek glowing dan membuat wajah tampak lebih segar.",
        "Meningkatkan serapan produk perawatan berikutnya.",
    ],
"description": [
    "Exfoliating Apple Gel DRW Skincare adalah gel exfoliasi yang diformulasikan khusus untuk membantu mengangkat sel kulit mati, meratakan tekstur kulit, dan memberikan efek glowing.",
    "Dengan kandungan bahan aktif seperti AHA, BHA, dan ekstrak apel, gel ini bekerja secara efektif untuk membersihkan pori-pori, mengurangi tampilan noda hitam, dan memberikan efek cerah yang alami.",
    "Cocok untuk semua jenis kulit, terutama bagi mereka yang ingin mendapatkan kulit yang lebih halus dan sehat."
],
},

"exfoliating-strawberry-gel" : {
    caraPakai: [
        "Bersihkan wajah terlebih dahulu menggunakan Facial Wash DRW Skincare.",
        "Ambil secukupnya exfoliating gel dengan ujung jari.", 
        "Oleskan gel secara merata ke seluruh wajah, hindari area mata dan bibir.",
        "Pijat dengan lembut menggunakan gerakan memutar selama beberapa menit.",
        "Bilas wajah dengan air bersih hingga bersih.",
    ],
    manfaat: [
        "Mengangkat sel kulit mati secara lembut.",
        "Membantu meratakan tekstur kulit dan mengurangi tampilan pori-pori.",
        "Memberikan efek glowing dan membuat wajah tampak lebih segar.",
        "Meningkatkan serapan produk perawatan berikutnya.",
    ],
"description": [
    "Exfoliating Strawberry Gel DRW Skincare adalah gel exfoliasi yang diformulasikan khusus untuk membantu mengangkat sel kulit mati, meratakan tekstur kulit, dan memberikan efek glowing.",
    "Dengan kandungan bahan aktif seperti AHA, BHA, dan ekstrak stroberi, gel ini bekerja secara efektif untuk membersihkan pori-pori, mengurangi tampilan noda hitam, dan memberikan efek cerah yang alami.",
    "Cocok untuk semua jenis kulit, terutama bagi mereka yang ingin mendapatkan kulit yang lebih halus dan sehat."
],
},

"paket-radiant-acne-repair" : {
    caraPakai: [
"Pada Pagi Hari Cuci wajah menggunakan Facial Wash Oily & Acne",
"Keringkan wajah dengan handuk bersih",
"Oleskan Sunscreen Oily & Acne secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas di luar ruangan",
],
    caraPakai : [
"Pada Malam Hari",
"Bersihkan wajah menggunakan Facial Wash Oily & Acne",
"Keringkan wajah hingga bersih",
"Oleskan Cream Malam Radiant Acne Repair secara tipis dan merata pada wajah, hindari area mata dan bibir",
],

"manfaat": [
    "Membantu mengontrol produksi minyak berlebih pada kulit.",
    "Membantu mencegah timbulnya jerawat baru.",
    "Membantu merawat kulit yang berjerawat dan beruntusan.",
    "Membantu membersihkan wajah dari minyak, debu, dan sisa kotoran.",
    "Membantu menjaga kulit tetap bersih dan segar.",
    "Membantu mengurangi tampilan minyak berlebih pada wajah.",
    "Membantu menjaga kelembapan kulit agar tetap nyaman.",
    "Membantu membuat kulit tampak lebih halus dan terawat.",
    "Membantu menjaga kulit dari paparan sinar matahari dengan penggunaan sunscreen pada pagi hari.",
    "Cocok digunakan sebagai perawatan harian untuk kulit berminyak dan rentan berjerawat.",
],
"description": [
    "Paket Radiant Acne Repair DRW Skincare adalah rangkaian perawatan kulit yang dirancang khusus untuk membantu mengontrol minyak berlebih, mencegah jerawat, dan merawat kulit yang rentan berjerawat.",
    "Dengan kombinasi produk seperti Facial Wash Oily & Acne, Cream Malam Radiant Acne Repair, dan Sunscreen Oily & Acne, paket ini bekerja secara efektif untuk membersihkan kulit, menjaga kelembapan, dan memberikan perlindungan dari sinar UV.",
    "Cocok untuk digunakan setiap hari sebagai bagian dari rutinitas perawatan kulit bagi mereka yang memiliki kulit berminyak dan rentan berjerawat.",
],
},

"paket-radiant-bright-ultimate" : {
caraPakai: [
"Pada Pagi hari Cuci wajah menggunakan Facial Wash Oily Acne",
"Keringkan wajah dengan handuk bersih",
"Oleskan Sunscreen Oily Acne secara merata pada wajah dan leher",
"Gunakan kembali sunscreen bila beraktivitas di luar ruangan dalam waktu lama",
"yaitu dengan Cara Mengulang Mengoleskan Lagi Sunscreen ke Wajah setiap 2 Jam atau 3 Jam Sekalli",

"Pada Malam Hari Cuci Wajah dengan menggunakan Facial Wash Oily Acne",
"Kemudian Keringkan wajah",
"Jika Wajah sudah kering, Oleskan Cream Malam Radiant Bright Ultimate secara tipis dan merata pada wajah",
"Disarankan mengoleskan Cream Malam Setipis Mungkin, sangat tidak dianjurkan mengoleskan Cream Malam dengan tebal pada Wajah.",
],

"manfaat": [
    "Membantu Mencerahkan Wajah yang Kusam dan Gelap",
    "Membantu Meratakan Warna kulit",
    "Membantu menjaga kelembapan kulit sehingga terasa lebih lembut.",
    "Membantu mengurangi produksi minyak berlebih pada kulit berminyak.",
    "Membantu menjaga kulit tetap bersih dari debu, minyak, dan sisa makeup.",
    "Membantu melindungi kulit dari paparan sinar UVA & UVB yang dapat memicu munculnya flek baru",
    "Menjadikan kulit tampak lebih sehat, bersih,  Putihj dan Cerah alami."
],

"description": [
    "Solusi Perawatan wajah untuk Wajah Kusam dan berminyak",
    "Paket Radiant Bright Ultimate DRW Skincare merupakan rangkaian perawatan harian yang diformulasikan untuk membantu mencerahkan Wajah yang Sulit Cerah, warna kulit tidak merata, dan kulit terlihat selalu kusam. Dengan penggunaan secara rutin dan disertai perlindungan dari sinar matahari, kulit tampak lebih cerah, halus, dan sehat.",
   "Paket Ini Cocok Digunakan Untuk :",
    "Mencerahkan Wajah Kusam.",
    "Menghilangkan Bekas jerawat",
    "Menghilangkan Flek Ringan",
    "Meratakan Warna kulit.",
    "Melindungi Kulit dari Sinar UV .",
    "Melembutkan dan Menjaga Kulit wajah tidak kusam lagi",
],
},


"cleansing-milk-with-green-tea-110-ml": {
    "caraPakai": [
        "Tuangkan secukupnya ke kapas",
        "Oles secara merata pada wajah dan Usapkan ke seluruh wajah dan leher dengan gerakan memutar",
"usap dan pijat halus wajah menggunakan jari tangan (bisa dengan gerakan seperti massage wajah).",
"bersihkan dengan kapas, usap dengan lembut (tidak boleh digosok terlalu keras).",
"Gunakan secara rutin untuk hasil yang optimal"
    ],

    "manfaat": [
        "Mengangkat kotoran dan sisa make-up.",
        "Melembapkan dan menghidrasi kulit.",
        "Membantu menenangkan kulit yang iritasi.",
        "Membersihkan pori-pori wajah.",
        "Membantu mengatasi kulit yang kering sehingga mutlak digunakan pada kulit kering dan pada usia tua.",
    ],

    "description": [
        "Cleansing Milk with Green Tea 110 ml",
        "Diperkaya dengan Green Tea Extract, mask ini bekerja secara lembut untuk membersihkan kulit tanpa mengganggu barier alami.",
    ],
},

"cleansing-milk-with-green-tea-63-ml": {
    "caraPakai": [
        "Tuangkan secukupnya ke kapas",
        "Oles secara merata pada wajah dan Usapkan ke seluruh wajah dan leher dengan gerakan memutar",
"usap dan pijat halus wajah menggunakan jari tangan (bisa dengan gerakan seperti massage wajah).",
"bersihkan dengan kapas, usap dengan lembut (tidak boleh digosok terlalu keras).",
"Gunakan secara rutin untuk hasil yang optimal"
    ],
    
"manfaat": [
        "Mengangkat kotoran dan sisa make-up.",
        "Melembapkan dan menghidrasi kulit.",
        "Membantu menenangkan kulit yang iritasi.",
        "Membersihkan pori-pori wajah.",
        "Membantu mengatasi kulit yang kering sehingga mutlak digunakan pada kulit kering dan pada usia tua.",
],    
},

"paket-radiant-glow-platinum": {
        "caraPakai": [
    "Pada Pagi Hari",
"Cuci wajah menggunakan Facial Wash Oily & Acne 110 ml.",
"Keringkan wajah dengan handuk bersih.",
"Aplikasikan Sunscreen Oily & Acne secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas di luar ruangan.",
"Gunakan kembali sunscreen setiap 2–3 jam bila banyak berkeringat atau beraktivitas di bawah sinar matahari.",

"Pada Malam Hari",
"Bersihkan wajah menggunakan Facial Wash Oily & Acne 110 ml.",
"Keringkan wajah.",
"Oleskan Cream Malam Radiant Glow Booster secara tipis dan merata pada wajah, terutama pada area flek hitam.",
"Gunakan secara rutin setiap malam untuk hasil yang optimal.",
    ],
"manfaat": [
    "Membantu menyamarkan flek hitam membandel secara bertahap.",
    "Membantu mencerahkan dan meratakan warna kulit.",
    "Membantu menjaga kelembapan kulit tanpa terasa berminyak.",
    "Membantu mengurangi minyak berlebih pada wajah.",
    "Membantu menjaga kulit tetap bersih dari kotoran dan sisa makeup.",
    "Membantu melindungi kulit dari paparan sinar UV yang dapat memperparah flek.",
    "Membantu menjaga kulit tetap sehat, halus, dan tampak lebih bercahaya.",
],

"description": [
    "Paket Radiant Glow Booster merupakan rangkaian perawatan wajah yang diformulasikan khusus untuk membantu merawat kulit berminyak yang mengalami flek hitam membandel, bekas jerawat, serta warna kulit yang tidak merata",
    "Dengan pemakaian rutin, paket ini membantu menjaga kulit tetap bersih, terlindungi dari sinar UV, serta tampak lebih cerah dan sehat.",
],
},

"silky-soft-face-powder-beige": {
    "caraPakai": [
        "Pastikan wajah dalam keadaan bersih dan telah menggunakan skincare serta sunscreen.",
        "Gunakan setelah foundation, BB cream, cushion, atau langsung di atas kulit wajah untuk tampilan natural.",
        "Ambil bedak secukupnya menggunakan puff atau kuas.",
        "Tepuk-tepuk secara lembut dan merata ke seluruh wajah, terutama area T-Zone yang mudah berminyak.",
        "Gunakan kembali saat diperlukan untuk menjaga wajah tetap segar dan bebas kilap.",
    ],

    "manfaat": [
        "Membantu mengontrol minyak berlebih pada wajah.",
        "Memberikan hasil akhir yang halus dan lembut.",
        "Menyamarkan tampilan pori-pori dan garis halus.",
        "Membantu mengunci makeup agar lebih tahan lama.",
        "Memberikan tampilan wajah yang natural dan tidak cakey.",
        "Tekstur ringan sehingga nyaman digunakan sepanjang hari.",
        "Cocok digunakan untuk aktivitas sehari-hari maupun acara spesial"
    ],

"description": [
    "Bedak Tabur Halus untuk Hasil Makeup Natural dan Tahan Lama",
    "Silky Soft Face Powder Beige DRW Skincare adalah bedak tabur premium dengan tekstur sangat lembut (silky) yang memberikan hasil akhir halus, natural, dan ringan di wajah. Shade Beige cocok digunakan untuk kulit sawo matang hingga kuning langsat, sehingga membuat tampilan wajah terlihat lebih cerah tanpa memberikan efek putih berlebihan.",
    "Formula bedak ini membantu menyerap minyak berlebih, menyamarkan tampilan pori-pori, serta membuat riasan lebih tahan lama. Nyaman digunakan setiap hari, baik dengan maupun tanpa makeup.",
    ],
},

"silky-soft-face-powder-natural": {
    "caraPakai": [
        "Pastikan wajah dalam keadaan bersih dan telah menggunakan skincare serta sunscreen.",
        "Gunakan setelah foundation, BB cream, cushion, atau langsung di atas kulit wajah untuk tampilan natural.",
        "Ambil bedak secukupnya menggunakan puff atau kuas.",
        "Tepuk-tepuk secara lembut dan merata ke seluruh wajah, terutama area T-Zone yang mudah berminyak.",
        "Gunakan kembali saat diperlukan untuk menjaga wajah tetap segar dan bebas kilap.",
    ],
    "manfaat": [
        "Membantu mengontrol minyak berlebih pada wajah.",
        "Memberikan hasil akhir yang halus dan lembut.",
        "Menyamarkan tampilan pori-pori dan garis halus.",
        "Membantu mengunci makeup agar lebih tahan lama.",
        "Memberikan tampilan wajah yang natural dan tidak cakey.",
        "Tekstur ringan sehingga nyaman digunakan sepanjang hari.",
        "Cocok digunakan untuk aktivitas sehari-hari maupun acara spesial",
    ],

"description": [
    "Bedak Tabur Halus untuk Hasil Makeup Natural dan Tahan Lama",
    "Silky Soft Face Powder Natural DRW Skincare adalah bedak tabur premium dengan tekstur sangat lembut (silky) yang memberikan hasil akhir halus, natural, dan ringan di wajah. Shade Natural cocok digunakan untuk kulit sawo matang hingga kuning langsat, sehingga membuat tampilan wajah terlihat lebih cerah tanpa memberikan efek putih berlebihan.",
    "Formula bedak ini membantu menyerap minyak berlebih, menyamarkan tampilan pori-pori, serta membuat riasan lebih tahan lama. Nyaman digunakan setiap hari, baik dengan maupun tanpa makeup.",
    ],
},

"silky-soft-face-powder-ivory": {
    description: [
"Bedak Tabur Halus untuk Hasil Makeup Natural dan Tahan Lama",
"Silky Soft Face Powder Ivory DRW Skincare adalah bedak tabur premium dengan tekstur sangat lembut (silky) yang memberikan hasil akhir halus, natural, dan ringan di wajah. Shade Beige cocok digunakan untuk kulit kuning langsat cerah, sehingga membuat tampilan wajah terlihat lebih cerah, Glowing Alami dan Halus",
"Formula bedak ini membantu menyerap minyak berlebih, menyamarkan tampilan pori-pori, serta membuat riasan lebih tahan lama. Nyaman digunakan setiap hari, baik dengan maupun tanpa makeup",
    ],

    caraPakai: [
"Pastikan wajah dalam keadaan bersih dan telah menggunakan skincare serta sunscreen.",
"Gunakan setelah foundation, BB cream, cushion, atau langsung di atas kulit wajah untuk tampilan natural.",
"Ambil bedak secukupnya menggunakan puff atau kuas.",
"Tepuk-tepuk secara lembut dan merata ke seluruh wajah, terutama area T-Zone yang mudah berminyak.",
"Gunakan kembali saat diperlukan untuk menjaga wajah tetap segar dan bebas kilap",
"Perbedaan Warna Silky Soft Face Powder DRW Skincare",
"Pilih shade yang paling sesuai dengan warna kulit Anda agar hasil makeup terlihat lebih natural, halus, dan menyatu dengan kulit.",
 "Natural",
"Kulit putih hingga putih cerah",
"Memberikan tampilan wajah yang cerah alami, fresh, dan tidak berlebihan. Cocok untuk kulit terang agar warna tetap menyatu.",
"Beige",
"Kulit kuning langsat hingga sawo matang",
"Memberikan hasil natural, hangat, dan merata. Sangat cocok untuk warna kulit orang Indonesia karena membuat wajah tampak segar tanpa terlihat abu-abu atau terlalu putih.",
"Ivory",
"Kulit kuning langsat cerah hingga light medium",
"Memberikan efek wajah lebih cerah, glowing alami, dan halus. Cocok bagi yang ingin tampilan sedikit lebih bright namun tetap natural",
    ],


    manfaat: [
"Membantu mengontrol minyak berlebih pada wajah.",
"Memberikan hasil akhir yang halus dan lembut.",
"Menyamarkan tampilan pori-pori dan garis halus.",
"Membantu mengunci makeup agar lebih tahan lama.",
"Memberikan tampilan wajah yang natural dan tidak cakey.",
"Tekstur ringan sehingga nyaman digunakan sepanjang hari.",
"Cocok digunakan untuk aktivitas sehari-hari maupun acara spesial",
],
},

"sunscreen-glowing": {
    "caraPakai": [
        "Pastikan wajah dalam keadaan bersih dan telah menggunakan skincare serta sunscreen.",
        "Aplikasikan sunscreen secara merata ke seluruh wajah dan leher.",
        "Gunakan kembali saat diperlukan untuk menjaga kulit tetap terlindung dari sinar UV.",
    ],
    "manfaat": [
        "Melindungi kulit dari dampak negatif sinar UV.",
        "Memberikan efek glowing, putih alami pada wajah.",
        "Mencegah penuaan dini dan munculnya tanda-tanda penuaan.",
        "Mengurangi risiko kanker kulit.",
        "Membantu menjaga kelembapan kulit.",
        "Memberikan hasil akhir yang halus dan lembut.",
    ],
    "description": [
        "Sunscreen Glowing DRW Skincare adalah sunscreen premium yang memberikan perlindungan maksimal terhadap sinar UV sambil memberikan hasil akhir yang halus dan lembut di wajah.",
        "Formula sunscreen ini mengandung bahan-bahan berkualitas tinggi yang membantu melindungi kulit dari radiasi UV, serta memberikan efek glow yang alami.",
        "Nyaman digunakan setiap hari, baik sebagai bagian dari rutinitas perawatan kecantikan maupun sebagai perlindungan tambahan saat beraktivitas di luar ruangan."
    ],
},

"sunscreen-for-oily-and-acne-new": {
    caraPakai: [
        "Oleskan Sunscreen secara merata pada wajah dan leher sekitar 15–20 menit sebelum beraktivitas.",
"Ratakan hingga menyatu dengan warna kulit.",
"Gunakan kembali setiap 2–3 jam, terutama jika banyak beraktivitas di luar ruangan, berkeringat, atau setelah mencuci wajah.",
],

manfaat: [
    "Membantu melindungi kulit dari paparan sinar UVA dan UVB",
    "Cocok digunakan untuk kulit berminyak dan berjerawat.",
    "Tekstur ringan dan mudah menyerap sehingga nyaman digunakan setiap hari.",
    "Membantu menjaga kulit tetap terasa segar saat beraktivitas.",
    "Tidak membuat wajah terasa lengket atau berat.",
    "Membantu menjaga tampilan kulit tetap halus dan terawat",
    "Dapat digunakan sebagai dasar sebelum menggunakan makeup.",
    "Cocok digunakan untuk aktivitas di dalam maupun di luar ruangan.",
],

description: [
 "Perlindungan Harian untuk Kulit Berminyak dan Berjerawat",
"Sunscreen Oily Acne DRW Skincare diformulasikan khusus untuk membantu melindungi kulit berminyak dan berjerawat dari paparan sinar UVA dan UVB. Memiliki tekstur ringan, nyaman digunakan, tidak terasa lengket, serta mudah meresap sehingga cocok digunakan setiap hari",
"Sunscreen ini membantu menjaga kenyamanan kulit saat beraktivitas di luar ruangan sekaligus memberikan hasil akhir yang lebih halus dan segar tanpa membuat wajah terasa berat",
],
},

"facial-wash-for-normal-skin-110-ml": {
    caraPakai:[
        "Basahi wajah dengan air bersih.",
        "Tuangkan Facial Wash DRW Skincare secukupnya ke telapak tangan.",
        "Busakan dengan sedikit air.",
        "Pijat lembut ke seluruh wajah dengan gerakan memutar selama 30–60 detik.",
        "Bilas hingga bersih menggunakan air.",
        "Keringkan wajah dengan handuk bersih secara perlahan.",
        "Lanjutkan dengan Toner Premium, Serum DRW Skincare, dan rangkaian Produk Drw Skincare lainnya sesuai kebutuhan anda",
],

    manfaat: [
"Membantu membersihkan debu, kotoran, dan sisa makeup dari permukaan kulit.",
"Membantu mengangkat minyak berlebih tanpa membuat kulit terasa kering.",
"Membantu menjaga kebersihan kulit sehingga wajah terasa lebih segar.",
"Membantu mempertahankan kelembapan alami kulit.",
"Membantu membuat kulit terasa lebih halus dan lembut setelah mencuci wajah.",
"Membantu mempersiapkan kulit sebelum penggunaan toner, serum, dan krim wajah.",
"Cocok digunakan",
"✔ Sebagai pembersih wajah harian untuk kulit normal",
"✔ Kulit normal cenderung kering.",
"✔ Kulit yang membutuhkan pembersih wajah dengan tekstur lembut.",
"✔ Penggunaan sehari-hari, pagi dan malam.",
],

    description: [
"Pembersih Wajah Lembut untuk Kulit Normal",
"Facial Wash Normal Skin 110 ml DRW Skincare adalah pembersih wajah yang diformulasikan untuk membantu membersihkan debu, kotoran, minyak, dan sisa makeup yang menempel pada kulit tanpa membuat wajah terasa kering. Dengan tekstur lembut dan nyaman digunakan setiap hari, facial wash ini membantu menjaga kulit tetap bersih, segar, dan terasa lembut.",
"Pembersih wajah yang lembut umumnya menjadi pilihan yang sesuai untuk kulit normal agar keseimbangan kelembapan alami kulit tetap terjaga.",
],

},
 

"facial-wash-for-normal-skin-63-ml": {
        caraPakai:[
        "Basahi wajah dengan air bersih.",
        "Tuangkan Facial Wash DRW Skincare secukupnya ke telapak tangan.",
        "Busakan dengan sedikit air.",
        "Pijat lembut ke seluruh wajah dengan gerakan memutar selama 30–60 detik.",
        "Bilas hingga bersih menggunakan air.",
        "Keringkan wajah dengan handuk bersih secara perlahan.",
        "Lanjutkan dengan Toner Premium, Serum DRW Skincare, dan rangkaian Produk Drw Skincare lainnya sesuai kebutuhan anda",
],

    manfaat: [
"Membantu membersihkan debu, kotoran, dan sisa makeup dari permukaan kulit.",
"Membantu mengangkat minyak berlebih tanpa membuat kulit terasa kering.",
"Membantu menjaga kebersihan kulit sehingga wajah terasa lebih segar.",
"Membantu mempertahankan kelembapan alami kulit.",
"Membantu membuat kulit terasa lebih halus dan lembut setelah mencuci wajah.",
"Membantu mempersiapkan kulit sebelum penggunaan toner, serum, dan krim wajah.",
"Cocok digunakan",
"✔ Sebagai pembersih wajah harian untuk kulit normal",
"✔ Kulit normal cenderung kering.",
"✔ Kulit yang membutuhkan pembersih wajah dengan tekstur lembut.",
"✔ Penggunaan sehari-hari, pagi dan malam.",
],

    description: [
"Pembersih Wajah Lembut untuk Kulit Normal",
"Facial Wash Normal Skin 63 ml DRW Skincare adalah pembersih wajah yang diformulasikan untuk membantu membersihkan debu, kotoran, minyak, dan sisa makeup yang menempel pada kulit tanpa membuat wajah terasa kering. Dengan tekstur lembut dan nyaman digunakan setiap hari, facial wash ini membantu menjaga kulit tetap bersih, segar, dan terasa lembut.",
"Pembersih wajah yang lembut umumnya menjadi pilihan yang sesuai untuk kulit normal agar keseimbangan kelembapan alami kulit tetap terjaga.",
],

},

"facial-wash-oily-acne-110-ml": {
    caraPakai: [
"Basahi wajah dengan air bersih.",
"Tuangkan Facial Wash DRW Skincare secukupnya ke telapak tangan.",
"Busakan dengan sedikit air.",
"Pijat lembut ke seluruh wajah dengan gerakan memutar selama 30–60 detik.",
"Bilas hingga bersih menggunakan air.",
"Keringkan wajah dengan handuk bersih secara perlahan.",
"Lanjutkan dengan Toner Premium, Serum DRW Skincare, dan rangkaian Produk Drw Skincare lainnya sesuai kebutuhan anda",
 ],

manfaat: [
"Membantu membersihkan minyak, debu, dan kotoran yang menempel pada wajah.",
"Membantu mengangkat sisa makeup dan kotoran dari permukaan kulit.",
"Membantu menjaga kebersihan pori-pori sebagai bagian dari perawatan kulit berminyak.",
"Membantu membuat wajah terasa lebih bersih, segar, dan nyaman setelah mencuci muka.",
"Membantu mengurangi tampilan minyak berlebih pada wajah.",
"Membantu mempersiapkan kulit sebelum penggunaan toner, serum, dan krim wajah.",
"Cocok digunakan sebagai pembersih wajah untuk kulit berminyak dan berjerawat",
],

description:[
"Bersihkan Wajah, Jaga Kulit Tetap Segar Setiap Hari",
"Kulit berminyak dan berjerawat memerlukan pembersih wajah yang sesuai dengan kebutuhannya. Facial Wash Oily & Acne DRW Skincare diformulasikan untuk membantu membersihkan wajah dari minyak berlebih, debu, kotoran, dan sisa makeup yang dapat menyumbat pori-pori. Membersihkan wajah secara teratur merupakan langkah penting dalam rutinitas perawatan kulit berminyak dan berjerawat.",
"Dengan tekstur lembut dan nyaman digunakan setiap hari, Facial Wash Oily & Acne DRW Skincare membantu membuat kulit terasa bersih, segar, dan siap menerima rangkaian skincare berikutnya.",
"Cocok Digunakan Untuk",
"✔ Kulit berminyak.",
"✔ Kulit berjerawat.",
"✔ Kulit beruntusan.",
"✔ Kulit kombinasi yang cenderung berminyak.",
],

},

"facial-wash-oily-acne-63-ml": {
    caraPakai: [
"Basahi wajah dengan air bersih.",
"Tuangkan Facial Wash DRW Skincare secukupnya ke telapak tangan.",
"Busakan dengan sedikit air.",
"Pijat lembut ke seluruh wajah dengan gerakan memutar selama 30–60 detik.",
"Bilas hingga bersih menggunakan air.",
"Keringkan wajah dengan handuk bersih secara perlahan.",
"Lanjutkan dengan Toner Premium, Serum DRW Skincare, dan rangkaian Produk Drw Skincare lainnya sesuai kebutuhan anda",
 ],

manfaat: [
"Membantu membersihkan minyak, debu, dan kotoran yang menempel pada wajah.",
"Membantu mengangkat sisa makeup dan kotoran dari permukaan kulit.",
"Membantu menjaga kebersihan pori-pori sebagai bagian dari perawatan kulit berminyak.",
"Membantu membuat wajah terasa lebih bersih, segar, dan nyaman setelah mencuci muka.",
"Membantu mengurangi tampilan minyak berlebih pada wajah.",
"Membantu mempersiapkan kulit sebelum penggunaan toner, serum, dan krim wajah.",
"Cocok digunakan sebagai pembersih wajah untuk kulit berminyak dan berjerawat",
],

description:[
"Bersihkan Wajah, Jaga Kulit Tetap Segar Setiap Hari",
"Kulit berminyak dan berjerawat memerlukan pembersih wajah yang sesuai dengan kebutuhannya. Facial Wash Oily & Acne DRW Skincare diformulasikan untuk membantu membersihkan wajah dari minyak berlebih, debu, kotoran, dan sisa makeup yang dapat menyumbat pori-pori. Membersihkan wajah secara teratur merupakan langkah penting dalam rutinitas perawatan kulit berminyak dan berjerawat.",
"Dengan tekstur lembut dan nyaman digunakan setiap hari, Facial Wash Oily & Acne DRW Skincare membantu membuat kulit terasa bersih, segar, dan siap menerima rangkaian skincare berikutnya.",
"Cocok Digunakan Untuk",
"✔ Kulit berminyak.",
"✔ Kulit berjerawat.",
"✔ Kulit beruntusan.",
"✔ Kulit kombinasi yang cenderung berminyak.",
],
},

"facial-wash-pink-brightening-110-ml": {
    caraPakai: [
"Basahi wajah dengan air bersih.",
"Tuangkan Facial Wash DRW Skincare secukupnya ke telapak tangan.",
"Busakan dengan sedikit air.",
"Pijat lembut ke seluruh wajah dengan gerakan memutar selama 30–60 detik.",
"Bilas hingga bersih menggunakan air.",
"Keringkan wajah dengan handuk bersih secara perlahan.",
"Lanjutkan dengan Toner Premium, Serum DRW Skincare, dan rangkaian Produk Drw Skincare lainnya sesuai kebutuhan anda",
],

    manfaat: [
"Membantu membersihkan debu, kotoran, minyak, dan sisa makeup dari permukaan kulit.",
"Membantu membuat kulit tampak lebih cerah dan segar.",
"Membantu menjaga kelembapan alami kulit setelah mencuci wajah.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
"Membantu membersihkan pori-pori dari kotoran yang menempel.",
"Membantu mempersiapkan kulit sebelum penggunaan toner, serum, dan krim wajah.",
"Memberikan sensasi wajah bersih, nyaman, dan segar setelah digunakan.",
"Cocok digunakan sebagai pembersih wajah harian untuk semua jenis kulit, terutama kulit normal hingga kusam",
    ],

    description: [
"Wajah untuk Kulit Tampak Bersih, Cerah, dan Bercahaya",
"Facial Wash Pink Brightening 110 ml DRW Skincare merupakan pembersih wajah yang diformulasikan untuk membantu membersihkan debu, minyak, kotoran, dan sisa makeup yang menempel pada kulit. Dengan busa lembut dan tekstur yang nyaman digunakan setiap hari, facial wash ini membantu membuat kulit terasa lebih bersih, segar, dan tampak lebih cerah.",
"Diformulasikan untuk digunakan sebagai langkah awal dalam rutinitas skincare, Facial Wash Pink Brightening membantu mempersiapkan kulit agar lebih siap menerima toner, serum, dan krim wajah sehingga rangkaian perawatan dapat bekerja secara optimal.",
    ],

},

"beauty-dna-salmon-spray": {
    caraPakai:[
        "Semprotkan Beauty DNA Salmon Spray ke kulit wajah dari jarak kurang lebih 15 cm dalam kondisi mata terpejam. ",
        "Tunggu buliran spray hingga mengering",
        "lalu tepuk-tepuk dengan lembut menggunakan tangan",
        "Beauty DNA Salmon Spray DRW Skincare ini dapat digunakan sebelum atau saat akan memoles ulang makeup agar lebih tahan lama.",
    ],

    manfaat: [
"Kandungan yang terdapat dalam produk Beauty DNA Salmon Spray terdiri dari Aqua, Glycryrhiza Glabra Root Extract, Aloe Barbandensis Leaf Extract, Niacinamide, PEG-400, Glycerin, Allantoin, Methylparaben , Carbomer, , Fragrance, Castor Oil, DNA, Penhoxyethanol, Potassium Sorbate, Sodium Matabisulfate, dan Boitin.",
"Kandungan-kandungan tersebut efektif untuk mencegah paparan sinar matahari, mengontrol minyak wajah, melembapkan kulit, meregenerasi sel, mengatasi peradangan, membantu melembapkan, menyegarkan, dan mencerahkan kulit wajah. Dengan menggunakan Beauty DNA Salmon Spray secara rutin, efek yang diberikan cukup memuaskan.",
    ],

    description: [
"Bagi para pelanggan DRW Skincare, pasti sudah tidak asing lagi dengan produk kecantikan Beauty DNA Salmon Spray. Produk Beauty DNA Salmon Spray ini jadi satu-satunya produk andalan DRW Skincare karena tidak ada brand yang memproduksi barang yang sama. Keunikan inilah yang banyak menarik pelanggan untuk menggunakan produk yang satu ini. Dipercaya dapat membantu mencerahkan dan melembapkan kulit, kamu harus tahu cara pakai Beauty DNA Salmon Spray DRW Skincare yang tepat untuk dapatkan hasil yang maksimal.",
"Merawat kulit bukan hanya dari dalam saja, namun juga dari luar. Perawatan kulit dari luar bisa melalui penggunaan produk-produk skincare hingga makeup yang dapat mempercantik wajah. Salah satu produk yang efektif membantu untuk merawat kulit adalah Beauty DNA Salmon Spray. Tak hanya serum, moisturizer, maupun sunscreen, Beauty DNA Salmon Spray juga berfungsi merawat kulit dari luar yang cara pakainya lebih mudah.",
    ],
},

"breast-cream": {
    manfaat: [
"Mengencangkan payudara: Cream ini membantu mengencangkan payudara yang mengendur.",
"Membesarkan payudara: Dapat digunakan untuk memperbesar ukuran payudara yang kecil.", 
"Mencerahkan kulit sekitar payudara: Cream ini membantu mencerahkan kulit di sekitar payudara.",
"Mengangkat payudara yang kendur: Cream ini dapat membantu mengangkat payudara yang terlalu rendah.", 
"Membantu menjaga elastisitas kulit: Cream ini berfungsi untuk menjaga elastisitas kulit di sekitar payudara.",
    ],

    caraPakai: [
"Penggunaan Breast Cream DRW Skincare sangatlah sederhana.",
"Cukup ambil krim secukupnya, kemudian oleskan secara merata di sekitar payudara.",
"Pijat payudara dengan Breast Cream DRW Skincare dari arah luar ke dalam.",
"Produk ini baik digunakan pada pagi dan sore hari setelah mandi.",
    ],

    description: [
"Ingin punya payudara sehat dan kencang? Pakai Breast Cream DRW Skincare untuk atasi masalah payudaramu! Ketahui apa saja manfaat, kandungan, dan cara pakai Breast Cream DRW Skincare dalam artikel berikut.",
"Breast Cream DRW Skincare merupakan produk skincare yang diformulasikan khusus untuk mengatasi masalah payudara. Seorang wanita tentunya diciptakan dengan bentuk dan keadaan payudara yang berbeda.",
"Agar payudara lebih sehat dan bernutrisi, DRW Skincare menciptakan Breast Cream DRW Skincare sebagai produk alternatif. Mengandung collagen bovine dan multivitamin, Breast Cream DRW Skincare ini memiliki banyak manfaat untuk menjaga kesehatan payudara.",
    ],
},

"daily-ceramoist-hydra-gel": {
    description: [
"Daily Ceramoist Hydra Gel DRW Skincare siap digunakan sehari-hari untuk mewujudkan kulit yang lembap dan bernutrisi. Simak panduan pemakaian lengkap dalam artikel ini untuk informasi lebih lanjut.",
"Daily Ceramoist Hydra Gel menjadi produk skincare terbaru yang dikeluarkan oleh DRW Skincare. Produk ini memiliki kandungan 7x Ceramide yang mampu memperbaiki tekstur kulit. Memiliki fungsi yang hampir sama dengan moisturizer, produk yang satu ini mampu menghidrasi kulit secara optimal.",
    ],
    manfaat:[
"Memiliki kandungan 7x Ceramide, Hyaluronic Acid, dan Niacinamide",
"Memperbaiki dan memperkuat skin barrier",
"Melembapkan kulit",
"Mencerahkan kulit",
"Menghidrasi kulit kering",
"Melindungi lapisan kulit",
"Kandungan ceramide bisa membantu kulit menyerap air dari udara",
    ],

    caraPakai: [
"Ambil gel secukupnya",
"Oleskan pada kulit wajah secara merata",
"Gunakan pada pagi dan malam hari secara rutin",
"Produk ini digunakan setelah serum",
"Bisa digunakan untuk semua jenis kulit",
"Daily Ceramoist Hydra Gel DRW Skincare ini boleh dikombinasikan dengan produk skincare lainnya. Waktu efektif penggunaan Daily Ceramoist Hydra Gel DRW Skincare ini di pagi dan malam hari. Produk ini juga aman digunakan oleh semua jenis kulit, terlebih kulit kering.",
    ],
},

"day-body-foundation-premium": {
    description: [
"Day Body Foundation Premium DRW Skincare adalah body lotion premium dengan Foundation Technology yang memberikan efek kulit tampak lebih cerah, halus, dan merata seketika setelah pemakaian. Diperkaya dengan Niacinamide, Moisturizing Agent, UV Filter, dan Foundation Pigment, lotion ini membantu melembapkan kulit sekaligus memberikan tampilan kulit yang lebih cerah dan flawless untuk aktivitas sehari-hari.",
"Teksturnya lembut, mudah diratakan, cepat meresap, dan memberikan hasil akhir yang tampak natural. Produk ini cocok digunakan saat beraktivitas, menghadiri acara, atau ketika menginginkan tampilan kulit yang lebih cerah secara instan.",
"Disarankan digunakan pada kulit yang minim atau tidak memiliki bulu halus agar hasil aplikasi terlihat lebih merata dan optimal.",
"Catatan: Karena mengandung pigmen foundation, hasil tampilan dapat berbeda pada setiap warna kulit. Untuk hasil yang lebih merata, disarankan digunakan pada kulit yang minim atau tidak memiliki bulu halus. Hindari kontak dengan pakaian sebelum produk benar-benar kering.",
    ],

    caraPakai: [
"Pastikan kulit dalam keadaan bersih dan kering.",
"Tuangkan Day Body Foundation Premium DRW Skincare secukupnya ke telapak tangan.",
"Oleskan tipis dan merata pada area tubuh yang diinginkan, seperti tangan, kaki, atau leher.",
"Tunggu beberapa saat hingga lotion menyerap dan hasil akhir tampak merata.",
"Untuk hasil terbaik, gunakan secukupnya dan biarkan produk mengering sebelum mengenakan pakaian.",
"Tips: Hindari penggunaan berlebihan agar hasil tetap terlihat natural.",
    ],

manfaat:[
 "Dengan Kandungan Foundationnya memberikan efek kulit tampak lebih cerah secara instan.",
 "Membantu menyamarkan tampilan warna kulit yang tidak merata.",
 "Membuat kulit tampak lebih halus dan mulus.",
 "Menjaga kelembapan kulit sepanjang hari.",
 "Membantu melindungi kulit dari paparan sinar UV.",
 "Memberikan hasil akhir yang tampak natural dan tidak mudah kusam.",
 "Cocok digunakan sebagai body foundation untuk aktivitas harian maupun acara khusus",
],
},

"day-body-lotion-premium-110-ml": {
    description: [
"Day Body Lotion Premium DRW Skincare adalah lotion tubuh premium yang diformulasikan untuk membantu menjaga kulit tetap cerah, lembap, halus, dan terlindungi sepanjang hari. Diperkaya dengan Niacinamide, Moisturizing Agent, dan UV Filter, lotion ini membantu merawat kulit dari kekeringan sekaligus melindungi dari paparan sinar matahari yang dapat menyebabkan kulit tampak kusam.",
"Teksturnya ringan, cepat meresap, tidak lengket, dan nyaman digunakan setiap hari. Cocok untuk pria maupun wanita serta dapat digunakan pada semua jenis kulit.",
    ],

    caraPakai: [
"Bersihkan kulit terlebih dahulu, lalu keringkan dengan handuk.",
"Tuangkan Day Body Lotion Premium DRW Skincare secukupnya ke telapak tangan.",
"Oleskan secara merata ke seluruh tubuh, terutama pada area yang sering terpapar sinar matahari seperti tangan, kaki, dan leher.",
"Pijat perlahan hingga lotion meresap sempurna.",
"Gunakan setiap pagi sebelum beraktivitas. Untuk menjaga kelembapan kulit secara optimal, dapat digunakan kembali setelah mandi atau saat kulit terasa kering",
],

    manfaat : [
"Membantu mencerahkan tampilan kulit kusam.",
"Menjaga kelembapan kulit agar tetap lembut dan kenyal.",
"Membantu melindungi kulit dari paparan sinar UV.",
"Membantu menghaluskan tekstur kulit sehingga terasa lebih lembut.",
"Membantu meratakan tampilan warna kulit.",
"Menutrisi kulit agar tampak lebih sehat dan bercahaya.",
"Formula ringan, cepat meresap, dan tidak lengket.",
"Cocok digunakan sebagai body lotion harian untuk semua jenis kulit.",
    ],

},

"dna-salmon-extra-marine-collagen-and-hyaluronic-acid-30-ml": {
    description: [
"Serum Premium untuk Kulit Tampak Lebih Kenyal, Lembap, dan Glowing",
"Serum DNA Salmon Extra Marine Collagen & Hyaluronic Acid 30 ml DRW Skincare merupakan serum premium yang diformulasikan dengan perpaduan DNA Salmon Extract, Marine Collagen, dan Hyaluronic Acid untuk membantu menjaga kelembapan kulit, meningkatkan elastisitas, serta membuat kulit tampak lebih halus, kenyal, dan bercahaya.",
"Dengan tekstur ringan, cepat meresap, dan tidak lengket, serum ini nyaman digunakan setiap pagi dan malam sebagai bagian dari rutinitas perawatan kulit. Penggunaan secara rutin membantu kulit terasa lebih lembut, tampak lebih segar, dan terawat.",
    ],

    caraPakai: [
"Cara Pakai Serum DNA Salmon Drw Skincare :",
"Serum ini hanya Boleh di gunakan pada Malam Hari",
"Setelah cuci Wajah dengan Facial wash lalu keringkan",
"Semprotkan toner atau oleskan toner (Jika ada), Jika tidak ada toner boleh langsung Oleskan Serum secara merata di wajah dan Diamkan beberapa saat",
"Kemudian Lanjutkan dengan pemakaian  Cream Malam DRW Skincare, Oleskan Cream Malam secara tipis dan merata di Seluruh wajah",
    ],

    manfaat: [
 "Membantu menjaga kelembapan kulit agar tetap terhidrasi sepanjang hari.",
 "Membantu membuat kulit terasa lebih kenyal dan elastis.",
 "Membantu menyamarkan tampilan garis halus dan tanda-tanda penuaan dini.",
 "Membantu memperbaiki tampilan tekstur kulit sehingga terasa lebih halus.",
 "Membantu membuat kulit tampak lebih cerah, sehat, dan bercahaya.",
 "Membantu menyamarkan tampilan bekas jerawat sehingga warna kulit terlihat lebih merata.",
 "Membantu menjaga skin barrier agar kulit terasa lebih sehat dan nyaman.",
 "Membantu membuat kulit terasa lebih lembut dan tampak glowing alami.",
 "Tekstur ringan, cepat meresap, dan nyaman digunakan setiap hari.",
    ],

},


"drw-kapsul-gemuk-badan-isi-60": {
    description: [
"DRW Kapsul Gemuk Badan adalah suplemen herbal yang diformulasikan untuk membantu mendukung program peningkatan berat badan bagi Anda yang memiliki tubuh kurus atau sulit menambah berat badan. Dengan kombinasi bahan-bahan herbal pilihan, produk ini membantu meningkatkan nafsu makan, mendukung kesehatan sistem pencernaan, serta membantu penyerapan nutrisi agar kebutuhan gizi tubuh terpenuhi dengan lebih baik. Untuk hasil terbaik, penggunaan suplemen ini sebaiknya disertai pola makan bergizi seimbang dan gaya hidup sehat.",
"Cocok Untuk :",
"Pria dan wanita yang memiliki berat badan di bawah ideal.",
"Orang yang memiliki nafsu makan rendah.",
"Orang yang mengalami kesulitan menaikkan berat badan meskipun sudah makan cukup.",
"Program peningkatan berat badan yang dipadukan dengan pola hidup sehat.",
    ],

    caraPakai: [
"Minum 2 kapsul, 1 kali sehari, Minum Sebelum Tidur Malam.",
"Untuk hasil yang optimal, imbangi dengan:",
"Konsumsi makanan tinggi protein dan bergizi seimbang.",
"Minum air putih yang cukup.",
"Istirahat yang cukup.",
"Berolahraga secara teratur",
    ],

    manfaat: [
 "Membantu meningkatkan nafsu makan.",
 "Membantu mendukung kesehatan saluran pencernaan.",
 "Membantu mengoptimalkan penyerapan nutrisi dari makanan.",
 "Membantu program peningkatan berat badan bila disertai pola makan bergizi dan istirahat yang cukup.",
 "Membantu menjaga stamina dan kebugaran tubuh.",
 "Terbuat dari kombinasi bahan herbal pilihan",
    ],
},

"drw-slimming-capsule-isi-60": {
    description: [
"DRW Slimming Capsule adalah suplemen herbal yang dirancang untuk mendukung program pengelolaan berat badan bila digunakan bersama pola makan bergizi seimbang dan aktivitas fisik yang teratur. Produk ini mengandung kombinasi bahan herbal seperti Green Tea, Ginger (Jahe), Chitosan, dan Ekstrak Mulberry, yang umum digunakan untuk membantu metabolisme tubuh dan mendukung program penurunan berat badan",
"Cocok Untuk :",
"Pria dan wanita yang ingin menurunkan berat badan.",
"Membantu mendukung program diet sehat.",
"Padukan dengan pola hidup aktif, seperti Berolahraga dan pola makan seimbang.",
"Penggunaan Perlu Diimbangi dengan Diet Lemak dan rendah kalori, olahraga Teratur  serta istirahat yang cukup",
    ],

    caraPakai: [
"Cara Minum Kapsul Diet Drw Skincare : ",
"Minum 2 kapsul, 3 kali sehari  untuk Orang Dewasa atau sesuai petunjuk pada kemasan Drw Skincare",
"Sebaiknya diminum 30 menit sebelum makan dengan air putih yang cukup.",
"Selama program diet, perbanyak konsumsi air putih (±2 liter per hari), konsumsi makanan bergizi seimbang, dan lakukan aktivitas fisik secara rutin untuk hasil yang lebih optimal",
    ],

manfaat: [
"Membantu mendukung program penurunan berat badan.",
"Membantu meningkatkan metabolisme tubuh.",
"Membantu mengontrol nafsu makan sebagai bagian dari program diet.",
"Membantu proses pembakaran lemak bila disertai olahraga dan pola makan sehat.",
"Membantu menjaga energi selama menjalani program diet.",
"Membantu mendukung proses pencernaan yang sehat.",
"Terbuat dari kombinasi bahan herbal pilihan",
],
},

"face-mist-centella-asiatica": {
    description: [
"Ingin kulit wajah terasa lebih segar dan riasan wajah terlihat tahan lama? Gunakan Face Mist Centella Asiatica DRW Skincare dong! Penggunaan Face Mist DRW Skincare ini akan membuat riasan wajah tampil lebih maksimal. Untuk informasi selengkapnya, bisa diulas dalam pemaparan berikut.",
"Face mist DRW Skincare adalah produk setting spray yang praktis. Diperkaya dengan kandungan bahan-bahan yang tidak berbahaya, produk ini aman digunakan semua jenis kulit. Terdapat kandungan oil control, anti penuaan, dan pelembab yang sangat dibutuhkan oleh kulit.",
    ],

    caraPakai: [
"Cara penggunaan Face Mist Centella Asiatica DRW Skincare cukup mudah. Semprotkan face mist ini dari jarak kurang dari 15 cm, tunggu hingga mengering, lalu tepuk-tepuk wajah dengan lembut agar cairannya meresap.",
    ],

    manfaat:[
"Membantu mengencangkan kulit",
"Membantu menjadikan kulit lembap",
"Membuat make up menempel lebih lama",
"Membantu mengontrol minyak wajah",
"Memberikan nutrisi ke dalam kulit wajah",
"Memberikan efek menyegarkan",
"Menenangkan kulit wajah",
"Berfungsi sebagai anti penuaan",
"Berfungsi sebagai antioksidan",
    ],
},

"body-firming-cream": {
    description: [
"Body Firming Cream DRW Skincare adalah produk skincare yang berguna untuk menghambat penumpukan lemak pada kulit. Produk ini diracik untuk mengatasi kulit kendur di beberapa bagian tubuh. Untuk mengetahui manfaat Body Firming Cream DRW Skincare selengkapnya, simak informasi di bawah ini.",
"Produk yang satu ini memiliki variasi green atau hijau yang beredar di pasaran. Sudah terdaftar di BPOM dan teruji secara klinis, Body Firming Cream DRW Skincare ampuh mengatasi segala keluhan yang terlibat dengan kulit kendur atau lemak berlebih.",
    ],
    caraPakai: [
"Oleskan Body Firming Cream DRW Skincare secukupnya ke area yang diinginkan",
"Pijat lembut area yang dioleskan Body Firming Cream DRW Skincare",
"Bisa digunakan di area lengan atas, perut, paha, pantat, dan di bawah dagu",
"Ada sensasi hangat ketika digunakan. Fungsinya, untuk mengeluarkan keringat saat beraktivitas",
    ],
    manfaat: [
"Mengencangkan kulit kendur",
"Menghambat penumpukan lemak",
"Mengurangi, melenturkan, hingga menghancurkan lemak berlebih",
"Mencegah selulit",
"Jika digunakan sebelum olahraga dapat membantu untuk pembentukan otot",
"Mengecilkan pinggul yang lebar",
"Mengecilkan perut buncit",
"Mengecilkan paha yang besar",
"Mengecilkan double chin",
"Meredakan nyeri otot",
"Menghangatkan tubuh",
"Meningkatkan pembentukan kolagen pada kulit",
    ],
},

"green-tea-face-mask-premium": {
    description:[
"Jadi salah satu produk favorit, Green Tea Mask DRW Skincare memberikan manfaat dan khasiat yang luar biasa. Manfaat serta kandungan produknya bisa diulas dalam artikel berikut ini. Melalui informasi yang dipaparkan, kamu jadi tahu keunggulan produk Green Tea Mask DRW Skincare.",
"Ada beberapa langkah dalam merawat kulit, salah satunya adalah dengan menggunakan masker wajah. DRW Skincare menciptakan masker wajah yang tidak hanya mencerahkan saja, namun juga bisa mengatasi keluhan pada kulit.",
"Masker tersebut bernama Green Tea Mask DRW Skincare. Produk masker yang satu ini banyak diminati oleh pelanggan DRW Skincare. Bahkan untuk perawatan wajah di klinik maupun rumah cantik DRW Skincare, masker ini juga digunakan untuk perawatan .",
"Green Tea Mask DRW Skincare diracik dengan formula khusus dari dauh teh hijau. Bahan alami ini digunakan untuk menghindari banyaknya kandungan bahan kimia pada masker. Sekaligus untuk memberikan hasil yang lebih optimal pada kulit.",
    ],

    caraPakai: [
"Ambil masker sebanyak satu sendok teh",
"Lalu campurkan dengan air matang secukupnya",
"Oleskan pada wajah hingga merata",
"Diamkan selama 30 menit sampai mengering",
"Bilas masker menggunakan air hingga bersih",
"Lakukan perawatan ini satu minggu sekali",
    ],

    manfaat: [
"Membantu mengatasi kulit berminyak dan berjerawat",
"Mengurangi minyak berlebih",
"Melembapkan kulit",
"Mengencangkan kulit",
"Mengatasi usia dini",
"Mengatasi kerutan dan garis halus pada kulit",
"Mengatasi kemerahan pada kulit wajah",
"Membantu meremajakan kulit",
"Vitamin E dan C-nya memiliki kemampuan untuk antioksidan",
    ],
},

"hair-tonic-normal-220-ml": {
    description: [
"Rambutmu gatal karena banyak ketombe? Jangan khawatir, ada Hair Tonic DRW Skincare yang ampuh atasi rambut berketombe",
"Hair Tonic DRW Skincare merupakan salah satu produk perawatan rambut yang hanya diformulasikan khusus untuk mengatasi permasalahan pada rambut",
    ],
    manfaat: [
"Memperkuat akar rambut",
"Merangsang pertumbuhan rambut",
"Menghilangkan kotoran pada kulit kepala dan rambut",
"Memperlancar peredaran darah",
"Melembutkan dan menghaluskan rambut",
"Membantu mengatasi ketombe berlebihan pada rambut",
"Membantu merawat kulit kepala yang berketombe",
    ],

    caraPakai: [
"Gunakan produk ini di malam hari sebelum tidur. Oleskan pada kulit kepala sambil dipijat dengan ujung jari secara lembut",
"Untuk hasil yang terbaik, Hair Tonic DRW Skincare baik digunakan dua kali sehari, di pagi dan malam hari",
"Hair Tonic DRW Skincare juga bisa digunakan saat rambut lembap usai keramas. Semprotkan Hair Tonic DRW Skincare pada rambut kemudian pijat lembut selama 5 menit",
    ],

},

"hb-dosting-75-gram": {
    description: [
"Punya kulit kusam? Atau noda gelap yang ganggu penampilan? Nah, pas banget nih! HB Dosting DRW Skincare hadir sebagai solusi yang efektif",
"HB Dosting DRW Skincare merupakan salah satu produk keluaran terbaru yang berbentuk body lotion yang berkhasiat untuk mencerahkan kulit kusam dan noda gelap.",
    ],
    caraPakai: [
"Bersihkan dan keringkan kulit sebelum pemakaian.",
"Tuangkan HB Dosting DRW Skincare secukupnya ke telapak tangan.",
"Oleskan secara merata ke seluruh tubuh atau area yang ingin dirawat.",
"Pijat lembut hingga produk meresap sempurna.",
"Gunakan secara rutin pagi dan malam hari untuk hasil yang lebih optimal. Pada pagi hari, gunakan juga tabir surya untuk membantu melindungi kulit dari paparan sinar matahari.",
    ],

    manfaat: [
 "Membantu mencerahkan tampilan kulit kusam.",
 "Membantu meratakan warna kulit.",
 "Membantu memudarkan tampilan noda hitam dan bekas pada kulit.",
 "Menjaga kelembapan kulit agar tetap lembut dan kenyal.",
 "Membantu melindungi kulit dari paparan radikal bebas dan sinar UV.",
 "Membantu menjaga elastisitas kulit sehingga tampak lebih sehat.",
 "Membantu mengurangi tampilan garis-garis halus sebagai bagian dari perawatan kulit.",
 "Membuat kulit tampak lebih glowing dengan penggunaan rutin",

    ],
},

"kojic-acid-milk-soap": {
    caraPakai: [
"Gunakan 2 kali sehari (pagi & malam) untuk hasil maksimal.",
"Basahi kulit, lalu usapkan sabun hingga berbusa dan pijat lembut.",
"Diamkan 1-2 menit agar kandungan meresap, lalu bilas dengan air bersih.",
"Gunakan pelembap setelahnya agar kulit tetap terhidrasi",
    ],

    manfaat:[
"Mencerahkan Kulit Secara Alami ",
"Kojic Acid membantu menghambat produksi melanin, sehingga kulit tampak lebih cerah dan merata.",
"Efektif untuk mengurangi hiperpigmentasi, seperti noda hitam, bekas jerawat, dan warna kulit tidak merata.",
"Melembabkan Kulit ",
"Kandungan Milk Extract berfungsi sebagai pelembap alami yang menjaga kulit tetap lembut dan kenyal.",
"Membantu Eksfoliasi Kulit ",
"Mengangkat sel kulit mati secara lembut, sehingga kulit terlihat lebih segar dan glowing.",
"Mengatasi Kulit Kusam & Kasar ",
"Membantu menghaluskan tekstur kulit dan membuatnya lebih sehat bercahaya.",
"Cocok untuk Kulit Sensitif ",
"Kandungan susu membantu menenangkan kulit, cocok untuk kulit kering atau sensitif",
    ],
},

"sulfur-soap-plus-milk":{
    description: [
"Sabun Kojic Sulfur dari DRW Skincare ",
"memiliki berbagai manfaat untuk kulit",
"terutama bagi yang memiliki masalah jerawat, minyak berlebih, dan kulit kusam",
    ],
caraPakai: [
"Basahi wajah atau tubuh, lalu usapkan sabun secara merata.",
"Diamkan selama 1-2 menit agar kandungannya meresap.",
"Bilas hingga bersih dan keringkan dengan lembut.",
"Gunakan 2 kali sehari untuk hasil maksimal.",
"Sabun ini cocok untuk kulit berminyak dan berjerawat",
],
    manfaat: [
"Mengatasi Jerawat & Bruntusan",
"Kandungan Sulfur bersifat antibakteri dan anti-inflamasi, efektif untuk meredakan jerawat dan mencegah munculnya jerawat baru.",
"Mencerahkan Kulit ",
"Kojic Acid dapat membantu memudarkan noda hitam dan bekas jerawat secara bertahap.",
"Mengatasi Gatal & Infeksi Kulit ",
"Kojic Acid membantu mengurangi produksi melanin, sehingga kulit tampak lebih cerah dan warna kulit lebih merata.",
"Mengontrol Minyak Berlebih ",
"Mengurangi produksi sebum berlebih yang dapat menyumbat pori-pori dan menyebabkan jerawat.",
"Mengangkat Sel Kulit Mati ",
"Membantu proses eksfoliasi alami kulit sehingga kulit tampak lebih segar dan halus",
    ],

},

"lipgloss-beauty-gold": {
    description:[
"Bibir Glowing, Lembap, dan Tampak Lebih Fresh",
"Lip Gloss DRW Skincare hadir untuk memberikan sentuhan akhir yang membuat bibir tampak lebih berkilau, sehat, dan menawan. Dengan tekstur ringan dan nyaman digunakan, lip gloss ini membantu memberikan efek bibir yang lebih lembap, halus, dan tampak penuh secara visual berkat hasil akhir glossy. Banyak lip gloss modern juga diformulasikan agar terasa nyaman dipakai sehari-hari serta membantu menjaga kelembapan bibir",
"Cocok digunakan untuk aktivitas sehari-hari maupun acara spesial, baik dipakai sendiri untuk tampilan natural maupun di atas lipstik untuk memberikan efek glossy yang elegan",
    ],
    caraPakai: [
"Pastikan bibir dalam keadaan bersih dan kering.",
"Oleskan Lip Gloss DRW Skincare secara merata pada seluruh permukaan bibir.",
"Gunakan satu lapisan untuk tampilan natural atau tambahkan sesuai kebutuhan untuk kilau yang lebih intens.",
"Dapat diaplikasikan di atas lipstik untuk memberikan efek glossy yang lebih mewah",
    ],
    manfaat: [
"Membantu memberikan kilau alami pada bibir.",
"Membantu menjaga bibir tetap terasa lembap dan nyaman.",
"Membantu membuat bibir tampak lebih halus dan sehat.",
"Memberikan efek bibir yang terlihat lebih penuh dan segar secara visual berkat hasil akhir glossy.",
"Membantu menyamarkan tampilan garis-garis halus pada bibir.",
"Tekstur ringan, nyaman digunakan, dan tidak terasa berat.",
"Cocok digunakan sebagai sentuhan akhir makeup agar tampilan lebih fresh dan elegan",
    ],
},

"lipgloss-beauty-pink": {
    description:[
"Bibir Glowing, Lembap, dan Tampak Lebih Fresh",
"Lip Gloss DRW Skincare hadir untuk memberikan sentuhan akhir yang membuat bibir tampak lebih berkilau, sehat, dan menawan. Dengan tekstur ringan dan nyaman digunakan, lip gloss ini membantu memberikan efek bibir yang lebih lembap, halus, dan tampak penuh secara visual berkat hasil akhir glossy. Banyak lip gloss modern juga diformulasikan agar terasa nyaman dipakai sehari-hari serta membantu menjaga kelembapan bibir",
"Cocok digunakan untuk aktivitas sehari-hari maupun acara spesial, baik dipakai sendiri untuk tampilan natural maupun di atas lipstik untuk memberikan efek glossy yang elegan",
    ],
    caraPakai: [
"Pastikan bibir dalam keadaan bersih dan kering.",
"Oleskan Lip Gloss DRW Skincare secara merata pada seluruh permukaan bibir.",
"Gunakan satu lapisan untuk tampilan natural atau tambahkan sesuai kebutuhan untuk kilau yang lebih intens.",
"Dapat diaplikasikan di atas lipstik untuk memberikan efek glossy yang lebih mewah",
    ],
    manfaat: [
"Membantu memberikan kilau alami pada bibir.",
"Membantu menjaga bibir tetap terasa lembap dan nyaman.",
"Membantu membuat bibir tampak lebih halus dan sehat.",
"Memberikan efek bibir yang terlihat lebih penuh dan segar secara visual berkat hasil akhir glossy.",
"Membantu menyamarkan tampilan garis-garis halus pada bibir.",
"Tekstur ringan, nyaman digunakan, dan tidak terasa berat.",
"Cocok digunakan sebagai sentuhan akhir makeup agar tampilan lebih fresh dan elegan",
    ],
},

"lipscare": {
    description: [
"Perawatan Bibir untuk Bibir Lembut, Lembap, dan Sehat",
"Lip Care DRW Skincare adalah pelembap bibir yang diformulasikan untuk membantu menjaga kelembapan alami bibir agar tetap lembut, halus, dan terasa nyaman sepanjang hari. Dengan tekstur yang ringan dan mudah meresap, Lip Care DRW Skincare membantu merawat bibir yang kering, pecah-pecah, maupun kusam akibat paparan sinar matahari, udara dingin, atau penggunaan lipstik dalam waktu lama",
    ],

caraPakai: [
"Pagi Hari ☀️",
"Pastikan bibir dalam keadaan bersih.",
"Oleskan Lip Care DRW Skincare secara merata pada seluruh permukaan bibir.",
"Tunggu beberapa saat hingga meresap.",
"Dapat langsung digunakan atau dilanjutkan dengan lipstik maupun lip gloss.",
"Malam Hari 🌙",
"Bersihkan bibir dari sisa lipstik atau makeup.",
"Oleskan Lip Care DRW Skincare lebih tebal sebagai lip sleeping care.",
"Diamkan semalaman agar bibir tetap lembap dan terasa lebih lembut saat bangun tidur",
],

manfaat:[
"Membantu menjaga kelembapan bibir agar tidak mudah kering.",
"Membantu merawat bibir yang pecah-pecah dan kasar.",
"Membantu membuat bibir terasa lebih halus dan lembut.",
"Membantu menjaga bibir tetap sehat dan ternutrisi.",
"Membantu membuat bibir tampak lebih cerah dan segar.",
"Membantu melindungi bibir dari kekeringan akibat cuaca dan aktivitas sehari-hari.",
"Dapat digunakan sebagai dasar (base) sebelum memakai lipstik agar hasil makeup lebih halus.",
"Keunggulan Lip Care DRW Skincare",
"Tekstur lembut, ringan, dan tidak lengket.",
"Memberikan kelembapan yang tahan lama.",
"Nyaman digunakan setiap hari.",
"Membantu menjaga bibir tetap lembut dan sehat.",
"Cocok digunakan oleh pria maupun wanita.",
"Dapat digunakan siang maupun malam hari",
],
},

"luminous-brightening-vitamin-c-plus-collagen-serum": {
    description: [
"Serum ini menggunakan kandungan dari vitamin C dan serum kolagen. Keduanya bekerja secara efektif untuk meningkatkan performa kulit agar terlihat lebih terawat dan sehat",
    ],
    manfaat: [
"Mencerahkan kulit kusam",
"Melembapkan kulit kering",
"Meningkatkan elastisitas kulit",
"Meningkatkan produksi kolagen pada kulit",
"Menutrisi kulit secara merata",
"Memperkuat dan memperbaiki skin barrier",
    ],

    caraPakai: [
"Serum ini hanya Boleh di gunakan pada Malam Hari",
"Setelah cuci Wajah dengan Facial wash lalu keringkan",
"Semprotkan toner atau oleskan toner (Jika ada), Jika tidak ada toner boleh langsung Oleskan Serum secara merata di wajah",
"Diamkan beberapa saat, Kemudian",
"Lanjutkan dengan pemakaian  Cream Malam DRW Skincare, Oleskan Cream Malam secara tipis dan merata di Seluruh wajah",
],    

},

"radiant-glow-platinum":{
description: [
"Cream Malam Radiant Glow Platinum ini diformulasikan untuk membantu merawat kulit kusam, menyamarkan flek dan menjaga kelembapan, serta membantu membuat kulit tampak lebih cerah dan bercahaya saat digunakan secara rutin pada malam hari. Selama Anda beristirahat, kulit mendapatkan perawatan untuk membantu mempertahankan tampilan yang sehat, halus, dan glowing alami",
],

    caraPakai:[
"Bersihkan wajah terlebih dahulu menggunakan Facial Wash DRW Skincare",
"Jika Menggunakan Toner Semprotkan atau Oleskan dulu ",
"Jika Menggunakan Serum, aplikasikan terlebih dahulu Serum Setelah Pakai Toner dan tunggu hingga meresap.",
"Jika tidak Pakai Toner dan Serum, Setelah Cuci Wajah dengan Facial Wash Langsung saja Oleskan Cream Malam Radiant Glow Booster DRW Skincare secara tipis dan merata pada wajah, hindari area mata dan bibir.",
"Gunakan setiap malam secara rutin di malam hari untuk hasil yang optimal",
    ],

    manfaat: [
"Membantu mencerahkan tampilan kulit kusam.",
"Menyemarkan Flek dan Noda Hitam di Wajah",
"Membantu menjaga kelembapan kulit sepanjang malam.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
"Membantu meratakan tampilan warna kulit agar terlihat lebih cerah.",
"Membantu membuat wajah tampak glowing dan bercahaya alami.",
"Membantu menyamarkan tampilan noda bekas jerawat sehingga kulit terlihat lebih merata.",
"Membantu menjaga kulit tetap terasa kenyal dan lembap.",
"Mendukung proses regenerasi alami kulit pada malam hari",
    ],

},

"serum-aha-bha": {
    description: [
    "Eksfoliasi Lembut untuk Kulit Lebih Halus, Cerah, dan Terawat",
"Serum AHA BHA DRW Skincare merupakan serum eksfoliasi yang diformulasikan untuk membantu mengangkat sel-sel kulit mati secara lembut, sehingga kulit terasa lebih halus, tampak lebih cerah, dan siap menerima rangkaian skincare berikutnya. Dengan tekstur ringan dan cepat meresap, serum ini nyaman digunakan sebagai bagian dari perawatan malam",
"Kombinasi AHA (Alpha Hydroxy Acid) dan BHA (Beta Hydroxy Acid) membantu merawat permukaan kulit dan membersihkan pori-pori, sehingga kulit tampak lebih bersih, halus, dan segar",
],

    manfaat: [
"Membantu mengangkat sel-sel kulit mati secara lembut",
"Membantu membuat kulit terasa lebih halus dan lembut",
"Membantu membuat kulit tampak lebih cerah dan segar.",
"Membantu membersihkan pori-pori dari penumpukan kotoran dan minyak.",
"Mengecilkan Pori Pori Wajah dan Membersihkan Komedo",
"Memhilangkan Jerawat Besar dan Jerawat Beruntusan",
"Membantu menyamarkan tampilan noda bekas jerawat sehingga warna kulit tampak lebih merata.",
"Membantu mengurangi tampilan kulit kusam.",
"Membantu mempersiapkan kulit agar penyerapan skincare berikutnya lebih optimal.",
"Tekstur ringan, cepat meresap, dan nyaman digunakan sebagai perawatan malam",
    ],

    caraPakai: [
"Serum ini hanya Boleh di gunakan pada Malam Hari",
"Setelah cuci Wajah dengan Facial wash lalu keringkan",
"Semprotkan toner atau oleskan toner (Jika ada), Jika tidak ada toner boleh langsung Oleskan Serum secara merata di wajah",
"Diamkan beberapa saat, Kemudian",
"Lanjutkan dengan pemakaian  Cream Malam DRW Skincare, Oleskan Cream Malam secara tipis dan merata di Seluruh wajah",
    ],
},

"serum-brightening-with-vit-c-e":{
    description:[
"Serum Pencerah untuk Kulit Tampak Lebih Cerah dan Glowing",
"Serum Brightening Vit C & E DRW Skincare merupakan serum yang diformulasikan dengan Vitamin C dan Vitamin E untuk membantu menjaga kesehatan kulit, memberikan kelembapan, serta membuat kulit tampak lebih cerah dan bercahaya. Memiliki tekstur ringan, cepat meresap, dan nyaman digunakan setiap hari sebagai bagian dari rutinitas skincare pagi maupun malam",
"Dengan penggunaan secara rutin, serum ini membantu membuat kulit terasa lebih halus, lembut, dan tampak lebih segar",
    ],

    caraPakai: [
"Serum Brightening Vit CE Boleh di gunakan pada Pagi/siang dan Malam Hari",
"Saat digunakan pada Pagi hari, Oleskan sebelum Pakai Cream siang, setelah di oles merata, diamkan beberapa saat, kemudian oleskan Cream siang",
"Saat digunakan pada Malam Hari, Setelah cuci Wajah dengan Facial wash dan keringkan",
"Semprotkan toner atau oleskan toner (Jika ada), Jika tidak ada toner boleh langsung Oleskan Serum secara merata di wajah",
"Diamkan beberapa saat, Kemudian",
"Lanjutkan dengan pemakaian  Cream Malam DRW Skincare, Oleskan Cream Malam secara tipis dan merata di Seluruh wajah",
    ],

    manfaat: [
"Membantu membuat kulit tampak lebih cerah dan bercahaya.",
"Membantu menyamarkan tampilan noda bekas jerawat sehingga warna kulit tampak lebih merata.",
"Membantu menjaga kelembapan kulit agar tetap lembut dan kenyal.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
"Membantu menjaga kulit tetap tampak segar dan sehat.",
"Membantu melindungi kulit dari pengaruh radikal bebas berkat kandungan antioksidan Vitamin C   dan Vitamin E.",
"Tekstur ringan, cepat meresap, dan nyaman digunakan setiap hari",
    ],
},

"serum-for-acne-skin": {
    description: [
"Serum Perawatan untuk Kulit Berjerawat dan Berminyak",
"Serum for Acne Skin DRW Skincare merupakan serum yang diformulasikan khusus untuk membantu merawat kulit yang cenderung berjerawat, berminyak, dan beruntusan. Dengan tekstur ringan dan cepat meresap, serum ini nyaman digunakan sebagai bagian dari rutinitas skincare pagi maupun malam.",
"Penggunaan secara rutin membantu menjaga kondisi kulit agar tetap terasa bersih, lembap, dan tampak lebih sehat. Serum ini juga membantu mempersiapkan kulit sebelum penggunaan day cream atau cream malam sehingga rangkaian perawatan menjadi lebih optimal",
    ],

    manfaat: [
"Membantu Mengurangi Jerawat pada kulit Wajah.",
"Membantu Menghilangkan Jerawat Batu.Besar dan Jerawat Beruntusan",
"Membantu Mengurangi Tumbuh nya Jerawat Baru",
"Membantu Mengurangi Komedo Pada Wajah",
"Membantu menjaga keseimbangan minyak pada kulit.",
"Membantu menjaga kelembapan kulit tanpa terasa lengket.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
"Membantu menyamarkan tampilan bekas jerawat sehingga kulit tampak lebih merata.",
"Membantu membuat kulit tampak lebih segar dan sehat.",
"Tekstur ringan, cepat meresap, dan nyaman digunakan setiap hari",
    ],

    caraPakai: [
"Serum For Acne Skin hanya boleh digunakan pada Malam hari",
"Bersihkan wajah menggunakan Facial Wash DRW Skincare.setelah wajah di Lap Keringm lalu Oleskan Toner (Jika ada)",
"Setelah Gunakan Toner, kemudian",
"Aplikasikan 2–3 tetes Serum for Acne Skin DRW Skincare secara merata pada wajah.",
"Tunggu hingga serum meresap sempurna, diamkan beberapa saat, kemudian",
"Lanjutkan dengan pemakaian  Cream Malam DRW Skincare, Oleskan Cream Malam secara tipis dan merata di Seluruh wajah",
    ],
},

"snail-cream-anti-aging": {
    description: [
"Perawatan kulit menggunakan ekstrak buah-buahan maupun bahan alami lainnya mungkin sudah sering terdengar. Namun, apakah kamu pernah mencoba krim yang menggunakan lendir hewani sebagai bahan campurannya? Nah, pembahasan kali ini cukup unik karena produk skincare yang diproduksi menggunakan ekstrak hewani",
    ],
    manfaat: [
"Melembabkan dan mengenyalkan kulit",
"Perawatan yang cocok untuk kulit kering",
"Baik untuk menyembuhkan luka",
"Mengecilkan pori-pori wajah",
"Baik untuk meredakan kulit yang meradang atau iritasi",
"Ampuh mengatasi stretchmarks dan mencegah timbulnya stretchmarks",
"Mampu mengangkat komedo di kulit wajah",
"Mampu mengatasi peradangan akibat jerawat dan mencegah jerawat muncul kembali",
"Dapat mengurangi bekas jerawat",
"Menyamarkan tanda-tanda penuaan dini",
    ],
    caraPakai: [
"Bersihkan wajah terlebih dahulu menggunakan facial wash.",
"Keringkan wajah dengan handuk bersih secara lembut.",
"Ambil Snail Cream secukupnya.",
"Oleskan secara merata pada wajah dan leher.",
"Pijat atau ratakan perlahan hingga cream menyerap.",
"Gunakan sesuai petunjuk pada kemasan produk",
    ],
},

"bloome-micellar-water-100-ml": {
    description: [
    "Bloome Micellar Water adalah pembersih wajah lembut yang membantu mengangkat kotoran, debu, serta sisa makeup tanpa membuat kulit terasa kering atau tertarik. Diformulasikan untuk membantu menjaga kelembapan kulit sekaligus memberikan sensasi segar setelah pembersihan. Cocok digunakan untuk semua jenis kulit sebagai pembersih harian sensasi bersih dan lembab langsung terasa 3-5 menit, peningkatan hidrasi kulit 1-2 minggu setelah penggunaan produk",
    ],

    manfaat: [
    "untuk membersihkan kulit wajah dari sisa makeup dan kotoran, juga mengangkat minyak berlebih pada kulit wajah, kandungan ekstrak aktif membantu merawat kelembapan, memenangkan serta menutrisi kulit.",
"Merawat kelembapan dan menenangkan kulit",
"Membantu menjaga kelembapan kulit",
"Membantu menenangkan dan menyegarkan kulit",
"Membantu menenangkan kulit",
"Sebagai antioksidan",
    ],
    caraPakai:[
"Tuangkan sedikit micellar water pada kapas",
"Usapkan lembut kapas yang sudah dibasahi pada seluruh wajah dan leher untuk membersihkan kulit dari kotoran, minyak, dan makeup.",
"Ulangi langkah ini sampai kapas bersih dari kotoran.",
"Tidak perlu dibilas.",
"Gunakan pagi dan malam hari sebelum menggunakan produk perawatan kulit lainnya.",
"Dengan menggunakan Bloome Micellar Water, Anda dapat menjaga kulit tetap bersih, segar, dan terhidrasi tanpa perlu repot dengan langkah-langkah yang rumit",
    ],
},

"stretchmark-cream-with-olive-oil":{
    description: [
"Stretch Mark atau munculnya Gurat- gurat putih pada kulit yang sering terjadi pada orang bertubuh gemuk atau wanita yang sedang hamil akibat adanya peregangan pada kulit yang melebihi batas elastisitasnya. sedangkan selulit adalah penumpukan lemak yang membuat kulit terlihat seperti kulit jeruk.",
"Untuk itu meskipun stretchmark dan selulit tidaklah berbahaya dan dapat hilang seiring waktu.banyak orang yang merasa kurang nyaman dan tidak mersa percaya diri dan berusaha untuk menyamarakannya. memang tidak mudah untuk menghilangkan stretch mark dan selulit,karna selain harus telaten kita juga harus bersabar, oleh karena itu #DRWSKINCARE memberikan solusi bagi anda yang mempunyai masalah dengan stretch mark dan selulit dengan #CreamStretchMarkDRWSKINCARE yang ampuh memudarkan stretch mark dan selulit, sehingga kulit ada terlihat mulus dan bersih.",
"Biasanya keluhan ini dialami oleh seorang ibu yang telah melahirkan dan juga bagi yang kelebihan berat badan akan muncul garis-garis di paha, perut, lengan dan bagian payudara juga ada. Tetapi tidak jarang wanita ynag tidak melahirkan pun memiliki permasalahan kulit Stretchmar",
    ],

        manfaat:[
"Mencegah dan mengatasi stretchmark yang muncul akibat kehamilan dan pasca melahirkan",
"Meningkatkan elastisitas kulit dan memberikan hidrasi yang mendalam untuk memperkuat tekstur kulit.",
"Menutrisi dan memberikan kelembapan, serta mengencangkan kulit. ",
"Meningkatkan sirkulasi darah pada kulit, menghasilkan kulit yang lebih halus, lembut, dan kenyal", 
        ],
        caraPakai:[
"Bersihkan area yang terkena stretch mark",
"Oleskan cream pada area yang bersih",
"Pijat dengan lembut selama 10 menit",
"Gunakan pagi dan sore hari setelah mandi untuk hasil yang optimal",
"Dengan mengikuti langkah-langkah ini, Anda dapat membantu mengatasi stretch mark dengan produk yang telah diformulasikan khusus untuk menjaga kesehatan kulit Anda. Pastikan untuk konsultasi dengan Beauty Consultant resmi untuk mendapatkan perawatan yang tepat sesuai dengan kebutuhan dan permasalahan kulit Anda",
        ],
    },

"toner-honey-premium-110-ml-new": {
    description: [
"Toner Melembapkan untuk Kulit Lembut, Sehat, dan Bercahaya",
"Toner Honey 110 ml DRW Skincare merupakan toner yang diformuasikan untuk membantu menyegarkan, melembapkan, dan menjaga kelembapan alami kulit setelah mencuci wajah. Dengan tekstur ringan dan cepat meresap, toner ini membantu mempersiapkan kulit agar lebih siap menerima serum, day cream, maupun cream malam",
"Diperkaya dengan Honey Extract, Toner Honey memberikan sensasi kulit yang lebih lembut, segar, dan terhidrasi, sehingga cocok digunakan setiap hari untuk menjaga kesehatan kulit",
    ],
    manfaat: [
"Membantu menyegarkan kulit setelah mencuci wajah",
"Membantu menjaga kelembapan alami kulit agar tidak terasa kering.",
"Membantu mengangkat sisa debu, kotoran, dan residu makeup yang masih menempel pada kulit.",
"Membantu membuat kulit terasa lebih halus, lembut, dan kenyal.",
"Membantu mempersiapkan kulit agar penyerapan serum dan skincare berikutnya lebih optimal.",
"Membantu membuat kulit tampak lebih segar dan bercahaya.",
"Membantu menjaga skin barrier agar kulit terasa nyaman sepanjang hari.",
"Cocok digunakan sebagai toner harian untuk membantu menjaga kulit tetap sehat dan terawat",
    ],

    caraPakai: [
"Pagi Hari ☀️",
"Bersihkan wajah menggunakan Facial Wash DRW Skincare.",
"Semprotkan atau aplikasikan Toner Premium pada wajah menggunakan kapas atau telapak tangan.",
"Tepuk perlahan hingga toner meresap.",
"Lanjutkan dengan Serum (Jika Ada), Day Cream atau Sunscreen DRW Skincare.",
"Malam Hari 🌙",
"Bersihkan wajah menggunakan facial wash.",
"Gunakan Toner Premium secara merata pada wajah.",
"Tunggu hingga meresap.",
"Lanjutkan dengan Serum (Jika ada) dan Cream Malam DRW Skincare",
    ],
},

"toner-honey-premium-63-ml": {
    description: [
"Toner Melembapkan untuk Kulit Lembut, Sehat, dan Bercahaya",
"Toner Honey 63 ml DRW Skincare merupakan toner yang diformuasikan untuk membantu menyegarkan, melembapkan, dan menjaga kelembapan alami kulit setelah mencuci wajah. Dengan tekstur ringan dan cepat meresap, toner ini membantu mempersiapkan kulit agar lebih siap menerima serum, day cream, maupun cream malam",
"Diperkaya dengan Honey Extract, Toner Honey memberikan sensasi kulit yang lebih lembut, segar, dan terhidrasi, sehingga cocok digunakan setiap hari untuk menjaga kesehatan kulit",
    ],
    manfaat: [
"Membantu menyegarkan kulit setelah mencuci wajah",
"Membantu menjaga kelembapan alami kulit agar tidak terasa kering.",
"Membantu mengangkat sisa debu, kotoran, dan residu makeup yang masih menempel pada kulit.",
"Membantu membuat kulit terasa lebih halus, lembut, dan kenyal.",
"Membantu mempersiapkan kulit agar penyerapan serum dan skincare berikutnya lebih optimal.",
"Membantu membuat kulit tampak lebih segar dan bercahaya.",
"Membantu menjaga skin barrier agar kulit terasa nyaman sepanjang hari.",
"Cocok digunakan sebagai toner harian untuk membantu menjaga kulit tetap sehat dan terawat",
    ],

    caraPakai: [
"Pagi Hari ☀️",
"Bersihkan wajah menggunakan Facial Wash DRW Skincare.",
"Semprotkan atau aplikasikan Toner Premium pada wajah menggunakan kapas atau telapak tangan.",
"Tepuk perlahan hingga toner meresap.",
"Lanjutkan dengan Serum (Jika Ada), Day Cream atau Sunscreen DRW Skincare.",
"Malam Hari 🌙",
"Bersihkan wajah menggunakan facial wash.",
"Gunakan Toner Premium secara merata pada wajah.",
"Tunggu hingga meresap.",
"Lanjutkan dengan Serum (Jika ada) dan Cream Malam DRW Skincare",
    ],  

},

"toner-lime-premium-110-ml":{
    description: [
"Toner Lime Premium 110 ml DRW Skincare merupakan toner yang diformulasikan untuk membantu menyegarkan kulit, membersihkan sisa kotoran dan minyak setelah mencuci wajah, serta mempersiapkan kulit agar lebih siap menerima serum dan rangkaian skincare berikutnya",
"Dengan tekstur ringan dan cepat meresap, toner ini memberikan sensasi segar tanpa terasa lengket. Cocok digunakan setiap pagi dan malam sebagai langkah kedua dalam rutinitas skincare, terutama untuk kulit berminyak, berjerawat, dan mudah beruntusan. Toner pada umumnya membantu mengangkat sisa kotoran, memberikan hidrasi ringan, serta meningkatkan penyerapan produk skincare yang digunakan setelahnya",
    ],
    manfaat: [
"Membantu mengangkat sisa kotoran, debu, dan minyak yang masih tertinggal setelah mencuci wajah.",
"Membantu menyegarkan kulit sehingga wajah terasa lebih bersih dan nyaman.",
"Membantu menjaga kebersihan pori-pori sebagai bagian dari perawatan kulit berminyak.",
"Membantu mengurangi tampilan minyak berlebih pada wajah.",
"Membantu mempersiapkan kulit agar penyerapan serum dan skincare berikutnya lebih optimal.",
"Membantu menjaga kelembapan kulit sehingga tetap terasa segar.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
 "Cocok digunakan sebagai toner harian untuk kulit berminyak dan berjerawat",
    ],

    caraPakai: [
"Pagi Hari ☀️",
"Bersihkan wajah menggunakan Facial Wash DRW Skincare.",
"Semprotkan atau aplikasikan Toner Premium pada wajah menggunakan kapas atau telapak tangan.",
"Tepuk perlahan hingga toner meresap.",
"Lanjutkan dengan Serum (Jika Ada), Day Cream atau Sunscreen DRW Skincare.",
"Malam Hari 🌙",
"Bersihkan wajah menggunakan facial wash.",
"Gunakan Toner Premium secara merata pada wajah.",
"Tunggu hingga meresap.",
"Lanjutkan dengan Serum (Jika ada) dan Cream Malam DRW Skincare",
    ],

},

"toner-lime-premium-63-ml":{
    description: [
"Toner Lime Premium 63 ml DRW Skincare merupakan toner yang diformulasikan untuk membantu menyegarkan kulit, membersihkan sisa kotoran dan minyak setelah mencuci wajah, serta mempersiapkan kulit agar lebih siap menerima serum dan rangkaian skincare berikutnya",
"Dengan tekstur ringan dan cepat meresap, toner ini memberikan sensasi segar tanpa terasa lengket. Cocok digunakan setiap pagi dan malam sebagai langkah kedua dalam rutinitas skincare, terutama untuk kulit berminyak, berjerawat, dan mudah beruntusan. Toner pada umumnya membantu mengangkat sisa kotoran, memberikan hidrasi ringan, serta meningkatkan penyerapan produk skincare yang digunakan setelahnya",
    ],
    manfaat: [
"Membantu mengangkat sisa kotoran, debu, dan minyak yang masih tertinggal setelah mencuci wajah.",
"Membantu menyegarkan kulit sehingga wajah terasa lebih bersih dan nyaman.",
"Membantu menjaga kebersihan pori-pori sebagai bagian dari perawatan kulit berminyak.",
"Membantu mengurangi tampilan minyak berlebih pada wajah.",
"Membantu mempersiapkan kulit agar penyerapan serum dan skincare berikutnya lebih optimal.",
"Membantu menjaga kelembapan kulit sehingga tetap terasa segar.",
"Membantu membuat kulit terasa lebih halus dan lembut.",
 "Cocok digunakan sebagai toner harian untuk kulit berminyak dan berjerawat",
    ],

    caraPakai: [
"Pagi Hari ☀️",
"Bersihkan wajah menggunakan Facial Wash DRW Skincare.",
"Semprotkan atau aplikasikan Toner Premium pada wajah menggunakan kapas atau telapak tangan.",
"Tepuk perlahan hingga toner meresap.",
"Lanjutkan dengan Serum (Jika Ada), Day Cream atau Sunscreen DRW Skincare.",
"Malam Hari 🌙",
"Bersihkan wajah menggunakan facial wash.",
"Gunakan Toner Premium secara merata pada wajah.",
"Tunggu hingga meresap.",
"Lanjutkan dengan Serum (Jika ada) dan Cream Malam DRW Skincare",
    ],

},
}
/* =====================================================
   GABUNGKAN DETAIL KE MASING-MASING PRODUK
===================================================== */

PRODUCTS.forEach(function (product) {

    product.price = Number(product.price || 0);

    product.umum = Number(product.price || 0);
    product.director = Number(product.price || 0);
    product.manager = Number(product.price || 0);
    product.supervisor = Number(product.price || 0);
    product.reseller = Number(product.price || 0);

    product.prices = {
        director: product.director,
        manager: product.manager,
        supervisor: product.supervisor,
        reseller: product.reseller,
        umum: product.umum
    };

    product.description =
        product.description ||
        product.name +
        " merupakan produk DRW SKINCARE untuk membantu melengkapi rutinitas perawatan kecantikan sehari-hari.";

    product.stock = true;

    product.badge = String(product.badge || "").trim();

    product.featured = false;

    const detail = PRODUCT_DETAILS[product.id] || {};

    product.caraPakai = Array.isArray(detail.caraPakai)
        ? detail.caraPakai
        : [];

    product.manfaat = Array.isArray(detail.manfaat)
        ? detail.manfaat
        : [];
product.description =
    detail.description !== undefined
        ? detail.description
        : (product.description || "");

});


/* =====================================================
   GLOBAL DATA
===================================================== */

window.DRW_PRODUCTS = PRODUCTS;
window.PRODUCT_DATA = PRODUCTS;
window.DRW_PRODUCT_DATA = PRODUCTS;
window.produk = PRODUCTS;

window.DRW_PRODUCT_DETAILS = PRODUCT_DETAILS;


/* =====================================================
   GET PRODUCT
===================================================== */

window.getDRWProduct = function (id) {

    if (!id) return null;

    id = String(id).trim();

    return PRODUCTS.find(function (product) {
        return String(product.id) === id;
    }) || null;

};


/* =====================================================
   GET CATEGORY
===================================================== */

window.getDRWProductsByCategory = function (category) {

    return PRODUCTS.filter(function (product) {
        return product.category === category;
    });

};


/* =====================================================
   SEARCH
===================================================== */

window.searchDRWProducts = function (keyword) {

    const search = String(keyword || "")
        .toLowerCase()
        .trim();

    if (!search) return PRODUCTS;

    return PRODUCTS.filter(function (product) {

        return (
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search) ||
            product.id.toLowerCase().includes(search)
        );

    });

};


/* =====================================================
   DEBUG
===================================================== */

console.log("%c DRW SKINCARE", "color:#e8338d;font-weight:bold");

console.log("PRODUCTS-DATA.JS AKTIF");
console.log("Jumlah produk:", PRODUCTS.length);

console.log(
    "Test produk:",
    window.getDRWProduct("facial-wash-oily-acne-110-ml")
);
