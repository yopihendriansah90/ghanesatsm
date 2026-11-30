# Kebutuhan perbaikan QA landing page

**Versi 1.0 · 30 November 2026**

## Kebutuhan fungsional

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| REQ-001 | Pengunjung harus bisa membuka petunjuk arah menuju lokasi Ghanesa dari bagian Lokasi. | Tombol membuka Google Maps Directions melalui HTTPS dengan `api=1`. QA memastikan pin tujuan adalah lokasi Ghanesa pada Chrome desktop dan HP. URL lama yang menghasilkan 404 sudah diganti. |
| REQ-002 | Pengunjung harus menerima varian hero yang sesuai dengan layar. | Browser mengambil satu varian hero. Pengujian 390 px dengan DPR 2 memilih kandidat HP dan pengujian desktop 1440 px memilih kandidat desktop. Gambar mendapat prioritas tinggi, dan komposisi hero tetap terbaca. |
| REQ-003 | Halaman harus menunda gambar paket reguler dan foto alumni yang jauh di bawah layar. | Ikon paket memakai SVG ringkas. Foto memiliki `srcset`, `sizes`, `width`, `height`, dan pemuatan malas. Pada profil HP, foto alumni belum diminta saat halaman baru dibuka di posisi awal. Foto dan lightbox tampil setelah galeri digunakan. |
| REQ-004 | Halaman harus mendapatkan CSS Tailwind dari aset lokal. | Saat `cdn.tailwindcss.com` diblokir, hero, menu, dan paket tampil seperti pada uji acuan. Menu HP tertutup saat dimuat, bisa dibuka, dan bisa ditutup dengan Escape. CSS tersedia lewat server lokal, launcher Windows, dan hasil build. |
| REQ-005 | Pengunjung harus bisa membuka lightbox alumni dengan klik, sentuhan, dan keyboard. | Thumbnail dapat difokuskan dan dibuka dengan Enter atau Space. Dialog punya nama yang terbaca, Escape menutupnya, dan fokus kembali ke thumbnail pemicu. Kontrol serta gestur geser yang ada tetap berfungsi. |
| REQ-006 | Pengunjung harus bisa membaca keterangan alumni dan petunjuk geser. | Teks penting berukuran minimum 13 px pada layar 320 dan 390 px. Warna teks mencapai minimal 4,5:1 terhadap latar yang digunakan. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| REQ-007 | Halaman harus menampilkan ikon yang sekarang memakai Material Symbols dengan aset lokal. | Simbol yang tampil diganti dengan SVG lokal. Nama ligatur seperti `directions_car` tidak terlihat sebagai teks. Permintaan font Material Symbols hilang dari waterfall. |
| REQ-008 | Build harus menerbitkan aset publik yang masih diperlukan oleh halaman dan varian promo yang didukung. | Setelah pemeriksaan referensi runtime, `manual.png`, `matick.png`, dan `oke-original.jpg` dikeluarkan dari build jika tidak dipakai. Build promo musiman, promo reguler, dan keadaan promo nonaktif bebas dari 404 aset. |
| REQ-009 | Perbaikan harus mempertahankan jalur pembaruan promo dan pendaftaran. | Dashboard dapat menyimpan perubahan promo. Enam CTA paket membuka form dan menghasilkan pesan WhatsApp yang memuat paket dan data uji yang sesuai. FAQ, navigasi, serta animasi kupon dan mode Kurangi Gerakan lolos regresi. |

## Kebutuhan nonfungsional

| ID | Target | Pengukuran |
|---|---|---|
| NFR-001 | Transfer awal maksimum 1 MB desimal. | Catat byte transfer sebelum 2,5 detik atau sebelum LCP bila LCP terjadi lebih awal. Hitung byte jaringan pada interval itu, termasuk byte dari permintaan yang masih berlangsung. Gunakan median tiga kali uji pada profil HP 5 Mbps. |
| NFR-002 | Median LCP lab ≤2,5 detik pada HP 390 px, DPR 2, unduh 5 Mbps, unggah 750 kbps, RTT 150 ms dan CPU 4× lebih lambat. | Jalankan tiga navigasi baru dengan cache kosong dan posisi awal halaman. LCP harus mencatat kandidat final, bukan sementara saat pengujian berhenti. Hero WebP ditargetkan ≤80 kB untuk HP dan ≤150 kB untuk desktop. |
| NFR-003 | CLS ≤0,1 dan halaman tidak melebar secara horizontal pada lebar 320, 390, 768, 1024 dan 1440 px. | Catat CLS tanpa interaksi di pengujian lab. Periksa lebar dokumen dan apakah konten penting terpotong pada setiap ukuran. |
| NFR-004 | Kontrol utama memiliki fokus keyboard yang terlihat. | Uji Tab, Shift+Tab, Enter, Space dan Escape pada menu, kedua CTA promo, serta galeri. Periksa kontrol dan fokus pada mode Kurangi Gerakan. [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) |
| NFR-005 | Build dapat direproduksi dan hanya menerbitkan website publik. | Instal dependensi dari lockfile, jalankan tes dan build pada checkout bersih. Periksa bahwa `dist/` berisi aset yang dipakai dan bahwa data promo mentah, dashboard, kode build, serta dokumen internal tetap di luar distribusi. |

## Di luar ruang lingkup

- Redesign halaman, penggantian latar Nataru, harga atau isi paket, dan perubahan jadwal aktivasi promo.
- Penggantian dashboard lokal dengan dashboard daring, perubahan kontrak data promo, dan perubahan nomor WhatsApp.
- Penambahan layanan analitik atau migrasi hosting. Kinerja pengunjung produksi hanya bisa dibandingkan apabila data produksi tersedia.
