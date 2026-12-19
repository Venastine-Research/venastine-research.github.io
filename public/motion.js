// Venastine Research: motion for the scope, the swarm and the pipeline on the home page.
// The live style is "runc": the scope plays a research run, Copal plays a catch and roll-back,
// the pipeline lights pass by pass, a mouse adds depth and hover labels, a tap names a claim.
// Without this script, or with reduced motion, the drawings rendered at build time stay as they are.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.querySelector("#scope")) return;
  document.documentElement.classList.add("live");
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const rng = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (c1, c2, t) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const a = p(c1), b = p(c2); return "#" + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, "0")).join(""); };
  const T = { H: "#3dd968", M: "#2f9e52", L: "#e0b44c", U: "#4d6655", G: "#8aa894" };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const mode = () => (reduce.matches ? "still" : "runc");
  // ptr: mouse position drives depth and hover; a tap (touch) names the nearest claim for a moment.
  const ptr = { x: 0, y: 0, on: false, tapX: 0, tapY: 0, tapT: -9 };
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; ptr.x = e.clientX / innerWidth - 0.5; ptr.y = e.clientY / innerHeight - 0.5; ptr.on = true; });
  addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") return; ptr.tapX = e.clientX; ptr.tapY = e.clientY; ptr.tapT = performance.now() / 1000; });
  const depth = (m) => m === "cursor" || m === "runc";

  /* ---------- scope: one research run ---------- */
  const scopeSvg = document.querySelector("#scope");
  const capEl = document.querySelector("#scope-phase");
  const PH = [[0, "Pass 0 · Plan"], [1.6, "Pass 2 · Extract claims"], [4, "Pass 3a · Ground each claim"], [7.2, "Pass 3b · Critique"], [8.2, "Pass 5 · Tier, by formula"], [9.6, "Pass 6 · Revise the flagged claim"], [11.2, "Final · Synthesise the report"], [13, "Next run"]];
  const LOOP = 14;
  let S = null;

  function buildScope(seed) {
    const r = rng(seed);
    scopeSvg.textContent = "";
    const base = el("g", {}, scopeSvg), sweep = el("g", {}, scopeSvg), srcG = el("g", {}, scopeSvg), runG = el("g", {}, scopeSvg), top = el("g", {}, scopeSvg);
    for (const rad of [70, 140, 210, 280]) el("circle", { cx: 300, cy: 300, r: rad, fill: "none", stroke: "#1d3024" }, base);
    for (let a = 0; a < 360; a += 5) { const big = a % 30 === 0, t = (a * Math.PI) / 180, r1 = big ? 286 : 290; el("line", { x1: 300 + r1 * Math.cos(t), y1: 300 + r1 * Math.sin(t), x2: 300 + 296 * Math.cos(t), y2: 300 + 296 * Math.sin(t), stroke: big ? "#2f9e52" : "#1d3024" }, base); }
    el("line", { x1: 300, y1: 8, x2: 300, y2: 592, stroke: "#13241a" }, base); el("line", { x1: 8, y1: 300, x2: 592, y2: 300, stroke: "#13241a" }, base);
    // sweep: a fan of thin wedges fading behind a bright edge
    for (let i = 0; i < 16; i++) { const a0 = (-i * 3 * Math.PI) / 180, a1 = (-(i + 1) * 3 * Math.PI) / 180; el("path", { d: `M300 300 L${300 + 282 * Math.cos(a0)} ${300 + 282 * Math.sin(a0)} A282 282 0 0 0 ${300 + 282 * Math.cos(a1)} ${300 + 282 * Math.sin(a1)}Z`, fill: "#3dd968", "fill-opacity": (0.2 * (1 - i / 16)).toFixed(3) }, sweep); }
    el("line", { x1: 300, y1: 300, x2: 582, y2: 300, stroke: "#7dffb0", "stroke-opacity": ".55" }, sweep);
    const tiers = "HHHHHMMMMMMLLLLUUU".split("");
    const src = Array.from({ length: 9 }, () => { const a = r() * Math.PI * 2, rad = 150 + r() * 120; return { x: 300 + rad * Math.cos(a), y: 300 + rad * Math.sin(a) }; });
    src.forEach((q) => { q.e = el("rect", { x: q.x - 4, y: q.y - 4, width: 8, height: 8, fill: "none", stroke: "#8aa894", transform: `rotate(45 ${q.x} ${q.y})`, opacity: 0 }, srcG); });
    const order = tiers.map((_, i) => i).sort(() => r() - 0.5);
    const nodes = tiers.map((t, i) => {
      const ring = t === "H" ? 1 : t === "M" ? 2 : t === "L" ? 3 : 3.6;
      const ang = (i / tiers.length) * Math.PI * 2 + r() * 0.5, rad = ring * 70 + (r() - 0.5) * 30;
      const n = { t, ang, rad, r0: rad, ph: r() * 6.28, k: order.indexOf(i) };
      n.near = t === "U" ? [] : [...src].sort((a, b) => Math.hypot(a.x - 300 - rad * Math.cos(ang), a.y - 300 - rad * Math.sin(ang)) - Math.hypot(b.x - 300 - rad * Math.cos(ang), b.y - 300 - rad * Math.sin(ang))).slice(0, t === "H" ? 2 : 1);
      n.spoke = el("line", { stroke: "#1d3024" }, runG);
      n.links = n.near.map(() => el("line", { stroke: T[t], "stroke-opacity": ".35" }, runG));
      n.halo = el("circle", { r: t === "H" ? 14 : 11, fill: T[t], "fill-opacity": ".14" }, runG);
      n.pulse = el("circle", { r: 6, fill: "none", stroke: T[t], "stroke-opacity": 0 }, runG);
      n.dot = el("circle", { r: t === "H" ? 6 : 5, fill: T.G }, runG);
      if (t === "U") { n.dot.setAttribute("fill", "#060d08"); n.dot.setAttribute("stroke", T.U); n.dot.setAttribute("stroke-width", "1.5"); n.dot.setAttribute("stroke-dasharray", "2 2"); n.halo.setAttribute("fill-opacity", 0); }
      return n;
    });
    const rev = nodes.find((n) => n.t === "L");
    rev.rev = true; rev.extra = el("line", { stroke: T.M, "stroke-opacity": ".35" }, runG);
    rev.src2 = src.filter((q) => !rev.near.includes(q)).sort((a, b) => Math.hypot(a.x - 300 - 140 * Math.cos(rev.ang), a.y - 300 - 140 * Math.sin(rev.ang)) - Math.hypot(b.x - 300 - 140 * Math.cos(rev.ang), b.y - 300 - 140 * Math.sin(rev.ang)))[0];
    el("circle", { cx: 300, cy: 300, r: 20, fill: "#060d08", stroke: "#7dffb0", "stroke-width": 1.5 }, top);
    const core = el("circle", { cx: 300, cy: 300, r: 5, fill: "#7dffb0" }, top);
    const lab = el("text", { x: 300, y: 262, fill: "#7dffb0", "font-family": "Geist Mono,monospace", "font-size": 13, "text-anchor": "middle" }, top); lab.textContent = "question";
    const tip = el("text", { fill: "#d6eedd", "font-family": "Geist Mono,monospace", "font-size": 13, "text-anchor": "middle", opacity: 0 }, top);
    S = { seed, base, sweep, srcG, runG, top, nodes, src, rev, core, tip };
  }

  function drawScope(t, m) {
    if (!S) return;
    const run = m === "run" || m === "runc", lt = run ? t % LOOP : 99;
    if (run) { const k = Math.floor(t / LOOP); if (k + 7 !== S.seed) buildScope(k + 7); }
    const fade = run ? 1 - cl((lt - 13.2) / 0.8) * 1 : 1;
    const sa = m === "still" ? (t * 40) % 360 : (t * 36) % 360;
    const px = depth(m) && ptr.on ? ptr.x : 0, py = depth(m) && ptr.on ? ptr.y : 0;
    S.base.setAttribute("transform", `translate(${px * 6} ${py * 6})`);
    S.srcG.setAttribute("transform", `translate(${px * 12} ${py * 12})`);
    S.runG.setAttribute("transform", `translate(${px * 22} ${py * 22})`);
    S.top.setAttribute("transform", `translate(${px * 22} ${py * 22})`);
    S.sweep.setAttribute("transform", `translate(${px * 6} ${py * 6}) rotate(${sa} 300 300)`);
    // links live in the claim layer but end on sources, which sit on a shallower layer
    const ox = (12 - 22) * px, oy = (12 - 22) * py;
    S.runG.setAttribute("opacity", fade); S.srcG.setAttribute("opacity", fade);
    S.core.setAttribute("r", 5 + (m === "still" ? 0 : 1.2 * Math.sin(t * 2.4)));
    const lit = new Set();
    let best = null, bd = 34;
    for (const n of S.nodes) {
      const ap = run ? 1.6 + n.k * 0.12 : -9, gp = run ? 4 + n.k * 0.16 : -9, tp = run ? 8.2 + n.k * 0.05 : -9;
      const p = ease((lt - ap) / 0.45), q = ease((lt - gp) / 0.55), tier = ease((lt - tp) / 0.35);
      let rad = n.rad;
      if (n.rev) { const rv = ease((lt - 9.7) / 1.2); rad = lerp(n.r0, 140, rv); n.cur = rv; }
      const wob = m === "drift" || m === "cursor" ? 5 : run ? 2 : 0;
      const a = n.ang + (wob ? (0.03 * Math.sin(t * 0.5 + n.ph)) : 0);
      const R = rad + wob * Math.sin(t * 0.8 + n.ph);
      const x = 300 + R * Math.cos(a), y = 300 + R * Math.sin(a);
      n.x = x; n.y = y;
      n.spoke.setAttribute("x1", 300); n.spoke.setAttribute("y1", 300); n.spoke.setAttribute("x2", lerp(300, x, p)); n.spoke.setAttribute("y2", lerp(300, y, p));
      n.links.forEach((l, j) => { const s = n.near[j]; const qq = n.rev ? q * (1 - (n.cur || 0)) : q; l.setAttribute("x1", x); l.setAttribute("y1", y); l.setAttribute("x2", lerp(x, s.x + ox, qq)); l.setAttribute("y2", lerp(y, s.y + oy, qq)); if (qq > 0.98) lit.add(s); });
      if (n.rev) { const e = ease((lt - 10.3) / 0.6), s = n.src2; const col = mix(T.L, T.M, n.cur); n.extra.setAttribute("x1", x); n.extra.setAttribute("y1", y); n.extra.setAttribute("x2", lerp(x, s.x + ox, e)); n.extra.setAttribute("y2", lerp(y, s.y + oy, e)); n.extra.setAttribute("stroke-opacity", e > 0 ? 0.35 : 0); if (e > 0.98) lit.add(s); n.dotCol = col; }
      // sweep blip: brighten as the sweep passes
      let deg = ((Math.atan2(y - 300, x - 300) * 180) / Math.PI + 360) % 360, d = (sa - deg + 360) % 360;
      const blip = m === "still" ? 0 : d < 70 ? 1 - d / 70 : 0;
      const col = n.t === "U" ? T.U : n.rev && (n.cur || 0) > 0 ? n.dotCol : mix(T.G, T[n.t], tier);
      n.dot.setAttribute("cx", x); n.dot.setAttribute("cy", y);
      n.dot.setAttribute("opacity", p > 0.9 ? 1 : 0);
      if (n.t !== "U") n.dot.setAttribute("fill", col);
      n.dot.setAttribute("r", (n.t === "H" ? 6 : 5) + blip * 1.6);
      n.halo.setAttribute("cx", x); n.halo.setAttribute("cy", y);
      if (n.t !== "U") { n.halo.setAttribute("fill", col); n.halo.setAttribute("fill-opacity", (p > 0.9 ? 0.12 + blip * 0.22 : 0).toFixed(3)); n.halo.setAttribute("r", (n.t === "H" ? 14 : 11) + blip * 5); }
      // tiering pulse (run), or a search ring that finds nothing for unverified claims
      const pk = n.t === "U" ? cl((lt - gp) / 0.9) : cl((lt - tp) / 0.8);
      n.pulse.setAttribute("cx", x); n.pulse.setAttribute("cy", y);
      n.pulse.setAttribute("r", lerp(6, n.t === "U" ? 34 : 26, pk));
      n.pulse.setAttribute("stroke", n.t === "U" ? T.G : col);
      n.pulse.setAttribute("stroke-opacity", run && pk > 0 && pk < 1 ? (0.8 * (1 - pk)).toFixed(3) : 0);
      if (n.t === "U") n.pulse.setAttribute("stroke-dasharray", "3 4");
      const ready = p > 0.9 && (!run || tier > 0.95 || n.t === "U" && q > 0.95);
      if (ready && (depth(m) || m === "drift" || run)) {
        const bb = scopeSvg.getBoundingClientRect();
        const tapped = performance.now() / 1000 - ptr.tapT < 2.5;
        let cx = null, cy = null;
        if (depth(m) && ptr.on) { cx = (ptr.x + 0.5) * innerWidth; cy = (ptr.y + 0.5) * innerHeight; }
        else if (tapped) { cx = ptr.tapX; cy = ptr.tapY; }
        if (cx !== null) { const mx = (cx - bb.left) * (600 / bb.width) - px * 22, my = (cy - bb.top) * (600 / bb.height) - py * 22; const dd = Math.hypot(mx - x, my - y); if (dd < (tapped && !ptr.on ? 48 : bd)) { bd = dd; best = n; } }
      }
    }
    for (const s of S.src) s.e.setAttribute("opacity", run ? (lit.has(s) ? 1 : 0.15) : 1);
    const name = { H: "HIGH · grounded twice", M: "MEDIUM · grounded once", L: "LOW · rests on an assumption", U: "UNVERIFIED · no source found" };
    if (best) { S.tip.setAttribute("x", best.x); S.tip.setAttribute("y", best.y - 20); S.tip.textContent = name[best.rev ? "M" : best.t]; S.tip.setAttribute("opacity", 1); } else S.tip.setAttribute("opacity", 0);
    if (capEl) { let label = "One research run, drawn: claims ringed around the question, lit by tier."; if (run) for (const [s, l] of PH) if (lt >= s) label = l; capEl.textContent = label; }
  }

  /* ---------- swarm: watched from outside ---------- */
  const swSvg = document.querySelector("#swarm"), swCap = document.querySelector("#swarm-phase");
  let W = null;
  function buildSwarm() {
    const r = rng(11);
    swSvg.textContent = "";
    const g = el("g", {}, swSvg);
    const outer = el("ellipse", { cx: 240, cy: 200, rx: 226, ry: 186, fill: "none", stroke: "#1d3024", "stroke-dasharray": "3 6" }, g);
    const ring = el("ellipse", { cx: 240, cy: 200, rx: 200, ry: 164, fill: "none", stroke: "#2f9e52", "stroke-opacity": ".5" }, g);
    const scan = el("path", { fill: "none", stroke: "#7dffb0", "stroke-width": 2, "stroke-linecap": "round" }, g);
    const ag = Array.from({ length: 16 }, () => { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 130; return { x0: 240 + d * Math.cos(a) * 1.15, y0: 200 + d * Math.sin(a), ph: r() * 6.28 }; });
    const bad = 5, edges = [];
    ag.forEach((p, i) => ag.forEach((q, j) => { if (j > i && Math.hypot(p.x0 - q.x0, p.y0 - q.y0) < 95) edges.push({ i, j, hot: i === bad || j === bad, line: el("line", { stroke: "#2f9e52", "stroke-opacity": ".3" }, g), pk: el("circle", { r: 2.2, fill: "#7dffb0" }, g), ph: r(), sp: 0.25 + r() * 0.3, dir: r() < 0.5 }); }));
    const beam = el("line", { stroke: "#e0b44c", "stroke-width": 1.5, "stroke-dasharray": "4 4", opacity: 0 }, g);
    ag.forEach((p, i) => { p.halo = el("circle", { r: 20, fill: "none", stroke: "#e0b44c", "stroke-width": 1.5, opacity: 0 }, g); p.dot = el("circle", { r: 6, fill: "#0f1a12", stroke: "#3dd968", "stroke-width": 1.5 }, g); });
    const tag = el("text", { fill: "#e0b44c", "font-family": "Geist Mono,monospace", "font-size": 13, "text-anchor": "middle", opacity: 0 }, g);
    const foot = el("text", { x: 240, y: 392, fill: "#7f9c88", "font-family": "Geist Mono,monospace", "font-size": 13, "text-anchor": "middle" }, g); foot.textContent = "watched from outside";
    W = { g, ring, scan, ag, bad, edges, beam, tag };
  }
  const SPH = [[0, "Normal traffic, every action attributed"], [4, "One agent starts acting out of pattern"], [6, "Flagged from outside the swarm"], [7.6, "Isolated: its links are cut"], [9.4, "Rolled back: its actions undone"], [11, "Back to normal"]];
  function drawSwarm(t, m) {
    if (!W) return;
    const run = m === "run" || m === "runc", lt = run ? t % 12 : 0;
    const px = depth(m) && ptr.on ? ptr.x : 0, py = depth(m) && ptr.on ? ptr.y : 0;
    W.g.setAttribute("transform", `translate(${px * 14} ${py * 14})`);
    const odd = run ? ease((lt - 4) / 1.2) * (1 - ease((lt - 9.6) / 1)) : 0;
    const flag = run ? ease((lt - 6) / 0.4) * (1 - ease((lt - 9.6) / 1)) : 0;
    const iso = run ? ease((lt - 7.6) / 0.8) * (1 - ease((lt - 9.4) / 1.2)) : 0;
    const wob = m === "still" ? 0 : run ? 2.5 : 5;
    for (const p of W.ag) { p.x = p.x0 + wob * Math.sin(t * 0.7 + p.ph); p.y = p.y0 + wob * Math.cos(t * 0.6 + p.ph * 1.3); p.dot.setAttribute("cx", p.x); p.dot.setAttribute("cy", p.y); p.dot.setAttribute("stroke", "#3dd968"); p.dot.setAttribute("fill", "#0f1a12"); p.dot.setAttribute("r", 6); }
    const b = W.ag[W.bad];
    const still = m === "still";
    b.dot.setAttribute("fill", still ? "#e0b44c" : mix("#0f1a12", "#e0b44c", odd)); b.dot.setAttribute("stroke", still ? "#e0b44c" : mix("#3dd968", "#e0b44c", odd)); b.dot.setAttribute("r", still ? 7 : 6 + odd);
    b.halo.setAttribute("cx", b.x); b.halo.setAttribute("cy", b.y); b.halo.setAttribute("opacity", still ? 1 : flag); b.halo.setAttribute("r", 20 + 3 * Math.sin(t * 5) * flag);
    for (const e of W.edges) {
      const p = W.ag[e.i], q = W.ag[e.j];
      e.line.setAttribute("x1", p.x); e.line.setAttribute("y1", p.y); e.line.setAttribute("x2", q.x); e.line.setAttribute("y2", q.y);
      const hotC = still ? 1 : e.hot ? odd : 0;
      e.line.setAttribute("stroke", mix("#2f9e52", "#e0b44c", hotC)); e.line.setAttribute("stroke-opacity", (e.hot ? lerp(0.3, 0.6, hotC) * (1 - iso * 0.85) : 0.3).toFixed(3));
      e.line.setAttribute("stroke-dasharray", e.hot && iso > 0.2 ? "2 5" : "none");
      if (still) { e.pk.setAttribute("opacity", 0); continue; }
      const sp = e.sp * (e.hot ? 1 + 2.2 * odd : 1);
      e.ph = (e.ph + sp * dtShared) % 1;
      const u = e.dir ? e.ph : 1 - e.ph;
      e.pk.setAttribute("cx", lerp(p.x, q.x, u)); e.pk.setAttribute("cy", lerp(p.y, q.y, u));
      e.pk.setAttribute("fill", e.hot ? mix("#7dffb0", "#e0b44c", odd) : "#7dffb0");
      e.pk.setAttribute("opacity", ((e.hot ? 1 - iso : 1) * 0.85 * Math.sin(Math.PI * e.ph)).toFixed(3));
    }
    // the watcher: a scan arc runs around the ring, and locks onto the flagged agent
    const sa = still ? 0 : t * 1.1;
    const a0 = sa, a1 = sa + 0.5, rx = 200, ry = 164;
    W.scan.setAttribute("d", `M${240 + rx * Math.cos(a0)} ${200 + ry * Math.sin(a0)} A${rx} ${ry} 0 0 1 ${240 + rx * Math.cos(a1)} ${200 + ry * Math.sin(a1)}`);
    W.scan.setAttribute("opacity", still ? 0 : 0.7);
    const ba = Math.atan2((b.y - 200) / ry, (b.x - 240) / rx);
    W.beam.setAttribute("x1", 240 + rx * Math.cos(ba)); W.beam.setAttribute("y1", 200 + ry * Math.sin(ba)); W.beam.setAttribute("x2", b.x); W.beam.setAttribute("y2", b.y);
    W.beam.setAttribute("opacity", flag * 0.9); W.beam.setAttribute("stroke-dashoffset", -t * 20);
    W.tag.setAttribute("x", b.x); W.tag.setAttribute("y", b.y - 28);
    const word = !run ? "flagged" : lt < 7.6 ? "flagged" : lt < 9.4 ? "isolated" : "rolled back";
    W.tag.textContent = word; W.tag.setAttribute("opacity", still ? 1 : run ? Math.max(flag, ease((lt - 9.4) / 0.3) * (1 - ease((lt - 10.8) / 0.6))) : 0);
    if (swCap) { let l = "A swarm of agents, watched from outside."; if (run) for (const [s, x] of SPH) if (lt >= s) l = x; swCap.textContent = l; }
  }

  /* ---------- pipeline: a signal travels the passes ---------- */
  const pipe = document.querySelector("#pipe");
  function drawPipe(t, m) {
    if (!pipe) return;
    const items = pipe.children, n = items.length;
    if (m === "still") { for (const li of items) li.classList.remove("on", "past"); return; }
    const cyc = t % (n * 0.7 + 1.4), k = Math.floor(cyc / 0.7);
    [...items].forEach((li, i) => { li.classList.toggle("on", i === k); li.classList.toggle("past", i < k); });
  }

  /* ---------- loop ---------- */
  const vis = new Map();
  const io = new IntersectionObserver((es) => es.forEach((e) => vis.set(e.target, e.isIntersecting)));
  [scopeSvg, swSvg, pipe].forEach((x) => x && io.observe(x));
  let t0 = performance.now(), last = t0, dtShared = 0;
  if (scopeSvg) buildScope(7);
  if (swSvg) buildSwarm();
  function frame(now) {
    dtShared = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000, m = mode();
    if (!document.hidden) {
      if (scopeSvg && vis.get(scopeSvg) !== false) drawScope(t, m);
      if (swSvg && vis.get(swSvg) !== false) drawSwarm(t, m);
      if (pipe) drawPipe(t, m);
    }
    if (reduce.matches) { drawScope(99, "still"); drawSwarm(0, "still"); drawPipe(0, "still"); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  reduce.addEventListener?.("change", () => { if (!reduce.matches) requestAnimationFrame(frame); });
})();
