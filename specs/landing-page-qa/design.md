# Desain teknis perbaikan QA

**Versi 1.0 · 30 November 2026**

Website tetap berupa HTML statis, CSS, dan JavaScript tanpa framework aplikasi. Node.js menjalankan dashboard dan generator promo. Konfigurasi repo memakai Cloudflare dengan output `dist/`. Gunakan Node 24 sesuai `.node-version` dalam pengujian build.

## Lalu lintas dan aset

| Area | Rancangan | Kebutuhan |
|---|---|---|
| Petunjuk arah | Gunakan `https://www.google.com/maps/dir/?api=1&destination=...`. Set tujuan ke listing Ghanesa yang diverifikasi dari peta dan tautan ulasan saat ini. Tambahkan `destination_place_id` jika ID dapat diverifikasi. Gunakan peta tertanam yang sekarang sebagai panduan pencocokan tujuan. | REQ-001 |
| Hero | Gunakan `<picture>` dekoratif sebagai lapisan visual absolut di dalam area hero. Sediakan WebP 900 dan 1600 px serta PNG yang ada sebagai fallback. Gunakan `fetchpriority="high"` pada `img`, dimensi eksplisit, `object-fit: cover` dan posisi potong yang mengikuti hero saat ini. Singkirkan deklarasi latar CSS lama setelah lapisan `picture` siap agar browser tidak mengunduh PNG kedua saat WebP digunakan. | REQ-002, NFR-001, NFR-002 |
| Paket reguler | Ganti ikon PNG yang digunakan kartu dengan SVG lokal. Pertahankan arti ikon, tata letak, dan ukuran visual yang sekarang. Letakkan dimensi eksplisit dan pemuatan malas pada ikon yang jauh dari layar awal. | REQ-003, NFR-001 |
| Foto alumni | Sediakan thumbnail WebP kandidat sekitar 440 dan 760 px (lebar asli foto). Tentukan `sizes` dari lebar galeri untuk tata letak satu dan tiga kolom. Pertahankan foto resolusi tinggi sebagai sumber lightbox dan muat ketika dialog dibuka. | REQ-003, REQ-005, NFR-003 |
| Material Symbols | Inventaris simbol yang dipakai langsung atau disisipkan lewat JavaScript, termasuk kontrol galeri dan testimoni. Sajikan SVG lokal, pertahankan nama aksesibel dari kontrol yang ada, lalu lepas permintaan font Material Symbols dan aturan ligaturnya. | REQ-007, NFR-001 |
| Distribusi | Catat aset WebP, SVG, dan CSS baru pada jalur publik. Tambahkan MIME `image/webp` pada server lokal. Hapus aset lama dari daftar publik hanya setelah memeriksa HTML, stylesheet, JavaScript, dan varian promo hasil generator. `oke-background.png` masih dipakai tema promo reguler. | REQ-008, NFR-005 |
| Logo dan ikon sosial | Sajikan WebP berukuran sesuai bidang tampilan untuk logo dan ikon sosial. Pakai PNG 48 px terpisah untuk favicon. Dashboard memakai aset logo yang sama seperti website. | REQ-003, NFR-001, NFR-005 |

## Build CSS lokal

- Pin Tailwind 3.4.17 sebagai dependensi build. Versi ini cocok dengan runtime yang terukur saat audit. Gunakan lockfile dan tambahkan input CSS dengan direktif Tailwind serta konfigurasi tema hasil pemindahan dari blok konfigurasi `index.html`.
- Pindai `index.html`, `script.js`, dan template publik dalam `tools/`. Daftarkan kelas utilitas yang dibentuk dinamis jika pemindaian tidak dapat membacanya. Uji promo aktif Nataru, aktif reguler, dan nonaktif sebelum menetapkan daftar kelas.
- Tambahkan skrip kompilasi yang menghasilkan `tailwind.generated.css` di root sebagai aset turunan. Muat sebelum stylesheet proyek. Jalankan kompilasi lewat `predev`, `predashboard`, `pretest`, dan `prebuild`. Ubah launcher Windows agar memakai `npm run dashboard -- --open`. Dokumentasikan `npm ci` sebagai persiapan checkout bersih.
- Salin CSS terkompilasi melalui daftar aset publik yang sama. `npm run generate` tetap memperbarui blok HTML dari data promo. Simpan dashboard hanya mengubah data dan teks dalam template dengan kelas yang sudah dipindai. Pengecekan build harus mencakup format hasil generator dan pemeriksaan tampilan saat CDN diblokir.

Memenuhi REQ-004, REQ-009 dan NFR-005.

## Galeri dan pendaftaran

- Jadikan thumbnail sebagai tombol asli berlabel yang menyebut foto alumni yang akan dibuka. Pertahankan `figure` dan teks keterangannya. Catat tombol pemicu ketika membuka dialog dan kembalikan fokus saat dialog ditutup. Tempatkan fokus awal pada tombol tutup.
- Bedakan gestur swipe yang menggeser carousel dengan aktivasi thumbnail agar swipe tidak membuka lightbox. Pertahankan tombol sebelumnya/berikutnya, Escape, indikator posisi, dan preferensi Kurangi Gerakan.
- Gunakan warna keterangan gelap yang diuji terhadap latar galeri dan ukuran minimum 13 px. Fokus thumbnail harus terlihat, termasuk di dekat tepi galeri yang memakai clipping.
- Pertahankan kontrak `data/promo.json`, pemilihan paket, generator WhatsApp, dan modal pendaftaran. Pengujian pesan harus menggunakan data dummy dan menghentikan navigasi sebelum dikirim ke WhatsApp.

Memenuhi REQ-005, REQ-006, REQ-009 dan NFR-004.

## Titik perubahan dalam repo

```text
index.html, script.js, style.css, oke-deal.css, regular-packages.css
  Konten publik, perilaku, tata letak, dan aset hero/galeri
tools/
  promo.mjs, server.mjs, build.mjs, oke-section.mjs
dashboard/
  Antarmuka admin lokal
data/
  promo.json
tests/
  promo.test.mjs
dist/
  Hasil distribusi publik
```

Sumber implementasi untuk keputusan di atas. [Tailwind Play CDN](https://v3.tailwindcss.com/docs/installation/play-cdn) · [Google Maps Directions](https://developers.google.com/maps/documentation/urls/get-started) · [Web Vitals](https://web.dev/articles/vitals)
