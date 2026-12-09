/* Isi materi Mapping ERD — 7 poin, versi ringkas untuk layar HP.
   Semua HTML di sini ditulis tangan (bukan input pengguna), aman di-inject. */
(function () {
  "use strict";

  /* ---------- potongan visual ---------- */

  var ERD_CHEN = `
  <svg viewBox="0 0 360 300" role="img" aria-labelledby="erdA-title">
    <title id="erdA-title">ERD Mahasiswa mengambil Mata Kuliah, lengkap dengan atribut komposit Alamat</title>
    <g stroke="#111" stroke-width="2.5" fill="#fff">
      <ellipse cx="50" cy="32" rx="32" ry="11"/>
      <ellipse cx="116" cy="32" rx="26" ry="11"/>
      <rect x="20" y="92" width="104" height="38"/>
      <ellipse cx="52" cy="168" rx="44" ry="12"/>
      <ellipse cx="122" cy="190" rx="30" ry="11"/>
      <ellipse cx="46" cy="244" rx="29" ry="11"/>
      <ellipse cx="100" cy="244" rx="22" ry="11"/>
      <ellipse cx="146" cy="244" rx="20" ry="11"/>
      <ellipse cx="200" cy="244" rx="31" ry="11"/>
      <polygon points="180,126 224,150 180,174 136,150"/>
      <rect x="236" y="92" width="104" height="38"/>
      <ellipse cx="282" cy="32" rx="40" ry="11"/>
      <ellipse cx="296" cy="172" rx="30" ry="12"/>
      <ellipse cx="332" cy="236" rx="24" ry="11"/>
    </g>
    <g stroke="#111" stroke-width="2.5" fill="none">
      <path d="M50 43 L58 92"/>
      <path d="M116 43 L88 92"/>
      <path d="M58 130 L52 156"/>
      <path d="M86 130 L116 179"/>
      <path d="M122 202 L122 214"/>
      <path d="M46 214 H200"/>
      <path d="M46 214 L46 233"/>
      <path d="M100 214 L100 233"/>
      <path d="M146 214 L146 233"/>
      <path d="M200 214 L200 233"/>
      <path d="M124 115 L136 150"/>
      <path d="M236 115 L224 150"/>
      <path d="M282 43 L288 92"/>
      <path d="M334 130 L334 224"/>
    </g>
    <g font-family="'JetBrains Mono',monospace" font-size="8" fill="#111" text-anchor="middle">
      <text x="50" y="35">NIM (PK)</text>
      <text x="116" y="35">Nama</text>
      <text x="52" y="171" font-size="7.5">Tanggal_Lahir</text>
      <text x="122" y="193">Alamat</text>
      <text x="46" y="247">No_Telp</text>
      <text x="100" y="247">Jalan</text>
      <text x="146" y="247">Kota</text>
      <text x="200" y="247">Kode_Pos</text>
      <text x="282" y="35">Kode_MK (PK)</text>
      <text x="296" y="175">NamaMK</text>
      <text x="332" y="239">SKS</text>
      <text x="72" y="116" font-size="10" font-weight="700">MAHASISWA</text>
      <text x="288" y="116" font-size="10" font-weight="700">MATA_KULIAH</text>
      <text x="180" y="153" font-size="8" font-weight="700">Mengambil</text>
      <text x="133" y="110" font-size="9" font-weight="700">N</text>
      <text x="227" y="110" font-size="9" font-weight="700">M</text>
    </g>
    <text x="180" y="286" font-family="'JetBrains Mono',monospace" font-size="8.5" fill="#555" text-anchor="middle">elips = atribut · belah ketupat = relasi · (PK) = primary key</text>
    <g class="hotspots">
      <rect class="hot" x="16" y="88" width="112" height="46" fill="transparent" role="button" tabindex="0"
        data-info="Entitas MAHASISWA → tabel mahasiswa. NIM jadi PK karena unik tiap baris; atribut lain jadi kolom." aria-label="Entitas Mahasiswa"/>
      <rect class="hot" x="232" y="88" width="112" height="46" fill="transparent" role="button" tabindex="0"
        data-info="Entitas MATA_KULIAH → tabel mata_kuliah. Kode_MK jadi PK; nama_mk dan sks jadi kolom." aria-label="Entitas Mata Kuliah"/>
      <rect class="hot" x="132" y="122" width="96" height="56" fill="transparent" role="button" tabindex="0"
        data-info="Relasi Mengambil (N:M) → tabel jembatan mengambil, kolom nim FK + kode_mk FK." aria-label="Relasi Mengambil"/>
      <ellipse class="hot" cx="50" cy="32" rx="34" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Atribut NIM → kolom nim, jadi PK tabel mahasiswa karena unik tiap baris." aria-label="Atribut NIM"/>
      <ellipse class="hot" cx="116" cy="32" rx="28" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Atribut Nama → kolom nama biasa. Bukan kunci, karena bisa sama untuk dua orang." aria-label="Atribut Nama"/>
      <ellipse class="hot" cx="52" cy="168" rx="46" ry="15" fill="transparent" role="button" tabindex="0"
        data-info="Atribut Tanggal_Lahir → kolom tanggal_lahir. Umur dihitung saat query, tidak disimpan." aria-label="Atribut Tanggal Lahir"/>
      <ellipse class="hot" cx="122" cy="190" rx="32" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Atribut komposit Alamat → tiga kolom: jalan, kota, kode_pos (bukan satu kolom 'alamat')." aria-label="Atribut Alamat"/>
      <ellipse class="hot" cx="46" cy="244" rx="31" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="No_Telp di ERD ini sifatnya komposit. Kalau banyak nomor per orang → tabel telepon (poin F)." aria-label="Atribut No Telp"/>
      <ellipse class="hot" cx="100" cy="244" rx="24" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Komponen Jalan → kolom jalan. Contoh query: WHERE jalan = &quot;Merdeka&quot;." aria-label="Atribut Jalan"/>
      <ellipse class="hot" cx="146" cy="244" rx="22" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Komponen Kota → kolom kota. Contoh query: WHERE kota = &quot;Bandung&quot;." aria-label="Atribut Kota"/>
      <ellipse class="hot" cx="200" cy="244" rx="33" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Komponen Kode_Pos → kolom kode_pos. Tiap bagian Alamat dapat kolom sendiri." aria-label="Atribut Kode Pos"/>
      <ellipse class="hot" cx="282" cy="32" rx="42" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Atribut Kode_MK → kolom kode_mk, jadi PK tabel mata_kuliah karena unik." aria-label="Atribut Kode MK"/>
      <ellipse class="hot" cx="296" cy="172" rx="32" ry="15" fill="transparent" role="button" tabindex="0"
        data-info="Atribut NamaMK → kolom nama_mk biasa. Namanya tidak dijamin unik, jadi bukan kunci." aria-label="Atribut Nama MK"/>
      <ellipse class="hot" cx="332" cy="236" rx="26" ry="14" fill="transparent" role="button" tabindex="0"
        data-info="Atribut SKS → kolom sks di tabel mata_kuliah (angka, bukan kunci)." aria-label="Atribut SKS"/>
    </g>
  </svg>`;

  var WEAK_CHEN = `
  <svg viewBox="0 0 340 258" role="img" aria-labelledby="erdE-title">
    <title id="erdE-title">Weak entity Nilai di dalam relasi Mengambil, dengan garis ganda dan kunci parsial</title>
    <g stroke="#111" stroke-width="3" fill="#fff">
      <rect x="8" y="52" width="92" height="40"/>
      <rect x="240" y="52" width="92" height="40"/>
      <polygon points="170,46 212,72 170,98 128,72"/>
      <rect x="132" y="146" width="76" height="40"/>
      <rect class="weak-double" x="138" y="152" width="64" height="28" fill="none"/>
      <ellipse class="weak-double" cx="170" cy="226" rx="28" ry="12" fill="none" stroke-dasharray="6 5"/>
    </g>
    <g stroke="#111" stroke-width="3" fill="none">
      <path d="M100 72 L128 72"/>
      <path d="M212 72 L240 72"/>
      <path class="weak-double" d="M165 98 L165 146"/>
      <path d="M170 98 L170 146"/>
      <path d="M170 192 L170 210"/>
    </g>
    <text x="170" y="176" font-family="'JetBrains Mono',monospace" font-size="10" font-weight="700" text-anchor="middle">NILAI</text>
    <g font-family="'JetBrains Mono',monospace" font-size="10" fill="#111" text-anchor="middle">
      <text x="54" y="77">MAHASISWA</text>
      <text x="286" y="77">MATA_KULIAH</text>
      <text x="170" y="76" font-size="8" font-weight="700">MENGAMBIL</text>
      <text x="170" y="246" font-size="9">kunci parsial</text>
    </g>
    <text x="188" y="126" font-family="'JetBrains Mono',monospace" font-size="9" fill="#555">identifying</text>
    <g class="hotspots">
      <rect class="hot" x="4" y="48" width="100" height="48" fill="transparent" role="button" tabindex="0"
        data-info="MAHASISWA entitas kuat, punya PK nim. Tanpa NILAI pun tetap bisa berdiri sendiri." aria-label="Entitas Mahasiswa"/>
      <rect class="hot" x="236" y="48" width="100" height="48" fill="transparent" role="button" tabindex="0"
        data-info="MATA_KULIAH entitas kuat, PK kode_mk. Memberi satu bagian identitas ke NILAI." aria-label="Entitas Mata Kuliah"/>
      <polygon class="hot" points="170,46 212,72 170,98 128,72" fill="transparent" role="button" tabindex="0"
        data-info="Mengambil = identifying relation. Relasi ini yang memberi identitas ke weak entity NILAI." aria-label="Identifying relation"/>
      <rect class="hot" x="132" y="146" width="76" height="40" fill="transparent" role="button" tabindex="0"
        data-info="NILAI weak entity, persegi ganda. Jadi tabel nilai tanpa PK mandiri." aria-label="Weak entity Nilai"/>
      <ellipse class="hot" cx="170" cy="226" rx="28" ry="12" fill="transparent" role="button" tabindex="0"
        data-info="Kunci parsial: unik hanya di dalam satu pemilik, bukan global. PK gabung dengan kunci pemilik." aria-label="Kunci parsial"/>
    </g>
  </svg>`;

  function miniCard(left, right, leftType, rightType) {
    function mark(x, side, type) {
      if (type === "many") {
        var tip = side === "right" ? x - 12 : x + 12;
        return '<path d="M' + x + ' 22 L' + tip + ' 10 M' + x + ' 22 L' + tip + ' 22 M' + x + ' 22 L' + tip + ' 34"/>';
      }
      return '<path d="M' + x + ' 10 L' + x + ' 34"/>';
    }
    return '<svg viewBox="0 0 120 44" aria-hidden="true" class="mini-erd">' +
      '<g stroke="#111" stroke-width="3" fill="#fff">' +
      '<rect x="0" y="10" width="26" height="24"/>' +
      '<rect x="94" y="10" width="26" height="24"/>' +
      '</g><path d="M26 22 L94 22" stroke="#111" stroke-width="3"/>' +
      '<g stroke="#111" stroke-width="3" fill="none">' +
      mark(26, "left", leftType) + mark(94, "right", rightType) + '</g>' +
      '<text x="13" y="27" font-family="monospace" font-size="11" text-anchor="middle">' + left + '</text>' +
      '<text x="107" y="27" font-family="monospace" font-size="11" text-anchor="middle">' + right + '</text>' +
      '</svg>';
  }

  var ATTR_ICONS = {
    sederhana: '<svg viewBox="0 0 64 40" aria-hidden="true"><ellipse cx="32" cy="20" rx="26" ry="13" fill="#fff" stroke="#111" stroke-width="3"/></svg>',
    komposit: '<svg viewBox="0 0 64 40" aria-hidden="true"><g fill="#fff" stroke="#111" stroke-width="2.5"><ellipse cx="32" cy="20" rx="16" ry="9"/><ellipse cx="12" cy="7" rx="10" ry="5"/><ellipse cx="12" cy="33" rx="10" ry="5"/><ellipse cx="52" cy="20" rx="10" ry="5"/></g><g stroke="#111" stroke-width="2"><path d="M27 13 L17 10 M27 27 L17 30 M48 20 L42 20"/></g></svg>',
    multivalue: '<svg viewBox="0 0 64 40" aria-hidden="true"><g fill="#fff" stroke="#111" stroke-width="2.5"><ellipse cx="28" cy="18" rx="20" ry="11"/><ellipse cx="36" cy="23" rx="20" ry="11"/></g></svg>',
    turunan: '<svg viewBox="0 0 64 40" aria-hidden="true"><ellipse cx="32" cy="20" rx="26" ry="13" fill="#fff" stroke="#111" stroke-width="3" stroke-dasharray="6 5"/></svg>'
  };

  function entityToTable() {
    return `
    <div class="transform" role="group" aria-label="Entitas Mahasiswa dikonversi menjadi tabel mahasiswa">
      <div class="tr-box">
        <span class="tr-tag">ERD</span>
        <strong>MAHASISWA</strong>
        <span class="tr-attrs">NIM · Nama · Tanggal_Lahir · Alamat</span>
      </div>
      <div class="tr-arrow" aria-hidden="true">
        <svg viewBox="0 0 40 24"><path d="M2 12 H32 M24 4 L34 12 L24 20" fill="none" stroke="#111" stroke-width="3"/></svg>
        <span>mapping</span>
      </div>
      <div class="tr-box tr-box--table">
        <span class="tr-tag tr-tag--green">TABEL</span>
        <strong>mahasiswa</strong>
        <span class="tr-attrs"><b>nim</b> (PK) · nama · tanggal_lahir<br>jalan · kota · kode_pos</span>
      </div>
    </div>`;
  }

  function multiBeforeAfter() {
    return `
    <div class="split" role="group" aria-label="Perbandingan kolom telepon dan tabel telepon terpisah">
      <div class="split-col split-col--bad">
        <span class="split-tag">SEBELUM · 1 KOLOM</span>
        <div class="mock-table">
          <div class="mock-row mock-head"><span>nim</span><span>telepon</span></div>
          <div class="mock-row"><span>0014</span><span class="bad">0812…, 0813…</span></div>
          <div class="mock-row"><span>0024</span><span class="bad">0857…</span></div>
        </div>
        <p class="split-note">Satu sel isi dua nomor → melanggar 1NF</p>
      </div>
      <div class="split-col split-col--good">
        <span class="split-tag">SESUDAH · TABEL BARU</span>
        <div class="mock-table">
          <div class="mock-row mock-head"><span>nim</span><span>nomor</span></div>
          <div class="mock-row"><span>0014</span><span>0812…</span></div>
          <div class="mock-row"><span>0014</span><span>0813…</span></div>
          <div class="mock-row"><span>0024</span><span>0857…</span></div>
        </div>
        <p class="split-note split-note--good">Atomic, bisa nambah baris</p>
      </div>
    </div>`;
  }

  var FLOW = `
  <ol class="flow" aria-label="Urutan mapping ERD">
    <li class="flow-step"><span class="flow-no">1</span><div><strong>Entitas → tabel</strong><span>satu entitas kuat, satu tabel</span></div></li>
    <li class="flow-step"><span class="flow-no">2</span><div><strong>Atribut → kolom</strong><span>komposit dipecah, multivalue dipisah</span></div></li>
    <li class="flow-step"><span class="flow-no">3</span><div><strong>Relasi → foreign key</strong><span>1:1 di salah satu sisi, 1:N di sisi banyak</span></div></li>
    <li class="flow-step"><span class="flow-no">4</span><div><strong>N:M → tabel jembatan</strong><span>dua FK jadi primary key gabungan</span></div></li>
    <li class="flow-step"><span class="flow-no">5</span><div><strong>Cek ulang</strong><span>tiap kolom atomic, tiap baris punya identitas</span></div></li>
  </ol>`;

  /* ---------- pembuka tiap poin: "APA ITU" ---------- */
  var APA_ITU = {
    a: {
      tanya: "Apa itu", topik: "mapping ERD",
      def: "Mapping ERD adalah pekerjaan menerjemahkan satu ERD (gambar entitas, atribut, relasi) menjadi tabel relasional yang siap di-query.",
      poin: ["<b>ERD = rancangan.</b> Gambarnya dipakai untuk berpikir, bukan untuk dibuka aplikasi.",
        "<b>DBMS hanya baca tabel.</b> Tidak ada kotak, elips, atau belah ketupat di dalam database.",
        "<b>Hasilnya skema + kunci.</b> Tabel, kolom, primary key, foreign key."],
      nyata: ["Daftar nilai di papan", "Dosen mencatat siapa mengambil apa"],
      db: ["Tabel relasional", "mahasiswa · mata_kuliah · mengambil"]
    },
    b: {
      label: "Konversi entitas", tanya: "Konversi entitas:", topik: "apa itu entitas?",
      def: "Entitas adalah objek atau hal nyata yang datanya disimpan; tiap entitas kuat jadi satu tabel.",
      poin: ["<b>Entitas = benda, bukan sifat.</b> Benda bisa punya banyak baris data sendiri.",
        "<b>Contoh: Mahasiswa.</b> Tiap mahasiswa punya NIM, nama, dan tanggal lahir sendiri.",
        "<b>Batas: Alamat bukan entitas.</b> Alamat menempel pada mahasiswa; ia atribut."],
      nyata: ["Mahasiswa dan Mata Kuliah", "Dua jenis benda yang diurus"],
      db: ["Dua tabel", "mahasiswa · mata_kuliah"]
    },
    c: {
      label: "Konversi atribut", tanya: "Konversi atribut:", topik: "apa itu atribut?",
      def: "Atribut adalah sifat atau data yang dimiliki entitas; jenisnya menentukan jadi berapa kolom.",
      poin: ["<b>Empat jenis.</b> Sederhana, komposit, multivalue, dan turunan.",
        "<b>Komposit &amp; multivalue diperlakukan khusus.</b> Komposit dipecah; multivalue pindah tabel.",
        "<b>Nama atribut jadi nama kolom.</b> Nama di ERD dipakai apa adanya di tabel."],
      nyata: ["Data tiap mahasiswa", "NIM, nama, tanggal lahir, alamat"],
      db: ["Kolom di tabel", "nim · nama · tanggal_lahir · jalan…"]
    },
    d: {
      label: "Konversi relasi", tanya: "Konversi relasi:", topik: "apa itu relasi?",
      def: "Relasi adalah hubungan bermakna antar entitas; kardinalitasnya (1:1, 1:N, N:M) menentukan di mana foreign key diletakkan.",
      poin: ["<b>Relasi bukan tabel baru</b> — kecuali N:M, yang butuh tabel jembatan.",
        "<b>FK menunjuk PK.</b> Foreign key hanya sah jika primary key tujuan sudah ada.",
        "<b>Karena itu urutan penting.</b> Tabel tujuan dulu, baru FK-nya."],
      nyata: ["Mahasiswa mengambil MK", "Satu mahasiswa, banyak mata kuliah"],
      db: ["Tabel jembatan", "mengambil(nim FK, kode_mk FK)"]
    },
    e: {
      tanya: "Apa itu", topik: "weak entity",
      def: "Weak entity adalah entitas yang tidak punya atribut kunci unik sendiri, sehingga identitasnya berasal dari entitas pemilik.",
      poin: ["<b>Contoh: Nilai.</b> Tanpa pemiliknya, satu baris nilai tidak bisa dibedakan.",
        "<b>PK gabungan.</b> Kunci pemilik + kunci parsial jadi primary key bersama.",
        "<b>Garis ganda di ERD.</b> Persegi ganda = weak entity, elips putus-putus = kunci parsial."],
      nyata: ["Nilai ujian", "Budi dapat 85 di Basis Data"],
      db: ["PK gabungan", "nilai(nim, kode_mk, skor)"]
    },
    f: {
      label: "Penanganan multivalue", tanya: "Penanganan multivalue:", topik: "apa itu multivalue?",
      def: "Atribut multivalue adalah atribut yang dalam satu entitas bisa punya banyak nilai, sehingga tidak boleh disimpan di satu kolom.",
      poin: ["<b>Contoh: nomor telepon.</b> Satu mahasiswa bisa punya lebih dari satu nomor.",
        "<b>Melanggar 1NF.</b> Satu sel berisi daftar nilai = data tidak atomik.",
        "<b>Pindah ke tabel sendiri.</b> Tabel telepon(nim, nomor), satu baris per nomor."],
      nyata: ["Dua nomor HP", "0812… dan 0813… di satu orang"],
      db: ["Tabel telepon", "telepon(nim FK, nomor)"]
    },
    g: {
      tanya: "Kenapa", topik: "urutannya penting",
      def: "Lima langkah mapping berurutan karena foreign key baru bisa ditentukan setelah tabel tujuan dan primary key-nya ada.",
      poin: ["<b>Entitas dulu.</b> Tabel dan primary key dibentuk sebelum apa pun menunjuk ke sana.",
        "<b>Lalu atribut, relasi, N:M.</b> Tiap langkah butuh hasil langkah sebelumnya.",
        "<b>Terakhir cek.</b> Validasi atomic, PK, dan FK sebelum dipakai."],
      nyata: ["Urutan kerja", "Mahasiswa dulu, baru nilai menunjuk ke sana"],
      db: ["Skema final", "mahasiswa · mata_kuliah · mengambil"]
    }
  };

  function apaItuHTML(id) {
    var d = APA_ITU[id];
    if (!d) return "";
    return '<section class="apa-itu" aria-labelledby="apaItuTitle">' +
      '<p class="sec-label">' + (d.label || "Apa itu") + '</p>' +
      '<p class="apa-itu-q" id="apaItuTitle">' + d.tanya + ' <b>' + d.topik + '</b>?</p>' +
      '<p class="apa-itu-def">' + d.def + '</p>' +
      '<ul class="apa-itu-poin">' + d.poin.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' +
      '<div class="apa-itu-contoh">' +
        '<div class="apa-itu-card"><span>di dunia nyata</span><strong>' + d.nyata[0] + '</strong><p>' + d.nyata[1] + '</p></div>' +
        '<div class="apa-itu-arrow" aria-hidden="true">→</div>' +
        '<div class="apa-itu-card"><span>di database</span><strong>' + d.db[0] + '</strong><p>' + d.db[1] + '</p></div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 7 poin ---------- */

  var LEVELS = [
    {
      id: "a", kode: "A", no: "01", judul: "Konsep Dasar",
      sub: "ERD → tabel",
      contoh: "mahasiswa(nim PK)",
      schema: "mahasiswa  (nim PK, nama, tanggal_lahir,\n            jalan, kota, kode_pos)\nmata_kuliah(kode_mk PK, nama_mk, sks)\nmengambil  (nim FK, kode_mk FK, PK(nim, kode_mk))", accent: "yellow",
      hook: "ERD itu gambar kerja. DBMS cuma mau tabel. Mapping adalah penerjemahnya.",
      chips: ["ERD: model konseptual", "Tabel: model logis", "1 kolom = 1 nilai", "PK & FK penentu bentuk"],
      visual: '<div class="erd" data-erd="a">' + ERD_CHEN +
        '<p class="erd-cap"><span class="erd-cap-text">Tap kotak, elips, atau belah ketupat untuk detail.</span></p></div>',
      panel: null,
      table: {
        caption: "Dua dunia yang dijembatani",
        head: ["Aspek", "ERD", "Tabel"],
        rows: [
          ["Bentuk", "gambar: entitas, atribut, relasi", "baris dan kolom berkunci"],
          ["Nilai", "boleh multivalue", "wajib atomic"],
          ["Hubungan", "garis dan belah ketupat", "foreign key"],
          ["Contoh", "Mahasiswa — Mengambil — MK", "mahasiswa(nim, nama) · nilai(nim, kode_mk)"]
        ]
      },
      tips: [{ text: "Mapping bukan menggambar ulang. Ini menyesuaikan tiap komponen ERD ke bentuk yang sah menurut model relasional." }],
      quiz: {
        q: "Kenapa ERD nggak bisa langsung dijalankan DBMS relasional?",
        a: "Karena DBMS relasional hanya mengenal tabel, kolom, primary key, dan foreign key. Entitas, elips atribut, dan belah ketupat harus diterjemahkan dulu."
      }
    },
    {
      id: "b", kode: "B", no: "02", judul: "Konversi Entitas",
      sub: "1 entitas = 1 tabel",
      contoh: "mahasiswa(nim PK)",
      schema: "mahasiswa (\n  nim      CHAR(8)      PK,\n  nama     VARCHAR(60),\n  tanggal_lahir DATE,\n  jalan    VARCHAR(80),\n  kota     VARCHAR(40),\n  kode_pos CHAR(5)\n)", accent: "blue",
      hook: "Satu entitas kuat jadi satu tabel. Primary key ditentukan di langkah ini.",
      chips: ["1 entitas kuat = 1 tabel", "Atribut jadi kolom", "Tandai primary key", "FK menyusul nanti"],
      visual: entityToTable(),
      table: {
        caption: "Empat langkah konversi entitas",
        head: ["#", "Langkah", "Hasil"],
        rows: [
          ["1", "Identifikasi entitas", "pastikan itu objek, bukan atribut"],
          ["2", "Bentuk tabel", "nama tabel mewakili objek"],
          ["3", "Masukkan atribut", "jadi kolom dengan tipe data"],
          ["4", "Tandai primary key", "gabungkan kalau kuncinya komposit"]
        ]
      },
      tips: [{ text: "Belum ada foreign key di tahap ini — tabel tujuan belum punya primary key. Itu urutan kerja, bukan kesalahan." }],
      quiz: {
        q: "Entitas Mahasiswa punya NIM, Nama, Alamat. Jadi berapa tabel, dan apa primary key-nya?",
        a: "Satu tabel mahasiswa, primary key NIM. Alamat yang komposit dipecah jadi kolom jalan, kota, dan kode_pos."
      }
    },
    {
      id: "c", kode: "C", no: "03", judul: "Konversi Atribut",
      sub: "4 jenis, 4 perlakuan",
      contoh: "alamat → 3 kolom",
      schema: "-- sebelum\nmahasiswa(nim PK, nama, alamat, telepon)\n\n-- sesudah\nmahasiswa(nim PK, nama, jalan, kota, kode_pos)\ntelepon  (nim FK, nomor, PK(nim, nomor))", accent: "pink",
      hook: "Nggak semua atribut jadi satu kolom. Jenisnya menentukan perlakuannya.",
      chips: ["Sederhana → 1 kolom", "Komposit → dipecah", "Multivalue → tabel baru", "Turunan → nggak disimpan"],
      visual: `
      <div class="attr-grid">
        <div class="attr-card"><span class="attr-ico">${ATTR_ICONS.sederhana}</span><strong>Sederhana</strong><span>langsung jadi kolom</span><em>Nama · NIM · SKS</em></div>
        <div class="attr-card"><span class="attr-ico">${ATTR_ICONS.komposit}</span><strong>Komposit</strong><span>dipecah per bagian</span><em>Alamat → Jalan, Kota, Kode Pos</em></div>
        <div class="attr-card"><span class="attr-ico">${ATTR_ICONS.multivalue}</span><strong>Multivalue</strong><span>pindah ke tabel sendiri</span><em>Nomor Telepon · Email</em></div>
        <div class="attr-card"><span class="attr-ico">${ATTR_ICONS.turunan}</span><strong>Turunan</strong><span>nggak disimpan</span><em>Umur dari Tanggal Lahir</em></div>
      </div>`,
      table: {
        caption: "Tabel 1. Perlakuan tiap jenis atribut",
        head: ["Jenis", "Contoh", "Perlakuan"],
        rows: [
          ["Sederhana", "Nama, NIM, SKS", "satu kolom"],
          ["Komposit", "Alamat", "dipecah jadi beberapa kolom"],
          ["Multivalue", "Nomor Telepon", "tabel baru + FK"],
          ["Turunan", "Umur", "tidak disimpan"]
        ]
      },
      tips: [{ text: "Kalau ragu: tanya “bisa nggak satu kolom ini diisi dua nilai?” Kalau bisa, itu multivalue — pisahkan." }],
      quiz: {
        q: "Kenapa atribut turunan seperti Umur sebaiknya nggak disimpan?",
        a: "Nilainya bisa dihitung dari tanggal lahir, dan bisa basi. Simpan sumbernya, hitung saat dibutuhkan."
      }
    },
    {
      id: "d", kode: "D", no: "04", judul: "Konversi Relasi",
      sub: "FK di sisi yang benar",
      contoh: "1:N → fk di N",
      schema: "-- 1 : 1\ndosen(nip PK, id_ruang FK UNIQUE)\n\n-- 1 : N  (FK di sisi banyak)\nmahasiswa(nim PK, nip_wali FK)\n\n-- N : M  (tabel jembatan)\nmengambil(nim FK, kode_mk FK, nilai, PK(nim, kode_mk))", accent: "yellow",
      hook: "Relasi nggak selalu jadi tabel baru. Kuncinya ada di kardinalitas.",
      chips: ["1:1 → FK + UNIQUE", "1:N → FK di sisi banyak", "N:M → tabel jembatan", "Atribut relasi ikut tabelnya"],
      visual: `
      <div class="card-rows">
        <div class="card-row"><div class="card-ico">${miniCard("1", "1", "one", "one")}</div><div><strong>1 : 1</strong><span>FK di salah satu sisi + UNIQUE</span><em>dosen — ruang kantor</em></div></div>
        <div class="card-row"><div class="card-ico">${miniCard("1", "N", "one", "many")}</div><div><strong>1 : N</strong><span>FK di tabel sisi banyak</span><em>dosen wali — mahasiswa</em></div></div>
        <div class="card-row"><div class="card-ico">${miniCard("N", "M", "many", "many")}</div><div><strong>N : M</strong><span>tabel baru, PK gabungan dua FK</span><em>mahasiswa — mata kuliah</em></div></div>
      </div>`,
      table: {
        caption: "Tabel 2. Aturan konversi relasi",
        head: ["Relasi", "Aturan", "Contoh"],
        rows: [
          ["1 : 1", "FK di satu sisi, diberi UNIQUE", "dosen–ruang"],
          ["1 : N", "FK di tabel sisi banyak", "dosen wali–mahasiswa"],
          ["N : M", "tabel baru: dua FK = PK gabungan", "mahasiswa–MK"]
        ]
      },
      tips: [{ text: "N:M selalu butuh tabel baru. PK gabungannya yang mencegah pasangan data dobel." }],
      quiz: {
        q: "Relasi Mengambil punya atribut Nilai. Atribut itu taruh di mana?",
        a: "Di tabel jembatan mengambil/nilai, bareng dua foreign key-nya — bukan di tabel mahasiswa atau mata kuliah."
      }
    },
    {
      id: "e", kode: "E", no: "05", judul: "Weak Entity",
      sub: "PK gabungan",
      contoh: "PK(nim, kode_mk)",
      schema: "nilai (\n  nim     FK → mahasiswa.nim,\n  kode_mk FK → mata_kuliah.kode_mk,\n  nilai   DECIMAL(5,2),\n  PK (nim, kode_mk)\n)", accent: "blue",
      hook: "Nilai nggak punya identitas sendiri. Dia butuh induknya.",
      chips: ["Tanpa PK mandiri", "Punya kunci parsial", "Tergantung pemilik", "Persegi garis ganda"],
      visual: '<div class="erd" data-erd="e">' + WEAK_CHEN +
        '<p class="erd-cap"><span class="erd-cap-text">Tap bagian diagram untuk detail.</span></p></div>',
      table: {
        caption: "Ciri weak entity",
        head: ["Ciri", "Artinya"],
        rows: [
          ["Tanpa PK mandiri", "nggak bisa diidentifikasi sendirian"],
          ["Kunci parsial", "unik hanya di dalam satu pemilik"],
          ["Identifying relation", "terhubung ke entitas pemilik"],
          ["Garis ganda", "penanda di diagram ER"]
        ]
      },
      tips: [{ text: "PK weak entity = kunci pemilik + kunci parsial. NIM saja nggak cukup; kode_mk saja juga nggak." }],
      quiz: {
        q: "Kenapa tabel nilai butuh primary key gabungan (nim, kode_mk)?",
        a: "Karena satu nilai hanya bermakna kalau tahu milik mahasiswa mana dan untuk mata kuliah apa. Tanpa keduanya, barisnya nggak punya identitas."
      }
    },
    {
      id: "f", kode: "F", no: "06", judul: "Penanganan Multivalue",
      sub: "Pisahkan tabel",
      contoh: "telepon(nim, nomor)",
      schema: "-- salah: 1 sel isi 2 nomor\nmahasiswa(nim PK, nama, telepon)\n\n-- benar: tabel sendiri\ntelepon(nim FK, nomor, PK(nim, nomor))", accent: "orange",
      hook: "Satu sel isi banyak nomor? Itu pelanggaran 1NF, bukan efisiensi.",
      chips: ["Melanggar 1NF", "Susah di-query", "Rentan inkonsisten", "Solusi: tabel terpisah"],
      visual: multiBeforeAfter(),
      table: {
        caption: "Tabel 3. Satu kolom vs tabel terpisah",
        head: ["Aspek", "Satu kolom", "Tabel baru"],
        rows: [
          ["Bentuk normal", "melanggar 1NF", "memenuhi 1NF"],
          ["Query", "perlu parsing teks", "langsung WHERE"],
          ["Nambah nilai", "ubah struktur", "tambah baris"],
          ["Konsistensi", "rentan", "terjaga"]
        ]
      },
      tips: [{ text: "Nambah nomor telepon = nambah baris di tabel telepon, bukan mengubah struktur tabel mahasiswa." }],
      quiz: {
        q: "Apa masalah paling nyata kalau nomor telepon disimpan dalam satu kolom?",
        a: "Sulit di-query dan rawan tidak konsisten: saat satu nomor diubah, nomor lain di sel yang sama bisa tertinggal nilai lama."
      }
    },
    {
      id: "g", kode: "G", no: "07", judul: "Sintesis",
      sub: "Urutan kerja",
      contoh: "5 langkah berurutan",
      schema: "1  entitas  → tabel\n2  atribut  → kolom\n3  relasi   → FK\n4  N:M      → tabel jembatan\n5  cek      → atomic + identitas", accent: "green", wide: true,
      hook: "Semua aturan tumpu pada satu prinsip: kolom atomic, baris punya identitas.",
      chips: ["Entitas dulu", "Atribut kedua", "Relasi terakhir", "Cek ulang"],
      visual: FLOW,
      table: {
        caption: "Contekan akhir",
        head: ["Komponen ERD", "Jadi"],
        rows: [
          ["Entitas", "tabel"],
          ["Atribut sederhana / komposit", "kolom / dipecah"],
          ["Multivalue", "tabel baru + FK"],
          ["Turunan", "tidak disimpan"],
          ["Relasi 1:1 / 1:N", "FK (+ UNIQUE) / FK sisi banyak"],
          ["Relasi N:M", "tabel jembatan"],
          ["Weak entity", "PK gabungan pemilik + parsial"]
        ]
      },
      tips: [{ text: "Urutan bukan kebiasaan: foreign key baru bisa ditentukan setelah tabel tujuan dan primary key-nya selesai." }],
      quiz: {
        q: "Kenapa relasi dikonversi setelah entitas dan atribut?",
        a: "Karena foreign key merujuk primary key yang belum ada sebelum tabel entitas terbentuk."
      }
    }
  ];

  window.LEVELS = LEVELS;
  window.apaItuHTML = apaItuHTML;
})();
