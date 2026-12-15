# Migrasi autentikasi DRW Skincare ke Supabase

## Status implementasi
Frontend pendaftaran, login, portal anggota, katalog, produk, keranjang, dan checkout sudah diarahkan untuk memakai Supabase Auth. Fondasi database dan seed harga sudah disiapkan di branch `feature/supabase-auth-migration`.

Clerk dan MongoDB lama belum dihapus atau dinonaktifkan. Perubahan ini belum aktif di website produksi sampai SQL dijalankan dan branch digabung/deploy.

## Struktur database
- `profiles`: satu profil per `auth.users`, otomatis dibuat trigger saat pendaftaran.
- Pendaftar baru selalu mendapat role `Umum`; metadata dari browser tidak dapat memilih role.
- `product_prices`: harga per produk dan tingkatan. RLS hanya mengembalikan tingkatan yang boleh dilihat.

## Tingkatan dan akses harga
- Admin: Manager, Supervisor, Consultant, Umum.
- Manager: Manager, Supervisor, Consultant, Umum.
- Supervisor: Supervisor, Consultant, Umum.
- Consultant: Consultant, Umum.
- Umum / pengunjung: Umum.

## Langkah aktivasi Supabase
1. Buka Supabase Dashboard → SQL Editor.
2. Jalankan `supabase/migrations/001_member_auth_and_price_rls.sql`.
3. Jalankan `supabase/migrations/002_seed_product_prices.sql` untuk mengisi 248 baris harga dari 62 produk.
4. Atur Authentication → URL Configuration: isi Site URL dengan domain website dan tambahkan Redirect URL `https://DOMAIN/masuk.html` (ganti DOMAIN dengan domain produksi).
5. Pastikan Email provider aktif. Jika Confirm email aktif, anggota harus mengonfirmasi email sebelum login.
6. Daftarkan akun pemilik melalui halaman `daftar.html`.
7. Jadikan akun pemilik admin melalui SQL Editor:
   `update public.profiles set role = 'admin' where email = 'EMAIL_PEMILIK';`
   Ganti `EMAIL_PEMILIK` dengan email akun yang sudah terdaftar.
8. Periksa `public.product_prices`: jumlahnya harus 248 baris.

Produk Bloome Micellar Water 100 ml tidak ada dalam daftar harga bertingkat; produk ini tetap memakai harga katalog Rp 90.000 untuk semua posisi.

## Fitur frontend yang sudah diarahkan
- Pendaftaran dengan nama, WhatsApp, email, dan kata sandi.
- Login email/kata sandi dan permintaan reset kata sandi.
- Profil anggota otomatis dibuat dengan role Umum.
- Pengajuan posisi Manager, Supervisor, atau Consultant.
- Konsol Admin untuk melihat anggota, menyetujui/menolak pengajuan, dan mengubah role.
- Katalog, detail produk, keranjang, dan portal mengambil harga yang diizinkan RLS.

## Batasan tahap ini
- Checkout yang ada masih menyimpan pesanan di browser/localStorage. Belum ada pencatatan pesanan tervalidasi di server; nilai keranjang browser tidak boleh dianggap sebagai harga final untuk pemrosesan pembayaran sebelum endpoint pemesanan server dibuat.
- Google OAuth belum diaktifkan pada form baru.
- Kata sandi akun Clerk tidak dapat dipindahkan langsung ke Supabase Auth. Anggota lama perlu membuat kata sandi Supabase atau melalui proses reset/invitasi.

## Catatan keamanan
- `assets/js/supabase-client.js` hanya berisi URL project dan publishable key. Jangan pernah menaruh `service_role` key di frontend atau repository.
- RLS membatasi harga di database, bukan hanya menyembunyikan kolom dengan JavaScript.
- Fungsi RPC mengatur pengajuan posisi dan perubahan role Admin; anggota biasa tidak diberi hak untuk mengubah role sendiri.
- Jangan hapus data Clerk/MongoDB sebelum akun, profil, pengajuan posisi, dan harga tervalidasi di Supabase.


## News & Update CMS
1. Jalankan SQL `supabase/migrations/006_news_cms.sql` di Supabase Dashboard → SQL Editor setelah migrasi sebelumnya.
2. Migrasi membuat tabel `public.news`, RLS untuk berita publik/draf, bucket Storage publik `news-images`, dan kebijakan unggah/hapus foto yang hanya mengizinkan admin.
3. Login sebagai admin, buka `portal.html#admin`, lalu gunakan panel **Kelola News & Update** untuk menulis berita, mengunggah foto sampul (maks. 5 MB), menyimpan draf, menerbitkan, mengedit, atau menghapus berita.
4. Pengunjung membaca berita di `news.html`; tiga berita terbaru juga tampil pada halaman utama.
5. Format gambar yang diterima: JPEG, PNG, WebP, dan AVIF. Jangan unggah gambar yang berisi informasi pribadi atau materi yang tidak memiliki hak penggunaan.


## Cuaca otomatis melalui Cloudflare Workers + OpenWeather
1. Buat akun OpenWeather, aktifkan Free plan untuk Current Weather API, lalu buat API key. Periksa dashboard OpenWeather untuk batas paket yang sedang berlaku.
2. Di Cloudflare Dashboard → Workers & Pages → Create → Worker, buat Worker bernama misalnya `drw-weather-api`.
3. Salin isi `cloudflare/weather-worker.js` dari repository ke editor Worker, lalu Deploy.
4. Buka Worker → Settings → Variables and Secrets. Tambahkan secret bernama `OPENWEATHER_API_KEY` berisi API key OpenWeather. Jangan masukkan key ke JavaScript website atau repository.
5. Salin URL Worker yang aktif. Buka `assets/js/weather.js` dan isi konstanta `WEATHER_API_URL` dengan URL Worker ditambah `/weather`.
6. Uji endpoint Worker dan buka `news.html` untuk melihat cuaca Palembang, kota-kota Indonesia, serta kota-kota dunia.
7. Worker menggunakan cache 15 menit untuk mengurangi permintaan API. Kartu cuaca menampilkan waktu pembaruan terakhir.
8. Atribusi OpenWeather harus terlihat pada halaman. Paket standar mengizinkan penggunaan komersial sesuai ODbL dengan kewajiban atribusi dan ketentuan lisensi lainnya. Ikuti panduan logo/branding resmi OpenWeather.

**Catatan:** Source Worker dan tampilan website dapat disiapkan di repository, tetapi Worker belum di-deploy dan secret API belum dapat diatur melalui GitHub. Cuaca otomatis baru aktif setelah langkah Cloudflare dan API key dilakukan.
