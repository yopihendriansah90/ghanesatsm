# Backlog QA landing page Ghanesa

**Versi 1.0 · 30 November 2026**

Semua item berstatus **Selesai di build lokal**. P1 dikerjakan lebih dahulu, lalu P2 dan verifikasi regresi. Ukuran S berarti perubahan terpusat, M melibatkan beberapa komponen, dan L memerlukan perubahan alur build. Ukuran ini relatif terhadap item lain di backlog. [Bukti verifikasi](verification.md)

| Urutan | ID | Prioritas | Item dan hasil yang diharapkan | Ukuran | Dependensi | Kebutuhan |
|---:|---|---|---|---|---|---|
| 1 | QA-001 | P1 | **Pulihkan Petunjuk Arah.** Tombol membuka rute ke pin Ghanesa yang terverifikasi. | S | — | REQ-001 |
| 2 | QA-002 | P1 | **Ringankan hero.** Kandidat responsif terpilih dan dibawa ke depan antrean unduhan. | M | — | REQ-002, NFR-001, NFR-002 |
| 3 | QA-003 | P1 | **Kurangi beban di bawah layar.** Ikon paket ringan dan foto alumni dimuat sesuai kebutuhan. | M | — | REQ-003, NFR-001, NFR-003 |
| 4 | QA-004 | P1 | **Kompilasi Tailwind secara lokal.** Tampilan dan dashboard tetap bekerja ketika CDN diblokir. | L | — | REQ-004, REQ-009, NFR-005 |
| 5 | QA-005 | P1 | **Buka galeri lewat keyboard.** Fokus, aktivasi, penutupan dialog, dan swipe berfungsi. | M | QA-003 untuk integrasi thumbnail | REQ-005, NFR-004 |
| 6 | QA-006 | P1 | **Perjelas keterangan galeri.** Teks penting memenuhi ukuran dan kontras yang ditetapkan. | S | — | REQ-006 |
| 7 | QA-007 | P2 | **Ganti font ikon penuh.** Kontrol memakai SVG lokal dan permintaan font Material Symbols hilang. | M | — | REQ-007, NFR-001 |
| 8 | QA-008 | P2 | **Rapikan aset distribusi.** Aset lama yang telah dipastikan tidak dipakai keluar dari daftar publik. | S | QA-002, QA-003, QA-007 | REQ-008, NFR-005 |
| 9 | QA-009 | Verifikasi | **Ukur ulang dan cek regresi.** Bandingkan tiga pengukuran per profil dan lampirkan bukti alur dasar. | M | QA-001 sampai QA-008 | REQ-009, NFR-001 sampai NFR-005 |

Temuan audit pengiriman gambar dipisah menjadi QA-002 dan QA-003 agar bisa dikerjakan terpisah. [Spesifikasi dan baseline](spec.md)

Tutup setiap item setelah kriteria penerimaan, tugas, dan skenario terkait punya bukti. Jika verifikasi gagal, catat profil dan hasil aktual pada item tersebut. [Requirements](requirements.md) · [Tugas](tasks.md) · [Rencana pengujian](test-plan.md)
