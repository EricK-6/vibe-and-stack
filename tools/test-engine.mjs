import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { loadData } from "./load-data.mjs";
const { SB, root } = loadData();
const ctx = { window: { SB }, SB };
vm.createContext(ctx);
for (const f of ["js/guide.js", "js/engine.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const E = ctx.window.createEngine(SB);
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("FAIL:", m); } else console.log("ok  :", m); };
const st = (id, sel) => E.evaluate(id, sel).state;

ok(st("pinia", ["react"]) === "blocked", "Pinia blocked with React");
console.log("      ->", E.explain(E.evaluate("pinia", ["react"]).reason));
ok(st("vue", ["react"]) === "swap", "Vue swaps React");
ok(st("vue", ["react", "nextjs"]) === "breaks", "Vue would break Next.js");
ok(st("django", ["be-java"]) === "blocked", "Django blocked by Java");
console.log("      ->", E.explain(E.evaluate("django", ["be-java"]).reason));
ok(st("be-java", ["django"]) === "breaks", "Java breaks a selected Django");
ok(st("angular", ["fe-js"]) === "blocked", "Angular needs TypeScript");
ok(st("tailwind", ["bootstrap"]) === "conflict", "Tailwind vs Bootstrap conflict");
console.log("      ->", E.explain(E.evaluate("tailwind", ["bootstrap"]).reason));
ok(st("dynamodb", ["gcp"]) === "blocked", "DynamoDB blocked on GCP");
console.log("      ->", E.explain(E.evaluate("dynamodb", ["gcp"]).reason));
ok(st("shadcn", ["fe-elm"]) === "blocked", "shadcn blocked transitively by Elm (React impossible)");
console.log("      ->", E.explain(E.evaluate("shadcn", ["fe-elm"]).reason));
ok(st("express", []) === "ok", "Express ok on empty");

let sel = [];
let r = E.tryAdd("django", sel);
ok(r.ok && sel.includes("be-py"), "Django auto-adds Python: " + JSON.stringify(r.added));
sel = [];
r = E.tryAdd("trpc", sel);
ok(sel.includes("be-ts") && sel.includes("fe-ts"), "tRPC auto-adds TS both sides: " + sel.join(","));
sel = [];
r = E.tryAdd("mongoose", sel);
ok(sel.includes("mongodb") && !sel.includes("be-js"), "Mongoose adds MongoDB, leaves JS/TS choice open: " + sel.join(","));
sel = ["react", "nextjs", "mui"];
r = E.tryAdd("vue", sel, true);
ok(sel.join() === "vue" || (sel.includes("vue") && !sel.includes("nextjs") && !sel.includes("mui")), "Forced Vue removes React deps: removed " + r.removed.join(","));
sel = [];
r = E.tryAdd("s3", sel);
ok(sel.includes("aws"), "S3 auto-adds AWS");

for (const t of SB.templates) {
  const s = []; const skipped = [];
  for (const id of t.items) {
    if (!E.ITEMS.has(id)) { skipped.push(id + "(missing)"); continue; }
    const rr = E.tryAdd(id, s);
    if (!rr.ok) skipped.push(id + "(" + rr.ev.state + ")");
  }
  const warn = s.filter((id) => E.unmet(id, E.ctxOf(s)).length).map((id) => id + "→" + E.unmet(id, E.ctxOf(s)).map(E.groupLabel).join("&"));
  ok(!skipped.length, `template ${t.id}: ${s.length} cards` + (skipped.length ? " SKIPPED " + skipped.join(",") : "") + (warn.length ? " | unmet: " + warn.join("; ") : ""));
}
// perf: evaluate every card against the biggest template
const big = []; for (const id of SB.templates.find((t) => t.id === "enterprise").items) E.tryAdd(id, big);
const t0 = performance.now(); const base = E.ctxOf(big);
const counts = {}; for (const id of E.ITEMS.keys()) { const s = E.evaluate(id, null, base).state; counts[s] = (counts[s] || 0) + 1; }
console.log("perf: evaluated", E.ITEMS.size, "cards in", (performance.now() - t0).toFixed(1), "ms", counts);
process.exit(fails ? 1 : 0);
