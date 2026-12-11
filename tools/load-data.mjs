// Loads the browser data files into Node so tools can inspect them.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function loadData() {
  const ctx = { window: {} };
  ctx.SB = undefined;
  vm.createContext(ctx);
  const dir = path.join(root, "js/data");
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort()) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8") + "\n;SB = window.SB;", ctx, { filename: f });
  }
  const SB = ctx.window.SB;
  const items = [];
  for (const c of SB.cats) {
    for (const t of c.items) {
      const [id, name, icon, desc, level, pop, needs = "", provides = "", conflicts = ""] = t;
      items.push({ id, name, icon, desc, level, pop, needs, provides, conflicts, cat: c.id, layer: c.layer });
    }
  }
  return { SB, items, root };
}
