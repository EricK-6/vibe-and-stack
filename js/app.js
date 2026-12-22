(() => {
  "use strict";
  const E = createEngine(SB);
  const { ITEMS, CATS } = E;
  const LAYERS = SB.layers;
  const LAYER = new Map(LAYERS.map((l) => [l.id, l]));
  const CAT_LIST = SB.cats.map((c) => CATS.get(c.id));
  const STORE = "vibe-and-stack-v1";
  const OLD_STORE = "stack-blueprint-v1"; // earlier name: picks saved there are carried over once
  const LEVEL = { 1: "Beginner-friendly", 2: "Intermediate", 3: "Advanced" };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const THEME_KEY = "vibe-and-stack-theme";
  const DARK_ICONS = new Set(SB.darkIcons || []);
  const isDark = () => document.documentElement.dataset.theme === "dark";
  // Logos that would vanish on a dark background have a recoloured twin (built by tools/dark-icons.mjs).
  const icon = (id) => `${isDark() && DARK_ICONS.has(id) ? "assets/icons-dark" : "assets/icons"}/${id}.svg`;
  const pad = (n) => String(n).padStart(2, "0");
  const plain = (s) => s.replace(/<[^>]+>/g, "");

  // sel: chosen card ids. why: the user's own reason for each choice (the decision log).
  const state = { sel: [], project: null, why: {} };
  // merge: keep the reasons you already wrote, and let the incoming ones win where both exist.
  function applySaved(saved, merge) {
    state.sel = [];
    if (Array.isArray(saved.sel)) for (const id of saved.sel) if (ITEMS.has(id)) E.tryAdd(id, state.sel, false);
    state.project = saved.project && SB.projectTypes.some((p) => p.id === saved.project) ? saved.project : null;
    if (!merge) state.why = {};
    if (saved.why && typeof saved.why === "object") for (const [k, v] of Object.entries(saved.why)) if (ITEMS.has(k) && typeof v === "string") state.why[k] = v.slice(0, 280);
  }
  try { applySaved(JSON.parse(localStorage.getItem(STORE) || localStorage.getItem(OLD_STORE) || "{}")); } catch { /* ignore broken storage */ }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* storage full or blocked */ } };

  // Undo / redo: snapshots of the selection, taken before every change.
  // Changes that also rewrite the decision log (start over, open a shared link) snapshot the reasons too.
  const past = [], future = [];
  const snap = (withWhy) => Object.assign({ sel: state.sel.slice(), project: state.project }, withWhy ? { why: { ...state.why } } : {});
  function remember(withWhy) { past.push(snap(withWhy)); if (past.length > 60) past.shift(); future.length = 0; }
  function step(from, to, verb, done) {
    if (!from.length) { toast("info", `Nothing to ${verb}.`); return; }
    const s = from.pop();
    to.push(snap(!!s.why)); Object.assign(state, s); render(); toast("info", done);
  }
  const undo = () => step(past, future, "undo", "Undone.");
  const redo = () => step(future, past, "redo", "Redone.");
  const undoAction = { label: "Undo", run: () => undo() };

  const track = $("#track");
  const dock = $("#dock");
  const tooltip = $("#tooltip");
  const cardEls = new Map();
  const panels = [];
  // Phones get a vertical journey; anything without a real hover (phones, tablets) gets tap-to-open sheets.
  const mqPhone = matchMedia("(max-width: 900px)");
  const mqHover = matchMedia("(hover: hover) and (pointer: fine)");
  const vertical = () => mqPhone.matches;
  const canHover = () => mqHover.matches;

  /* ================= Build the journey ================= */
  const MOSAIC = ["react", "be-py", "postgresql", "docker", "nextjs", "aws", "vue", "be-go", "redis", "kubernetes", "tailwind", "figma",
    "flutter", "be-rust", "mongodb", "github", "svelte", "stripe", "be-ts", "django", "kafka", "vercel", "unity", "pytorch",
    "angular", "spring", "graphql", "terraform", "firebase", "supabase", "node", "fastapi", "laravel", "gcp", "azure", "grafana",
    "godot", "swiftui", "vite", "nginx", "expo", "sentry", "tensorflow", "elasticsearch", "rails", "be-java", "be-kotlin", "claude"].filter((id) => ITEMS.has(id));

  // Each word sits in its own clipping box and rises into place, one after another.
  const kinetic = (text, from = 0) => text.split(" ").map((w, i) => `<span class="kw" aria-hidden="true"><span style="--d:${from + i}">${esc(w)}</span></span>`).join(" ");

  function buildIntro() {
    const tiles = MOSAIC.slice(0, 24).map((id, i) => (i === 5 || i === 18) ? `<div class="tile ghost"></div>` : `<div class="tile"><img src="${icon(id)}" alt="" data-id="${id}"></div>`).join("");
    const el = h(`<section class="panel intro" data-panel="intro" data-native-scroll="y">
      <div class="hero">
        <div class="eyebrow"><span class="live"></span>${ITEMS.size} technologies · ${CAT_LIST.length} categories · ${LAYERS.length} layers</div>
        <h1 aria-label="You pick the stack. AI brings the vibes.">${kinetic("You pick the stack.")} <span class="dim">${kinetic("AI brings the vibes.", 4)}</span></h1>
        <p class="sub">AI can write your code, but it shouldn't quietly choose your architecture. Scroll through every layer of a real product, learn what each piece does, and see why some pieces won't fit together.</p>
        <div class="cta">
          <button class="btn btn-primary btn-lg magnetic" data-jump="next">Start building <span class="arr">→</span></button>
          <div class="scroll-hint"><div class="mouse"></div>or just scroll</div>
        </div>
        <div class="building">
          <div class="building-label">What are you building? <span style="color:var(--faint)">Optional</span></div>
          <div class="types">${SB.projectTypes.map((p) => `<button class="type" data-type="${p.id}">${esc(p.label)}</button>`).join("")}</div>
          <div class="type-note" id="type-note"></div>
        </div>
      </div>
      <div class="mosaic" aria-hidden="true">${tiles}</div>
      <div class="stack3d" role="group" aria-label="Your stack in 3D. Pick a layer to explore it."><div class="s3-cap"></div></div>
    </section>`);
    track.append(el);
    panels.push({ id: "intro", el, layer: null });
  }

  function buildManifesto() {
    const steps = [
      ["Explore", `Walk through ${LAYERS.length} layers and ${CAT_LIST.length} categories. Every card explains itself in plain English, with an everyday comparison.`, canHover() ? "Hover anything" : "Tap anything"],
      ["Question", "Pieces that can't work together won't merge, and you'll see exactly why. Each layer asks you the questions a senior engineer would.", "Nothing merges blindly"],
      ["Own it", "Write down why you chose each piece. Then hand your AI a brief it has to follow, instead of letting it decide for you.", "Export an AI brief"],
    ];
    const el = h(`<section class="panel manifesto" data-panel="manifesto">
      <div class="mf-head">
        <div class="step">Why V&amp;S: Vibe &amp; Stack</div>
        <h2>Vibe coding is fast. <span class="dim">Understanding your own stack is what keeps it standing.</span></h2>
      </div>
      <div class="mf-steps">${steps.map(([t, d, tag], i) => `
        <div class="mf-step"><div class="mf-n">${pad(i + 1)}</div><h3>${t}</h3><p>${d}</p><span class="mf-tag">${tag}</span></div>`).join("")}
      </div>
      <div class="mf-foot"><button class="btn btn-primary" data-jump="next">See the templates <span class="arr">→</span></button><button class="btn btn-link" data-jump="layer-client">Skip to the first layer →</button></div>
    </section>`);
    track.append(el);
    panels.push({ id: "manifesto", el, layer: null });
  }

  function buildTemplates() {
    const el = h(`<section class="panel tpl-panel" data-panel="templates" style="--c:var(--ink)">
      <div class="cat-head">
        <div class="step">Shortcut</div>
        <h2>Start from a template</h2>
        <p class="what">Skip the blank page. Load a proven stack, then swap anything you like as you scroll through the layers.</p>
        <p class="analogy">Like starting from a recipe instead of an empty kitchen.</p>
        <div class="cat-foot"><button class="btn-link btn" data-jump="next">Or build from scratch →</button></div>
      </div>
      <div class="tpl-grid">${SB.templates.map((t) => `
        <button class="tpl" data-template="${t.id}">
          <div class="tpl-top"><span>${t.emoji}</span><span class="tpl-level">${t.level}</span></div>
          <div class="tpl-name">${esc(t.name)}</div>
          <div class="tpl-blurb">${esc(t.blurb)}</div>
          <div class="tpl-foot"><div class="tpl-icons">${t.items.slice(0, 5).map((id) => `<img src="${icon(id)}" alt="" title="${esc(ITEMS.get(id).name)}">`).join("")}<span>${t.items.length} cards</span></div><span class="go">→</span></div>
        </button>`).join("")}</div>
    </section>`);
    track.append(el);
    panels.push({ id: "templates", el, layer: null });
  }

  function buildLayer(layer, li) {
    const cats = CAT_LIST.filter((c) => c.layer === layer.id);
    const qs = (SB.questions && SB.questions[layer.id]) || [];
    const el = h(`<section class="panel layer-panel" data-panel="layer-${layer.id}" style="--c:${layer.color}">
      <div class="lp-ghost" aria-hidden="true">${pad(li + 1)}</div>
      <div class="lp-main">
        <div class="layer-num">Layer ${pad(li + 1)} / ${pad(LAYERS.length)}</div>
        <h2>${esc(layer.name)}</h2>
        <p class="lp-intro">${esc(layer.intro)}</p>
        <p class="lp-tip">${esc(layer.tip)}</p>
        ${qs.length ? `<div class="ask"><div class="ask-label">Ask yourself first</div><ol>${qs.map((q) => `<li>${esc(q)}</li>`).join("")}</ol></div>` : ""}
      </div>
      <div class="lp-side">
        <div class="lp-side-label">${cats.length} categories</div>
        <div class="lp-cats">${cats.map((c) => `<button class="lp-cat" data-jump="cat-${c.id}">
          <span>${esc(c.name)}</span><span class="rc" data-reco="${c.id}"></span><span class="sel" data-selcount="${c.id}"></span><span class="meta">${c.items.length}</span></button>`).join("")}</div>
      </div>
    </section>`);
    track.append(el);
    panels.push({ id: `layer-${layer.id}`, el, layer: layer.id });
  }

  let stepNo = 0;
  function buildCategory(cat) {
    stepNo++;
    const layer = LAYER.get(cat.layer);
    const el = h(`<section class="panel cat-panel" data-panel="cat-${cat.id}" style="--c:${layer.color}">
      <div class="cat-head">
        <div class="step"><span class="ld"></span>${pad(stepNo)} / ${CAT_LIST.length} · ${esc(layer.short)}</div>
        <h2>${esc(cat.name)}</h2>
        <div class="rule"><b>${cat.single ? "Pick one" : "Pick any"}</b><span class="reco" data-reco-pill="${cat.id}"></span></div>
        <p class="what">${esc(cat.what)}</p>
        <p class="analogy">${esc(cat.analogy)}</p>
        <div class="picked" data-picked="${cat.id}"></div>
        <div class="cat-foot"><button class="btn btn-link" data-jump="next">Skip →</button></div>
      </div>
      <div class="grid" data-grid="${cat.id}"></div>
    </section>`);
    const grid = $(".grid", el);
    cat.items.forEach((t, i) => {
      const it = ITEMS.get(t[0]);
      const card = h(`<button class="card" draggable="${canHover()}" data-id="${it.id}" aria-pressed="false" aria-label="${esc(it.name)}" aria-describedby="st-${it.id}" style="--i:${Math.min(i, 30)}">
        <span class="mark l"></span><span class="mark r"></span>${it.pop ? '<span class="pop" title="Popular choice"></span>' : ""}
        <img src="${icon(it.id)}" alt="" loading="lazy" decoding="async" draggable="false">
        <span class="name">${esc(it.name)}</span>
        <span class="sr-only" id="st-${it.id}"></span>
      </button>`);
      grid.append(card);
      cardEls.set(it.id, card);
    });
    track.append(el);
    panels.push({ id: `cat-${cat.id}`, el, layer: cat.layer, cat: cat.id });
  }

  function buildReview() {
    const el = h(`<section class="panel review" data-panel="review" data-native-scroll="y">
      <div class="review-head">
        <div>
          <div class="step">Final step</div>
          <h2>Your blueprint</h2>
        </div>
        <div class="review-actions">
          <button class="btn btn-primary" id="copy-brief" title="A prompt that tells your AI assistant to follow your stack">Copy AI brief</button>
          <button class="btn" id="dl-claude" title="A project file Claude Code reads every session (other assistants: rename it AGENTS.md)">CLAUDE.md</button>
          <button class="btn" id="share">Share link</button>
          <button class="btn" id="copy-md">Markdown</button>
          <button class="btn" id="dl-json">JSON</button>
          <button class="btn btn-ghost-danger" id="reset">Start over</button>
        </div>
      </div>
      <div class="stats" id="stats"></div>
      <div class="diagram" id="diagram"></div>
      <div class="health" id="health"></div>
      <div class="decisions" id="decisions">
        <div class="dec-head">
          <div><h3>Decision log</h3><p>If you can't explain a choice in one sentence, that's a sign to compare it with the alternatives. These notes go into your AI brief and exports.</p></div>
          <div class="dec-count" id="dec-count"></div>
        </div>
        <div class="dec-list" id="dec-list"></div>
      </div>
    </section>`);
    track.append(el);
    panels.push({ id: "review", el, layer: null });
  }

  buildIntro();
  buildManifesto();
  buildTemplates();
  LAYERS.forEach((l, i) => { buildLayer(l, i); CAT_LIST.filter((c) => c.layer === l.id).forEach(buildCategory); });
  buildReview();

  const nav = $("#layer-nav");
  for (const l of LAYERS) nav.append(h(`<button class="nav-item" data-jump="layer-${l.id}" data-layer="${l.id}" style="--c:${l.color}" title="${esc(l.name)}">${esc(l.short)}<span class="n"></span></button>`));

  /* ================= Layout ================= */
  function layoutGrids() {
    if (vertical()) { for (const g of $$(".grid", track)) { g.style.gridTemplateRows = ""; g.style.width = ""; } return; }
    const cs = getComputedStyle(document.documentElement);
    const cw = parseFloat(cs.getPropertyValue("--card-w"));
    const ch = parseFloat(cs.getPropertyValue("--card-h"));
    const gap = parseFloat(cs.getPropertyValue("--gap"));
    for (const g of $$(".grid", track)) {
      const n = g.children.length;
      const rows = Math.max(1, Math.floor((g.clientHeight + gap) / (ch + gap)));
      const cols = Math.ceil(n / rows);
      g.style.gridTemplateRows = `repeat(${Math.ceil(n / cols)}, ${ch}px)`;
      g.style.width = `${cols * cw + (cols - 1) * gap}px`;
    }
  }

  // Cards fade in the first time their category scrolls into view.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { root: track, rootMargin: "160px" });
  $$(".grid", track).forEach((g) => io.observe(g));

  /* ================= Scrolling: smooth sideways on desktop, native vertical on phones ================= */
  let pos = 0, target = 0, raf = 0;
  const maxX = () => track.scrollWidth - track.clientWidth;
  const scrollPos = () => (vertical() ? track.scrollTop : track.scrollLeft);
  const scrollMax = () => (vertical() ? track.scrollHeight - track.clientHeight : maxX());
  const panelStart = (p) => (vertical() ? p.el.offsetTop : p.el.offsetLeft);
  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  function tick() {
    const d = target - pos;
    if (Math.abs(d) < 0.5) { pos = target; track.scrollLeft = pos; raf = 0; return; }
    pos += d * 0.13;
    track.scrollLeft = pos;
    raf = requestAnimationFrame(tick);
  }
  function scrollToX(x) {
    if (vertical()) {
      const to = Math.max(0, Math.min(scrollMax(), x)), h = track.clientHeight, d = to - track.scrollTop;
      // Long jumps snap most of the way, then glide the last bit, so they never feel sluggish.
      if (Math.abs(d) > h * 2) track.scrollTop = to - Math.sign(d) * h * 0.8;
      track.scrollTo({ top: to, behavior: smooth() });
      return;
    }
    target = Math.max(0, Math.min(maxX(), x));
    if (!raf) { pos = track.scrollLeft; raf = requestAnimationFrame(tick); }
  }
  window.addEventListener("wheel", (e) => {
    if (vertical() || document.querySelector(".modal-backdrop, .sheet-backdrop") || e.ctrlKey) return;
    const dRaw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const delta = dRaw * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerWidth : 1);
    if (e.target.closest("#dock")) { e.preventDefault(); $("#dock-chips").scrollLeft += delta; return; }
    if (e.target.closest("#topbar")) return;
    const ns = e.target.closest("[data-native-scroll], .cat-head, .lp-cats");
    if (ns && Math.abs(e.deltaY) > Math.abs(e.deltaX) && ns.scrollHeight > ns.clientHeight + 2) {
      const atTop = ns.scrollTop <= 0, atBottom = ns.scrollTop + ns.clientHeight >= ns.scrollHeight - 1;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return;
    }
    e.preventDefault();
    hideTip();
    if (!raf) target = track.scrollLeft;
    scrollToX(target + delta * 1.15);
  }, { passive: false });

  track.addEventListener("scroll", () => { if (!raf) pos = target = track.scrollLeft; onScroll(); }, { passive: true });

  let activePanel = null;
  function onScroll() {
    const x = scrollPos(), w = vertical() ? track.clientHeight : track.clientWidth;
    $("#progress-bar").style.width = `${(x / Math.max(1, scrollMax())) * 100}%`;
    if (stack3d) stack3d.setProgress(x / w);
    let cur = panels[0];
    for (const p of panels) if (panelStart(p) <= x + w * 0.35) cur = p;
    if (cur !== activePanel) {
      activePanel = cur;
      for (const it of $$(".nav-item", nav)) {
        const on = it.dataset.layer === cur.layer;
        it.classList.toggle("active", on);
        // On phones the layer tabs scroll sideways: keep the active one in view.
        if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: it.offsetLeft - (nav.clientWidth - it.offsetWidth) / 2, behavior: smooth() });
      }
    }
  }
  function panelIndexAt() {
    const x = scrollPos() + 4;
    let idx = 0;
    panels.forEach((p, i) => { if (panelStart(p) <= x) idx = i; });
    return idx;
  }
  function jump(id) {
    if (id === "next") return jumpToPanel(panelIndexAt() + 1);
    if (id === "prev") return jumpToPanel(panelIndexAt() - 1);
    const i = panels.findIndex((p) => p.id === id);
    if (i >= 0) jumpToPanel(i);
  }
  function jumpToPanel(i) { i = Math.max(0, Math.min(panels.length - 1, i)); scrollToX(panelStart(panels[i])); }
  function goToCard(id) {
    const card = cardEls.get(id);
    if (!card) return;
    card.closest(".grid").classList.add("in");
    const r = card.getBoundingClientRect();
    if (vertical()) scrollToX(track.scrollTop + r.top - track.getBoundingClientRect().top - track.clientHeight / 2 + r.height / 2);
    else scrollToX(track.scrollLeft + r.left - window.innerWidth / 2 + r.width / 2);
    card.classList.remove("pulse"); void card.offsetWidth; card.classList.add("pulse");
    setTimeout(() => card.classList.remove("pulse"), 2600);
  }

  document.addEventListener("keydown", (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === "k") { e.preventDefault(); closeModal(); openSearch(); return; }
    if (e.key === "Escape") { closeModal(); closeSheet(); closeSearch(true); return; }
    if (e.key === "Tab") { const box = $(".modal-backdrop .modal") || $(".sheet-backdrop:not(.out) .sheet"); if (box) trapTab(e, box); return; }
    if ((e.target.matches && e.target.matches("input, textarea")) || document.querySelector(".modal-backdrop, .sheet-backdrop")) return;
    if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); openSearch(); return; }
    if (e.key === "?") { e.preventDefault(); showShortcuts(); return; }
    if (e.key.toLowerCase() === "t") { e.preventDefault(); toggleTheme(); return; }
    if (e.key.toLowerCase() === "r") { e.preventDefault(); jump("review"); return; }
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !vertical()) {
      e.preventDefault(); if (!raf) target = track.scrollLeft; scrollToX(target + (e.key === "ArrowRight" ? 420 : -420));
    } else if (e.key === "PageDown") { e.preventDefault(); jump("next"); }
    else if (e.key === "PageUp") { e.preventDefault(); jump("prev"); }
    else if (e.key === "Home") { e.preventDefault(); jump("intro"); }
    else if (e.key === "End") { e.preventDefault(); jump("review"); }
  });

  /* ================= Rendering ================= */
  let evals = new Map();
  function render() {
    const base = E.ctxOf(state.sel);
    evals = new Map();
    for (const id of ITEMS.keys()) evals.set(id, E.evaluate(id, state.sel, base));
    for (const [id, card] of cardEls) {
      const ev = evals.get(id);
      card.classList.remove("is-selected", "is-ok", "is-swap", "is-blocked", "is-conflict", "is-breaks");
      card.classList.add(`is-${ev.state}`);
      card.setAttribute("aria-pressed", ev.state === "selected");
      const d = card.lastElementChild, text = stateText(ev);
      if (d.textContent !== text) d.textContent = text;
    }
    const byCat = new Map();
    for (const id of state.sel) { const c = ITEMS.get(id).cat; if (!byCat.has(c)) byCat.set(c, []); byCat.get(c).push(id); }
    for (const el of $$("[data-picked]")) {
      el.innerHTML = (byCat.get(el.dataset.picked) || []).map((id) => `<span class="mini"><img src="${icon(id)}" alt="">${esc(ITEMS.get(id).name)}</span>`).join("");
    }
    for (const el of $$("[data-selcount]")) { const n = (byCat.get(el.dataset.selcount) || []).length; el.textContent = n ? `✓ ${n}` : ""; }
    for (const it of $$(".nav-item", nav)) {
      const n = state.sel.filter((id) => ITEMS.get(id).layer === it.dataset.layer).length;
      $(".n", it).textContent = n || "";
    }
    renderReco();
    renderDock(base);
    renderReview(base);
    syncStack();
    save();
  }

  // What the colours on a card mean, in words, for screen readers (the card's aria-describedby).
  function stateText(ev) {
    switch (ev.state) {
      case "selected": return "In your blueprint.";
      case "blocked": return `Locked. ${E.explain(ev.reason)}`;
      case "conflict": return `Clashes with your picks. ${E.explain(ev.reason)}`;
      case "breaks": return `Clashes with your picks. ${ev.broken.map(E.explain).join(" ")}`;
      case "swap": return `Compatible. Replaces ${ITEMS.get(ev.occupant).name}.`;
      default: return "Compatible.";
    }
  }

  function renderReco() {
    const p = SB.projectTypes.find((t) => t.id === state.project);
    const reco = new Set(p ? p.cats : []);
    for (const el of $$("[data-reco-pill]")) el.textContent = reco.has(el.dataset.recoPill) ? `Recommended for ${p.label.toLowerCase()}` : "";
    for (const el of $$("[data-reco]")) el.textContent = reco.has(el.dataset.reco) ? "Recommended" : "";
    for (const b of $$(".type")) b.classList.toggle("on", b.dataset.type === state.project);
    $("#type-note").textContent = p ? `${p.cats.length} categories are now marked Recommended. Every card is still available.` : "";
  }

  function renderDock(ctx) {
    const chips = $("#dock-chips");
    const prev = new Set($$(".chip", chips).map((c) => c.dataset.id));
    chips.innerHTML = "";
    let lastLayer = null, warnCount = 0;
    const ordered = [...state.sel].sort((a, b) => CATS.get(ITEMS.get(a).cat).index - CATS.get(ITEMS.get(b).cat).index);
    for (const id of ordered) {
      const it = ITEMS.get(id);
      if (lastLayer && lastLayer !== it.layer) chips.append(h(`<span class="chip-sep"></span>`));
      lastLayer = it.layer;
      const miss = E.unmet(id, ctx);
      if (miss.length) warnCount++;
      const chip = h(`<div class="chip" data-id="${id}" data-need="${esc(miss.map(E.groupLabel).join(" and "))}"><img src="${icon(id)}" alt=""><button class="x" aria-label="Remove ${esc(it.name)}">×</button>${miss.length ? '<span class="wd"></span>' : ""}</div>`);
      if (prev.has(id)) chip.style.animation = "none";
      chips.append(chip);
    }
    const n = state.sel.length;
    const covered = new Set(state.sel.map((id) => ITEMS.get(id).layer));
    $("#dock-cov").innerHTML = LAYERS.map((l) => `<i class="${covered.has(l.id) ? "on" : ""}" style="--c:${l.color}"></i>`).join("");
    $("#dock-cov").title = `${covered.size} of ${LAYERS.length} layers covered`;
    $("#dock-empty").hidden = n > 0;
    $("#dock-n").textContent = n;
    const st = $("#dock-status");
    $(".sdot", st).className = `sdot ${!n ? "" : warnCount ? "warn" : "ok"}`;
    $("span", st).textContent = !n ? "cards" : warnCount ? `${warnCount} need${warnCount > 1 ? "" : "s"} more` : "all compatible";
  }

  /* ================= Review ================= */
  const chipList = (ids) => ids.map((id) => `<span class="mini"><img src="${icon(id)}" alt="">${esc(ITEMS.get(id).name)}</span>`).join("");
  function dgBox(key, extra = "") {
    const d = SB.diagram[key];
    const groups = d.cats.map((cid) => [cid, state.sel.filter((id) => ITEMS.get(id).cat === cid)]).filter(([, ids]) => ids.length);
    const body = groups.length
      ? groups.map(([cid, ids]) => `<div class="dg-group"><div class="dg-group-name">${esc(CATS.get(cid).name)}</div><div class="dg-chips">${chipList(ids)}</div></div>`).join("")
      : `<div class="dg-empty" data-jump="cat-${d.cats[0]}">Empty · browse ${esc(CATS.get(d.cats[0]).name)} →</div>`;
    return `<div class="dg ${extra}"><div class="dg-title"><b>${d.title}</b><span>${d.sub}</span></div><div class="dg-body">${body}</div></div>`;
  }
  function healthChecks(ctx) {
    const warns = [], tips = [];
    for (const id of state.sel) for (const g of E.unmet(id, ctx)) {
      const first = E.providersOf(g)[0];
      warns.push({ text: `<b>${esc(ITEMS.get(id).name)}</b> still needs ${esc(E.groupLabel(g))}.`, go: first ? `cat-${ITEMS.get(first).cat}` : null });
    }
    const inCats = (...cats) => state.sel.some((id) => cats.includes(ITEMS.get(id).cat));
    const n = state.sel.length;
    if (n && !inCats("fe-framework", "meta", "mobile", "desktop", "game", "web-basics", "cms")) tips.push({ text: "No user interface yet. How will people use your product?", go: "layer-client" });
    if (inCats("be-framework", "be-lang") && !inCats("sql-db", "nosql", "baas")) tips.push({ text: "You have a backend but no database. PostgreSQL is a safe default.", go: "cat-sql-db" });
    if (inCats("sql-db", "nosql") && !inCats("be-framework", "be-lang", "baas", "meta")) tips.push({ text: "You have a database but no backend. Browsers shouldn't talk to most databases directly.", go: "layer-server" });
    if (inCats("fe-framework", "meta", "mobile", "be-framework") && !inCats("hosting", "cloud", "compute", "baas")) tips.push({ text: "Where will it run? A hosting platform is the easiest option.", go: "cat-hosting" });
    if (n >= 6 && !inCats("testing")) tips.push({ text: "Add a test tool to catch bugs before users do.", go: "cat-testing" });
    if (n >= 6 && !inCats("observability")) tips.push({ text: "Add an error tracker like Sentry to know when production breaks.", go: "cat-observability" });
    if (n >= 4 && !state.sel.includes("git")) tips.push({ text: "Use Git for version control, even for solo projects.", go: "cat-collab" });
    if (inCats("payments") && !inCats("auth", "baas")) tips.push({ text: "You take payments but have no login system.", go: "cat-auth" });
    if (inCats("vectordb") && !inCats("ai-api", "ml")) tips.push({ text: "A vector database needs embeddings from an AI model.", go: "cat-ai-api" });
    return { warns, tips };
  }
  function renderReview(ctx) {
    const n = state.sel.length;
    const layersCovered = new Set(state.sel.map((id) => ITEMS.get(id).layer)).size;
    const { warns, tips } = healthChecks(ctx);
    const avg = n ? state.sel.reduce((s, id) => s + ITEMS.get(id).level, 0) / n : 0;
    const diff = !avg ? "—" : avg < 1.6 ? "Beginner" : avg < 2.3 ? "Intermediate" : "Advanced";
    $("#stats").innerHTML = `
      <div class="stat"><b>${n}</b><span>cards</span></div>
      <div class="stat"><b>${layersCovered}<span style="font-size:20px;color:var(--faint)"> / ${LAYERS.length}</span></b><span>layers covered</span></div>
      <div class="stat"><b>${warns.length}</b><span>open requirements</span></div>
      <div class="stat"><b>${diff}</b><span>overall difficulty</span></div>
      <div class="stat"><b id="stat-why">${explainedCount()}<span style="font-size:20px;color:var(--faint)"> / ${n}</span></b><span>decisions explained</span></div>`;
    renderDecisions();
    $("#diagram").innerHTML = `
      <div class="dg dg-users flow"><div><div class="u">👥</div>Users</div></div>
      ${dgBox("client", "flow")}${dgBox("edge", "flow")}${dgBox("server", "flow")}${dgBox("data", "flow last")}
      <div></div><div class="dg-row3">${dgBox("ai")}${dgBox("services")}${dgBox("special")}</div>
      <div></div>${dgBox("infra", "dg-wide")}
      <div></div>${dgBox("ops", "dg-wide")}`;
    const row = (cls, x) => `<div class="check"><span class="dot ${cls}"></span><span>${x.text}</span>${x.go ? `<button class="go" data-jump="${x.go}">Fix →</button>` : ""}</div>`;
    $("#health").innerHTML = `
      <div><h3>Compatibility</h3>${!n ? row("tip", { text: "Add some cards to run the check." })
        : warns.length ? warns.map((w) => row("warn", w)).join("") : row("ok", { text: "Every card works with the others, and all requirements are met." })}</div>
      <div><h3>Suggestions</h3>${tips.length ? tips.map((t) => row("tip", t)).join("") : row("ok", { text: n ? "Looks well-rounded. Nice work." : "Try a template for a quick start.", go: n ? null : "templates" })}</div>`;
  }

  /* ================= Decision log ================= */
  const ordered = () => [...state.sel].sort((a, b) => CATS.get(ITEMS.get(a).cat).index - CATS.get(ITEMS.get(b).cat).index);
  const explainedCount = () => state.sel.filter((id) => (state.why[id] || "").trim()).length;
  // A few popular siblings from the same category: the things worth comparing against.
  function alternatives(id, k = 3) {
    const it = ITEMS.get(id);
    const usable = (x) => { const st = evals.get(x.id)?.state; return st === "blocked" ? 0 : 1; };
    return CATS.get(it.cat).items.map((t) => ITEMS.get(t[0])).filter((x) => x.id !== id && !state.sel.includes(x.id))
      .sort((a, b) => usable(b) - usable(a) || b.pop - a.pop).slice(0, k);
  }
  function renderDecisions() {
    const list = $("#dec-list");
    if (!state.sel.length) { list.innerHTML = `<div class="dec-empty">Your choices will appear here once you add some cards.</div>`; updateDecCount(); return; }
    list.innerHTML = ordered().map((id) => {
      const it = ITEMS.get(id);
      const alts = alternatives(id, 2).map((a) => a.name);
      const ph = alts.length ? `Why ${it.name} over ${alts.join(" or ")}?` : `Why ${it.name}?`;
      return `<label class="dec-row" data-dec="${id}">
        <img src="${icon(id)}" alt=""><span class="dec-name"><b>${esc(it.name)}</b><small>${esc(CATS.get(it.cat).name)}</small></span>
        <input type="text" maxlength="280" data-why="${id}" value="${esc(state.why[id] || "")}" placeholder="${esc(ph)}">
        <span class="dec-ok" aria-hidden="true"></span>
      </label>`;
    }).join("");
    $$(".dec-row", list).forEach((r) => r.classList.toggle("done", !!(state.why[r.dataset.dec] || "").trim()));
    updateDecCount();
  }
  function updateDecCount() {
    const n = state.sel.length, k = explainedCount();
    $("#dec-count").innerHTML = n ? `<div class="bar"><i style="width:${(k / n) * 100}%"></i></div><span>${k} of ${n} explained</span>` : "";
    const s = $("#stat-why");
    if (s) s.firstChild.textContent = k;
  }
  let whyTimer = 0;
  document.addEventListener("input", (e) => {
    const inp = e.target.closest("[data-why]");
    if (!inp) return;
    state.why[inp.dataset.why] = inp.value;
    inp.closest(".dec-row").classList.toggle("done", !!inp.value.trim());
    updateDecCount();
    clearTimeout(whyTimer); whyTimer = setTimeout(save, 300);
  });

  /* ================= Actions ================= */
  const names = (ids) => ids.map((id) => ITEMS.get(id).name).join(", ");

  function attempt(id, fromEl) {
    const ev = E.evaluate(id, state.sel);
    if (ev.state === "selected") return;
    if (ev.state === "blocked") { reject(id, E.explain(ev.reason)); return; }
    if (ev.state === "conflict" || ev.state === "breaks") { openReplaceModal(id, ev, fromEl); return; }
    commitAdd(id, fromEl, false);
  }
  function commitAdd(id, fromEl, force) {
    const before = snap();
    const r = E.tryAdd(id, state.sel, force);
    if (!r.ok) { reject(id, r.ev.reason ? E.explain(r.ev.reason) : "It can't be combined with your current picks."); return; }
    past.push(before); if (past.length > 60) past.shift(); future.length = 0;
    fly(fromEl);
    const it = ITEMS.get(id);
    let msg = `<b>${esc(it.name)}</b> added`;
    if (r.ev.occupant && r.removed.includes(r.ev.occupant)) msg += `, replacing ${esc(ITEMS.get(r.ev.occupant).name)}`;
    const others = r.removed.filter((x) => x !== r.ev.occupant);
    if (others.length) msg += `. Removed ${esc(names(others))}, which no longer fit`;
    if (r.added.length) msg += `. Also added <b>${esc(names(r.added.map((a) => a.id)))}</b>, which ${esc(it.name)} needs`;
    render();
    const miss = E.unmet(id, E.ctxOf(state.sel));
    if (miss.length) msg += `. It still needs ${esc(miss.map(E.groupLabel).join(" and "))}`;
    toast(miss.length ? "warn" : "ok", msg + ".", r.removed.length ? undoAction : null);
  }
  function removeCard(id) {
    if (!state.sel.includes(id)) return;
    const before = E.ctxOf(state.sel);
    const had = new Set(state.sel.filter((s) => E.unmet(s, before).length));
    remember();
    state.sel.splice(state.sel.indexOf(id), 1);
    const after = E.ctxOf(state.sel);
    const newly = state.sel.filter((s) => !had.has(s) && E.unmet(s, after).length);
    render();
    toast(newly.length ? "warn" : "info", `<b>${esc(ITEMS.get(id).name)}</b> removed.` + (newly.length ? ` ${esc(names(newly))} now need${newly.length > 1 ? "" : "s"} a replacement.` : ""), undoAction);
  }
  function reject(id, why) {
    const card = cardEls.get(id);
    if (card) { card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); setTimeout(() => card.classList.remove("shake"), 450); }
    dock.classList.remove("reject"); void dock.offsetWidth; dock.classList.add("reject");
    setTimeout(() => dock.classList.remove("reject"), 450);
    toast("bad", `<b>Can't combine.</b> ${esc(why)}`);
  }
  function fly(fromEl) {
    const img = fromEl && $("img", fromEl);
    if (!img) return;
    const a = img.getBoundingClientRect();
    const chips = $("#dock-chips").getBoundingClientRect();
    const tx = Math.min(chips.right - 46, chips.left + Math.min($("#dock-chips").scrollWidth, chips.width) - 10);
    const ty = chips.top + chips.height / 2 - 23;
    const f = document.createElement("img");
    f.src = img.src; f.className = "flyer"; f.style.left = a.left + "px"; f.style.top = a.top + "px";
    document.body.append(f);
    f.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${(tx - a.left) * 0.5}px, ${(ty - a.top) * 0.5 - 70}px) scale(1.12)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${tx - a.left}px, ${ty - a.top}px) scale(.45)`, opacity: 0.15 }
    ], { duration: 650, easing: "cubic-bezier(.45,.05,.3,1)" }).onfinish = () => f.remove();
  }

  /* ================= Modal ================= */
  // Dialogs keep Tab inside themselves and hand focus back to whatever opened them.
  let modalOpener = null;
  function closeModal(restore = true) {
    const m = $(".modal-backdrop");
    if (!m) return;
    m.remove();
    if (restore && modalOpener && modalOpener.isConnected) modalOpener.focus({ preventScroll: true });
    modalOpener = null;
  }
  function mountModal(m, focusSel) {
    const opener = $(".modal-backdrop") ? modalOpener : document.activeElement;
    closeModal(false);
    modalOpener = opener;
    $("#modal-root").append(m);
    $(focusSel, m).focus();
  }
  function trapTab(e, box) {
    const f = $$("button:not([disabled]), input, textarea, select, a[href], [tabindex]:not([tabindex='-1'])", box);
    if (!f.length) return;
    const first = f[0], last = f.at(-1), at = document.activeElement;
    if (!box.contains(at) || (e.shiftKey && at === first) || (!e.shiftKey && at === last)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  }
  function openModal(html, onConfirm, label) {
    const m = h(`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true">${html}
      <div class="modal-actions"><button class="btn" data-m="cancel">Cancel</button><button class="btn btn-primary" data-m="ok">${esc(label)}</button></div></div></div>`);
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest("[data-m=cancel]")) closeModal();
      else if (e.target.closest("[data-m=ok]")) { closeModal(); onConfirm(); }
    });
    mountModal(m, "[data-m=ok]");
  }
  function openReplaceModal(id, ev, fromEl) {
    const it = ITEMS.get(id);
    const reasons = [];
    if (ev.state === "conflict") reasons.push([ev.reason.with[0], E.explain(ev.reason)]);
    for (const b of ev.broken || []) reasons.push([b.item, E.explain(b)]);
    const removeIds = [...new Set([ev.occupant, ...E.forcedRemovals(ev)].filter(Boolean))];
    openModal(`<h3>${esc(it.name)} doesn't fit yet</h3>
      <ul>${reasons.map(([rid, txt]) => `<li><img src="${icon(rid)}" alt=""><span>${esc(txt)}</span></li>`).join("")}</ul>
      <p>Swapping removes <b>${esc(names(removeIds))}</b> and adds ${esc(it.name)}.</p>`,
    () => commitAdd(id, fromEl, true), `Swap in ${it.name}`);
  }

  /* ================= Tooltip ================= */
  let tipFor = null, tipTimer = 0;
  function hideTip() { clearTimeout(tipTimer); tooltip.classList.remove("show"); tipFor = null; }
  // Everything we know about a card, shared by the hover tooltip (desktop) and the bottom sheet (touch).
  function cardDetails(id, touch) {
    const it = ITEMS.get(id);
    const cat = CATS.get(it.cat);
    const ev = evals.get(id) || E.evaluate(id, state.sel);
    const ctx = E.ctxOf(state.sel);
    const needs = it.needs.length ? `<div class="tt-needs"><div class="lab">Works with</div>${it.needs.map((g) => {
      const met = g.some((t) => [...(ctx.prov.get(t) || [])].some((x) => x !== id));
      return `<div class="tt-need ${met ? "met" : "unmet"}"><span class="m"></span><span>${esc(E.groupLabel(g))}</span></div>`;
    }).join("")}</div>` : "";
    let cls, text;
    switch (ev.state) {
      case "selected": cls = "sel"; text = `<b>In your blueprint.</b>${touch ? "" : " Click to remove."}`; break;
      case "blocked": cls = "bad"; text = `<b>Can't be combined.</b> ${esc(E.explain(ev.reason))}`; break;
      case "conflict": case "breaks":
        cls = "warn"; text = `<b>Clashes with your picks.</b> ${esc(ev.state === "conflict" ? E.explain(ev.reason) : ev.broken.map(E.explain).join(" "))}${touch ? "" : " Click to see your options."}`; break;
      default: {
        const sim = state.sel.slice();
        const r = E.tryAdd(id, sim, false);
        cls = ev.occupant ? "swap" : "ok";
        text = `<b>Compatible.</b>${touch ? "" : " Click or drag to add."}`;
        if (ev.occupant) text += ` Replaces ${esc(ITEMS.get(ev.occupant).name)}.`;
        if (r.added.length) text += ` Also adds ${esc(names(r.added.map((a) => a.id)))}.`;
      }
    }
    const alts = alternatives(id);
    return `
      <div class="tt-head"><img src="${icon(id)}" alt=""><div><div class="tt-name">${esc(it.name)}</div><div class="tt-cat">${esc(cat.name)}</div></div></div>
      <div class="tt-tags"><span><span class="lv l${it.level}"><i></i><i></i><i></i></span>${LEVEL[it.level]}</span>${it.pop ? '<span><span class="star"></span>Popular</span>' : ""}</div>
      <p class="tt-desc">${esc(it.desc)}</p>${needs}
      ${alts.length ? `<div class="tt-alts"><span class="lab">Also consider</span>${alts.map((a) => `<button class="alt" data-alt="${a.id}" tabindex="-1"><img src="${icon(a.id)}" alt="">${esc(a.name)}</button>`).join("")}</div>` : ""}
      <div class="tt-status ${cls}"><span class="m"></span><span>${text}</span></div>`;
  }
  function showTip(card) {
    if (!canHover()) return;
    tooltip.innerHTML = cardDetails(card.dataset.id, false);
    const r = card.getBoundingClientRect();
    const tw = 320, th = tooltip.offsetHeight || 260;
    let left = r.right + 14;
    if (left + tw > window.innerWidth - 12) left = r.left - tw - 14;
    if (left < 12) left = Math.max(12, Math.min(window.innerWidth - tw - 12, r.left));
    const top = Math.max(68, Math.min(window.innerHeight - th - 110, r.top - 4));
    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
    tooltip.classList.add("show");
    tipFor = card;
  }

  /* ================= Bottom sheet (touch screens) ================= */
  let sheetOpener = null;
  function closeSheet() {
    const s = $(".sheet-backdrop:not(.out)");
    if (!s) return;
    s.classList.add("out");
    setTimeout(() => s.remove(), 220);
    if (sheetOpener && sheetOpener.isConnected) sheetOpener.focus({ preventScroll: true });
    sheetOpener = null;
  }
  function openSheet(id) {
    if (!$(".sheet-backdrop:not(.out)")) sheetOpener = document.activeElement;
    $$(".sheet-backdrop").forEach((x) => x.remove());
    const it = ITEMS.get(id);
    const ev = evals.get(id) || E.evaluate(id, state.sel);
    let btn;
    switch (ev.state) {
      case "selected": btn = `<button class="btn btn-lg" data-sa="remove">Remove from blueprint</button>`; break;
      case "blocked": btn = `<button class="btn btn-lg" disabled>Can't be added with your current picks</button>`; break;
      case "conflict": case "breaks": btn = `<button class="btn btn-primary btn-lg" data-sa="add">See swap options</button>`; break;
      default: btn = `<button class="btn btn-primary btn-lg" data-sa="add">${ev.occupant ? `Swap in ${esc(it.name)}` : "Add to blueprint"}</button>`;
    }
    const sheet = h(`<div class="sheet-backdrop"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(it.name)}">
      <div class="sheet-grab" aria-hidden="true"></div>${cardDetails(id, true)}
      <div class="sheet-actions">${btn}<button class="btn btn-lg btn-ghost" data-sa="close">Close</button></div></div></div>`);
    sheet.addEventListener("click", (e) => {
      if (e.target === sheet || e.target.closest("[data-sa=close]")) { closeSheet(); return; }
      const alt = e.target.closest("[data-alt]");
      if (alt) { openSheet(alt.dataset.alt); return; }
      const a = e.target.closest("[data-sa]");
      if (!a) return;
      closeSheet();
      if (a.dataset.sa === "remove") removeCard(id); else attempt(id, cardEls.get(id));
    });
    // Swipe the sheet down to dismiss it.
    const panel = $(".sheet", sheet);
    let y0 = null, dy = 0;
    panel.addEventListener("touchstart", (e) => { if (panel.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
    panel.addEventListener("touchmove", (e) => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    panel.addEventListener("touchend", () => { if (y0 === null) return; y0 = null; if (dy > 90) closeSheet(); else panel.style.transform = ""; });
    document.body.append(sheet);
    $(".sheet-actions .btn", sheet).focus({ preventScroll: true });
  }

  track.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".card");
    if (!card || card === tipFor) return;
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => showTip(card), tipFor ? 40 : 180);
  });
  track.addEventListener("mouseout", (e) => { const c = e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) hideTip(); });
  track.addEventListener("focusin", (e) => { const c = e.target.closest(".card"); if (c) showTip(c); });
  track.addEventListener("focusout", hideTip);

  // Dock chip labels
  const chipLabel = $("#chip-label");
  dock.addEventListener("mouseover", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) { chipLabel.classList.remove("show"); return; }
    const r = chip.getBoundingClientRect();
    const need = chip.dataset.need;
    chipLabel.innerHTML = `${esc(ITEMS.get(chip.dataset.id).name)}${need ? ` <small>· needs ${esc(need)}</small>` : ""}`;
    chipLabel.style.left = r.left + r.width / 2 + "px";
    chipLabel.style.top = r.top - 36 + "px";
    chipLabel.classList.add("show");
  });
  dock.addEventListener("mouseleave", () => chipLabel.classList.remove("show"));

  /* ================= Clicks ================= */
  document.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); jump(j.dataset.jump); return; }
    const card = e.target.closest(".card");
    if (card && track.contains(card)) {
      const id = card.dataset.id;
      if (!canHover()) { openSheet(id); return; }
      if (state.sel.includes(id)) removeCard(id); else attempt(id, card);
      if (tipFor === card) showTip(card);
      return;
    }
    const x = e.target.closest(".chip .x");
    if (x) { chipLabel.classList.remove("show"); removeCard(x.closest(".chip").dataset.id); return; }
    const chip = e.target.closest(".chip");
    if (chip) { goToCard(chip.dataset.id); return; }
    const type = e.target.closest("[data-type]");
    if (type) { state.project = state.project === type.dataset.type ? null : type.dataset.type; render(); return; }
    const tpl = e.target.closest("[data-template]");
    if (tpl) { askTemplate(tpl.dataset.template); return; }
    if (e.target.closest("#copy-md")) { copyMarkdown(); return; }
    if (e.target.closest("#copy-brief")) { copyBrief(); return; }
    if (e.target.closest("#share")) { copyShareLink(); return; }
    if (e.target.closest("#theme-btn")) { toggleTheme(e); return; }
    if (e.target.closest("#keys-btn")) { showShortcuts(); return; }
    if (e.target.closest("#dl-json")) { downloadJson(); return; }
    if (e.target.closest("#dl-claude")) { downloadClaudeMd(); return; }
    if (e.target.closest("#reset") && state.sel.length) {
      openModal(`<h3>Start over?</h3><p>This removes all ${state.sel.length} cards from your blueprint, and the reasons you wrote for them.</p>`, () => { remember(true); state.sel = []; state.why = {}; render(); jump("intro"); toast("info", "Blueprint cleared.", undoAction); }, "Clear blueprint");
    }
  });

  function askTemplate(tid) {
    const t = SB.templates.find((x) => x.id === tid);
    const apply = () => {
      remember();
      state.sel = [];
      for (const id of t.items) E.tryAdd(id, state.sel, false);
      if (!state.project) {
        const map = { blog: "website", saas: "saas", shop: "shop", mobile: "mobile", chat: "saas", ai: "ai", enterprise: "micro", data: "data", game: "game", iot: "iot" };
        state.project = map[t.id] || null;
      }
      render();
      toast("ok", `<b>${esc(t.name)}</b> loaded with ${state.sel.length} cards. Now question each one: scroll the layers and swap anything.`, past.at(-1).sel.length ? undoAction : null);
      setTimeout(() => jump("review"), 350);
    };
    if (state.sel.length) openModal(`<h3>Load ${esc(t.name)}?</h3><p>This replaces the ${state.sel.length} cards in your blueprint.</p>`, apply, "Load template");
    else apply();
  }

  /* ================= Drag & drop ================= */
  let dragId = null;
  track.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    dragId = card.dataset.id;
    e.dataTransfer.setData("text/plain", dragId);
    e.dataTransfer.effectAllowed = "copy";
    const img = $("img", card);
    if (img) e.dataTransfer.setDragImage(img, 23, 23);
    card.classList.add("dragging");
    hideTip();
    const ev = evals.get(dragId);
    const it = ITEMS.get(dragId);
    const msg = $("#dock-msg");
    dock.classList.add("drag");
    if (ev.state === "selected") { dock.classList.add("bad"); msg.textContent = `${it.name} is already in your blueprint`; }
    else if (ev.state === "blocked") { dock.classList.add("bad"); msg.textContent = `Can't merge. ${E.explain(ev.reason)}`; }
    else if (ev.state === "conflict" || ev.state === "breaks") { dock.classList.add("bad"); msg.textContent = "Clashes with your picks. Drop to see options."; }
    else msg.textContent = ev.occupant ? `Drop to swap ${ITEMS.get(ev.occupant).name} for ${it.name}` : `Drop to add ${it.name}`;
  });
  track.addEventListener("dragend", (e) => {
    const card = e.target.closest(".card");
    if (card) card.classList.remove("dragging");
    dock.classList.remove("drag", "bad");
    dragId = null;
  });
  dock.addEventListener("dragover", (e) => { if (dragId) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
  dock.addEventListener("drop", (e) => {
    e.preventDefault();
    const id = dragId || e.dataTransfer.getData("text/plain");
    dock.classList.remove("drag", "bad");
    if (id && ITEMS.has(id)) attempt(id, cardEls.get(id));
  });

  /* ================= Search ================= */
  const search = $("#search");
  const results = $("#search-results");
  let srActive = 0;
  function closeSearch(clear) {
    results.classList.remove("open");
    if (clear) { search.value = ""; track.classList.remove("searching"); $$(".card.match").forEach((c) => c.classList.remove("match")); search.blur(); }
  }
  // The search box doubles as a command menu (⌘K): actions first, then technologies.
  function commands() {
    const list = [
      { id: "theme", ic: isDark() ? "☀" : "☾", t: `Switch to ${isDark() ? "light" : "dark"} mode`, s: "Appearance", kw: "theme dark light night colour color", k: "T", run: () => toggleTheme() },
      { id: "review", ic: "◎", t: "Go to your blueprint", s: "Review, decision log and exports", k: "R", run: () => jump("review") },
      { id: "brief", ic: "✦", t: "Copy AI brief", s: "A prompt that makes your AI follow your stack", run: () => copyBrief() },
      { id: "claude-md", ic: "⇣", t: "Download CLAUDE.md", s: "Project rules your AI reads every session", kw: "agents.md export file claude code", run: () => downloadClaudeMd() },
      { id: "share", ic: "↗", t: "Copy share link", s: "Your blueprint in a URL", run: () => copyShareLink() },
      { id: "undo", ic: "↶", t: "Undo last change", s: past.length ? `${past.length} step${past.length > 1 ? "s" : ""} available` : "Nothing to undo yet", k: "⌘Z", run: () => undo() },
      { id: "templates", ic: "▦", t: "Browse templates", s: "Start from a proven stack", run: () => jump("templates") },
      { id: "keys", ic: "⌨", t: "Keyboard shortcuts", s: "Every shortcut in one place", k: "?", run: () => showShortcuts() },
      ...LAYERS.map((l, i) => ({ id: `layer-${l.id}`, ic: pad(i + 1), t: `Go to ${l.name}`, s: `Layer ${i + 1}`, run: () => jump(`layer-${l.id}`) })),
      ...SB.templates.map((t) => ({ id: `tpl-${t.id}`, ic: t.emoji, t: `Load template: ${t.name}`, s: `${t.items.length} cards · ${t.level}`, run: () => askTemplate(t.id) })),
    ];
    return list;
  }
  let cmdMap = new Map();
  function runSearch() {
    const raw = search.value.trim();
    const q = raw.toLowerCase();
    $$(".card.match").forEach((c) => c.classList.remove("match"));
    const cmds = commands();
    cmdMap = new Map(cmds.map((c) => [c.id, c]));
    const cmdHits = q ? cmds.filter((c) => (c.t + " " + c.s + " " + (c.kw || "")).toLowerCase().includes(q)).slice(0, 5) : cmds.slice(0, 7);
    const cmdHtml = cmdHits.map((c) => `<button class="sr-item" data-cmd="${c.id}"><span class="sr-ic">${esc(c.ic)}</span><div><div class="t">${esc(c.t)}</div><div class="s">${esc(c.s)}</div></div>${c.k ? `<kbd class="st">${esc(c.k)}</kbd>` : ""}</button>`).join("");
    let techHtml = "", list = [];
    if (q) {
      const scored = [];
      for (const it of ITEMS.values()) {
        const n = it.name.toLowerCase();
        const sc = n.startsWith(q) ? 100 : n.includes(q) ? 80 : CATS.get(it.cat).name.toLowerCase().includes(q) ? 40 : it.desc.toLowerCase().includes(q) ? 20 : 0;
        if (sc) scored.push([sc + (it.pop ? 5 : 0), it]);
      }
      scored.sort((a, b) => b[0] - a[0]);
      list = scored.map((x) => x[1]);
      for (const it of list) { const c = cardEls.get(it.id); c.classList.add("match"); c.closest(".grid").classList.add("in"); }
      const lab = { selected: ["Added", "var(--ink)"], blocked: ["Locked", "var(--faint)"], conflict: ["Clashes", "var(--warn)"], breaks: ["Clashes", "var(--warn)"], swap: ["Swap", "var(--warn)"] };
      techHtml = list.slice(0, 10).map((it) => {
        const l = lab[evals.get(it.id).state];
        return `<button class="sr-item" data-sr="${it.id}"><img src="${icon(it.id)}" alt=""><div><div class="t">${esc(it.name)}</div><div class="s">${esc(CATS.get(it.cat).name)}</div></div>${l ? `<span class="st"><span class="sdot" style="background:${l[1]}"></span>${l[0]}</span>` : ""}</button>`;
      }).join("") + (list.length > 10 ? `<div class="sr-empty">${list.length - 10} more highlighted on the board</div>` : "");
    }
    track.classList.toggle("searching", !!q);
    srActive = 0;
    results.innerHTML = (q && list.length ? `<div class="sr-group">Technologies</div>${techHtml}` : "")
      + (cmdHits.length ? `<div class="sr-group">${q ? "Actions" : "Quick actions"}</div>${cmdHtml}` : "")
      + (q && !list.length && !cmdHits.length ? `<div class="sr-empty">Nothing matches "${esc(raw)}"</div>` : "");
    const first = $(".sr-item", results);
    if (first) first.classList.add("active");
    results.classList.add("open");
  }
  function openSearch() { search.focus(); search.select(); runSearch(); }
  function pickResult(el) {
    if (!el) return;
    if (el.dataset.sr) {
      const id = el.dataset.sr;
      goToCard(id);
      if (canHover()) { results.classList.remove("open"); return; }
      closeSearch(true);
      setTimeout(() => openSheet(id), 450);
      return;
    }
    const c = cmdMap.get(el.dataset.cmd);
    closeSearch(true);
    if (c) c.run();
  }
  search.addEventListener("input", runSearch);
  search.addEventListener("keydown", (e) => {
    const items = $$(".sr-item", results);
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && items.length) {
      e.preventDefault();
      srActive = (srActive + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((x, i) => x.classList.toggle("active", i === srActive));
      items[srActive].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") { e.preventDefault(); pickResult(items[srActive]); }
  });
  results.addEventListener("mousedown", (e) => e.preventDefault()); // keep focus in the box
  results.addEventListener("click", (e) => pickResult(e.target.closest(".sr-item")));
  search.addEventListener("focus", () => runSearch());
  search.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== search) results.classList.remove("open"); }, 120));
  document.addEventListener("mousedown", (e) => { if (!e.target.closest(".search")) results.classList.remove("open"); });

  /* ================= Export ================= */
  const why = (id) => (state.why[id] || "").trim();
  const stackLines = () => {
    const out = [];
    for (const l of LAYERS) {
      const cats = CAT_LIST.filter((c) => c.layer === l.id).map((c) => [c, state.sel.filter((id) => ITEMS.get(id).cat === c.id)]).filter(([, ids]) => ids.length);
      if (cats.length) out.push([l, cats]);
    }
    return out;
  };
  function toMarkdown() {
    const p = SB.projectTypes.find((t) => t.id === state.project);
    let md = `# System blueprint\n\n${p ? `**Project type:** ${p.label}\n\n` : ""}`;
    for (const [l, cats] of stackLines()) {
      md += `## ${l.name}\n\n` + cats.map(([c, ids]) => `- **${c.name}:** ${ids.map((id) => ITEMS.get(id).name + (why(id) ? ` (${why(id)})` : "")).join(", ")}`).join("\n") + "\n\n";
    }
    const { warns, tips } = healthChecks(E.ctxOf(state.sel));
    if (warns.length || tips.length) md += `## Open items\n\n` + [...warns, ...tips].map((x) => `- [ ] ${plain(x.text)}`).join("\n") + "\n\n";
    return md + `_Designed with V&S: Vibe & Stack._\n`;
  }
  // The parts shared by the chat brief and the CLAUDE.md file: the stack, open questions and the rules.
  function briefBody(lines) {
    lines.push("", "## My stack");
    for (const [l, cats] of stackLines()) {
      lines.push(`### ${l.name}`);
      for (const [c, ids] of cats) for (const id of ids) lines.push(`- ${c.name}: **${ITEMS.get(id).name}**${why(id) ? `. Why: ${why(id)}` : ""}`);
    }
    const { warns } = healthChecks(E.ctxOf(state.sel));
    if (warns.length) { lines.push("", "## Still undecided"); for (const w of warns) lines.push(`- ${plain(w.text)} Ask me before choosing.`); }
    lines.push("", "## Rules for you",
      "- Use exactly these technologies. Don't swap any of them or add a new framework, database or service without asking me first.",
      "- If something in my stack is a poor fit for a task, say so, give me two or three options with their trade-offs, and let me decide.",
      "- Before writing code, outline the folder structure and the main modules so I can check them.",
      "- Explain your choices in plain language. I want to understand the code, not just run it.",
      "- Keep secrets such as API keys in environment variables, never in the code.");
    return lines;
  }
  const building = () => { const p = SB.projectTypes.find((t) => t.id === state.project); return p ? p.phrase : "a software project"; };
  // A prompt for an AI coding assistant: the human made the decisions, the AI follows them.
  function toBrief() {
    const lines = [`I'm building ${building()}. I have already designed the architecture myself, and I want you to follow it.`];
    return briefBody(lines).join("\n") + "\n";
  }
  // The same brief as a project file. Claude Code reads CLAUDE.md at the start of every session,
  // so the stack rules hold without pasting anything. Other assistants read the same text as AGENTS.md.
  function toClaudeMd() {
    const lines = ["# Project architecture", "",
      `This is ${building()}. I designed the architecture myself, and every change here should follow it.`];
    briefBody(lines);
    lines.push("", "_Designed with V&S: Vibe & Stack. Update this file when the stack changes._");
    return lines.join("\n") + "\n";
  }
  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast("ok", okMsg); }
    catch { toast("bad", "Couldn't access the clipboard."); }
  }
  function copyMarkdown() {
    if (!state.sel.length) { toast("info", "Your blueprint is empty."); return; }
    copyText(toMarkdown(), "Copied as Markdown.");
  }
  function copyBrief() {
    if (!state.sel.length) { toast("info", "Add some cards first. The brief describes your stack."); return; }
    const k = explainedCount(), n = state.sel.length;
    copyText(toBrief(), `<b>AI brief copied.</b> Paste it at the start of a chat with your coding assistant.${k < n ? ` Tip: ${n - k} choice${n - k > 1 ? "s have" : " has"} no reason yet.` : ""}`);
  }
  // Share links carry the whole blueprint in the URL hash, so nothing is stored on a server.
  const b64 = { enc: (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
    dec: (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))) };
  function copyShareLink() {
    if (!state.sel.length) { toast("info", "Your blueprint is empty."); return; }
    const why = Object.fromEntries(state.sel.filter((id) => (state.why[id] || "").trim()).map((id) => [id, state.why[id].trim()]));
    const url = `${location.origin}${location.pathname}#b=${b64.enc({ sel: state.sel, project: state.project, why })}`;
    copyText(url, "Share link copied. Anyone who opens it sees this blueprint.");
  }
  function openSharedFromHash() {
    const m = location.hash.match(/^#b=([\w-]+)$/);
    if (!m) return;
    history.replaceState(null, "", location.pathname + location.search);
    let data;
    try { data = b64.dec(m[1]); } catch { data = null; }
    // Valid JSON that isn't an object (null, 5, "x") would crash applySaved and stop the hashchange listener being added.
    if (!data || typeof data !== "object" || Array.isArray(data)) { toast("bad", "That share link is broken."); return; }
    const apply = () => { remember(true); applySaved(data, true); render(); toast("ok", `Opened a shared blueprint with <b>${state.sel.length}</b> cards.`, undoAction); setTimeout(() => jump("review"), 400); };
    if (state.sel.length) openModal(`<h3>Open shared blueprint?</h3><p>This replaces the ${state.sel.length} cards in your current blueprint. You can undo it afterwards.</p>`, apply, "Open it");
    else apply();
  }
  function downloadJson() {
    if (!state.sel.length) { toast("info", "Your blueprint is empty."); return; }
    const data = {
      generator: "V&S: Vibe & Stack", project: state.project, createdAt: new Date().toISOString(),
      layers: stackLines().map(([l, cats]) => ({ layer: l.name, categories: cats.map(([c, ids]) => ({ category: c.name, picks: ids.map((id) => ({ id, name: ITEMS.get(id).name, why: why(id) || null })) })) }))
    };
    download("vibe-and-stack-blueprint.json", JSON.stringify(data, null, 2), "application/json");
  }
  function downloadClaudeMd() {
    if (!state.sel.length) { toast("info", "Add some cards first. CLAUDE.md describes your stack."); return; }
    download("CLAUDE.md", toClaudeMd(), "text/markdown");
    toast("ok", "<b>CLAUDE.md downloaded.</b> Put it in your project's root folder. Claude Code reads it every session; for other assistants, rename it AGENTS.md.");
  }
  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ================= Theme ================= */
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    for (const m of $$('meta[name="theme-color"]')) m.content = t === "dark" ? "#0a0a0b" : "#fafafa";
    try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
    for (const img of document.images) {
      const m = (img.getAttribute("src") || "").match(/^assets\/icons(?:-dark)?\/(.+)\.svg$/);
      if (m && DARK_ICONS.has(m[1])) img.src = icon(m[1]);
    }
    $("#theme-btn").setAttribute("aria-pressed", t === "dark");
    if (stack3d) { stack3d.setTheme(t === "dark"); syncStack(); }
  }
  // Circular reveal from the toggle (View Transitions API), with a plain switch as fallback.
  function toggleTheme(e) {
    const next = isDark() ? "light" : "dark";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) { setTheme(next); return; }
    const b = $("#theme-btn").getBoundingClientRect();
    const x = e && e.clientX ? e.clientX : b.left + b.width / 2, y = e && e.clientY ? e.clientY : b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    hideTip();
    document.startViewTransition(() => setTheme(next)).ready.then(() => {
      document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => { /* a newer toggle interrupted this one */ });
  }

  /* ================= Shortcuts ================= */
  function showShortcuts() {
    const rows = [[["⌘", "K"], "Search technologies and actions"], [["/"], "Search"], [["←", "→"], "Scroll sideways"], [["PgUp", "PgDn"], "Previous / next section"],
      [["Home", "End"], "Start / your blueprint"], [["R"], "Go to your blueprint"], [["T"], "Toggle dark mode"], [["⌘", "Z"], "Undo"], [["⇧", "⌘", "Z"], "Redo"], [["Esc"], "Close"], [["?"], "This list"]];
    const m = h(`<div class="modal-backdrop"><div class="modal keys" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <h3>Keyboard shortcuts</h3>
      <div class="keys-list">${rows.map(([k, d]) => `<div class="kr"><span>${d}</span><span>${k.map((x) => `<kbd>${x}</kbd>`).join("")}</span></div>`).join("")}</div>
      <div class="modal-actions"><button class="btn btn-primary" data-m="cancel">Got it</button></div></div></div>`);
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-m]")) closeModal(); });
    mountModal(m, "[data-m]");
  }

  /* ================= Toasts ================= */
  function toast(kind, html, action) {
    const t = h(`<div class="toast ${kind}"><span class="ti"></span><span>${html}</span>${action ? `<button class="toast-act">${esc(action.label)}</button>` : ""}</div>`);
    if (action) $(".toast-act", t).addEventListener("click", () => { t.remove(); action.run(); });
    const box = $("#toasts");
    box.append(t);
    while (box.children.length > 3) box.firstElementChild.remove();
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 260); }, action || kind === "bad" || kind === "warn" ? 6000 : 3500);
  }

  /* ================= Hero mosaic ================= */
  let mosaicTimer = 0;
  function startMosaic() {
    const imgs = $$(".mosaic img");
    const pool = MOSAIC.slice(24);
    mosaicTimer = setInterval(() => {
      if (document.hidden || scrollPos() > (vertical() ? track.clientHeight : window.innerWidth) || !pool.length) return;
      const img = imgs[Math.floor(Math.random() * imgs.length)];
      const next = pool.shift();
      pool.push(img.dataset.id);
      img.classList.add("out");
      setTimeout(() => { img.src = icon(next); img.dataset.id = next; img.classList.remove("out"); }, 450);
    }, 1100);
  }

  /* ================= 3D stack (hero) ================= */
  // Three popular logos per layer for first-time visitors; once you pick anything, it shows your own stack.
  const FEATURED = new Map(LAYERS.map((l) => {
    const inLayer = (id) => ITEMS.get(id).layer === l.id;
    const ids = [...new Set([...MOSAIC.filter(inLayer), ...[...ITEMS.values()].filter((it) => it.pop && it.layer === l.id).map((it) => it.id)])];
    return [l.id, ids.slice(0, 3)];
  }));
  let stack3d = null;
  function syncStack() {
    if (!stack3d) return;
    const mine = state.sel.length > 0;
    const sorted = ordered();
    stack3d.setData(LAYERS.map((l) => {
      const ids = mine ? sorted.filter((id) => ITEMS.get(id).layer === l.id) : FEATURED.get(l.id);
      return { urls: ids.slice(0, 3).map(icon), count: mine ? ids.length : 0, ghost: mine && !ids.length };
    }));
    const layersUsed = new Set(state.sel.map((id) => ITEMS.get(id).layer)).size;
    $(".s3-cap").innerHTML = mine
      ? `<b>Your stack</b> · ${state.sel.length} card${state.sel.length > 1 ? "s" : ""} across ${layersUsed} of ${LAYERS.length} layers`
      : `<b>Popular picks</b> in each layer · ${canHover() ? "click" : "tap"} one to explore`;
  }
  function loadStack3d() {
    const intro = $(".intro"), host = $(".stack3d");
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;
    intro.classList.add("s3-loading");
    const give_up = setTimeout(() => intro.classList.remove("s3-loading"), 6000);
    import(new URL("js/stack3d.js", document.baseURI).href)
      .then((m) => m.createStack(host, {
        layers: LAYERS, dark: isDark(),
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        onPick: (id) => jump(`layer-${id}`),
      }))
      .then((s) => {
        stack3d = s;
        clearInterval(mosaicTimer);
        intro.classList.add("has-3d");
        syncStack();
        onScroll();
      })
      .catch((err) => console.info("3D stack unavailable, showing the logo grid instead.", err && err.message))
      .finally(() => { clearTimeout(give_up); intro.classList.remove("s3-loading"); });
  }

  /* ================= Spotlight: cards light up around the cursor ================= */
  // One listener for the whole track. Only the grid under the cursor is updated, once per frame.
  let litGrid = null, spotRaf = 0, spotE = null;
  track.addEventListener("pointermove", (e) => {
    if (!canHover()) return;
    spotE = e;
    if (!spotRaf) spotRaf = requestAnimationFrame(() => {
      spotRaf = 0;
      const g = spotE.target.closest && spotE.target.closest(".grid");
      if (g !== litGrid) { if (litGrid) litGrid.classList.remove("lit"); litGrid = g; if (g) g.classList.add("lit"); }
      if (!g) return;
      for (const c of g.children) {
        const r = c.getBoundingClientRect();
        if (r.right < -200 || r.left > innerWidth + 200) continue;
        c.style.setProperty("--mx", `${spotE.clientX - r.left}px`);
        c.style.setProperty("--my", `${spotE.clientY - r.top}px`);
      }
    });
  }, { passive: true });
  track.addEventListener("pointerleave", () => { if (litGrid) litGrid.classList.remove("lit"); litGrid = null; });

  /* ================= Magnetic call to action ================= */
  for (const b of $$(".magnetic")) {
    b.addEventListener("pointermove", (e) => {
      if (!canHover()) return;
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  }

  /* ================= Boot ================= */
  $("#dock-empty").textContent = canHover() ? "Drop cards here" : "Tap a card to add it";
  layoutGrids();
  render();
  onScroll();
  startMosaic();
  loadStack3d();
  let rz = 0;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { layoutGrids(); onScroll(); target = pos = track.scrollLeft; }, 120); });
  // Rotating a tablet or resizing past the phone breakpoint flips the scroll direction: stay on the same section.
  mqPhone.addEventListener("change", () => {
    const keep = activePanel;
    hideTip(); layoutGrids();
    requestAnimationFrame(() => {
      track.scrollTop = 0; track.scrollLeft = 0;
      if (keep) { if (vertical()) track.scrollTop = keep.el.offsetTop; else track.scrollLeft = keep.el.offsetLeft; }
      pos = target = track.scrollLeft; activePanel = null; onScroll();
    });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layoutGrids(); onScroll(); });
  $("#theme-btn").setAttribute("aria-pressed", isDark());
  openSharedFromHash();
  window.addEventListener("hashchange", openSharedFromHash);
  window.__vibestack = { state, E, jump, goToCard, toggleTheme, undo, brief: toBrief, markdown: toMarkdown, claudeMd: toClaudeMd };
})();
