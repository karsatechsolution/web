================================================================================
WEBSITE COMPANY PROFILE & PRODUCT CATALOG - KARSATECH SOLUTION
================================================================================

1. STRUKTUR FOLDER
karsatech-website/
├── index.html          -> Halaman utama website
├── css/
│   └── style.css       -> Desain responsif & styling utama
├── js/
│   ├── config.js       -> Pengaturan identitas bisnis, WhatsApp, & daftar produk
│   └── script.js       -> Logika interaktif (katalog, search, modal, lightbox, FAQ)
├── assets/
│   ├── images/         -> Simpan logo atau gambar tambahan di sini
│   │   └── products/   -> Simpan foto produk asli Anda di folder ini
│   └── icons/
└── README.txt          -> Panduan penggunaan

2. CARA MENJALANKAN DI KOMPUTER / LAPTOP (LOKAL)
- Ekstrak file ZIP ini ke folder di komputer Anda.
- Klik dua kali pada file `index.html` untuk membukanya langsung di browser (Firefox, Chrome, Edge, atau Safari).
- Tidak memerlukan instalasi server, PHP, Node.js, maupun database.

3. CARA MENGEDIT INFORMASI BISNIS & KATALOG PRODUK
- Buka file `js/config.js` menggunakan Notepad, VS Code, atau teks editor lainnya.
- Isi `whatsappNumber` dengan format kode negara tanpa tanda + (contoh: "6281234567890").
- Ubah `address` dan `googleMapsUrl` sesuai lokasi usaha Anda.
- Untuk mengganti foto produk dengan foto asli:
  a. Simpan foto di folder `assets/images/products/` (misal: `id-card.jpg`).
  b. Ubah properti `image` pada produk terkait di `js/config.js` menjadi:
     `image: "assets/images/products/id-card.jpg"`
- Untuk menampilkan harga produk, isi properti `price` (contoh: `price: "Mulai Rp 5.000 / pcs"`). Jika dikosongkan `""`, website otomatis menampilkan "Hubungi Kami untuk Harga".

4. CARA UPLOAD KE HOSTING / CPANEL
- Login ke cPanel atau panel hosting domain Anda (contoh: karsatech.my.id).
- Buka menu File Manager -> masuk ke folder `public_html` (atau folder subdomain).
- Upload seluruh isi di dalam folder `karsatech-website/` (pastikan `index.html` berada langsung di root `public_html`).
- Website siap diakses secara online.
================================================================================
