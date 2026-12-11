// Resolves a logo for every card and saves it to assets/icons/<id>.svg.
// Tries the item's explicit candidates, then guesses from its name, on Devicon and Simple Icons.
// Falls back to a generated emoji tile or monogram so every card always has an image.
import fs from "node:fs";
import path from "node:path";
import { loadData } from "./load-data.mjs";

const { items, root } = loadData();
const outDir = path.join(root, "assets/icons");
fs.mkdirSync(outDir, { recursive: true });
const force = process.argv.includes("--force");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const DEVICON = (n, v) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-${v}.svg`;
const SIMPLE = (s, color) => `https://cdn.simpleicons.org/${s}${color ? "/" + color : ""}`;
const cache = new Map();

async function get(url) {
  if (cache.has(url)) return cache.get(url);
  const p = (async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (!r.ok) return null;
        const t = await r.text();
        return /<svg[\s>]/i.test(t.slice(0, 600)) ? t : null;
      } catch { /* retry */ }
    }
    return null;
  })();
  cache.set(url, p);
  return p;
}

function lum(hex) {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

async function trySimple(slug) {
  const svg = await get(SIMPLE(slug));
  if (!svg) return null;
  const m = svg.match(/fill="(#[0-9a-fA-F]{3,6})"/);
  if (m && lum(m[1]) > 0.75) return (await get(SIMPLE(slug, "1f2937"))) || svg; // too pale on a white card
  return svg;
}
async function tryDevicon(name) {
  for (const v of ["original", "plain", "original-wordmark", "plain-wordmark"]) {
    const svg = await get(DEVICON(name, v));
    if (svg) return svg;
  }
  return null;
}

const clean = (s) => s.replace(/\(.*?\)/g, "").trim();
const devName = (s) => clean(s).toLowerCase().replace(/[^a-z0-9]/g, "");
const simpleSlug = (s) => clean(s).toLowerCase().replace(/\+/g, "plus").replace(/\./g, "dot").replace(/&/g, "and").replace(/#/g, "sharp").replace(/[^a-z0-9]/g, "");

function hashColor(s) {
  let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `hsl(${h % 360} 62% 46%)`;
}
function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
function glyphSvg(emoji, name) {
  const c = hashColor(name);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="16" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-opacity=".35" stroke-width="2"/><text x="32" y="34" font-size="32" text-anchor="middle" dominant-baseline="middle" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${esc(emoji)}</text></svg>`;
}
function monogramSvg(name) {
  const words = clean(name).replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const txt = (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || "?").slice(0, 2)).toUpperCase();
  const c = hashColor(name);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="16" fill="${c}"/><text x="32" y="34" font-size="24" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="middle" font-family="Inter,Segoe UI,Helvetica,Arial,sans-serif">${esc(txt)}</text></svg>`;
}

async function resolve(it) {
  const file = path.join(outDir, `${it.id}.svg`);
  if (!force && fs.existsSync(file)) return { id: it.id, src: "cached" };
  const specs = (it.icon || "").split("|").filter(Boolean);
  let glyph = null;
  const cands = [];
  for (const s of specs) {
    const [k, v] = [s.slice(0, 1), s.slice(2)];
    if (k === "g") { glyph = glyph || v; continue; }
    cands.push([k, v]);
  }
  // Explicit candidates first, then guesses from the name and id, then the emoji/monogram fallback.
  {
    const seen = new Set(cands.map((c) => c.join(":")));
    for (const c of [["d", devName(it.name)], ["s", simpleSlug(it.name)], ["d", devName(it.id)], ["s", simpleSlug(it.id)]])
      if (c[1] && !seen.has(c.join(":"))) cands.push(c);
  }
  for (const [k, v] of cands) {
    const svg = k === "d" ? await tryDevicon(v) : await trySimple(v);
    if (svg) { fs.writeFileSync(file, svg); return { id: it.id, src: `${k}:${v}` }; }
  }
  fs.writeFileSync(file, glyph ? glyphSvg(glyph, it.name) : monogramSvg(it.name));
  return { id: it.id, src: glyph ? "glyph" : "monogram" };
}

const queue = items.filter((it) => !only || only.includes(it.id));
const results = [];
let i = 0;
async function worker() { while (i < queue.length) { const it = queue[i++]; results.push(await resolve(it)); } }
await Promise.all(Array.from({ length: 16 }, worker));

const stats = {};
for (const r of results) { const k = r.src.split(":")[0]; stats[k] = (stats[k] || 0) + 1; }
console.log(stats);
const fallbacks = results.filter((r) => r.src === "monogram" || r.src === "glyph").map((r) => `${r.id}(${r.src})`);
console.log("fallbacks:", fallbacks.join(" "));
