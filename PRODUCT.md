# PRODUCT

Catatan: disusun dari brief yang sudah disetujui di chat (bukan interview ulang).
Asumsi ditandai `[asumsi]`.

## Apa ini
Situs materi kuliah Basis Data: **Mapping ERD — konversi ERD ke model relasional**.
Tujuh poin materi (A–G) disajikan sebagai layar game: menu level, lalu satu layar per poin.

## Untuk siapa
`[asumsi]` Mahasiswa MNC University yang belajar Basis Data, mayoritas buka dari HP,
sering di sela waktu (angkat tangan, kelas, malam sebelum tugas). Bukan dosen, bukan praktisi.

## Masalah yang dipecahkan
Materi aslinya PDF 17 halaman + slide. Di HP itu berat dibaca: dinding teks, tabel kecil,
harus scroll bolak-balik. Yang dibutuhkan: inti tiap poin, diagram yang bisa disentuh,
dan hasil konversi yang kelihatan langsung — bukan definisi panjang.

## Prinsip isi
- Satu layar = satu poin. Bisa selesai < 60 detik per poin.
- Teks minimum: hook 1 kalimat, 3–5 chip poin kunci, tabel ringkas, kotak "petunjuk".
- Konsep yang biasanya teks (contoh konversi) dijadikan diagram yang bisa di-tap.
- Tiap poin dibuka blok **"Apa itu X?"**: definisi 1 kalimat + 2–3 poin + contoh
  (dunia nyata → database). Teksnya identik dengan deck `ppt-mapping-erd`.
- Diagram: tap elemen → **card melayang** nempel di elemen (judul + perannya, jadi apa di tabel).
  Caption di bawah diagram dihapus.
- Quiz "Cek paham" tidak ditampilkan (data `quiz` masih disimpan, UI-nya dilewati).
- Istilah database ditulis apa adanya (entity, primary key, foreign key, 1NF) — ini materi kuliah.

## Sukses
- Mahasiswa bisa nyebut ulang aturan inti tiap poin setelah main sekali.
- Nggak ada scroll horizontal, nggak ada teks kepotong di 360px.
- Balik lagi kapan pun, progres poin yang sudah dibuka masih kelihatan.

## Batasan
- Mobile-first; desktop cuma di-center.
- Static hosting GitHub Pages: tanpa server, tanpa build step, tanpa dependency.
- Bahasa Indonesia santai-tapi-teknis (istilah Inggris tetap).
- Visual: neo-brutalis game, mengikuti `portofolio-game-revamp` (paper, ink, border tebal,
  hard shadow, font VCR/Space Grotesk, SFX). SFX wajib ikut.
- Nama anggota tidak ditampilkan. Nama kelompok tampil sebagai `mpruy`;
nama dosen diambil dari makalah P5 yang sudah disusun, bukan karangan.

## Non-goal
- Bukan LMS: tanpa login, tanpa nilai, tanpa backend.
- Bukan pengganti makalah; ini ringkasan yang bisa diulang.
- Tanpa animasi 3D berat / WebGL.
