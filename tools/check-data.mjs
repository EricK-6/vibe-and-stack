import { loadData } from "./load-data.mjs";

const { SB, items } = loadData();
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
console.log(`${SB.cats.length} categories, ${items.length} cards`);
if (errors.length) { console.log(errors.join("\n")); process.exit(1); }
console.log("data OK");
