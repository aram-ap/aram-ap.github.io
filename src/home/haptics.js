/* DareDevil demo model, from the project README:
   obstacles are sorted into left / centre / right; strength is 0% past 2 m and 100% at 0.35 m.
   left -> left bracelet, outer motors. right -> right bracelet, outer motors. ahead -> inner motors on both. */
const Haptics = {
  FAR: 2, NEAR: .35, FOV: 43.5, SPLIT: 17.6 /* three equal image strips across an 87 degree view */,
  read(x, y) {
    const d = Math.hypot(x, y), a = Math.atan2(x, y) * 180 / Math.PI;
    const zone = Math.abs(a) > this.FOV ? 'none' : a < -this.SPLIT ? 'left' : a > this.SPLIT ? 'right' : 'ahead';
    const s = zone === 'none' ? 0 : U.clamp((this.FAR - d) / (this.FAR - this.NEAR), 0, 1);
    return { x, y, d, a, zone, s, m: { lo: zone === 'left' ? s : 0, li: zone === 'ahead' ? s : 0, ri: zone === 'ahead' ? s : 0, ro: zone === 'right' ? s : 0 } };
  },
  say(r) {
    const p = Math.round(r.s * 100), d = r.d.toFixed(2) + ' m';
    if (r.zone === 'none') return `Obstacle at ${d}, outside the camera's view. All motors off.`;
    if (!p) return `Obstacle at ${d}, ${r.zone}. Past 2 m, so all motors are off.`;
    return `Obstacle at ${d}, ${r.zone}. ` + (r.zone === 'ahead' ? `Inner motors on both wrists at ${p}%.` : `Outer motors on the ${r.zone} wrist at ${p}%.`);
  },
  /* field: drag surface. handle: focusable element. toM(clientX, clientY) -> [x, y] metres. draw(reading) renders. */
  mount({ field, handle, live, toM, draw, start = [-.45, 1.05], lim = { x: 1.6, y0: .3, y1: 2.6 } }) {
    let pos = start.slice(), drag = false, sayT;
    const set = (x, y) => { pos = [U.clamp(x, -lim.x, lim.x), U.clamp(y, lim.y0, lim.y1)]; const r = Haptics.read(...pos); draw(r);
      handle.setAttribute('aria-valuetext', Haptics.say(r)); handle.setAttribute('aria-valuenow', Math.round(r.s * 100));
      if (live) live.textContent = Haptics.say(r); };
    handle.setAttribute('role', 'slider'); handle.setAttribute('aria-valuemin', 0); handle.setAttribute('aria-valuemax', 100); handle.tabIndex = 0;
    handle.setAttribute('aria-label', 'Obstacle. Arrow keys move it: left and right across, up farther, down closer.');
    const mv = e => { const m = toM(e.clientX, e.clientY); set(m[0], m[1]); };
    field.addEventListener('pointerdown', e => { drag = true; try { field.setPointerCapture(e.pointerId); } catch (_) {} handle.focus({ preventScroll: true }); mv(e); e.preventDefault(); });
    field.addEventListener('pointermove', e => { if (drag) mv(e); });
    ['pointerup', 'pointercancel'].forEach(n => field.addEventListener(n, () => drag = false));
    handle.addEventListener('keydown', e => { const k = e.shiftKey ? .25 : .07, d = { ArrowLeft: [-k, 0], ArrowRight: [k, 0], ArrowUp: [0, k], ArrowDown: [0, -k] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); set(pos[0] + d[0], pos[1] + d[1]); });
    field.style.touchAction = 'none'; set(...pos);
    return { set, redraw: () => set(...pos), get: () => Haptics.read(...pos) };
  }
};
