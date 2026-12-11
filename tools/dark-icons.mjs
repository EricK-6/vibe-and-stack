// Builds dark-mode variants of logos that would vanish on a dark background.
//
// Many brand marks are pure black (Vercel, GitHub, Next.js) or carry dark
// wordmarks next to a coloured symbol (AWS). Rather than invert every logo with
// a CSS filter (which wrecks brand colours), this rewrites only the dark,
// low-saturation colours in each SVG and leaves real brand colours alone.
//
//   monochrome logo   -> dark and light neutrals are swapped
//   mixed logo        -> only the dark neutrals are lightened
//
// Output: assets/icons-dark/<id>.svg and js/data/icon-dark.js (the id list).
// Usage: node tools/dark-icons.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "assets/icons");
const outDir = path.join(root, "assets/icons-dark");
const LIGHT = "#ececf1";
const DARK = "#18181b";

const NAMED = { black: [0, 0, 0], white: [255, 255, 255], currentcolor: [0, 0, 0], gray: [128, 128, 128], grey: [128, 128, 128] };

function parseColor(v) {
  v = v.trim().toLowerCase();
  if (NAMED[v]) return NAMED[v];
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map((c) => c + c).join("");
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) return m[1].split(",").slice(0, 3).map((x) => Math.round(parseFloat(x) * (x.includes("%") ? 2.55 : 1)));
  return null; // none, url(#…), transparent, inherit
}

const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const saturation = ([r, g, b]) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx ? (mx - mn) / mx : 0; };

function tone(rgb) {
  const L = luminance(rgb), s = saturation(rgb);
  if ((L < 0.1 && s < 0.35) || (L < 0.045 && s < 0.6) || L < 0.03) return "dark";
  if (L > 0.7 && s < 0.15) return "light";
  return "color";
}

// A very dark brand colour (Django's green, a deep navy) keeps its hue but gets light enough to read.
function lighten([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  const S = 0.55, Lt = 0.7, c = (1 - Math.abs(2 * Lt - 1)) * S, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = Lt - c / 2;
  const [a, b2, c2] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [a, b2, c2].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}

const COLOR_RE = /(fill|stroke|stop-color|color)(\s*=\s*["']|\s*:\s*)([^"';}]+)/gi;
const SHAPES = new Set(["path", "circle", "rect", "polygon", "polyline", "ellipse", "text", "use", "line"]);
const HIDDEN = new Set(["defs", "clippath", "mask", "lineargradient", "radialgradient", "pattern", "symbol"]);

// Where does the first visible shape that falls back to SVG's default black fill start? -1 if none.
function defaultBlackAt(svg) {
  const stack = [];
  for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g)) {
    const [, close, tagRaw, attrs, self] = m;
    const tag = tagRaw.toLowerCase();
    if (close) { stack.pop(); continue; }
    const own = attrs.match(/(?:^|\s)fill\s*=\s*["']([^"']+)/i)?.[1] ?? attrs.match(/fill\s*:\s*([^;"']+)/i)?.[1];
    const parent = stack[stack.length - 1] || { fill: undefined, hidden: false };
    const frame = { fill: own ?? parent.fill, hidden: parent.hidden || HIDDEN.has(tag) };
    if (SHAPES.has(tag) && !frame.hidden && frame.fill === undefined && !/class\s*=/.test(attrs)) return m.index;
    if (!self) stack.push(frame);
  }
  return -1;
}

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) fs.unlinkSync(path.join(outDir, f));

const ids = [];
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".svg")).sort()) {
  const svg = fs.readFileSync(path.join(srcDir, file), "utf8");
  const tones = new Set();
  const painted = []; // [position, tone] of dark and coloured paint outside <defs>
  const defs = [...svg.matchAll(/<defs[\s\S]*?<\/defs>/gi)].map((d) => [d.index, d.index + d[0].length]);
  const inDefs = (i) => defs.some(([a, b]) => i >= a && i < b);
  for (const m of svg.matchAll(COLOR_RE)) {
    const c = parseColor(m[3]);
    if (!c) continue;
    const t = tone(c);
    tones.add(t);
    if (t !== "light" && !inDefs(m.index)) painted.push([m.index, t]);
  }
  const blackAt = defaultBlackAt(svg);
  const defaultBlack = blackAt >= 0;
  if (defaultBlack) { tones.add("dark"); painted.push([blackAt, "dark"]); }
  if (!tones.has("dark")) continue;

  const mono = !tones.has("color");
  // In a multi-colour logo, dark paint drawn after a colour is usually a detail on top of it
  // (the letters on the yellow JavaScript square, a gopher's pupils), so leave those logos alone.
  painted.sort((a, b) => a[0] - b[0]);
  if (!mono && painted[0]?.[1] !== "dark") continue;
  let out = svg.replace(COLOR_RE, (all, prop, sep, val) => {
    const c = parseColor(val);
    if (!c) return all;
    const t = tone(c);
    if (t === "dark") {
      const sat = saturation(c);
      if (sat < 0.35) return prop + sep + LIGHT;
      // A strongly coloured dark shape in a multi-colour logo is usually a backdrop (Adobe XD's tile): keep it.
      if (!mono && sat >= 0.6) return all;
      return prop + sep + lighten(c);
    }
    if (t === "light" && mono) return prop + sep + DARK;
    return all;
  });
  if (defaultBlack) out = out.replace(/<svg\b/i, `<svg fill="${LIGHT}"`);
  if (out === svg) continue; // nothing needed changing
  fs.writeFileSync(path.join(outDir, file), out);
  ids.push(file.replace(/\.svg$/, ""));
}

fs.writeFileSync(path.join(root, "js/data/icon-dark.js"),
  `// Generated by tools/dark-icons.mjs. Logos that have a dark-mode variant in assets/icons-dark/.\nwindow.SB.darkIcons = ${JSON.stringify(ids)};\n`);
console.log(`${ids.length} dark-mode logo variants written`);
