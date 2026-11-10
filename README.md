# Griya Fika Furniture — Modern Website Rebuild

Proyek pembuatan ulang (rebuild) kode website [Griya Fika](https://griyafika.com/) menggunakan arsitektur modern, cepat, responsif, dan kaya fitur dengan **React 18 + Vite + Tailwind CSS + Lucide Icons**.

Seluruh aset gambar (55 file aset gambar orisinal dari griyafika.com) telah diunduh secara lokal di folder `public/images/` sehingga website dapat berjalan 100% mandiri, cepat (ultra fast load), dan dapat di-hosting di mana saja (Vercel, Netlify, cPanel/Apache, GitHub Pages, Nginx, dll).

---

## 🌟 Fitur Utama

1. **Halaman & Navigasi Lengkap (6 Halaman):**
   - **Home (Beranda):** Hero banner orisinal, 4 pilar kualitas jati Jepara, showcase kategori koleksi, featured products preview, testimoni pelanggan, formulir kontak cepat, dan preview artikel jurnal.
   - **Company (Tentang Kami):** Sejarah berdiri sejak 1999 di Jepara, keunggulan kayu jati grade-A, sertifikasi legalitas kayu SVLK dari Kementerian Lingkungan Hidup dan Kehutanan RI, kapasitas grosir dan ekspor mancanegara.
   - **Products (Katalog Produk):** Filter kategori (Bench, Table, Chair, All), pencarian nama produk, spesifikasi teknis lengkap dalam modal interaktif, dan tombol langsung WhatsApp inquiry.
   - **Journals (Artikel & Panduan):** Panduan merawat kayu jati, perbandingan jati tua vs muda, biophilic design, dan pembaca artikel modal lengkap.
   - **Gallery (Galeri Proyek):** 15 foto instalasi furnitur jati di villa/resor dengan filter kategori dan interactive full-screen Lightbox (Zoom, Next, Prev).
   - **Contact (Kontak):** 4 kartu info (Lokasi Jepara, Telepon/WhatsApp, Email, Janji Temu Workshop), formulir pesan interaktif, dan tautan Google Maps.

2. **Dua Bahasa (Bilingual EN / ID):**
   - Pengunjung dapat mengganti bahasa situs antara Bahasa Inggris (EN) dan Bahasa Indonesia (ID) secara instan.

3. **Integrasi WhatsApp & Lead Generation:**
   - Tombol mengambang (Floating Action Button) WhatsApp di pojok kanan bawah.
   - Tombol pesanan kustom yang otomatis mengisi teks pesan WhatsApp sesuai produk yang diminati.

4. **100% Responsif & Mobile Friendly:**
   - Drawer navigasi mobile yang mulus.
   - Tipografi elegan (Google Fonts: *Poppins*, *Roboto*, *Roboto Slab*).

---

## 🚀 Panduan Menjalankan Proyek

### 1. Menjalankan Mode Development
Pastikan Node.js sudah terpasang di komputer:
```bash
npm run dev
```
Buka browser di `http://localhost:3000` (atau port yang ditampilkan di terminal).

### 2. Membangun untuk Produksi (Production Build)
```bash
npm run build
```
Hasil build siap pakai akan berada di folder `dist/`. Anda dapat langsung mengunggah isi folder `dist/` ke web hosting apa pun.

### 3. Meninjau Hasil Build (Preview)
```bash
npm run preview
```

---

## 📂 Struktur Proyek
```text
Griyafika/
├── public/
│   └── images/              # 55 aset gambar orisinal griyafika.com
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Header & navigasi sticky responsif
│   │   ├── Footer.jsx            # Footer lengkap & newsletter
│   │   ├── Hero.jsx              # Banner utama & checklist
│   │   ├── FourPillars.jsx       # 4 pilar filosofi kayu jati
│   │   ├── CollectionShowcase.jsx# Kartu showcase kategori
│   │   ├── ProductsSection.jsx   # Katalog produk & modal spesifikasi
│   │   ├── Testimonials.jsx      # Testimoni & statistik kepercayaan
│   │   ├── JournalSection.jsx    # Artikel jurnal & modal baca
│   │   ├── GallerySection.jsx    # Galeri proyek & modal lightbox
│   │   ├── ContactSection.jsx    # Formulir & info kontak workshop
│   │   ├── CompanyPage.jsx       # Halaman profil perusahaan
│   │   └── FloatingWhatsApp.jsx  # Tombol mengambang WhatsApp
│   ├── data/
│   │   └── siteData.js           # Database konten, produk, artikel, & galeri
│   ├── App.jsx                   # Router & manajemen state aplikasi
│   ├── index.css                 # Styling Tailwind CSS
│   └── main.jsx                  # Entry point React
├── index.html                    # Root HTML file
├── tailwind.config.js            # Konfigurasi tema & warna Griya Fika
├── vite.config.js                # Konfigurasi bundler Vite
└── package.json                  # Dependensi proyek
```

---

Dibuat dengan dedikasi untuk kesempurnaan tampilan dan fungsi mebel kayu jati Griya Fika Jepara.
