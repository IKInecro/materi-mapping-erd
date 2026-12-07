/* Harness materi-mapping-erd: 7 poin, blok "APA ITU", tooltip melayang, tanpa quiz.
   Butuh Playwright dari ../flow-app/node_modules atau PLAYWRIGHT_PATH. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "/home/jawaa/flow-app/node_modules/playwright");

const root = fileURLToPath(new URL("..", import.meta.url));
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".woff2": "font/woff2", ".wav": "audio/wav", ".svg": "image/svg+xml", ".png": "image/png" };

/* file:// diblokir CORS untuk font; sajikan lewat server lokal sementara. */
const server = createServer(async (req, res) => {
  const path = join(root, normalize(decodeURIComponent(req.url.split("?")[0].split("#")[0])).replace(/^(\.\.[\/\\])+/, ""));
  const file = path.endsWith("/") ? join(path, "index.html") : path;
  try {
    const buf = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(buf);
  } catch (e) {
    res.writeHead(404).end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port + "/index.html";

const INTRO = {
  a: ["Apa itu mapping ERD?", "Mapping ERD adalah pekerjaan menerjemahkan satu ERD"],
  b: ["Apa itu entitas?", "Entitas adalah objek atau hal nyata yang datanya disimpan"],
  c: ["Apa itu atribut?", "Atribut adalah sifat atau data yang dimiliki entitas"],
  d: ["Apa itu relasi?", "Relasi adalah hubungan bermakna antar entitas"],
  e: ["Apa itu weak entity?", "Weak entity adalah entitas yang tidak punya atribut kunci unik sendiri"],
  f: ["Apa itu multivalue?", "Atribut multivalue adalah atribut yang dalam satu entitas bisa punya banyak nilai"],
  g: ["Kenapa urutannya penting?", "Lima langkah mapping berurutan karena foreign key"],
};

async function goPoint(page, id) {
  await page.goto(url + "#/poin/" + id);
  await page.waitForSelector(".lvl-title");
  await page.waitForTimeout(150);
}

async function checkIntroBlocks(page) {
  for (const [id, [judul, isi]] of Object.entries(INTRO)) {
    await goPoint(page, id);
    const block = page.locator(".apa-itu");
    assert.equal(await block.count(), 1, `poin ${id}: ada blok .apa-itu`);
    const q = (await block.locator(".apa-itu-q").textContent()).toLowerCase();
    assert.ok(q.includes("?") && q.includes(judul.replace(/\?$/, "").toLowerCase()), `poin ${id}: pertanyaan "${judul}"`);
    assert.ok((await block.locator(".apa-itu-def").textContent()).includes(isi), `poin ${id}: definisi`);
    assert.ok((await block.locator(".apa-itu-poin li").count()) >= 2, `poin ${id}: minimal 2 poin`);
    assert.ok((await block.locator(".apa-itu-contoh").count()) === 1, `poin ${id}: ada contoh`);
    // blok pembuka harus muncul sebelum hook isi
    const order = await page.evaluate(() => {
      const a = document.querySelector(".apa-itu");
      const h = document.querySelector(".hook");
      return a && h ? (a.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 : false;
    });
    assert.equal(order, true, `poin ${id}: blok apa-itu sebelum hook`);
  }
}

async function checkTip(page) {
  await goPoint(page, "a");
  const tip = page.locator("#tip");
  assert.equal(await tip.evaluate((el) => el.hidden), true, "tooltip mulai tertutup");

  const host = page.locator('.hot[aria-label="Entitas Mahasiswa"]');
  await host.click();
  assert.equal(await tip.evaluate((el) => el.hidden), false, "klik membuka tooltip");
  assert.equal(await host.getAttribute("aria-expanded"), "true");
  assert.equal(await tip.locator(".tip-judul").textContent(), "Entitas Mahasiswa");
  assert.ok((await tip.locator(".tip-isi").textContent()).includes("tabel mahasiswa"), "isi tooltip menyebut hasil mapping");

  const other = page.locator('.hot[aria-label="Atribut Alamat"]');
  await other.click();
  assert.equal(await host.getAttribute("aria-expanded"), "false", "pemicu lama tertutup");
  assert.ok((await tip.locator(".tip-isi").textContent()).includes("komposit"));

  await page.keyboard.press("Escape");
  assert.equal(await tip.evaluate((el) => el.hidden), true, "Esc menutup");

  await page.locator(".erd-cap-text").click();
  assert.equal(await tip.evaluate((el) => el.hidden), true, "klik luar menutup");

  await goPoint(page, "e");
  assert.ok((await page.locator(".hot").count()) >= 5, "poin E punya hotspot diagram");
  await page.locator('.hot[aria-label="Kunci parsial"]').click();
  assert.ok((await page.locator("#tip .tip-isi").textContent()).includes("pemilik"), "tooltip kunci parsial");
  await page.keyboard.press("Escape");
}

/* Semua hotspot poin A & E: tap -> card di layar, tidak menutupi pemicu, isi tidak kosong. */
async function checkAllHotspots(page) {
  for (const id of ["a", "e"]) {
    await goPoint(page, id);
    const n = await page.locator(".erd .hot").count();
    assert.ok(n >= 5, `poin ${id}: hotspot lengkap`);
    for (let i = 0; i < n; i++) {
      const r = await page.evaluate((idx) => {
        const el = document.querySelectorAll(".erd .hot")[idx];
        el.scrollIntoView({ block: "center" });
        el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        const t = document.getElementById("tip");
        if (t.hidden) return "tertutup";
        const b = t.getBoundingClientRect();
        const h = el.getBoundingClientRect();
        const inView = b.left >= -1 && b.right <= window.innerWidth + 1 && b.top >= -1 && b.bottom <= window.innerHeight + 1;
        const overlaps = !(b.right <= h.left || b.left >= h.right || b.bottom <= h.top || b.top >= h.bottom);
        if (!inView) return "keluar layar";
        if (overlaps) return "menutupi pemicu";
        return t.querySelector(".tip-isi").textContent.length > 5 ? "ok" : "isi kosong";
      }, i);
      assert.equal(r, "ok", `poin ${id}: hotspot ${i} (${await page.locator(".erd .hot").nth(i).getAttribute("aria-label")})`);
    }
    await page.keyboard.press("Escape");
  }
}

async function checkNoQuiz(page) {
  for (const id of Object.keys(INTRO)) {
    await goPoint(page, id);
    assert.equal(await page.locator(".flip, .flip-btn, [data-flip]").count(), 0, `poin ${id}: tidak ada quiz`);
    const text = await page.textContent("#konten");
    assert.equal(/CEK PAHAM|TEBAK DULU|Tap buat balik kartunya/i.test(text), false, `poin ${id}: tidak ada teks quiz`);
  }
}

async function checkNoOverflow(page) {
  for (const id of Object.keys(INTRO)) {
    await goPoint(page, id);
    const r = await page.evaluate(() => {
      const doc = document.documentElement;
      const wide = [];
      for (const el of document.querySelectorAll("#konten *")) {
        const b = el.getBoundingClientRect();
        if (b.width <= 0 || b.height <= 0) continue;
        if (b.right > doc.clientWidth + 1 || b.left < -1) wide.push(el.className || el.tagName);
      }
      return { wide: wide.slice(0, 5), scroll: doc.scrollWidth - doc.clientWidth, errors: window.__err || [] };
    });
    assert.deepEqual(r.wide, [], `poin ${id}: tidak ada elemen melebar`);
    assert.ok(r.scroll <= 1, `poin ${id}: halaman tidak scroll horizontal (${r.scroll}px)`);
  }
}

async function checkMenu(page) {
  await page.goto(url);
  await page.waitForSelector(".menu-title");
  assert.equal(await page.locator(".lvl").count(), 7, "tujuh kartu poin");
}

const browser = await chromium.launch();
try {
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport, hasTouch: true });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(url);
    await checkMenu(page);
    await checkIntroBlocks(page);
    await checkTip(page);
    await checkAllHotspots(page);
    await checkNoQuiz(page);
    await checkNoOverflow(page);
    await page.evaluate(() => (window.__err = []));
    assert.deepEqual(errors, [], `viewport ${viewport.width}: tidak ada error konsol`);
    await page.close();
  }
  console.log("ok 3 viewports");
} finally {
  await browser.close();
  server.close();
}
