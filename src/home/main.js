/* Start-up for the apra.dev homepage: fonts, background, first render, opening, keys, links and the contact form. */
const FOOT = `<footer class="foot"><nav aria-label="More from Aram"><a href="/projects/">projects</a><a href="/blog/">blog</a><a href="/aram-aprahamian-resume.pdf">resume</a><a href="https://github.com/aram-ap">github</a><a href="https://www.linkedin.com/in/aram-aprahamian">linkedin</a></nav><p class="dim">© ${new Date().getFullYear()} Aram Aprahamian. Press <kbd>:</kbd> for the command line, or <kbd>0</kbd>–<kbd>4</kbd> to jump.</p></footer>`;

/* EmailJS: these IDs are public by design; the template sends to aram@apra.dev. */
const MAILJS = { service: 'service_vzugfkm', template: 'template_byefxln', key: 'xBC6c8TpeDA4OGS6F' };
async function sendMail(e) {
  e.preventDefault(); const f = e.target, out = $('#sent'), b = $('button[type=submit]', f); if (!f.reportValidity()) return;
  b.disabled = true; out.textContent = 'Sending…';
  const v = id => $('#' + id, f).value.trim();
  try {
    const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: MAILJS.service, template_id: MAILJS.template, user_id: MAILJS.key, template_params: { from_name: v('fname'), from_email: v('fmail'), reply_to: v('fmail'), subject: v('sub') || 'Hello from apra.dev', message: v('msg'), to_name: 'Aram Aprahamian' } }) });
    if (!r.ok) throw new Error(r.status);
    out.textContent = 'Sent. Thanks, I will get back to you soon.'; f.reset();
  } catch { out.innerHTML = 'That did not go through. Please email <a href="mailto:aram@apra.dev">aram@apra.dev</a> instead.'; }
  finally { b.disabled = false; }
}

const fonts = () => Promise.all([`400 24px "${state.fontHead}"`, `600 24px "${state.fontHead}"`, `400 14px "${state.fontBody}"`, `600 14px "${state.fontBody}"`, '400 14px "Plex Mono"', '600 14px "Plex Mono"'].map(f => document.fonts.load(f, 'Aram').catch(() => 0)));
const store = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };

addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if (e.key === 'Escape' && cmd.classList.contains('open')) return closeC();
  if (typing || e.ctrlKey || e.metaKey || e.altKey || $('.po-overlay')) return;
  if (e.key === ':' && state.cli) { e.preventDefault(); openC(); }
  else if (state.keys && /^[0-9]$/.test(e.key)) { const v = ['home', ...shownSecs().filter(k => k !== 'daredevil')]; if (v[+e.key]) go(v[+e.key]); }
});
addEventListener('hashchange', () => go(location.hash.slice(1)));
{ let rt, lw = 0, lh = 0; new ResizeObserver(() => { const w = FR.clientWidth, h = FR.clientHeight; if (w === lw && Math.abs(h - lh) < 2) return; lw = w; lh = h; clearTimeout(rt); rt = setTimeout(() => { paint(); sync(); }, 120); }).observe(FR); }

/* project, blog and other pages share the frame: bars, status line and a dimmed background */
function subSync() { const H = PV.scrollHeight - PV.clientHeight, q = H > 0 ? U.clamp(PV.scrollTop / H, 0, 1) : 0, n2 = Math.round(q * 10), pr = $('#prog'); if (pr) pr.textContent = '█'.repeat(n2) + '░'.repeat(10 - n2) + ' ' + Math.round(q * 100) + '%'; if (Sky.S) { Sky.S.p = 1; Sky.poke(); } }
function subPage() { vars(); bars(); if ($('#sec')) $('#sec').textContent = location.pathname.replace(/^\/|\/$/g, '') || 'home'; subSync(); }

(async () => {
  if (!Sky.init($('#sky'))) $('#sky').hidden = true;
  await fonts(); if (Sky.S) try { Sky.glyphs(); } catch {}
  if (!HOME) { subPage(); Sky.start(); document.body.classList.add('ready'); PV.focus({ preventScroll: true }); return; }
  render(); Sky.start(); document.body.classList.add('ready');
  const h = location.hash.slice(1);
  if (new URLSearchParams(location.search).has('boot')) { history.replaceState(null, '', '/'); store.set('opened', 1); playOpening(); }
  else if (h && h !== 'home') go(h, false);
  else if (!U.reduce() && state.opening !== 'none' && !store.get('opened')) { store.set('opened', 1); playOpening(); }
  PV.focus({ preventScroll: true });
})();
