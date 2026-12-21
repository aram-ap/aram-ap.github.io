const U = {
  reduce: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
  // progress of a tall section whose child is sticky: 0 at pin start, 1 at pin end
  pinProgress(el) {
    const r = el.getBoundingClientRect(), span = r.height - innerHeight;
    return span <= 0 ? (r.top < innerHeight * .5 ? 1 : 0) : U.clamp(-r.top / span, 0, 1);
  },
  onFrame(fn) { let q = false; const go = () => { q = false; fn(); }; const req = () => { if (!q) { q = true; requestAnimationFrame(go); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); req(); return req; },
  observe(els, fn, opts) { const io = new IntersectionObserver(es => es.forEach(e => fn(e.target, e.isIntersecting, e)), opts || { threshold: .25 }); els.forEach(e => io.observe(e)); return io; },
  mailto(subject, body) { return 'mailto:aram@apra.dev?subject=' + encodeURIComponent(subject || 'Hello') + '&body=' + encodeURIComponent(body || ''); },
  // draw a board (from BOARDS) into a 2D context, fitted into box {x,y,w,h}; opts: color, holeColor, minW, alpha
  drawBoard(ctx, b, box, o = {}) {
    const rot = o.rotate && b.h > b.w, bw = rot ? b.h : b.w, bh = rot ? b.w : b.h;
    const s = Math.min(box.w / bw, box.h / bh) * (o.zoom || 1);
    ctx.save(); ctx.translate(box.x + box.w / 2, box.y + box.h / 2); ctx.scale(s, s);
    if (rot) ctx.rotate(-Math.PI / 2);
    ctx.translate(-b.w / 2, -b.h / 2);
    ctx.strokeStyle = ctx.fillStyle = o.color || '#F2F0EC'; ctx.lineCap = ctx.lineJoin = 'round';
    for (const t of b.t) { if (t[0] < (o.minW || 0)) continue; ctx.lineWidth = t[0]; ctx.beginPath(); ctx.moveTo(t[1], t[2]); for (let i = 3; i < t.length; i += 2) ctx.lineTo(t[i], t[i + 1]); ctx.stroke(); }
    for (const p of b.p) U.pad(ctx, p);
    ctx.fillStyle = o.holeColor || '#000';
    for (const h of b.o) { ctx.beginPath(); ctx.arc(h[0], h[1], h[2], 0, 7); ctx.fill(); }
    ctx.restore(); return s;
  },
  pad(ctx, p, k = 1) {
    if (p[0] === 0) { ctx.beginPath(); ctx.arc(p[1], p[2], p[3] * k, 0, 7); ctx.fill(); }
    else if (p[0] === 1) { const cx = p[1] + p[3] / 2, cy = p[2] + p[4] / 2; ctx.fillRect(cx - p[3] * k / 2, cy - p[4] * k / 2, p[3] * k, p[4] * k); }
    else { ctx.beginPath(); ctx.moveTo(p[1], p[2]); for (let i = 3; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.closePath(); ctx.fill(); }
  },
  padCenter(p) { if (p[0] === 0) return [p[1], p[2]]; if (p[0] === 1) return [p[1] + p[3] / 2, p[2] + p[4] / 2]; let x = 0, y = 0, n = 0; for (let i = 1; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; n++; } return [x / n, y / n]; },
  // simple command line shared by samples: cmds = {name: fn(arg)}
};
