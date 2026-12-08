/* Mapping ERD — router, SFX, progres, interaksi. Tanpa dependency. */
(function () {
  "use strict";

  var LEVELS = window.LEVELS || [];
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var main = $("#konten");
  var boot = $("#boot");
  var live = $("#live");
  var btnBack = $("#btnBack");
  var btnPrev = $("#btnPrev");
  var btnNext = $("#btnNext");
  var btnSfx = $("#btnSfx");
  var btnTheme = $("#btnTheme");
  var barFill = $("#barFill");
  var barLabel = $("#barLabel");
  var chromeKode = $("#chromeKode");
  var chromeTitle = $("#chromeTitle");

  /* ------------------------------------------------------------ simpan */
  var store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) { /* mode privat: progres cukup hilang */ }
    }
  };

  var seen = store.get("merd.seen", []);
  if (!Array.isArray(seen)) seen = [];

  /* ------------------------------------------------------------ suara */
  var SOUNDS = {
    select: "assets/sfx/pilih.wav",
    back: "assets/sfx/batal.wav",
    page: "assets/sfx/ganti-halaman.wav",
    open: "assets/sfx/mau-ini.wav",
    tap: "assets/sfx/tombol-keranjang.wav",
    start: "assets/sfx/retrogame.wav"
  };
  var sfxOn = store.get("merd.sfx", true) !== false;

  function play(name) {
    if (!sfxOn || !SOUNDS[name]) return;
    try {
      var a = new Audio(SOUNDS[name]);
      a.volume = 0.45;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) { /* audio diblokir browser: diam saja */ }
  }

  function syncSfxButton() {
    btnSfx.innerHTML = 'SFX<span class="sfx-dot" aria-hidden="true"></span>';
    btnSfx.setAttribute("aria-pressed", String(sfxOn));
    btnSfx.setAttribute("aria-label", sfxOn ? "Matikan efek suara" : "Nyalakan efek suara");
  }

  /* ------------------------------------------------------------ tema */
  var theme = store.get("merd.theme", "light");
  if (theme !== "dark" && theme !== "light") theme = "light";

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    btnTheme.setAttribute("aria-pressed", String(t === "dark"));
    btnTheme.setAttribute("aria-label", t === "dark" ? "Pakai mode terang" : "Pakai mode gelap");
  }

  /* ------------------------------------------------------------ menu */
  function menuHTML() {
    var cards = LEVELS.map(function (lv, i) {
      var done = seen.indexOf(lv.id) >= 0;
      return '<button type="button" class="lvl' + (lv.wide ? " lvl--wide" : "") + '"' +
        ' data-go="' + lv.id + '" style="--i:' + i + '" data-done="' + (done ? 1 : 0) + '">' +
        '<span class="lvl-no">' + lv.no + '</span>' +
        '<span class="lvl-kode" aria-hidden="true">' + lv.kode + '</span>' +
        '<span class="lvl-name">' + lv.judul + '</span>' +
        '<p>' + lv.sub + '</p>' +
        '<span class="lvl-schema"><span class="lvl-schema-t">' + lv.contoh + '</span>' +
          (done ? '<span class="tick" aria-hidden="true">OK</span>' : '') +
        '</span>' +
        '</button>';
    }).join("");

    var count = seen.filter(function (id) { return LEVELS.some(function (l) { return l.id === id; }); }).length;

    return '<section class="menu" aria-labelledby="menuHeading">' +
      '<h1 class="menu-title" id="menuHeading">MAPPING<br><span class="hl">ERD</span></h1>' +
      '<p class="menu-lead">Dari ERD ke tabel yang bisa di-query. Tujuh aturan konversi, lengkap dengan skema hasilnya.</p>' +
      '<div class="levels">' + cards + '</div>' +
      '<div class="menu-status">' +
        '<div class="meter" aria-hidden="true"><span id="menuFill" style="display:block;height:100%;width:' +
          Math.round((count / LEVELS.length) * 100) + '%;background:var(--yellow)"></span></div>' +
        '<span>' + count + '/' + LEVELS.length + ' dibuka</span>' +
      '</div>' +
      '<p class="credit"><b>Mapping ERD</b> · Basis Data · Kelompok mpruy<br>' +
        'MNC University · Dosen: Elfina Maulid, S.Pd., M.Kom.</p>' +
      '</section>';
  }

  var VISUAL_LABEL = {
    a: "Diagram ERD", b: "Satu entitas", c: "Empat jenis atribut",
    d: "Tiga kardinalitas", e: "Diagram weak entity", f: "Sebelum / sesudah",
    g: "Alur mapping"
  };

  function levelHTML(lv, i) {
    var next = LEVELS[i + 1];
    var prev = LEVELS[i - 1];
    var table = lv.table ? (
      '<div class="block">' +
        '<p class="sec-label">Tabel</p>' +
        (lv.table.caption ? '<p class="table-cap">' + lv.table.caption + '</p>' : '') +
        '<div class="table-wrap" tabindex="0" role="region" aria-label="Tabel: ' + lv.table.caption + '">' +
          '<table><thead><tr>' +
            lv.table.head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join("") +
          '</tr></thead><tbody>' +
            lv.table.rows.map(function (r) {
              return '<tr>' + r.map(function (c, ci) {
                return ci === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>';
              }).join("") + '</tr>';
            }).join("") +
          '</tbody></table>' +
        '</div>' +
      '</div>'
    ) : "";

    var tips = (lv.tips || []).map(function (t) {
      return '<div class="tip">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="square"><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/><circle cx="12" cy="12" r="2.6" fill="#111" stroke="none"/></svg>' +
        '<p><strong>PETUNJUK</strong>' + t.text + '</p></div>';
    }).join("");

    var teaser = next
      ? '<button type="button" class="next-teaser" data-go="' + next.id + '">' +
          '<span>LANJUT ' + next.kode + ' — ' + next.judul + '<small>' + next.sub + '</small></span>' +
          '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
        '</button>'
      : '<button type="button" class="next-teaser" data-go="menu">' +
          '<span>BALIK KE MENU<small>Ulang dari poin mana saja</small></span>' +
          '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H4M9 3L4 8l5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
        '</button>';

    return '<article class="screen accent-' + lv.accent + '" aria-labelledby="levelTitle">' +
      '<header class="lvl-head">' +
        '<span class="lvl-badge" aria-hidden="true">' + lv.kode + '</span>' +
        '<div class="head-info">' +
          '<h1 class="lvl-title" id="levelTitle" tabindex="-1">' + lv.judul + '</h1>' +
          '<span class="lvl-sub">' + lv.sub + '</span>' +
        '</div>' +
      '</header>' +
      (window.apaItuHTML ? window.apaItuHTML(lv.id) : '') +
      '<p class="hook">' + lv.hook + '</p>' +
      '<ul class="chips">' + lv.chips.map(function (c) { return '<li class="chip">' + c + '</li>'; }).join("") + '</ul>' +
      '<div class="block"><p class="sec-label">' + (VISUAL_LABEL[lv.id] || "Bentuknya") + '</p>' + lv.visual + '</div>' +
      (lv.schema ? (
        '<div class="block">' +
          '<p class="sec-label">Hasil akhir</p>' +
          '<div class="schema">' +
            '<div class="schema-head"><i aria-hidden="true"></i>skema relasional</div>' +
            '<pre tabindex="0" aria-label="Skema hasil mapping">' + lv.schema + '</pre>' +
          '</div>' +
        '</div>'
      ) : '') +
      table +
      (tips ? '<div class="block">' + tips + '</div>' : '') +
      teaser +
      '</article>';
  }

  /* ------------------------------------------------------------ render */
  function setChrome(kode, title) {
    chromeKode.textContent = kode;
    chromeTitle.textContent = title;
    document.title = title === "MAPPING ERD" ? "Mapping ERD — Basis Data" : title + " — Mapping ERD";
  }

  function setBar(position, total, label, canPrev, canNext) {
    barLabel.textContent = label;
    barFill.style.width = total ? Math.round((position / total) * 100) + "%" : "0%";
    btnPrev.disabled = !canPrev;
    btnNext.disabled = !canNext;
  }

  var tip = $("#tip");

  function hideTip() {
    if (!tip) return;
    if (!tip.hidden) tip.dataset.place = tip.dataset.place || "bottom";
    tip.hidden = true;
    $$(".hot.is-on", main).forEach(function (h) {
      h.classList.remove("is-on");
      h.setAttribute("aria-expanded", "false");
    });
  }

  function showTip(hot) {
    var body = hot.getAttribute("data-info");
    if (!body) return;
    var t = tip;
    $(".tip-judul", t).textContent = hot.getAttribute("aria-label") || "";
    $(".tip-isi", t).textContent = body;
    $$(".hot", main).forEach(function (h) {
      var on = h === hot;
      h.classList.toggle("is-on", on);
      h.setAttribute("aria-expanded", String(on));
    });
    t.hidden = false;
    positionTip(hot);
    play("tap");
  }

  /* Tip position: fixed, dihitung dari viewport. Flip ke atas kalau ruang bawah kurang. */
  function positionTip(hot) {
    var r = hot.getBoundingClientRect();
    var margin = 12, gap = 10;
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var top = r.bottom + gap;
    if (top + th > window.innerHeight - margin) {
      var up = r.top - th - gap;
      if (up >= margin) top = up;
    }
    var left = r.left + r.width / 2 - tw / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tw - margin));
    var arrowX = Math.max(16, Math.min(r.left + r.width / 2 - left, tw - 16));
    tip.dataset.place = top < r.top ? "top" : "bottom";
    tip.style.setProperty("--arrow-x", arrowX + "px");
    tip.style.top = top + "px";
    tip.style.left = left + "px";
  }

  function mount(html, announce) {
    hideTip();
    main.innerHTML = html;
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    var heading = $("h1", main);
    if (heading) {
      try { heading.focus({ preventScroll: true }); } catch (e) { heading.focus(); }
    }
    if (announce) live.textContent = announce;
  }

  function renderMenu(announce) {
    btnBack.hidden = true;
    mount(menuHTML(), announce || "Menu tujuh poin");
    setChrome("P5", "MAPPING ERD");
    var opened = seen.length;
    setBar(0, 0, "MENU · " + opened + "/7", false, false);
  }

  function renderLevel(id, announce) {
    var i = LEVELS.findIndex(function (l) { return l.id === id; });
    if (i < 0) { renderMenu(); return; }
    var lv = LEVELS[i];
    if (seen.indexOf(id) < 0) {
      seen.push(id);
      store.set("merd.seen", seen);
    }
    btnBack.hidden = false;
    mount(levelHTML(lv, i), announce || ("Poin " + lv.kode + ", " + lv.judul));
    setChrome(lv.kode, lv.no + " · " + lv.judul.toUpperCase());
    setBar(i + 1, LEVELS.length, (lv.no) + " / 07", true, true);
    btnPrev.setAttribute("aria-label", i === 0 ? "Kembali ke menu" : "Poin sebelumnya: " + LEVELS[i - 1].judul);
    btnNext.setAttribute("aria-label", i === LEVELS.length - 1 ? "Kembali ke menu" : "Poin berikutnya: " + LEVELS[i + 1].judul);
  }

  /* ------------------------------------------------------------ rute */
  function route(announce) {
    var m = /^#\/poin\/([a-g])$/.exec(location.hash);
    if (m) renderLevel(m[1], announce);
    else renderMenu(announce);
  }

  function go(target) {
    if (target === "menu") {
      location.hash = "#/";
      return;
    }
    location.hash = "#/poin/" + target;
  }

  function step(dir) {
    var m = /^#\/poin\/([a-g])$/.exec(location.hash);
    if (!m) {
      if (dir > 0) go(LEVELS[0].id);
      return;
    }
    var i = LEVELS.findIndex(function (l) { return l.id === m[1]; });
    var target = LEVELS[i + dir];
    if (!target) {
      play("back");
      go("menu");
      return;
    }
    play("page");
    go(target.id);
  }

  /* ------------------------------------------------------------ interaksi */
  main.addEventListener("click", function (e) {
    var hot = e.target.closest(".hot");
    if (hot && hot.getAttribute("data-info")) {
      if (hot.classList.contains("is-on")) hideTip();
      else showTip(hot);
      return;
    }

    var goBtn = e.target.closest("[data-go]");
    if (goBtn) {
      var target = goBtn.getAttribute("data-go");
      if (target === "menu") { play("back"); go("menu"); }
      else { play("select"); go(target); }
      return;
    }

  });

  /* Klik di luar pemicu & tip menutup card. Tap di dalam #konten (mis. <svg> yang
     jadi target sentuhan) tidak menutup, supaya tap pembuka tidak membatalkan dirinya. */
  document.addEventListener("click", function (e) {
    if (!tip || tip.hidden) return;
    if (e.target.closest(".hot") || e.target.closest("#tip") || main.contains(e.target)) return;
    hideTip();
  });

  function repositionTip() {
    var hot = $(".hot.is-on", main);
    if (!tip || tip.hidden) return;
    if (!hot) { hideTip(); return; }
    positionTip(hot);
  }
  window.addEventListener("resize", repositionTip);
  window.addEventListener("orientationchange", repositionTip);
  document.addEventListener("scroll", repositionTip, true);

  main.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var hot = e.target.closest(".hot");
    if (hot) {
      e.preventDefault();
      hot.click();
    }
  });

  window.addEventListener("hashchange", function () {
    hideTip();
    route();
  });

  btnBack.addEventListener("click", function () {
    play("back");
    go("menu");
  });

  btnPrev.addEventListener("click", function () { step(-1); });
  btnNext.addEventListener("click", function () { step(1); });

  btnSfx.addEventListener("click", function () {
    sfxOn = !sfxOn;
    store.set("merd.sfx", sfxOn);
    syncSfxButton();
    if (sfxOn) play("select");
  });

  btnTheme.addEventListener("click", function () {
    theme = theme === "dark" ? "light" : "dark";
    store.set("merd.theme", theme);
    applyTheme(theme);
    play("tap");
  });

  /* ------------------------------------------------------------ swipe + keyboard */
  var startX = 0, startY = 0, tracking = false;

  main.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    if (e.target.closest(".table-wrap")) { tracking = false; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  main.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    step(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "Escape") {
      if (tip && !tip.hidden) { play("back"); hideTip(); }
      else { play("back"); go("menu"); }
    }
  });

  /* ------------------------------------------------------------ boot */
  var booted = false;
  function dismissBoot() {
    if (booted || !boot) return;
    booted = true;
    boot.classList.add("boot--out");
    setTimeout(function () {
      if (boot && boot.parentNode) boot.parentNode.removeChild(boot);
    }, 320);
  }

  var bootStart = Date.now();
  window.addEventListener("load", function () {
    setTimeout(dismissBoot, Math.max(0, 620 - (Date.now() - bootStart)));
  });
  setTimeout(dismissBoot, 2200);

  /* ------------------------------------------------------------ mulai */
  applyTheme(theme);
  syncSfxButton();
  route();
})();
