import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { loadData } from "./load-data.mjs";

const { SB, items, root } = loadData();
const errors = [];
const ids = new Map();
for (const it of items) {
  if (ids.has(it.id)) errors.push(`duplicate id ${it.id} (${ids.get(it.id)} & ${it.cat})`);
  ids.set(it.id, it.cat);
  if (!it.name || !it.desc) errors.push(`missing name/desc: ${it.id}`);
  if (![1, 2, 3].includes(it.level)) errors.push(`bad level: ${it.id}`);
}
const layerIds = new Set(SB.layers.map((l) => l.id));
for (const c of SB.cats) {
  if (!layerIds.has(c.layer)) errors.push(`bad layer on cat ${c.id}`);
  if (!["one", "many"].includes(c.pick)) errors.push(`bad pick on ${c.id}`);
}
const tokens = new Set(ids.keys());
for (const it of items) for (const p of it.provides.split(",").filter(Boolean)) tokens.add(p);
for (const it of items) {
  for (const g of it.needs.split(";").filter(Boolean))
    for (const t of g.split(",")) if (!tokens.has(t)) errors.push(`${it.id}: need token '${t}' has no provider`);
  for (const t of it.conflicts.split(",").filter(Boolean)) if (!tokens.has(t)) errors.push(`${it.id}: conflict '${t}' unknown`);
}
// Every card id is used as an HTML id and an icon file name.
for (const it of items) if (!/^[a-z0-9][a-z0-9.-]*$/.test(it.id)) errors.push(`id '${it.id}' should be lowercase letters, digits, dots or dashes`);
const icon = (dir, id) => fs.existsSync(path.join(root, "assets", dir, `${id}.svg`));
for (const it of items) if (!icon("icons", it.id)) errors.push(`${it.id}: no assets/icons/${it.id}.svg`);
for (const id of SB.darkIcons || []) if (!icon("icons-dark", id)) errors.push(`darkIcons lists ${id}, but assets/icons-dark/${id}.svg is missing`);

// guide.js points at cards, categories and layers by id: check those links too.
vm.runInContext(fs.readFileSync(path.join(root, "js/guide.js"), "utf8"), vm.createContext({ SB }), { filename: "guide.js" });
const catIds = new Set(SB.cats.map((c) => c.id));
for (const t of SB.templates || []) for (const id of t.items) if (!ids.has(id)) errors.push(`template ${t.id}: unknown card ${id}`);
for (const p of SB.projectTypes || []) if (!/^an? /.test(p.phrase || "")) errors.push(`project type ${p.id}: needs a phrase like "a mobile app"`);
for (const p of SB.projectTypes || []) for (const c of p.cats) if (!catIds.has(c)) errors.push(`project type ${p.id}: unknown category ${c}`);
for (const [k, d] of Object.entries(SB.diagram || {})) for (const c of d.cats) if (!catIds.has(c)) errors.push(`diagram ${k}: unknown category ${c}`);
for (const k of Object.keys(SB.questions || {})) if (!layerIds.has(k)) errors.push(`questions for unknown layer ${k}`);

console.log(`${SB.cats.length} categories, ${items.length} cards`);
if (errors.length) { console.log(errors.join("\n")); process.exit(1); }
console.log("data OK");
