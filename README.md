# MC Palembang Website

Website profil MC satu halaman, responsive dan cocok untuk GitHub Pages. Data konten dikelola melalui `data.json`.

## Cara mengubah data
1. Buka `data.json`.
2. Ganti nama, lokasi, deskripsi, nomor WhatsApp, dan akun sosial media di bagian `profile` dan `contact`.
3. Ubah daftar layanan di `services`.
4. Ubah nama paket, harga, deskripsi, dan fasilitas di `pricing.packages`.
5. Ubah daftar foto di `gallery`.

**Nomor WhatsApp:** gunakan format internasional tanpa `+`, spasi, atau tanda baca. Contoh Indonesia: `62812xxxxxxxx`.

## Cara mengganti foto
Simpan foto WebP ke folder `assets/images/` dengan nama yang digunakan pada `data.json`:
- `mc-1.webp` untuk foto utama.
- `mc-5.webp` sampai `mc-8.webp` untuk galeri.

Jika jumlah foto ingin ditambah, tambahkan objek baru pada array `gallery` di `data.json`.

Gunakan foto landscape atau portrait resolusi cukup tinggi. Website otomatis menyesuaikan crop gambar.

## Preview lokal
Karena `data.json` dibaca dengan `fetch`, jalankan melalui local server, misalnya VS Code Live Server. Jangan membuka `index.html` langsung dengan `file://`.

## Deploy ke GitHub Pages
Upload seluruh isi folder ini ke repository GitHub. Buka **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu Save.

## Catatan harga
Harga paket sudah diisi sesuai informasi Jeriko. Paket tetap dapat dikustom sesuai kebutuhan acara.
