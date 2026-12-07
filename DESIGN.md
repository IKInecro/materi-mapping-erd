---
name: Mapping ERD — Database Quest
description: Tujuh poin Mapping ERD sebagai level-select arcade neo-brutalis, mobile-first.
colors:
  paper: "#fafafa"
  ink: "#111111"
  surface: "#ffffff"
  muted: "#555555"
  signal-yellow: "#facc15"
  signal-pink: "#ff4d8d"
  signal-blue: "#0038ff"
  signal-green: "#22c55e"
  signal-orange: "#ff5500"
  note-pink: "#ffe1ec"
  ink-on-yellow: "#3b3300"
  ink-on-green: "#06240f"
  bad-cell: "#ffe0d2"
  bad-cell-ink: "#7a1b00"
  good-tag: "#cff7da"
  good-note: "#146b33"
  bad-tag: "#ffd9c7"
  good-note-dark: "#5ee08c"
  paper-dark: "#0f0f12"
  ink-dark: "#f3f0e7"
  surface-dark: "#191920"
typography:
  display:
    fontFamily: "VCR OSD Mono, Courier New, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.03em"
  headline:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(3rem, 16vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 9.5vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-small:
    fontFamily: "Space Grotesk, Segoe UI, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Courier New, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  square: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
    padding: "0 9px"
    height: "40px"
  level-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "9px 10px 11px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "4px 7px"
  table-wrap:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
---

# Design System: Mapping ERD — Database Quest

## Overview

**Creative North Star: "Level Select Arcade, Printed on Office Paper"**

Neo-brutalis game: materi kuliah diperlakukan seperti tujuh level di mesin arcade, tapi digambar di atas kertas kerja. Tinta hitam pekat, garis 3px, bayangan keras tanpa blur, dan satu warna sinyal per poin. Tidak ada sudut membulat, gradien dekoratif, atau bayangan lembut — kedalaman selalu berupa offset padat, bukan cahaya.

Dunia ini diambil dari `portofolio-game-revamp` milik pemilik proyek (font, SFX, palet). Arah visual sudah dipatok di brief; tidak ada eksplorasi konsep ulang.

**Key Characteristics:**
- Kertas `#FAFAFA`, tinta `#111`, border 3px, hard shadow 8px.
- Warna sinyal dipakai hemat: kuning = aksi/menu, pink = petunjuk, biru = fokus, hijau = hasil benar, oranye = pelanggaran/weak entity.
- Display VCR OSD Mono untuk chrome dan label mesin; Oswald untuk judul; Space Grotesk untuk isi; JetBrains Mono untuk skema dan tabel.
- Bingkai ponsel: 480px maksimum, border di kiri-kanan, bayangan 14px di desktop.

## Colors

Palet kertas-dan-tinta dengan lima warna sinyal yang muncul sebagai penanda, bukan latar.

### Primary
- **Signal Yellow** (#FACC15): kartu level aktif/lebar, badge, meter progres, tombol lanjut, header tabel, kotak `flow-no`. Satu-satunya warna yang boleh memenuhi satu blok besar.
- **Signal Pink** (#FF4D8D): badge poin Atribut (perlakuan atribut) dan kotak PETUNJUK (`#FFE1EC` sebagai latar catatan, tinta tetap hitam).

### Secondary
- **Signal Blue** (#0038FF): badge poin Entitas dan weak entity (struktur kunci), plus cincin fokus keyboard (`outline: 3px`).
- **Signal Green** (#22C55E): hasil konversi benar, tag TABEL, tanda selesai (`OK`).
- **Signal Orange** (#FF5500): badge poin Multivalue — tempat pelanggaran 1NF benar-benar terjadi.

### Neutral
- **Paper** (#FAFAFA): latar aplikasi; grid 28px tipis di belakang frame.
- **Ink** (#111111): teks, border, bayangan, header tabel terbalik.
- **Surface** (#FFFFFF): semua kartu, panel, tabel, tombol.
- **Muted** (#555555): teks sekunder, caption, keterangan gambar.
- **Default selalu paper terang**; dark theme hanya aktif lewat toggle dan disimpan di localStorage. Dark memetakan paper → `#0F0F12`, ink → `#F3F0E7`, surface → `#191920`, muted → `#B6B0A3`; warna sinyal dinaikkan kecerlangannya (biru `#6D8CFF`, hijau `#3BE07B`, oranye `#FF7B36`).

### Named Rules
**The One Signal Rule.** Satu layar memakai kuning sebagai aksi utama; pink, biru, hijau, dan oranye hanya muncul pada badge, tag, atau hasil. Jangan mengecat dua blok besar dengan dua sinyal berbeda.

**The Paper Rule.** Latar selalu paper atau surface. Tidak ada warna sinyal sebagai latar halaman.

## Typography

**Display Font:** VCR OSD Mono (fallback Courier New)
**Headline Font:** Oswald (fallback Arial Narrow)
**Body Font:** Space Grotesk (fallback Segoe UI)
**Mono Font:** JetBrains Mono

**Character:** Mesin arcade bertemu catatan kuliah: huruf blok sempit untuk judul, mono berjarak lebar untuk label mesin, dan grotesk netral untuk kalimat yang harus dibaca.

### Hierarchy
- **Display** (600, `clamp(3rem, 16vw, 4.5rem)`, 0.86): judul menu `MAPPING / ERD`; "ERD" dibalut kotak kuning miring −1.2°.
- **Title** (600, `clamp(1.85rem, 9.5vw, 2.4rem)`, 0.94): judul tiap poin di samping badge huruf.
- **Headline** (600, 14–17px, 1.1): nama level di kartu menu.
- **Body** (400, 14.5–15px, 1.45–1.5): hook, isi tip, jawaban kuis. Lebar baris dibatasi 34–38ch.
- **Body Small** (400, 13px, 1.4–1.45): isi kartu reveal, jawaban kuis, catatan sebelum/sesudah.
- **Label** (400, 11px, letter-spacing 0.03–0.14em, uppercase): tombol chrome, label bagian, status bar. Label non-interaktif boleh 8–10px (VCR), teks fungsional tidak di bawah 11px.
- **Mono** (400–700, 9.5–12px): chip, isi tabel, caption diagram, skema relasi, atribut.

### Named Rules
**The Two-Voice Rule.** Oswald hanya untuk judul; VCR hanya untuk label mesin dan angka; kalimat penjelas tidak pernah memakai keduanya.

**The Micro-Label Floor.** Label dekoratif berletter-spacing boleh 8–10px; teks yang bisa dibaca sebagai instruksi (tombol, ringkasan, label bar) minimal 11px.

## Layout

Mobile-first, satu kolom di dalam frame ponsel. `.app` selebar 100% dengan `max-width: 480px`, tinggi `100dvh`, border 3px di kiri-kanan; pada ≥560px tinggi dibatasi `min(880px, 100dvh - 48px)`, margin 24px, dan bayangan 14px.

- Chrome atas: tombol MENU, kode + judul, toggle tema dan SFX.
- Main: padding `16px 16px 28px` (13px di ≤380px), scroll vertikal, `overflow-x: hidden`.
- Grid level: 2 kolom, gap 11px; kartu 07 melebar penuh. Tinggi minimum 116px (112px di ≤380px), kartu lebar 88px. Kaki kartu memuat satu baris skema contoh (mono 9px) dengan tanda `OK` inline saat sudah dibuka.
- Tabel: lebar penuh, `overflow-x: auto` untuk skema panjang; kolom pertama `nowrap`.
- Bar bawah: prev / meter + label / next, padding aman `env(safe-area-inset-bottom)`.
- Ritme blok: `margin-top: 24px` per bagian; label bagian 8px di atas isinya.

## Elevation & Depth

Kedalaman selalu hard shadow tanpa blur, diskalakan menurut kepentingan: 8px untuk panel besar dan tip, 6px untuk kartu level dan tabel, 4px untuk elemen dalam (kotak transformasi, baris relasi, kuis). Tombol memakai 3px.

Saat ditekan, elemen bergerak ke arah bayangan (translate 3–4px) dan bayangan mengecil ke nol; saat hover (hanya perangkat ber-hover) elemen terangkat 1–2px dan bayangan membesar. Tidak ada bayangan ambient, glow, atau blur.

### Shadow Vocabulary
- **Frame** (`14px 14px 0 var(--ink)`): frame aplikasi di desktop.
- **Panel** (`8px 8px 0 var(--ink)`): tip, boot card, tabel.
- **Card** (`6px 6px 0 var(--ink)`): kartu level, panel ERD.
- **Inline** (`4px 4px 0 var(--ink)`): kotak transformasi, baris relasi, kartu atribut.
- **Control** (`3px 3px 0 var(--ink)`): tombol chrome dan bar.

### Named Rules
**The Hard Offset Rule.** Bayangan selalu offset penuh tanpa blur. Jangan pernah menambahkan blur, opacity, atau warna selain tinta.

## Shapes

Sudut 0px di semua elemen: kartu, tombol, chip, tabel, badge. Bentuk yang berotasi hanya dua — kotak `ERD` di judul (−1.2°) dan badge huruf (−2°) — sebagai tanda tangan, bukan pola umum. Border selalu 3px solid tinta (2px untuk elemen dalam dan garis pemisah sel). Tidak ada clipping sudut membulat, tidak ada `clip-path` dekoratif.

## Components

### Buttons
- **Shape:** persegi, border 3px, bayangan 3px, tinggi minimum 40px.
- **Primary:** surface putih + teks tinta; aksi besar (lanjut, kembali ke menu) memakai kuning penuh dengan bayangan 5px.
- **Hover / Focus:** hover mengangkat 1px (bayangan 4px); aktif tenggelam 3px (bayangan 0). Fokus keyboard: outline biru 3px, offset 3px.
- **Disabled:** opacity 0.35, tanpa bayangan, kursor not-allowed.

### Chips
- **Style:** surface, border 2px, bayangan 2px, mono 9.5px; membungkus beberapa baris.
- **State:** statis (bukan filter); hanya menyampaikan poin kunci.

### Cards / Containers
- **Corner Style:** 0px.
- **Background:** surface; kartu level lebar memakai kuning, tinta hitam.
- **Shadow Strategy:** 6px kartu, 4px elemen dalam.
- **Border:** 3px tinta.
- **Internal Padding:** 8–12px; kartu level `9px 10px 11px`.

### Inputs / Fields
Tidak ada input teks. Kontrol state: tombol kuis `TEBAK DULU` (reveal kartu) dan toggle tema/SFX; semuanya border 3px dengan bayangan 4px, bukan field.

### Navigation
Chrome atas: tombol MENU (mono 11px, disembunyikan saat sudah di menu) + kode P5 + judul; toggle tema (ikon matahari) dan SFX (teks `SFX` + kotak indikator: kuning saat hidup, kosong saat mati). Bar bawah: chevron prev/next 42px, meter progres kuning dengan border 3px, label posisi `0X / 07`. Rute hash `#/poin/a`…`g`; geser horizontal dan tombol panah kiri/kanan berpindah poin, Escape ke menu.

### Signature Component: ERD Hotspot
Diagram Chen inline (SVG) dengan `<rect>`/`<ellipse>` transparan di atas entitas, relasi, dan atribut. Tap menandai bentuk dengan isi kuning 45% dan menulis perannya di caption bergaris putus-putus di bawah diagram; tap ulang mengembalikan caption awal. Fokus keyboard memakai outline biru pada bentuk.

### Signature Component: Schema Panel
Panel hasil mapping: latar tinta dengan teks paper (terbalik di dark theme), header `SKEMA RELASIONAL` bergaris bawah 3px dan kotak hijau, isi `<pre>` mono 10px/1.55 yang bisa discroll horizontal. Muncul setelah diagram dan sebelum tabel; label bagian per poin (Diagram ERD, Empat jenis atribut, Tiga kardinalitas, dst.).

### Signature Component: Flip Reveal
Kartu kuis: tombol penuh berisi label TEBAK DULU, pertanyaan, dan petunjuk. Saat dibuka, tombol berubah kuning (`aria-expanded="true"`) dan jawaban dicap masuk dengan animasi `stamp` (rotate −1.6° → 0, scale 0.97 → 1, 260ms) plus SFX `open`. Bukan accordion `+`/`–`.

### Signature Component: Transform Pair
Dua kotak (ERD → TABEL) dipisah panah bergaris; kotak kiri bertag hitam, kotak kanan bertag hijau. Keduanya `justify-content: space-between` supaya tinggi sama saat isi berbeda.

## Do's and Don'ts

### Do:
- **Do** pakai border 3px tinta dan hard shadow tanpa blur untuk setiap permukaan.
- **Do** pertahankan kuning sebagai satu-satunya latar blok besar non-netral.
- **Do** tulis istilah database apa adanya: entity, primary key, foreign key, 1NF.
- **Do** jaga teks isi 12.5–15px dengan measure 34–38ch.
- **Do** sertakan `prefers-reduced-motion` dan fokus keyboard yang terlihat.

### Don't:
- **Don't** menambahkan sudut membulat, gradien dekoratif, glassmorphism, atau bayangan blur.
- **Don't** memakai Oswald untuk paragraf atau VCR untuk kalimat panjang.
- **Don't** menurunkan teks tombol/label fungsional di bawah 11px.
- **Don't** mengecat lebih dari satu blok besar dengan warna sinyal di layar yang sama.
- **Don't** mengganti SFX atau font tanpa persetujuan pemilik proyek — keduanya bagian dari identitas yang dipatok.
