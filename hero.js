// Embedding-space drawing for the cover sheet. Real data: ShopRank's dev-example product titles embedded with
// BGE-small and projected to 3D with PCA (assets/data/embedding.json). Plain canvas 2D, no library.
const TAU = Math.PI * 2;
const AUTO_SPIN = 0.07;          // radians per second of slow yaw
const QUERY_HOLD_MS = 5200;      // how long each query stays highlighted
const PARALLAX = 0.22;           // radians of pointer tilt at the canvas edge
const MAX_DPR = 2;
const TILT_X = -0.42;            // fixed axonometric pitch

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function readPalette(el) {
  const s = getComputedStyle(el);
  const v = (name, fallback) => s.getPropertyValue(name).trim() || fallback;
  return {
    ink: v('--ink', '#1d2a44'),
    line: v('--line-ink', '#93a88c'),
    label: v('--pencil', '#57665b'),
    red: v('--red', '#c8312a'),
    mono: v('--font-mono', 'monospace'),
  };
}

function rotate([x, y, z], yaw, pitch) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
}

function makeProjector(w, h) {
  const scale = Math.min(w, h) * 0.34;
  const dist = 7;
  return ([x, y, z]) => {
    const k = dist / (dist - z);
    return [w / 2 + x * scale * k, h / 2 - y * scale * k, k];
  };
}

const CUBE_EDGES = [
  [[-1, -1, -1], [1, -1, -1]], [[-1, 1, -1], [1, 1, -1]], [[-1, -1, 1], [1, -1, 1]], [[-1, 1, 1], [1, 1, 1]],
  [[-1, -1, -1], [-1, 1, -1]], [[1, -1, -1], [1, 1, -1]], [[-1, -1, 1], [-1, 1, 1]], [[1, -1, 1], [1, 1, 1]],
  [[-1, -1, -1], [-1, -1, 1]], [[1, -1, -1], [1, -1, 1]], [[-1, 1, -1], [-1, 1, 1]], [[1, 1, -1], [1, 1, 1]],
];

function drawFrame(ctx, state, data, pal) {
  const { w, h, yaw, pitch, active, mix } = state;
  const project = makeProjector(w, h);
  const P = (p) => project(rotate(p, yaw, pitch));
  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = 'round';

  // Bounding box with ticks, drawn like a construction frame.
  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 0.75;
  ctx.setLineDash([]);
  for (const [a, b] of CUBE_EDGES) {
    const pa = P(a), pb = P(b);
    ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
  }
  ctx.font = `500 10px ${pal.mono}`;
  ctx.fillStyle = pal.label;
  const axes = [['PC1', [1.18, -1, -1]], ['PC2', [-1, 1.16, -1]], ['PC3', [-1, -1, 1.2]]];
  for (const [label, p] of axes) { const q = P(p); ctx.fillText(label, q[0] - 10, q[1] + 4); }
  for (let t = -1; t <= 1.001; t += 0.5) {
    for (const [a, b] of [[[t, -1, -1], [t, -1.06, -1]], [[-1, t, -1], [-1.06, t, -1]], [[-1, -1, t], [-1.06, -1, t]]]) {
      const pa = P(a), pb = P(b);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }
  }

  // Points, far ones fainter. Neighbours of the active query are ringed.
  const q = data.queries[active];
  const nn = new Set(q.nn);
  const pts = data.points.map((p, i) => ({ i, s: P(p) })).sort((a, b) => a.s[2] - b.s[2]);
  for (const { i, s } of pts) {
    const depth = Math.max(0.25, Math.min(1, (s[2] - 0.78) * 2.4));
    ctx.globalAlpha = depth;
    ctx.fillStyle = pal.ink;
    ctx.beginPath(); ctx.arc(s[0], s[1], 2.4 * s[2], 0, TAU); ctx.fill();
    if (nn.has(i)) {
      ctx.globalAlpha = mix;
      ctx.strokeStyle = pal.red; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(s[0], s[1], 5.5 * s[2], 0, TAU); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Query mark and dimensioned leader lines to its nearest titles.
  const qs = P(q.p);
  ctx.globalAlpha = mix;
  ctx.strokeStyle = pal.red; ctx.fillStyle = pal.red; ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  q.nn.forEach((idx, k) => {
    const s = P(data.points[idx]);
    ctx.beginPath(); ctx.moveTo(qs[0], qs[1]); ctx.lineTo(s[0], s[1]); ctx.stroke();
    if (k < 3 && w > 480) {
      ctx.font = `500 10px ${pal.mono}`;
      ctx.fillText(q.sim[k].toFixed(2), (qs[0] + s[0]) / 2 + 4, (qs[1] + s[1]) / 2 - 4);
    }
  });
  ctx.setLineDash([]);
  ctx.lineWidth = 1.6;
  const r = 7;
  ctx.beginPath(); ctx.moveTo(qs[0] - r, qs[1]); ctx.lineTo(qs[0] + r, qs[1]);
  ctx.moveTo(qs[0], qs[1] - r); ctx.lineTo(qs[0], qs[1] + r); ctx.stroke();
  ctx.beginPath(); ctx.arc(qs[0], qs[1], r + 4, 0, TAU); ctx.stroke();
  // Callout: a leader up and away from the cluster, then the label on a short shelf line.
  ctx.font = `600 12px ${pal.mono}`;
  const label = `“${q.q}”`;
  const tw = ctx.measureText(label).width;
  const goLeft = qs[0] > w * 0.6;
  const ex = qs[0] + (goLeft ? -34 : 34);
  const ey = Math.max(22, qs[1] - 34);
  const shelfEnd = goLeft ? ex - tw - 10 : ex + tw + 10;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(qs[0] + (goLeft ? -8 : 8), qs[1] - 8); ctx.lineTo(ex, ey); ctx.lineTo(shelfEnd, ey); ctx.stroke();
  ctx.fillText(label, goLeft ? shelfEnd + 5 : ex + 5, ey - 5);
  ctx.globalAlpha = 1;
}

/** Stretch each principal axis to fill the drawing box. A per-axis rescale for display only: it distorts
 * distances, which is why the nearest neighbours come from the full 384-d similarities, not from this view. */
function fillBox(data) {
  const all = [...data.points.map((p) => p.slice(0, 3)), ...data.queries.map((q) => q.p)];
  const span = [0, 1, 2].map((k) => Math.max(...all.map((p) => Math.abs(p[k]))) || 1);
  const fit = (p) => p.slice(0, 3).map((v, k) => (v / span[k]) * 0.92);
  return {
    ...data,
    points: data.points.map(fit),
    queries: data.queries.map((q) => ({ ...q, p: fit(q.p) })),
  };
}

function describe(data, i, captionEl) {
  const q = data.queries[i];
  const titles = q.nn.slice(0, 3).map((idx) => data.titles[idx]);
  captionEl.querySelector('[data-q]').textContent = `“${q.q}”`;
  const list = captionEl.querySelector('[data-nn]');
  list.replaceChildren(...titles.map((t, k) => {
    const li = document.createElement('li');
    const sim = document.createElement('span');
    sim.className = 'sim';
    sim.textContent = q.sim[k].toFixed(2);
    li.append(sim, document.createTextNode(` ${t}`));
    return li;
  }));
}

export async function startHero(root) {
  const canvas = root.querySelector('canvas');
  const caption = root.querySelector('[data-caption]');
  const nextBtn = root.querySelector('[data-next]');
  const ctx = canvas?.getContext('2d');
  if (!ctx || !caption) return;

  let data;
  try {
    const res = await fetch('/assets/data/embedding.json');
    if (!res.ok) throw new Error(`embedding.json ${res.status}`);
    data = await res.json();
    if (!Array.isArray(data.points) || !Array.isArray(data.queries) || !data.queries.length) throw new Error('bad shape');
    data = fillBox(data);
  } catch {
    // The static caption stays; the drawing frame is simply left empty.
    root.dataset.state = 'failed';
    return;
  }

  const pal = readPalette(root);
  const pauseBtn = root.querySelector('[data-pause]');
  const state = { w: 0, h: 0, yaw: 0.65, pitch: TILT_X, active: 0, mix: 1, ty: 0 };
  let last = performance.now(), switchedAt = last, visible = true, raf = 0;
  let paused = false;   // the visitor's Pause button: stops spin and query cycling
  let holding = false;  // pointer or keyboard focus inside the figure: hold the current query

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    state.w = rect.width; state.h = rect.height;
    canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame(ctx, state, data, pal);
  }

  function select(i) {
    state.active = (i + data.queries.length) % data.queries.length;
    state.mix = reduceMotion.matches || paused ? 1 : 0;
    switchedAt = performance.now();
    describe(data, state.active, caption);
    if (reduceMotion.matches || paused || !visible) drawFrame(ctx, state, data, pal);
  }

  function tick(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.yaw += AUTO_SPIN * dt;
    state.pitch += (TILT_X + state.ty - state.pitch) * Math.min(1, dt * 4);
    state.mix = Math.min(1, state.mix + dt * 2.5);
    if (holding) switchedAt += dt * 1000;
    else if (now - switchedAt > QUERY_HOLD_MS) select(state.active + 1);
    drawFrame(ctx, state, data, pal);
    schedule();
  }

  function schedule() {
    if (!raf && visible && !paused && !reduceMotion.matches && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  function setPaused(value) {
    paused = value;
    if (paused && raf) { cancelAnimationFrame(raf); raf = 0; }
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.querySelector('span').textContent = paused ? 'Play' : 'Pause';
      pauseBtn.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
    }
    state.mix = 1;
    drawFrame(ctx, state, data, pal);
    schedule();
  }

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = canvas.getBoundingClientRect();
    state.ty = ((e.clientY - r.top) / r.height - 0.5) * PARALLAX;
  });
  root.addEventListener('pointerenter', () => { holding = true; });
  root.addEventListener('pointerleave', () => { holding = false; state.ty = 0; });
  root.addEventListener('focusin', () => { holding = true; });
  root.addEventListener('focusout', () => { holding = false; });
  nextBtn?.addEventListener('click', () => select(state.active + 1));
  pauseBtn?.addEventListener('click', () => setPaused(!paused));

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(canvas);
  document.addEventListener('visibilitychange', schedule);
  reduceMotion.addEventListener('change', () => { state.mix = 1; drawFrame(ctx, state, data, pal); schedule(); });

  root.dataset.state = 'live';
  resize();
  select(0);
  schedule();
}
