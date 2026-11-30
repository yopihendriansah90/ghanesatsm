# Spesifikasi perbaikan landing page Ghanesa

**Versi 1.0 · 30 November 2026 · Diimplementasikan dan diverifikasi lokal**

Pekerjaan ini menerjemahkan audit landing page Ghanesa Tasikmalaya menjadi paket perbaikan yang bisa dikerjakan dan diuji. Sasarannya ialah mempercepat pemuatan beranda, memulihkan tombol petunjuk arah, dan membuat galeri alumni dapat digunakan dengan keyboard. Pengunjung tetap dapat melihat paket serta memulai konsultasi atau pendaftaran lewat WhatsApp. Admin tetap memperbarui promo melalui dashboard lokal.

## Bukti awal

Audit QA 30 November 2026 mencatat lima temuan P1 dan dua temuan P2. Chrome menguji server lokal dengan cache kosong, satu kali per profil.

| Profil | FCP | LCP | CLS |
|---|---:|---:|---:|
| Desktop 1440 px, tanpa pembatasan | 1,60 dtk | 2,14 dtk | 0,0002 |
| HP 390 px, tanpa pembatasan | 0,62 dtk | 1,07 dtk | 0,0000 |
| HP 390 px, unduh 5 Mbps, RTT 150 ms, CPU 4× lebih lambat | 4,05 dtk | 21,85 dtk | 0,0006 |

Profil 5 Mbps mentransfer 13,1 MB, termasuk 11,9 MB gambar. Hero berbobot 1,91 MB, ikon PNG kartu reguler 5,87 MB, dan foto alumni 3,40 MB. Font ikon mentransfer sekitar 724 kB. Uji enkode hero menghasilkan WebP sekitar 45 kB pada 900 px dan 114 kB pada 1600 px. Angka enkode hanya bukti peluang penghematan.

Tombol arah menghasilkan HTTP 404. Ketika CDN Tailwind diblokir, menu tertutup tetap terlihat dan tinggi header pada 390 px berubah dari 68 menjadi 145 px. Foto alumni dapat dibuka lewat klik, dengan keterangan sekitar 10–11 px dan kontras 3,2:1. Audit awal belum mencakup pembaca layar, perangkat iPhone fisik, ataupun data pengguna produksi.

## Dokumen kerja

| Dokumen | Isi |
|---|---|
| [Backlog](backlog.md) | Prioritas, dependensi, dan hasil yang diharapkan per item |
| [Requirements](requirements.md) | Perilaku yang harus dipenuhi, ukuran keberhasilan, dan ruang lingkup |
| [Desain teknis](design.md) | Strategi aset, build lokal, tautan Maps, dan interaksi galeri |
| [Tugas implementasi](tasks.md) | Daftar tugas berurutan dengan verifikasi per tugas |
| [Rencana pengujian](test-plan.md) | Skenario QA, metode ukur, dan bukti yang harus dicatat |
| [Hasil verifikasi](verification.md) | Pengukuran sebelum–sesudah, hasil regresi, dan batas pengujian |

## Urutan pengerjaan

1. Pulihkan petunjuk arah dan pastikan pin Ghanesa benar.
2. Optimalkan hero, gambar di bawah layar, dan CSS yang dibutuhkan saat pemuatan awal.
3. Perbaiki akses keyboard dan keterbacaan galeri alumni. Lanjutkan dengan ikon Material Symbols dan aset distribusi lama.
4. Jalankan pengujian regresi dan bandingkan median dari tiga pengukuran dengan baseline audit. Target lab ialah LCP ≤2,5 detik pada profil HP 5 Mbps dan transfer awal ≤1 MB.

Target lab berlaku pada konfigurasi pengujian dalam [rencana pengujian](test-plan.md). Evaluasi persentil ke-75 dari kunjungan nyata dilakukan setelah rilis jika pengukuran produksi tersedia. [Panduan Web Vitals](https://web.dev/articles/vitals)
