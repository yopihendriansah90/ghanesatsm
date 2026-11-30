# Hasil implementasi dan verifikasi QA

**30 November 2026 · Build lokal · Chrome 158.0.8127.88 · Node 24.22.3**

Semua item backlog sudah diterapkan dan diverifikasi pada build lokal. Detail skenario dan batas pengujian dicatat di bawah. [Backlog](backlog.md) · [Tugas implementasi](tasks.md)

## Performa sebelum dan sesudah

Pengujian menggunakan tiga navigasi baru per profil dengan cache dinonaktifkan. Angka waktu ditulis dalam detik. Profil HP yang dibatasi memakai viewport 390 × 844 px, DPR 2, unduh 5 Mbps, unggah 750 kbps, RTT 150 ms, dan CPU 4× lebih lambat.

| Profil | LCP sebelum, tiga run | Median sebelum | LCP sesudah, tiga run | Median sesudah |
|---|---|---:|---|---:|
| Desktop 1440 px, tanpa pembatasan | 3,252 · 1,628 · 1,136 | 1,628 | 4,424 · 1,196 · 0,748 | 1,196 |
| HP 390 px, tanpa pembatasan | 1,708 · 0,808 · 0,988 | 0,988 | 0,944 · 0,428 · 0,812 | 0,812 |
| HP 390 px, 5 Mbps | 21,312 · 21,516 · 21,944 | 21,516 | 0,956 · 0,804 · 1,072 | 0,956 |

| Target pada profil HP 5 Mbps | Hasil | Status |
|---|---:|---|
| Median LCP ≤2,5 detik | 0,956 detik | Lulus |
| Median transfer sebelum LCP atau 2,5 detik ≤1 MB | 202.424 byte | Lulus |
| CLS ≤0,1 | 0,0006 maksimum | Lulus |
| Hero HP ≤80 kB dan hero desktop ≤150 kB | 46.836 byte dan 117.228 byte | Lulus |

Median transfer keseluruhan saat membuka beranda pada profil HP 5 Mbps turun dari **12.944.424** menjadi **617.783 byte**, atau sekitar **95%**. Untuk profil tersebut, kandidat LCP sesudah perubahan adalah paragraf pembuka. Pada profil tanpa pembatasan kandidat LCP adalah gambar hero WebP. Salah satu run desktop sesudah mencapai 4,424 detik dan tetap tercatat dalam hasil. Angka ini berasal dari lab lokal.

Pada rekaman tambahan di profil 5 Mbps, hero HP diminta pada 201 ms dengan prioritas `High` dan selesai pada 694 ms. Browser mengambil satu varian hero. Foto alumni, font Material Symbols, dan Tailwind Play CDN tidak muncul dalam rekaman pemuatan awal. [Waterfall jaringan Chrome](performance-waterfall.json)

## Regresi fungsional

| Skenario | Bukti lokal |
|---|---|
| QA-T01 · Petunjuk arah | Google Maps Directions mengembalikan 200 dan memilih **Kursus Mengemudi Mobil Ghanesa Tasikmalaya, Jl. BKR, Kahuripan, Tawang** di Chrome desktop dan HP emulasi. |
| QA-T02 · Hero | Diambil sebagai WebP 900 px pada HP dan WebP 1600 px pada desktop. Pengujian tanpa kandidat WebP memuat PNG fallback. Render visual HP dan desktop diperiksa. |
| QA-T03 · Pemuatan galeri | Foto alumni belum diminta pada posisi awal. Thumbnail WebP dimuat saat galeri didekati, foto PNG asli dipakai saat pratinjau dibuka. Ikon paket lama diganti SVG. |
| QA-T04 · CSS lokal | Saat CDN diblokir, CSS lokal tampil, menu HP mula-mula tertutup, tombol membukanya, dan Escape menutupnya. Alur skrip npm dan build diuji. Pembukaan tab otomatis dari launcher Windows tidak dijalankan dalam pengujian headless. |
| QA-T05 · Galeri | Enter dan Space membuka foto, fokus awal berada di tombol tutup, dan Escape mengembalikan fokus ke thumbnail. Swipe pindah foto tanpa membuka dialog, tap berikutnya membuka pratinjau. |
| QA-T06 · Keterbacaan | Keterangan terukur 13 px pada lebar 320 dan 390 px. Warna `#54667b` terhadap latar paling gelap `#f8fcff` pada gradasi galeri menghasilkan rasio 5,71:1. |
| QA-T07 · Ikon | Sprite SVG dan ikon paket tersedia di build. Font Material Symbols tidak diminta. |
| QA-T08 · Distribusi | Markup dan referensi aset diperiksa untuk Nataru, promo reguler, dan promo nonaktif. Data mentah, dashboard, dan dokumen tetap di luar distribusi. Aset lama yang tidak dipakai dikeluarkan dari daftar publik. |
| QA-T09 · Pendaftaran dan admin | Keenam CTA menghasilkan pesan WhatsApp sesuai paket. Navigasi dicegat sebelum pengiriman. FAQ membuka satu jawaban. Uji UI Simpan & Generate di fixture memperbarui HTML publik fixture tanpa mengubah promo aktif. |
| QA-T10 · Responsif dan animasi | Tidak ada overflow pada 320, 390, 768, 1024 dan 1440 px. Animasi desktop serempak, animasi HP mengikuti visibilitas kupon, kembang api menyusul sekali, dan kedua kupon statis dalam mode Kurangi Gerakan. |
| QA-T11 · Pengukuran | Tiga run per profil dan waterfall tersedia. Ambang lab utama tercapai. |

`npm ci`, `npm test` dengan 11 tes lulus, dan `npm run build` berhasil pada alur Node 24. HTML publik juga cocok dengan hasil generator.

## Batas pengujian

Safari pada iPhone fisik, pembaca layar, penerusan pesan ke aplikasi WhatsApp, dan persentil performa pengguna produksi masih memerlukan verifikasi di perangkat atau lingkungan yang sesuai.
