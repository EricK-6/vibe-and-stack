// V&S: Vibe & Stack: the hero's 3D "exploded stack".
// Nine glass slabs, one per layer, carrying that layer's logos. It follows the cursor, breathes while idle,
// spreads apart as you scroll away, and each slab (or its label) jumps to its layer.
// Three.js is loaded from a CDN only when this module runs; app.js falls back to a flat logo grid if anything fails.
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.187.0/+esm";

export async function createStack(host, { layers, onPick, dark = false, reduced = false }) {
  const THREE = await import(THREE_URL);
  const N = layers.length;
  const W = 3.2;               // slab width and depth
  const GAP = 1.36;            // resting distance between slabs
  const AZ = Math.PI / 4;      // camera looks at the corner, so square slabs read as diamonds
  const EL = 0.36;             // camera elevation (rad): flatter than isometric, so every layer's logos stay visible
  const FRONT = new THREE.Vector3(1, 0, 1).normalize();   // towards the camera
  const ACROSS = new THREE.Vector3(1, 0, -1).normalize(); // left to right on screen

  // ---------- Renderer, scene, camera ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = "s3-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const world = new THREE.Group();
  scene.add(world);
  scene.add(new THREE.AmbientLight(0xffffff, 1.25));
  const sun = new THREE.DirectionalLight(0xffffff, 2.3);
  sun.position.set(3, 10, 6);
  scene.add(sun);

  // ---------- Geometry ----------
  function roundedSlab(w, r, h, bevel) {
    const s = new THREE.Shape(), x = -w / 2, y = -w / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + w - r); s.quadraticCurveTo(x + w, y + w, x + w - r, y + w);
    s.lineTo(x + r, y + w); s.quadraticCurveTo(x, y + w, x, y + w - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10 });
    g.rotateX(-Math.PI / 2);          // extrude upwards (+Y)
    g.translate(0, -h / 2, 0);
    return g;                          // material groups: 0 = top and bottom faces, 1 = sides
  }
  const slabGeo = roundedSlab(W, 0.42, 0.14, 0.05);
  const tileGeo = roundedSlab(0.8, 0.17, 0.04, 0.03);
  const SLAB_TOP = 0.12, TILE_TOP = 0.05;

  // Soft contact shadow under the stack: a radial gradient on a plane.
  const shadowTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, color: 0x000000 });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 2.1, W * 2.1), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  world.add(shadow);

  // ---------- Logo textures (SVG drawn onto a canvas, cached by URL) ----------
  const textures = new Map();
  function logo(url) {
    if (textures.has(url)) return textures.get(url);
    const S = 160, c = document.createElement("canvas"); c.width = c.height = S;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const iw = img.naturalWidth || S, ih = img.naturalHeight || S, k = Math.min(S / iw, S / ih);
      const w = iw * k, hh = ih * k;
      c.getContext("2d").drawImage(img, (S - w) / 2, (S - hh) / 2, w, hh);
      tex.needsUpdate = true;
      kick();
    };
    img.src = url;
    textures.set(url, tex);
    return tex;
  }

  // ---------- Slabs (each with an HTML label, so text stays crisp and keyboard-reachable) ----------
  const labelBox = document.createElement("div");
  labelBox.className = "s3-labels";
  host.append(labelBox);
  const slabs = layers.map((l, i) => {
    const group = new THREE.Group();
    const cap = new THREE.MeshStandardMaterial({ roughness: 0.75, transparent: true });
    const side = new THREE.MeshStandardMaterial({ roughness: 0.6, transparent: true });
    const body = new THREE.Mesh(slabGeo, [cap, side]);
    body.userData.index = i;
    group.add(body);
    const items = new THREE.Group();
    items.position.y = SLAB_TOP;
    group.add(items);
    world.add(group);
    const label = document.createElement("button");
    label.className = "s3-label";
    label.type = "button";
    label.style.setProperty("--c", l.color);
    label.setAttribute("aria-label", `Jump to layer ${i + 1}: ${l.name}`);
    label.innerHTML = `<span class="s3-n">${String(i + 1).padStart(2, "0")}</span><span class="s3-t">${l.short}</span><span class="s3-k"></span>`;
    label.addEventListener("click", () => onPick(l.id));
    label.addEventListener("pointerenter", () => setHover(i));
    label.addEventListener("pointerleave", () => setHover(-1));
    label.addEventListener("focus", () => setHover(i));
    label.addEventListener("blur", () => setHover(-1));
    labelBox.append(label);
    return { l, group, body, cap, side, items, label, hover: 0, tileMats: [], spriteMats: [] };
  });
  function setHover(i) { if (hovered !== i) { hovered = i; canvas.style.cursor = i >= 0 ? "pointer" : ""; kick(); } }

  // ---------- Theme ----------
  const tileCap = new THREE.Color(), tileSide = new THREE.Color();
  function setTheme(isDark) {
    dark = isDark;
    const base = new THREE.Color(dark ? 0x17171b : 0xffffff);
    for (const s of slabs) {
      const c = new THREE.Color(s.l.color);
      s.cap.color.copy(base).lerp(c, dark ? 0.11 : 0.07);
      s.side.color.copy(c).multiplyScalar(dark ? 0.78 : 1);
    }
    tileCap.set(dark ? 0x232327 : 0xffffff);
    tileSide.set(dark ? 0x34343a : 0xdedee3);
    for (const s of slabs) for (const m of s.tileMats) { m[0].color.copy(tileCap); m[1].color.copy(tileSide); }
    shadowMat.opacity = dark ? 0.55 : 0.16;
    kick();
  }

  // ---------- Content: up to three logo tiles per slab ----------
  // data: [{ urls: [..], count, ghost }] in layer order. ghost = layer is empty in the user's own stack.
  function setData(data) {
    data.forEach((d, i) => {
      const s = slabs[i];
      for (const m of s.tileMats) { m[0].dispose(); m[1].dispose(); }
      for (const m of s.spriteMats) m.dispose();
      s.items.clear(); s.tileMats = []; s.spriteMats = [];
      const n = d.ghost ? 1 : Math.min(3, d.urls.length);
      for (let k = 0; k < n; k++) {
        // Tiles follow the slab's front edges (a shallow V), the part the slab above never covers.
        const a = (k - (n - 1) / 2) * (n === 2 ? 1.1 : 1.0);
        const at = FRONT.clone().multiplyScalar(1.5 - Math.abs(a)).addScaledVector(ACROSS, a);
        const mats = [new THREE.MeshStandardMaterial({ roughness: 0.7, transparent: true, color: tileCap }),
                      new THREE.MeshStandardMaterial({ roughness: 0.6, transparent: true, color: tileSide })];
        mats.ghost = d.ghost;
        const tile = new THREE.Mesh(tileGeo, mats);
        tile.position.copy(at).setY(TILE_TOP);
        tile.userData.index = i;
        s.items.add(tile);
        s.tileMats.push(mats);
        if (d.ghost) continue;
        const sm = new THREE.SpriteMaterial({ map: logo(d.urls[k]), transparent: true, depthWrite: false });
        const sp = new THREE.Sprite(sm);
        sp.scale.setScalar(0.54);
        sp.position.copy(at).setY(TILE_TOP + 0.38);
        s.items.add(sp);
        s.spriteMats.push(sm);
      }
      $k(s).textContent = d.count ? String(d.count) : "";
      s.label.classList.toggle("is-empty", !!d.ghost);
    });
    kick();
  }
  const $k = (s) => s.label.querySelector(".s3-k");

  // ---------- Layout: fit the stack to the box, leaving room on the right for labels ----------
  const target = new THREE.Vector3();
  let cw = 1, ch = 1, labelRoom = 0;
  function fit() {
    cw = Math.max(1, host.clientWidth); ch = Math.max(1, host.clientHeight);
    renderer.setSize(cw, ch, false);
    const cap = host.querySelector(".s3-cap");
    const below = cap ? ch - cap.offsetTop + 10 : 0;   // keep the caption clear of the stack
    const usable = Math.max(1, ch - below);
    labelRoom = Math.min(120, cw * 0.26);
    const top = (N - 1) * GAP * 1.07 + 0.3, mid = top / 2;   // 7% headroom for the idle breathing
    target.set(0, mid, 0);
    camera.position.set(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL)).multiplyScalar(30).add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    // Measure the stack's corners in view space to get its on-screen extent.
    const inv = camera.matrixWorldInverse, v = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const y of [-0.35, top + 0.6]) for (const x of [-W / 2, W / 2]) for (const z of [-W / 2, W / 2]) {
      v.set(x * 1.06, y, z * 1.06).applyMatrix4(inv);
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x); minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const k = Math.max((maxX - minX) / (cw - labelRoom), (maxY - minY) / usable) * 1.02; // world units per pixel
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    camera.left = cx - ((cw - labelRoom) / 2) * k; camera.right = camera.left + cw * k;
    camera.top = cy + (usable / 2) * k; camera.bottom = camera.top - ch * k;
    camera.updateProjectionMatrix();
    kick();
  }

  // ---------- Interaction ----------
  let hovered = -1, px = 0, py = 0, tpx = 0, tpy = 0, progress = 0;
  let over = false, calm = 1;   // calm eases to 0 while the cursor is over the stack, so the breathing settles
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(slabs.map((s) => s.group), true).filter((h) => h.object.userData.index !== undefined);
    // A hovered slab slides towards you, so the one behind it can end up under the cursor too.
    // Keep the hovered one while it's still hit: no flicker, and a click opens the layer you saw lift.
    if (hovered >= 0 && hits.some((h) => h.object.userData.index === hovered)) return hovered;
    return hits.length ? hits[0].object.userData.index : -1;
  }
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  canvas.addEventListener("pointermove", (e) => { if (fine.matches) setHover(hit(e)); });
  canvas.addEventListener("pointerleave", () => setHover(-1));
  // With a mouse, open the layer that's visibly lifted (the stack keeps breathing under a still cursor).
  canvas.addEventListener("click", (e) => { const i = fine.matches && hovered >= 0 ? hovered : hit(e); if (i >= 0) onPick(layers[i].id); });
  window.addEventListener("pointermove", (e) => {
    if (!visible || !fine.matches) return;
    const r = host.getBoundingClientRect();
    // Hold still while the cursor is over the stack, so slabs and labels don't drift away from what you aim at.
    over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    kick();
    if (over) return;
    tpx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 0.8)));
    tpy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height * 0.8)));
    kick();
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { over = false; kick(); });

  // ---------- Animation loop (runs only while the hero is on screen) ----------
  let visible = false, raf = 0, t0 = 0, last = 0;
  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const back = (t) => { t = Math.min(1, Math.max(0, t)); const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const corner = new THREE.Vector3(), mid = new THREE.Vector3();
  function frame(now) {
    raf = 0;
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    const dt = Math.min(0.05, (now - (last || now)) / 1000) || 0.016; last = now;
    const lerp = 1 - Math.pow(0.0015, dt);  // frame-rate independent smoothing
    px += (tpx - px) * lerp; py += (tpy - py) * lerp;
    calm += ((over ? 0 : 1) - calm) * lerp * 0.7;
    const idle = reduced ? 0 : Math.sin(t * 0.8) * 0.05 * calm;
    const sway = !reduced && !fine.matches ? Math.sin(t * 0.35) * 0.12 : 0;
    const gap = GAP * (1 + idle) + progress * 1.1;
    world.rotation.y = px * 0.2 + sway + progress * 0.55;
    world.rotation.x = py * 0.05;
    let busy = !reduced || Math.abs(tpx - px) + Math.abs(tpy - py) > 0.002;
    slabs.forEach((s, i) => {
      s.hover += ((i === hovered ? 1 : 0) - s.hover) * lerp * 1.6;
      if (Math.abs((i === hovered ? 1 : 0) - s.hover) > 0.002) busy = true;
      const enter = reduced ? 1 : (t - 0.15 - (N - 1 - i) * 0.07) / 0.8;   // bottom layer lands first
      if (enter < 1) busy = true;
      const e = reduced ? 1 : back(enter), o = ease(enter * 1.6);
      s.restY = (N - 1 - i) * gap + (1 - e) * 5;
      s.group.position.set(0, s.restY + s.hover * 0.3, 0).addScaledVector(FRONT, s.hover * 0.55);
      s.cap.opacity = s.side.opacity = o;
      for (const m of s.tileMats) m[0].opacity = m[1].opacity = o * (m.ghost ? 0.3 : 1);
      for (const m of s.spriteMats) m.opacity = o;
      s.label.style.opacity = o;
      s.label.classList.toggle("on", i === hovered);
    });
    shadow.position.y = -0.55;
    shadow.scale.setScalar(1 + progress * 0.4);
    world.updateMatrixWorld();
    renderer.render(scene, camera);
    // Labels: pin each one to its slab's right-hand corner at rest. A label must not ride along when its slab
    // lifts, or hovering the label would move it out from under the cursor and the click would miss.
    for (const s of slabs) {
      corner.set(W / 2 + 0.05, s.restY, -W / 2 - 0.05).applyMatrix4(world.matrixWorld).project(camera);
      mid.copy(corner);
      const x = (mid.x + 1) / 2 * cw, y = (1 - mid.y) / 2 * ch;
      s.label.style.transform = `translate(${x + 10}px, ${y}px) translateY(-50%)`;
    }
    if (visible && !document.hidden && busy) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); }

  new ResizeObserver(fit).observe(host);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { threshold: 0 }).observe(host);
  document.addEventListener("visibilitychange", kick);

  setTheme(dark);
  fit();
  return {
    setData,
    setTheme,
    setProgress(p) { const q = Math.max(0, Math.min(1, p)); if (Math.abs(q - progress) > 0.001) { progress = q; kick(); } },
  };
}
