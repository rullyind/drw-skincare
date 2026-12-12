# Migrasi autentikasi DRW Skincare ke Supabase

## Status
Fondasi database dibuat secara additive. Clerk dan MongoDB belum dihapus atau dinonaktifkan. Jalankan SQL secara manual di Supabase SQL Editor sebelum menghubungkan halaman.

## Struktur
- `profiles`: satu profil per `auth.users`, otomatis dibuat trigger saat pendaftaran.
- Pendaftar baru selalu mendapat role `Umum`; metadata dari browser tidak dapat memilih role.
- `product_prices`: harga per produk dan tingkatan. RLS hanya mengembalikan tingkatan yang boleh dilihat.

## Tingkatan dan akses harga
- Admin: Manager, Supervisor, Consultant, Umum.
- Manager: Manager, Supervisor, Consultant, Umum.
- Supervisor: Supervisor, Consultant, Umum.
- Consultant: Consultant, Umum.
- Umum / pengunjung: Umum.

## Langkah aktivasi
1. Buka Supabase Dashboard → SQL Editor.
2. Jalankan seluruh isi `supabase/migrations/001_member_auth_and_price_rls.sql`.
3. Daftarkan akun pemilik melalui halaman pendaftaran Supabase setelah frontend dimigrasikan.
4. Jadikan akun pemilik admin dengan menjalankan SQL bootstrap di bagian akhir migration, mengganti OWNER_EMAIL dengan email akun pemilik yang sudah terdaftar.
5. Import data harga lama ke `product_prices` sebelum mengaktifkan tampilan harga anggota.

## Pengaturan Supabase Auth\n- Di Authentication → URL Configuration, masukkan domain website pada Site URL dan Redirect URLs, termasuk \`https://DOMAIN/masuk.html\`.\n- Aktifkan Email provider. Jika Confirm email aktif, pendaftar harus membuka email konfirmasi sebelum dapat login.\n- Login menggunakan email/kata sandi dan tersedia tautan reset kata sandi. Login Google belum diaktifkan pada form migrasi awal.\n\n## Catatan keamanan
- `assets/js/supabase-client.js` hanya berisi URL project dan publishable key. Jangan pernah menaruh service_role key di frontend atau repository.
- Jangan menghapus data Clerk/MongoDB sebelum akun, profil, pengajuan posisi, dan harga tervalidasi.
- Password akun Clerk tidak dapat dipindahkan ke Supabase Auth; anggota perlu membuat password Supabase atau melakukan proses reset/invitasi.
- RLS menegakkan akses harga di database, bukan hanya menyembunyikan kolom pada JavaScript.
