# Tugas implementasi perbaikan QA

**Versi 1.0 · 30 November 2026**

Tugas berikut sudah diimplementasikan dan diverifikasi pada build lokal. ID tugas dipakai untuk menelusuri hasil implementasi dan bukti pengujian.

## Tahap 0 — Siapkan acuan

- [x] **TASK-001** [REQ-009, NFR-001, NFR-002, NFR-003] QA-009. Catat revisi, kondisi perubahan lokal yang masuk dalam build, versi browser, profil jaringan, dan kandidat LCP. Ambil tiga pengukuran baseline sebelum patch performa digabung. Verifikasi dengan format pada [rencana pengujian](test-plan.md).

## Tahap 1 — Pulihkan petunjuk arah dan percepat pemuatan

- [x] **TASK-002** [REQ-001] QA-001. Cocokkan listing Ghanesa dengan peta tertanam, susun Directions URL, lalu ganti tautan tombol pada HTML publik. Verifikasi lewat QA-T01.
- [x] **TASK-003** [REQ-002, NFR-002] QA-002. Ekspor hero WebP 900 dan 1600 px, catat ukuran file, dan cocokkan komposisi. Verifikasi batas 80 dan 150 kB serta cek visual desktop dan HP lewat QA-T02.
- [x] **TASK-004** [REQ-002, NFR-001, NFR-005] QA-002. Pasang `picture` hero, prioritas unduh, dan fallback PNG. Tambahkan aset serta MIME WebP ke jalur publik. Verifikasi hanya satu varian diminta dan aset terbit lewat QA-T02 dan QA-T08.
- [x] **TASK-005** [REQ-003, NFR-001] QA-003. Ganti ikon PNG kartu reguler dengan SVG lokal sambil mempertahankan ukuran dan label kontrol. Verifikasi kartu tampil lengkap dan permintaan PNG lama berhenti lewat QA-T03.
- [x] **TASK-006** [REQ-003, REQ-005, NFR-003] QA-003. Buat varian thumbnail alumni, pasang atribut responsif, dan arahkan lightbox ke foto asli saat dibuka. Verifikasi waterfall awal, pemilihan ukuran, dan foto sesudah carousel digeser lewat QA-T03.
- [x] **TASK-007** [REQ-004, NFR-005] QA-004. Pin Tailwind di lockfile, pindahkan tema, dan konfigurasi pemindaian kelas sumber serta template promo. Verifikasi CSS terkompilasi memuat kelas untuk kondisi Nataru, reguler, dan nonaktif lewat QA-T04.
- [x] **TASK-008** [REQ-004, REQ-009, NFR-005] QA-004. Tautkan CSS lokal, hapus runtime Play CDN, dan hubungkan kompilasi ke npm, server lewat launcher, serta build. Perbarui instruksi persiapan checkout bersih. Verifikasi launcher, `npm run dev`, build, dan skenario CDN diblokir lewat QA-T04 dan QA-T08.

## Tahap 2 — Perbaiki galeri dan aset pendukung

- [x] **TASK-009** [REQ-005, NFR-004] QA-005. Gunakan tombol thumbnail asli dan dukung alur fokus dialog. Verifikasi Enter, Space, Escape, kembalinya fokus, serta klik, tap, dan swipe lewat QA-T05.
- [x] **TASK-010** [REQ-006] QA-006. Perbesar keterangan dan petunjuk geser, lalu sesuaikan warna teks. Verifikasi ukuran dan kontras pada 320 dan 390 px lewat QA-T06.
- [x] **TASK-011** [REQ-007, NFR-001] QA-007. Ganti pemakaian Material Symbols dengan SVG dan hapus pemuatan font. Verifikasi nama aksesibel, kemunculan ikon, dan waterfall lewat QA-T07.
- [x] **TASK-012** [REQ-008, NFR-005] QA-008. Tinjau daftar aset dan template varian promo, lalu keluarkan aset usang yang terkonfirmasi dari distribusi tanpa menghapus file sumbernya. Verifikasi direktori output dan risiko 404 lewat QA-T08.

## Tahap 3 — Verifikasi kesiapan rilis

- [x] **TASK-013** [REQ-009, NFR-003, NFR-004, NFR-005] QA-009. Jalankan tes, build, dan skenario regresi pada build yang sama. Verifikasi data dummy enam paket, generator promo, menu, FAQ, animasi, dan lima ukuran layar lewat QA-T08, QA-T09 dan QA-T10.
- [x] **TASK-014** [REQ-002, NFR-001, NFR-002, NFR-003] QA-009. Ulangi tiga pengukuran per profil, bandingkan dengan baseline, dan catat median serta waterfall. Verifikasi ambang di QA-T11. Lampirkan hasil aktual dan daftar perangkat yang masih perlu diuji.

[Backlog](backlog.md) · [Requirements](requirements.md) · [Desain teknis](design.md) · [Rencana pengujian](test-plan.md)

[Hasil verifikasi](verification.md)
