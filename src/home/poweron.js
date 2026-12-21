/* Power-on opening. Black and white only, drawn from the RockSat-X 2025 flight board.
   PowerOn.start({board, target, lines, font, frame, onDone, force})
   target: element the red cursor lands on. onDone(skippedEntirely) hands over to the sample's hero. */
const PowerOn = (() => {
  let live = null;
  let W = '#F2F0EC', RED = '#FF2A1F', K = '#000';
  const ease = t => 1 - Math.pow(1 - t, 3), easeIn = t => t * t * t;
  const back = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
  function prep(board, light) {
    // main controller = densest cluster of pads
    const cell = 420, grid = {}, pc = board.p.map(U.padCenter);
    pc.forEach(([x, y]) => { const k = (x / cell | 0) + ',' + (y / cell | 0); grid[k] = (grid[k] || 0) + 1; });
    const [gx, gy] = Object.entries(grid).sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
    const ox = (gx + .5) * cell, oy = (gy + .5) * cell;
    const far = Math.max(...[[0, 0], [board.w, 0], [0, board.h], [board.w, board.h]].map(c => Math.hypot(c[0] - ox, c[1] - oy)));
    const widths = board.t.map(t => t[0]).sort((a, b) => a - b), thick = widths[widths.length * .86 | 0];
    const traces = [];
    board.t.forEach((t, i) => {
      if (light && t[0] < thick && i % 3 === 0) return;
      const n = (t.length - 1) / 2, cum = [0]; let pts = [];
      for (let j = 0; j < n; j++) pts.push([t[1 + 2 * j], t[2 + 2 * j]]);
      // route outward: start from the end nearest the controller
      const d0 = Math.hypot(pts[0][0] - ox, pts[0][1] - oy), d1 = Math.hypot(pts[n - 1][0] - ox, pts[n - 1][1] - oy);
      if (d1 < d0) pts.reverse();
      for (let j = 1; j < n; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      const dn = Math.min(d0, d1) / far, big = t[0] >= thick;
      const s = big ? 1.12 + dn * .24 : .42 + dn * .72;
      traces.push({ w: t[0], pts, cum, len: cum[n - 1], s, e: Math.min(big ? 1.6 : 1.5, s + .12 + cum[n - 1] / 6000), big });
    });
    const pads = board.p.map((p, i) => ({ p, c: pc[i], s: .38 + Math.hypot(pc[i][0] - ox, pc[i][1] - oy) / far * .42 }));
    const holes = board.o.map(h => ({ h, s: .5 + Math.hypot(h[0] - ox, h[1] - oy) / far * .42 }));
    const long = traces.filter(t => t.len > 500 && !t.big);
    const pulses = []; for (let i = 0; i < 70 && long.length; i++) pulses.push({ t: long[(i * 37) % long.length], o: (i * .618) % 1 });
    const glyphs = []; for (let i = 0; i < 170; i++) glyphs.push(pads[(i * 53) % pads.length]);
    return { traces, pads, holes, pulses, glyphs };
  }
  function pathTo(ctx, t, L) {
    ctx.beginPath(); ctx.moveTo(t.pts[0][0], t.pts[0][1]);
    for (let j = 1; j < t.pts.length; j++) {
      if (t.cum[j] <= L) { ctx.lineTo(t.pts[j][0], t.pts[j][1]); continue; }
      const k = (L - t.cum[j - 1]) / (t.cum[j] - t.cum[j - 1] || 1);
      ctx.lineTo(t.pts[j - 1][0] + (t.pts[j][0] - t.pts[j - 1][0]) * k, t.pts[j - 1][1] + (t.pts[j][1] - t.pts[j - 1][1]) * k); break;
    }
    ctx.stroke();
  }
  function at(t, L) { let j = 1; while (j < t.cum.length - 1 && t.cum[j] < L) j++; const k = U.clamp((L - t.cum[j - 1]) / (t.cum[j] - t.cum[j - 1] || 1), 0, 1); return [t.pts[j - 1][0] + (t.pts[j][0] - t.pts[j - 1][0]) * k, t.pts[j - 1][1] + (t.pts[j][1] - t.pts[j - 1][1]) * k]; }

  function start(o) {
    if (live) return; W = o.ink; RED = o.red; K = o.bg; const root = o.root;
    const el = document.createElement('div'); el.className = 'po-overlay'; el.setAttribute('aria-hidden', 'true');
    const cv = document.createElement('canvas'); el.appendChild(cv);
    const sk = document.createElement('div'); sk.className = 'po-skip'; sk.textContent = 'any key to skip'; el.appendChild(sk);
    root.appendChild(el); el.style.background = 'transparent';
    const ctx = cv.getContext('2d'), baked = document.createElement('canvas'), bx = baked.getContext('2d'), b = o.board;
    const light = root.clientWidth < 700, P = prep(b, light), doneT = [], doneP = [];
    let vw, vh, dpr, rot, s, rb;
    const xf = c => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.translate(vw / 2, vh / 2); c.scale(s, s); if (rot) c.rotate(-Math.PI / 2); c.translate(-b.w / 2, -b.h / 2); c.lineCap = c.lineJoin = 'round'; };
    // measured again whenever the frame changes size (a new window still settling, a phone's address bar hiding), so the board never stretches
    const layout = () => {
      vw = root.clientWidth; vh = root.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); rb = root.getBoundingClientRect();
      cv.width = baked.width = Math.round(vw * dpr); cv.height = baked.height = Math.round(vh * dpr);
      rot = vw > vh && b.h > b.w; const bw = rot ? b.h : b.w, bh = rot ? b.w : b.h;
      s = Math.max(vw / bw, vh / bh) * (light ? 1 : .99);
      xf(bx); bx.strokeStyle = bx.fillStyle = W;
      for (const tr of doneT) { bx.lineWidth = tr.w; pathTo(bx, tr, tr.len + 1); }
      for (const pd of doneP) U.pad(bx, pd.p);
    };
    layout();
    const font = o.font || 'monospace', fs = light ? 12 : 14;
    const lines = o.lines.length ? o.lines : [''], t0 = performance.now(); let skipAt = 0, raf = 0, ended = false;
    const todo = new Set(P.traces), padq = new Set(P.pads);
    const skip = e => { if (!skipAt) { skipAt = performance.now(); if (e && e.type === 'keydown' && e.key === ' ') e.preventDefault(); } };
    const evs = ['keydown', 'pointerdown', 'wheel', 'touchmove']; evs.forEach(n => addEventListener(n, skip, { passive: n !== 'keydown' }));
    const cur = () => { rb = root.getBoundingClientRect(); const r = o.target && o.target.getBoundingClientRect(); return r && r.width ? { left: r.left - rb.left, top: r.top - rb.top, width: r.width, height: r.height } : { left: vw / 2, top: vh / 2, width: 12, height: 22 }; };
    function end() {
      if (ended) return; ended = true; cancelAnimationFrame(raf); evs.forEach(n => removeEventListener(n, skip)); live = null;
      el.remove(); o.onDone && o.onDone(false);
    }
    function frame(now) {
      let t = Math.max(0, (now - t0) / 1000 * (o.speed || 1)), fade = 1;
      if (skipAt) { fade = 1 - (now - skipAt) / 220; if (fade <= 0) return end(); }
      if (root.clientWidth !== vw || root.clientHeight !== vh || Math.min(devicePixelRatio || 1, 2) !== dpr) layout();
      if (t >= 2.65) return end(); el.style.background = t < 2.1 ? K : 'transparent';
      // bake finished geometry
      for (const tr of todo) if (t >= tr.e) { bx.lineWidth = tr.w; pathTo(bx, tr, tr.len + 1); todo.delete(tr); doneT.push(tr); }
      for (const pd of padq) if (t >= pd.s + .16) { U.pad(bx, pd.p); padq.delete(pd); doneP.push(pd); }
      const push = U.clamp((t - 2.1) / .5, 0, 1), r = cur(), tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const z = 1 + easeIn(push) * 7, out = 1 - U.clamp((t - 2.28) / .34, 0, 1);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = out; ctx.fillStyle = K; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.translate(tx, ty); ctx.scale(z, z); ctx.translate(-tx, -ty);
      ctx.drawImage(baked, 0, 0, vw, vh);
      ctx.translate(vw / 2, vh / 2); ctx.scale(s, s); if (rot) ctx.rotate(-Math.PI / 2); ctx.translate(-b.w / 2, -b.h / 2);
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = W;
      for (const tr of todo) if (t > tr.s) { ctx.lineWidth = tr.w; pathTo(ctx, tr, tr.len * ease((t - tr.s) / (tr.e - tr.s))); }
      for (const pd of padq) if (t > pd.s) U.pad(ctx, pd.p, Math.max(0, back((t - pd.s) / .16)));
      ctx.fillStyle = K; for (const h of P.holes) if (t > h.s) { ctx.beginPath(); ctx.arc(h.h[0], h.h[1], h.h[2], 0, 7); ctx.fill(); }
      if (t > 1.55 && t < 2.45) {
        const q = (t - 1.55) / .6;
        for (const pu of P.pulses) for (let k = 6; k >= 0; k--) {
          const L = ((q * 1.5 + pu.o) % 1) * pu.t.len - k * 34; if (L < 0) continue;
          const [x, y] = at(pu.t, L); ctx.fillStyle = k ? K : W; ctx.beginPath(); ctx.arc(x, y, k ? Math.max(3, pu.t.w * .28) : pu.t.w * 1.25 + 9, 0, 7); ctx.fill();
        }
        const set = '01#%&@$*+=<>/|', tick = now / 70 | 0;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `600 92px ${font}`;
        P.glyphs.forEach((g, i) => { if (q * 170 < i * .7) return; const [x, y] = g.c;
          ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(Math.PI / 2); ctx.fillStyle = K; ctx.fillRect(-38, -46, 76, 92); ctx.fillStyle = W; ctx.fillText(set[(i * 7 + tick) % set.length], 0, 4); ctx.restore(); });
      }
      // boot lines
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = out; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.font = `${fs}px ${font}`;
      const shown = lines.map((l, i) => [l, .08 + i * (1.35 / lines.length)]).filter(([, st]) => t > st), lh = fs * 1.55;
      const w = Math.max(...lines.map(l => ctx.measureText(l + '  OK').width)) + 28;
      ctx.fillStyle = K; ctx.fillRect(14, 14, w, (shown.length + 1) * lh + 14);
      shown.forEach(([l, st], i) => { const n = Math.ceil(U.clamp((t - st) / .16, 0, 1) * l.length), y = 24 + i * lh; ctx.fillStyle = W; ctx.fillText(l.slice(0, n), 28, y);
        if (t > 1.6 + i * .05) ctx.fillText('OK', 28 + ctx.measureText(l + '  ').width, y); });
      if (t < 2.1 && (now / 260 | 0) % 2 === 0) { ctx.fillStyle = W; ctx.fillRect(28, 24 + shown.length * lh, fs * .6, fs); }
      // the board outline settles into the page frame
      if (push > 0 && o.frame) { const f = o.frame, k = ease(push), g = v => v * (1 - k); ctx.globalAlpha = out; ctx.strokeStyle = W; ctx.lineWidth = 1 + 3 * (1 - k);
        ctx.strokeRect(g(vw * .2) + f[3], g(vh * .2) + f[0], vw - 2 * g(vw * .2) - f[1] - f[3], vh - 2 * g(vh * .2) - f[0] - f[2]); }
      ctx.globalAlpha = 1;
      if (t > 2.1) { ctx.fillStyle = RED; ctx.fillRect(r.left, r.top, r.width, r.height); }
      el.style.opacity = fade; raf = requestAnimationFrame(frame);
    }
    live = { end }; raf = requestAnimationFrame(frame);
  }
  return { start };
})();
