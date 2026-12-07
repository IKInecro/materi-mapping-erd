---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

scope: single-page static site, mobile-first, 8 layar (menu + 7 poin)
mode: read

audience: mahasiswa Basis Data MNC University, buka dari HP, butuh inti materi cepat
job: paham aturan mapping ERD lalu bisa menebak hasil konversi
action: pilih poin, tap diagram/kartu, lanjut poin berikutnya
proof: 7 poin A–G dari materi P5, tabel perbandingan, diagram ERD notasi Chen
constraints: tanpa build/dependency, GitHub Pages, SFX dari portofolio-game-revamp

## Direction contract

THESIS: materi ERD disusun sebagai level game; setiap aturan bisa disentuh dan dibalik
jadi bentuk tabelnya, bukan artikel bergulir dengan definisi panjang.

OWN-WORLD: kertas #FAFAFA, tinta #111, border 3px, bayangan keras 8px tanpa blur;
kuning #FACC15 (menu/aksi), pink #FF4D8D (petunjuk), biru #0038FF (fokus/tautan),
hijau #22C55E (hasil konversi benar), oranye #FF5500 (pelanggaran). VCR OSD Mono untuk
chrome dan angka, Oswald untuk judul, Space Grotesk untuk isi, JetBrains Mono untuk skema.

STORY: pembaca paham bahwa mapping adalah penerjemahan aturan, bukan menggambar ulang,
lalu berani menebak bentuk tabel sebelum kartu dibalik.

FIRST VIEWPORT: chrome tipis di atas (MENU, kode P5, toggle SFX/invert), judul besar
MAPPING ERD dengan garis bawah tebal, satu kalimat tesis, grid 7 kartu level dua kolom
(nomor + kode + judul + pancingan), meter progres "0/7" menempel di bawah grid.

FORM: level-select arcade brutalist. seed: none — no roll was run; the world is pinned by the user's words (neo-brutalist like portofolio-game-revamp) and by OWN-WORLD above, so there is no seed reference to corroborate.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish
review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
