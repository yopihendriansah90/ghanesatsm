# Rencana pengujian landing page Ghanesa

**Versi 1.0 · 30 November 2026**

## Lingkungan dan data

- Gunakan build dari revisi yang dicatat dan Node 24. Dari checkout bersih jalankan `npm ci`, `npm test`, dan `npm run build`. Jalankan `npm run dev` untuk memeriksa server lokal serta dashboard, dan sajikan `dist/` dari server statis lokal untuk menguji hasil distribusi.
- Uji Chrome desktop dan HP emulasi pada 320, 390, 768, 1024 dan 1440 px. Tambahkan satu pemeriksaan Safari pada iPhone fisik untuk Maps, foto alumni, dan pengalihan aplikasi WhatsApp jika perangkat tersedia. Catat sebagai belum diuji jika perangkat tidak tersedia.
- Gunakan data dummy dalam form. Cegat navigasi browser ke `wa.me` sebelum permintaan diteruskan, lalu periksa nomor tujuan, nama paket, isi formulir, durasi, dan keterangan SIM A pada URL yang terbentuk.
- Gunakan build promo Desember, promo aktif reguler, dan promo nonaktif. Uji varian data dengan direktori fixture atau salinan terisolasi agar data promo aktif di workspace tidak berubah.

## Skenario dan bukti

| ID | Skenario | Bukti lulus |
|---|---|---|
| QA-T01 | Buka **Lihat Petunjuk Arah** di desktop dan HP. | Google Maps Directions terbuka, tanpa HTTP 404, dengan pin tujuan Ghanesa yang sesuai listing dan alamat saat ini. Catat URL dan tangkapan hasil. |
| QA-T02 | Muat beranda cold-cache di HP dan desktop, dengan panel Network terbuka. | Hero memakai satu kandidat yang tepat dan mendapat prioritas tinggi. File masuk anggaran. Periksa bahwa foto, tajuk dan CTA serasi dengan baseline, termasuk fallback PNG yang diuji terpisah. |
| QA-T03 | Muat awal pada posisi atas, lalu gulir ke paket dan galeri. | Tidak ada permintaan PNG ikon lama maupun foto alumni jauh di bawah layar pada awal uji. Foto dimuat setelah didekati, tetap proporsional, dan foto asli tersedia saat lightbox dibuka. |
| QA-T04 | Blokir Play CDN. Buka website melalui server lokal, launcher Windows, dan hasil build. | Tata letak setara dengan uji tanpa pemblokiran. Menu HP tertutup pada awal, bisa dibuka, dan Escape menutupnya. Kelas promo musiman, reguler, dan nonaktif bekerja. |
| QA-T05 | Gunakan Tab menuju thumbnail, Enter dan Space untuk membuka, lalu Escape untuk menutup. Ulangi dengan klik, tap, dan swipe. | Nama tombol dan dialog terbaca pada accessibility tree. Fokus awal masuk dialog dan kembali ke pemicu saat ditutup. Swipe menggeser foto tanpa membuka dialog. |
| QA-T06 | Inspeksi keterangan dan petunjuk geser pada 320 dan 390 px. | Ukuran teks yang dihitung minimal 13 px dan rasio terhadap latar minimal 4,5:1. Simpan hasil pengukuran kontras dan contoh hasil render. |
| QA-T07 | Kunjungi bagian yang memakai Material Symbols dan periksa waterfall. | Ikon tampil dengan label kontrol yang sesuai, tanpa teks ligatur yang terlihat. Tidak ada unduhan font Material Symbols. |
| QA-T08 | Bangun tiga varian promo dan muat aset dari `dist/`. | Aset yang dirujuk mengembalikan 200 dengan jenis konten tepat. Aset lama yang tidak dipakai sudah dikeluarkan. Data mentah, dashboard, dan dokumen internal tidak tampil di direktori distribusi. |
| QA-T09 | Buka menu dengan keyboard, gunakan FAQ, dan isi form pada enam CTA. Simpan perubahan promo di dashboard fixture. | Menu bisa ditutup dengan Escape, FAQ membuka satu item, form kosong ditolak, dan fokus awal benar. URL WhatsApp yang dicegat memuat paket dan data dummy yang cocok. Hasil simpan memperbarui HTML publik. |
| QA-T10 | Periksa lima lebar layar, tampilan promo, dan mode Kurangi Gerakan. | Tidak ada overflow horizontal atau clipping konten penting. Kupon desktop masuk serempak, tiap kupon HP masuk saat terlihat, dan kembang api menyusul sekali. Kedua kupon tampil statis saat Kurangi Gerakan aktif. |
| QA-T11 | Ukur performa sebelum dan sesudah perubahan pada profil yang sama. | Median tiga run memenuhi NFR-001 dan NFR-002, serta CLS memenuhi NFR-003. Lampirkan waterfall, kandidat LCP, dan hasil byte awal. |

## Protokol pengukuran

1. Ambil tiga run per profil untuk sebelum dan sesudah. Gunakan Chrome dengan cache dinonaktifkan pada setiap navigasi baru. Tunggu sampai pemuatan selesai dan kandidat LCP final stabil. Mulai di posisi teratas tanpa interaksi.
2. Catat tiga profil utama. Gunakan desktop 1440 px tanpa pembatasan, HP 390 px dengan DPR 2 tanpa pembatasan, dan HP 390 px DPR 2 dengan unduh 5 Mbps, unggah 750 kbps, RTT 150 ms, serta CPU 4× lebih lambat. Profil 1,6 Mbps dapat dipakai sebagai uji tambahan apabila hasilnya dicatat terpisah.
3. Tangkap FCP, LCP, CLS, elemen LCP, URL gambar, dan byte total selama pemuatan awal. Untuk anggaran byte, catat transfer jaringan hingga LCP atau 2,5 detik, mana yang lebih dulu. Sertakan byte dari unduhan yang masih berlangsung, misalnya dengan event data jaringan pada Chrome DevTools Protocol.
4. Simpan versi Chrome, platform, revisi, hasil setiap run, median, dan waterfall. Bila sebuah run tidak mencapai LCP final karena batas waktu, tandai belum selesai dan ulangi. Bandingkan hasil lab dengan [baseline audit](spec.md) secara terpisah dari data lapangan. [Panduan Web Vitals](https://web.dev/articles/vitals)
