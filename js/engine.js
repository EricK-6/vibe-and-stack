/* Compatibility engine.
   A selection is always kept "possible": every selected card's requirements can still be met,
   and no two selected cards conflict. Requirements that could still be met by adding a card
   are allowed (shown as "still needs"); requirements that can no longer be met are blocked. */
(function (root) {
  function createEngine(SB) {
    const ITEMS = new Map();
    const CATS = new Map();
    const PROV = new Map(); // token -> [item ids]
    const split = (s, sep) => (s || "").split(sep).map((x) => x.trim()).filter(Boolean);

    SB.cats.forEach((c, ci) => {
      CATS.set(c.id, Object.assign({}, c, { index: ci, single: c.pick === "one" }));
      for (const t of c.items) {
        const [id, name, icon, desc, level, pop, needs, provides, conflicts] = t;
        const it = {
          id, name, icon, desc, level, pop: !!pop, cat: c.id, layer: c.layer,
          needs: split(needs, ";").map((g) => split(g, ",")),
          provides: [id].concat(split(provides, ",")),
          conflicts: split(conflicts, ",")
        };
        ITEMS.set(id, it);
        for (const p of it.provides) { if (!PROV.has(p)) PROV.set(p, []); PROV.get(p).push(id); }
      }
    });

    function ctxOf(selIds) {
      const sel = new Set(selIds);
      const prov = new Map();
      const filled = new Map();
      for (const id of sel) {
        const it = ITEMS.get(id);
        for (const p of it.provides) { if (!prov.has(p)) prov.set(p, new Set()); prov.get(p).add(id); }
        if (CATS.get(it.cat).single) filled.set(it.cat, id);
      }
      return { sel, prov, filled, memo: new Map() };
    }

    function has(ctx, token, exceptId) {
      const s = ctx.prov.get(token);
      if (!s) return false;
      for (const id of s) if (id !== exceptId) return true;
      return false;
    }

    function providersOf(group) {
      const out = [];
      for (const t of group) for (const p of PROV.get(t) || []) if (!out.includes(p)) out.push(p);
      return out;
    }

    // Could item p be part of this selection without swapping anything out?
    function available(p, ctx, depth) {
      if (ctx.sel.has(p)) return true;
      const it = ITEMS.get(p);
      const occ = ctx.filled.get(it.cat);
      if (occ && occ !== p) return false;
      if (depth > 4) return true;
      if (ctx.memo.has(p)) return ctx.memo.get(p);
      ctx.memo.set(p, true); // optimistic for cycles
      const ok = !problem(p, ctx, depth + 1);
      ctx.memo.set(p, ok);
      return ok;
    }

    // Returns null, or why `id` cannot be part of the selection described by ctx.
    function problem(id, ctx, depth = 0) {
      const it = ITEMS.get(id);
      for (const t of it.conflicts) {
        if (has(ctx, t, id)) return { kind: "conflict", item: id, with: [...ctx.prov.get(t)].filter((x) => x !== id) };
      }
      for (const sid of ctx.sel) {
        if (sid === id) continue;
        const s = ITEMS.get(sid);
        if (s.conflicts.some((t) => it.provides.includes(t))) return { kind: "conflict", item: id, with: [sid] };
      }
      for (const g of it.needs) {
        if (g.some((t) => has(ctx, t, id))) continue;
        const provs = providersOf(g).filter((p) => p !== id);
        if (provs.some((p) => available(p, ctx, depth))) continue;
        // Explain: which picks are blocking each possible provider?
        const blockers = [];
        for (const p of provs) {
          const occ = ctx.filled.get(ITEMS.get(p).cat);
          if (occ && occ !== p && !blockers.includes(occ)) blockers.push(occ);
        }
        let because = null;
        if (!blockers.length && depth < 3) {
          for (const p of provs) { const pp = problem(p, ctx, depth + 1); if (pp) { because = pp; break; } }
        }
        return { kind: "need", item: id, group: g, blockers, because };
      }
      return null;
    }

    function unmet(id, ctx) {
      return ITEMS.get(id).needs.filter((g) => !g.some((t) => has(ctx, t, id)));
    }

    /* Evaluate what happens if `id` is added to the current selection.
       state: selected | ok | swap | conflict | breaks | blocked */
    function evaluate(id, selIds, baseCtx) {
      const it = ITEMS.get(id);
      const cur = baseCtx || ctxOf(selIds);
      if (cur.sel.has(id)) return { state: "selected", missing: unmet(id, cur) };
      const cat = CATS.get(it.cat);
      const occupant = cat.single ? cur.filled.get(cat.id) || null : null;
      const next = [...cur.sel].filter((x) => x !== occupant);
      next.push(id);
      const ctx = ctxOf(next);
      const self = problem(id, ctx);
      if (self && self.kind === "need") return { state: "blocked", reason: self, occupant };
      const removals = [];
      if (self && self.kind === "conflict") removals.push(...self.with);
      // Which currently selected cards would become impossible?
      const ctx2 = removals.length ? ctxOf(next.filter((x) => !removals.includes(x))) : ctx;
      const broken = [];
      for (const s of ctx2.sel) {
        if (s === id) continue;
        const pr = problem(s, ctx2);
        if (pr) broken.push(pr);
      }
      if (self && self.kind === "conflict") {
        const again = problem(id, ctx2);
        if (again && again.kind === "need") return { state: "blocked", reason: again, occupant };
        return { state: "conflict", reason: self, occupant, removals, broken };
      }
      if (broken.length) return { state: "breaks", occupant, broken };
      return { state: occupant ? "swap" : "ok", occupant, missing: unmet(id, ctx) };
    }

    // Cards that would be removed (beyond the occupant) if we force-add id.
    function forcedRemovals(ev) {
      const out = [];
      if (ev.removals) out.push(...ev.removals);
      if (ev.broken) for (const b of ev.broken) if (!out.includes(b.item)) out.push(b.item);
      return out;
    }

    // After adding, auto-add requirements that have exactly one sensible option.
    function autoDeps(id, selArr, added, depth = 0) {
      if (depth > 5) return;
      const ctx = ctxOf(selArr);
      for (const g of unmet(id, ctx)) {
        const cands = providersOf(g).filter((p) => {
          if (ctx.sel.has(p)) return false;
          const ev = evaluate(p, null, ctx);
          return ev.state === "ok";
        });
        if (cands.length === 1) {
          const c = cands[0];
          selArr.push(c);
          added.push({ id: c, because: id });
          autoDeps(c, selArr, added, depth + 1);
        }
      }
    }

    // Removals after a forced add: keep removing anything that became impossible.
    function sweep(selArr) {
      const removed = [];
      for (let guard = 0; guard < 10; guard++) {
        const ctx = ctxOf(selArr);
        const bad = selArr.filter((s) => problem(s, ctx));
        if (!bad.length) break;
        for (const b of bad) { selArr.splice(selArr.indexOf(b), 1); removed.push(b); }
      }
      return removed;
    }

    /* Apply an add to a selection array (mutates it).
       Returns { ok, ev, added: [{id, because}], removed: [ids] }. */
    function tryAdd(id, selArr, force) {
      const ev = evaluate(id, selArr);
      if (ev.state === "selected") return { ok: true, ev, added: [], removed: [] };
      if (ev.state === "blocked") return { ok: false, ev, added: [], removed: [] };
      if ((ev.state === "conflict" || ev.state === "breaks") && !force) return { ok: false, ev, added: [], removed: [] };
      const removed = [];
      for (const r of [ev.occupant, ...forcedRemovals(ev)]) {
        if (r && selArr.includes(r)) { selArr.splice(selArr.indexOf(r), 1); removed.push(r); }
      }
      selArr.push(id);
      removed.push(...sweep(selArr).filter((x) => x !== id));
      if (!selArr.includes(id)) return { ok: false, ev, added: [], removed };
      const added = [];
      autoDeps(id, selArr, added);
      return { ok: true, ev, added, removed };
    }

    function tokenLabel(t) {
      if (ITEMS.has(t)) return ITEMS.get(t).name;
      return (SB.tagLabels && SB.tagLabels[t]) || t;
    }
    function groupLabel(g) {
      if (g.length === 1) {
        const t = g[0];
        if (ITEMS.has(t)) return `${ITEMS.get(t).name.replace(/\s*\(.*?\)\s*/g, " ").trim()} (${CATS.get(ITEMS.get(t).cat).name})`;
        return tokenLabel(t);
      }
      return g.map(tokenLabel).join(" or ");
    }

    function explain(pr) {
      const it = ITEMS.get(pr.item);
      if (pr.kind === "conflict") {
        const w = pr.with.map((x) => ITEMS.get(x).name).join(", ");
        const sameCat = pr.with.every((x) => ITEMS.get(x).cat === it.cat);
        return sameCat
          ? `${it.name} and ${w} do the same job and clash if combined. Pick one.`
          : `${it.name} can't be combined with ${w}.`;
      }
      let s = `${it.name} needs ${groupLabel(pr.group)}`;
      if (pr.blockers && pr.blockers.length) {
        const b = pr.blockers.map((x) => `${ITEMS.get(x).name} as your ${CATS.get(ITEMS.get(x).cat).name}`).join(" and ");
        s += `, but you chose ${b}.`;
      } else if (pr.because) {
        s += ", and " + explain(pr.because);
      } else s += ", which doesn't fit with your current stack.";
      return s;
    }

    return { ITEMS, CATS, PROV, tryAdd, ctxOf, problem, unmet, evaluate, forcedRemovals, autoDeps, sweep, groupLabel, tokenLabel, explain, providersOf };
  }
  root.createEngine = createEngine;
})(typeof window !== "undefined" ? window : globalThis);
