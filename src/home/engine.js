/* ---------- dithering toolkit: shared by images, edges, fills and transitions ---------- */
const bay = (() => { const b = n => n === 1 ? [[0]] : (() => { const p = b(n / 2), o = []; for (let y = 0; y < n; y++) { o[y] = []; for (let x = 0; x < n; x++) { const h = n / 2; o[y][x] = 4 * p[y % h][x % h] + [[0, 2], [3, 1]][y < h ? 0 : 1][x < h ? 0 : 1]; } } return o; })(); const m = b(8), m4 = b(4), m2 = b(2);
  return (x, y, n = 8) => ((n === 2 ? m2 : n === 4 ? m4 : m)[y % n][x % n] + .5) / (n * n); })();
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const onto = h => lum(h) > .2 ? '#000000' : '#ffffff';
const noise1 = (() => { const f = x => { const i = Math.floor(x), t = x - i, s = t * t * (3 - 2 * t); return hash(i, 3) * (1 - s) + hash(i + 1, 3) * s; }; return x => f(x) * .6 + f(x * 2.3 + 9) * .28 + f(x * 5.1 + 4) * .12; })();
const RAMPS = { ascii: ' .\'`:,-~=+*xoX#%8@', blocks: ' ░▒▓█', binary: '  01', dots: ' ·•●' };

const cache = new Map();
/* one 8x8 tile with share k of its pixels filled; used for masks and patterned grounds */
function tile(k, color = '#000') { const id = k.toFixed(3) + color; if (cache.has(id)) return cache.get(id); const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.fillStyle = color; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) if (bay(i, j) < k) x.fillRect(i, j, 1, 1); const u = `url(${c.toDataURL()})`; cache.set(id, u); return u; }
/* a gradient that thins out pixel by pixel, 1 image pixel per dither cell */
function strip(cols, rows, f, color) { const c = document.createElement('canvas'); c.width = cols; c.height = rows; const x = c.getContext('2d'); x.fillStyle = color; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (bay(i, j) < f(i / cols, j / rows)) x.fillRect(i, j, 1, 1); return `url(${c.toDataURL()})`; }

const fit = c => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio || 1, 2); c.width = Math.max(1, w * d); c.height = Math.max(1, h * d); const x = c.getContext('2d', { willReadFrequently: true }); x.setTransform(d, 0, 0, d, 0, 0); return [x, w, h]; };

/* draw any picture or canvas in one of the dither styles */
function cropRect(sw, sh, a, c) { let bw = sw, bh = sw / a; if (bh > sh) { bh = sh; bw = sh * a; } const z = Math.max(1, c.z || 1), w = bw / z, h = bh / z; return [U.clamp(c.x * sw - w / 2, 0, sw - w), U.clamp(c.y * sh - h / 2, 0, sh - h), w, h]; }
function dither(cv, src, o) {
  const [x, w, h] = fit(cv), sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height; if (!sw || w < 4 || h < 4) return;
  const cover = o.contain ? Math.min(w / sw, h / sh) : Math.max(w / sw, h / sh), dw = sw * cover, dh = sh * cover, dx = (w - dw) / 2, dy = (h - dh) * (o.fy ?? .5);
  const A = o.adj || {}, cb = (r, g2, b) => { const t = A.t || 0, tn = A.n || 0; r *= 1 + .28 * t; b *= 1 - .28 * t; g2 *= 1 - .22 * tn; r *= 1 + .08 * tn; b *= 1 + .08 * tn; const y = .3 * r + .59 * g2 + .11 * b, sa = A.s ?? 1; return [y + (r - y) * sa, y + (g2 - y) * sa, y + (b - y) * sa]; };
  const tone = v => { v = U.clamp(v + (A.b || 0), 0, 1) ** (1 / (A.g || 1)); return A.inv ? 1 - v : v; };
  const S = o.crop ? cropRect(sw, sh, w / h, o.crop) : null; if (o.mode === 'photo') { x.save(); S ? x.drawImage(src, ...S, 0, 0, w, h) : x.drawImage(src, dx, dy, dw, dh); x.restore(); const cv2 = x.canvas, id = x.getImageData(0, 0, cv2.width, cv2.height), D = id.data, c = (o.contrast ?? 1.25) / 1.14, mono = o.color !== 'orig';
    for (let i = 0; i < D.length; i += 4) { if (!D[i + 3]) continue; let [r, g2, b] = cb(D[i] / 255, D[i + 1] / 255, D[i + 2] / 255); const y = .3 * r + .59 * g2 + .11 * b, y2 = tone(U.clamp(.5 + (y - .5) * c, 0, 1)); if (mono) r = g2 = b = y2; else { const k = y2 - (A.inv ? 1 - y : y); r = (A.inv ? 1 - r : r) + k; g2 = (A.inv ? 1 - g2 : g2) + k; b = (A.inv ? 1 - b : b) + k; } D[i] = U.clamp(r, 0, 1) * 255; D[i + 1] = U.clamp(g2, 0, 1) * 255; D[i + 2] = U.clamp(b, 0, 1) * 255; }
    x.putImageData(id, 0, 0); return; }
  const asc = o.mode === 'ascii', cw = asc ? Math.max(4, o.cell * 1.5) : o.cell, ch = asc ? cw * 1.6 : o.cell, n = Math.ceil(w / cw), m = Math.ceil(h / ch);
  const t = document.createElement('canvas'); t.width = n; t.height = m; const g = t.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; S ? g.drawImage(src, ...S, 0, 0, w / cw, h / ch) : g.drawImage(src, dx / cw, dy / ch, dw / cw, dh / ch);
  const d = g.getImageData(0, 0, n, m).data, L = new Float32Array(n * m); let lo = 1, hi = 0;
  const C = !o.alpha && o.color === 'orig' ? new Array(n * m) : null; for (let i = 0; i < L.length; i++) { const a = d[i * 4 + 3] / 255, [r0, g0, b0] = o.alpha ? [0, 0, 0] : cb(d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255), v = U.clamp(.3 * r0 + .59 * g0 + .11 * b0, 0, 1); if (C) { const lift = lum(o.ink) > lum(o.bg) ? .85 / Math.max(.08, r0, g0, b0) : 1, cl = q => U.clamp(q * lift, 0, 1) * 255 | 0; C[i] = `rgb(${cl(r0)},${cl(g0)},${cl(b0)})`; } L[i] = o.alpha ? a : v; if (a > .5) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
  /* photos: even out big areas of light and shade first, so faces survive one-bit dithering */
  let M = null; if (!o.alpha && A.auto === false) M = new Float32Array(n * m).fill(.5); else if (!o.alpha) { const I = new Float64Array((n + 1) * (m + 1)), r = Math.max(2, n / 7 | 0), rv = Math.max(2, r * cw / ch | 0); for (let i = 0; i < L.length; i++) L[i] = U.clamp((L[i] - lo) / (hi - lo || 1), 0, 1) ** .7; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) I[(j + 1) * (n + 1) + i + 1] = L[j * n + i] + I[j * (n + 1) + i + 1] + I[(j + 1) * (n + 1) + i] - I[j * (n + 1) + i]; M = new Float32Array(n * m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = Math.max(0, i - r), z = Math.min(n, i + r + 1), y0 = Math.max(0, j - rv), y1 = Math.min(m, j + rv + 1); M[j * n + i] = (I[y1 * (n + 1) + z] - I[y0 * (n + 1) + z] - I[y1 * (n + 1) + a] + I[y0 * (n + 1) + a]) / ((z - a) * (y1 - y0)); } }
  const flip = !o.alpha && lum(o.ink) < lum(o.bg), tn = Math.max(1, o.tones || 1);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * n + i; let v = o.alpha ? L[k] * (o.shade ? o.shade(i / n, j / m) : 1) : U.clamp(.46 + (L[k] - M[k]) * 1.25 * o.contrast + (M[k] - .5) * .5 * o.contrast, 0, 1); if (!o.alpha) v = tone(v); if (flip) v = 1 - v;
    if (o.fade) { const r = Math.hypot((i / n - .5) * 2, (j / m - .46) * 2), e = 1 - o.fade; v *= 1 - U.clamp((r - e * 1.05) / (.55 * o.fade + .08), 0, 1) * (.86 + .14 * hash(i, j)); } L[k] = v; }
  const ink0 = q => o.color === 'accent' ? o.ac : o.color === 'duo' ? (q < .5 ? o.ac : o.ink) : o.ink; let K0 = 0; const ink = q => C ? C[K0] : ink0(q);
  const put = (i, j, q) => { if (q <= .01) return; x.globalAlpha = q; K0 = j * n + i; x.fillStyle = ink(L[K0]); const s = o.gap ? cw * (1 - o.gap) : cw + .4; x.fillRect(i * cw, j * ch, s, s); };
  if (asc) { const R = RAMPS[o.chars] || RAMPS.ascii; x.font = `600 ${ch + .5}px "Plex Mono",monospace`; x.textBaseline = 'top'; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = L[j * n + i], c = R[Math.min(R.length - 1, v * R.length | 0)]; if (c !== ' ') { K0 = j * n + i; x.fillStyle = ink(v); x.fillText(c, i * cw, j * ch); } } return; }
  if (o.mode === 'halftone') { for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = L[j * n + i], r = cw * .68 * Math.sqrt(v); if (r < .35) continue; K0 = j * n + i; x.fillStyle = ink(v); x.beginPath(); x.arc((i + .5) * cw, (j + .5) * ch, r, 0, 7); x.fill(); } return; }
  if (o.mode === 'lines') { for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = L[j * n + i], t2 = ch * v; if (t2 < .25) continue; K0 = j * n + i; x.fillStyle = ink(v); x.fillRect(i * cw, (j + .5) * ch - t2 / 2, cw + .4, t2); } return; }
  if (o.mode === 'floyd' || o.mode === 'atkinson') { const E = L.slice(), K = o.mode === 'floyd' ? [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]] : [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]];
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * n + i, q = U.clamp(Math.round(E[k] * tn) / tn, 0, 1), e = E[k] - q; for (const [a, b, f] of K) if (i + a >= 0 && i + a < n && j + b < m) E[(j + b) * n + i + a] += e * f; put(i, j, q); } x.globalAlpha = 1; return; }
  const N = o.mode === 'bayer2' ? 2 : o.mode === 'bayer4' ? 4 : 8;
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) put(i, j, Math.min(1, Math.floor(L[j * n + i] * tn + (o.mode === 'noise' ? hash(i, j) : bay(i, j, N))) / tn)); x.globalAlpha = 1;
}

/* ---------- animated background: a scene in light, then a dither on top ---------- */
const Sky = (() => {
  const S = { m: [-9e3, -9e3], g: 0, want: 0, stars: [], p: 0 }; let cv, gl, l, t0 = 0, dirty = true, ok = false, boardTex = '', tm = 0;
  const SCN = { none: 0, planet: 1, horizon: 2, nebula: 3, hole: 4, dunes: 5, circuit: 6, stars: 7 }, MD = { halftone: 0, bayer8: 1, bayer4: 2, bayer2: 3, noise: 4, lines: 5, hatch: 6, ascii: 7, smooth: 8 };
  const fs = `precision highp float;uniform vec2 R,M;uniform float T,C,md,tones,gap,sc,bright,contr,neb,stars,glow,dim,acc,ba,soft;uniform vec3 P,ink,bg,ac;uniform vec3 Q[12];uniform sampler2D A,B;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
  float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}float b4(vec2 a){return b2(.5*a)*.25+b2(a);}float b8(vec2 a){return b4(.5*a)*.25+b2(a);}
  void main(){vec2 px=gl_FragCoord.xy,c=floor(px/C),cc=(c+.5)*C,f=px/C-c;float mn=min(R.x,R.y);vec2 u=(cc-.5*R)/mn,p=u-P.xy;float L=0.,t=0.,cov=0.;
  vec2 q=u*1.5+vec2(T*.012,-T*.006);float w=fb(q+vec2(1.7,9.2)),v=fb(q*1.25+2.6*w+3.);
  if(sc>.5&&sc<6.5){float nb=smoothstep(.47,.86,v)*.62*neb*mix(.3,1.,smoothstep(.04,.42,cc.y/R.y));L=nb*.75;t=1.-smoothstep(.42,.7,nb);}
  if(sc>.5&&sc<1.5){float pr=length(p)/P.z;if(pr<1.){cov=1.;vec3 N=vec3(p/P.z,sqrt(1.-pr*pr));float li=max(0.,dot(N,normalize(vec3(-.62,.58,.42))));vec2 s=vec2(atan(N.x,N.z)+T*.03,N.y);float b=fb(vec2(s.x*1.2,s.y*5.2)+fb(s*3.)*.7);L=.02+li*(.42+.95*b)*.9;L*=smoothstep(1.,.985,pr);t=smoothstep(.44,.6,b);}}
  else if(sc<2.5&&sc>1.5){vec2 k=u-vec2(P.x,P.y-P.z*2.);float rr=P.z*2.3,d=length(k)/rr,sd=1.-smoothstep(.2,.62,abs(k.x)/rr);float cl=fb(vec2(atan(k.x,k.y)*3.2+T*.02,d*7.)+fb(k*3.)*.8);
   if(d<1.){cov=1.;float li=smoothstep(.62,1.,d);L=li*(.1+.95*smoothstep(.3,.75,cl))*.62+exp((d-1.)*46.)*.6;L*=sd;}else{L=max(L*.6,exp(-(d-1.)*16.)*.62*sd);}t=smoothstep(.52,.68,cl);}
  else if(sc>3.5&&sc<4.5){vec2 k=p/P.z;float a=.32;k=mat2(cos(a),-sin(a),sin(a),cos(a))*k;float r=length(k);vec2 e=vec2(k.x,k.y*4.2);float er=length(e),an=atan(e.y,e.x);float a2=an<0.?an+6.2832:an,st=mix(fb(vec2(er*5.-T*.05,a2*1.6+er*1.5-T*.12)),fb(vec2(er*5.-T*.05,an*1.6+er*1.5-T*.12)),.5+.5*cos(an));
   float dens=smoothstep(.62,.8,er)*(1.-smoothstep(1.1,2.1,er))*(.35+1.1*st)*(1.-.45*k.x),far=smoothstep(-.08,.08,k.y);
   float ring=exp(-abs(r-.62)*26.)*.9+exp(-abs(r-.72)*7.)*.35*(.4+st),sh=1.-smoothstep(.55,.6,r);
   /* back to front: far half of the disk, the hole, the photon ring, then the near half of the disk over everything */
   float bg=max(L*(1.-sh),dens*(1.-far*(1.-smoothstep(.57,.63,r)))*.85),fr=dens*(1.-far);
   L=mix(max(bg,ring*smoothstep(.54,.6,r)),max(bg,fr*.85),smoothstep(.05,.45,fr));if(r<.95)cov=1.;t=smoothstep(1.,1.7,er);}
  else if(sc>4.5&&sc<5.5){for(int i=0;i<5;i++){float z=float(i),y=P.y+.22-z*.15*(.6+P.z)+(fb(vec2(u.x*(1.1+z*.22)+z*7.3+T*.014*(1.+z),z*3.1))-.5)*(.34+.06*z);if(u.y<y){cov=1.;float dp=(y-u.y);L=exp(-dp*(9.-z))*(.42+.12*z)+.03;t=step(3.5,z);}}}
  else if(sc>5.5&&sc<6.5){vec2 k=(u-vec2(P.x,P.y)*.6)/(P.z*2.6);k.x/=ba;vec2 s=k+.5;float b=0.;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.)b=texture2D(B,vec2(s.x,1.-s.y)).r;float pu=pow(.5+.5*sin(length(p)*9.-T*1.1),6.);L=max(L*.5,b*(.2+.75*pu));if(b>.2)t=pu;}
  float mg=length(cc-M)/mn;L+=glow*.5*smoothstep(.34,0.,mg)*(.3+v)*step(.5,sc);
  L=pow(clamp(L,0.,1.),contr)*bright*dim;L=clamp(L,0.,1.);
  float th=md<1.5?b8(c):md<2.5?b4(c)+.03:md<3.5?b2(c)+.125:md<4.5?h(c+3.):b8(c);if(md<.5)th=b8(c)*.998+.001;
  float o=0.;
  if(md<.5){float r=sqrt(L)*.66;o=(1.-smoothstep(r-.07,r+.05,length(f-.5)))*step(.0015,L);}
  else if(md<4.5){float g=step(gap*.5,f.x)*step(gap*.5,f.y)*step(f.x,1.-gap*.5)*step(f.y,1.-gap*.5);o=min(1.,floor(L*tones+th)/tones)*g;}
  else if(md<5.5){o=1.-smoothstep(L*.5-.06,L*.5+.06,abs(f.y-.5));o*=step(.02,L);}
  else if(md<6.5){float a=mod(px.x+px.y,C*1.5)/C,b=mod(px.x-px.y,C*1.5)/C;o=step(.12,L)*step(a,.3)*.8;o=max(o,step(.38,L)*step(b,.3));o=max(o,step(.66,L));}
  else if(md<7.5){float i=floor(min(L,.999)*10.);o=texture2D(A,vec2((i+f.x)/10.,1.-f.y)).r;}
  else o=L;
  float ti=acc<=0.?0.:step(th,clamp(t*acc*1.15,0.,1.));if(md>7.5)ti=t*acc;
  vec3 col=mix(ink,ac,ti);
  o*=mix(1.,.16+.84*smoothstep(0.,.75,L),soft);if(cov<.5){float s=hs(c+7.);if(s>1.-.0075*stars){float tw=.55+.45*sin(T*1.3+s*9000.);float so=md<.5?step(length(f-.5),.34):1.;if(o<.3){o=tw*so*max(dim,.25);col=ink;}}}
  for(int i=0;i<12;i++){if(Q[i].z<=0.)continue;vec2 k=abs(c-floor(Q[i].xy/C));float s=(k.x<.5||k.y<.5)?1.-(k.x+k.y)/(1.+7.*Q[i].z*clamp(5./C,.25,1.)):0.;if(s>0.){o=max(o,s);col=ink;}}
  gl_FragColor=vec4(mix(bg,col,clamp(o,0.,1.)),1.);}`;
  function tex(unit, c) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]); }
  function init(c) { cv = c; gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false }); if (!gl) return false;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false; gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    l = Object.fromEntries(['R', 'M', 'T', 'C', 'md', 'tones', 'gap', 'sc', 'bright', 'contr', 'neb', 'stars', 'glow', 'dim', 'acc', 'ba', 'soft', 'P', 'ink', 'bg', 'ac', 'Q', 'A', 'B'].map(n => [n, gl.getUniformLocation(p, n)])); gl.uniform1i(l.A, 0); gl.uniform1i(l.B, 1); glyphs(); return ok = true; }
  function glyphs() { const c = document.createElement('canvas'); c.width = 640; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 640, 64); x.fillStyle = '#fff'; x.font = '600 62px "Plex Mono",monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...' .:-=+*#%@'].forEach((g, i) => x.fillText(g, i * 64 + 32, 34)); tex(0, c); }
  function board(name) { const b = BOARDS[name]; if (boardTex !== name) { boardTex = name; const c = document.createElement('canvas'); c.height = 1024; c.width = 1024; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); x.scale(1024 / b.w, 1024 / b.h); x.strokeStyle = x.fillStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; for (const t of b.t) { x.lineWidth = Math.max(t[0], 7); x.beginPath(); x.moveTo(t[1], t[2]); for (let i = 3; i < t.length; i += 2) x.lineTo(t[i], t[i + 1]); x.stroke(); } b.p.forEach(p => U.pad(x, p)); tex(1, c); } gl.uniform1f(l.ba, b.w / b.h); }
  function frame(now) { requestAnimationFrame(frame); if (!ok || document.hidden || cv.hidden) return; const s = state, rm = U.reduce() || s.bgSpeed === 0, dt = Math.min(50, now - t0); t0 = now; if (!rm) tm += dt / 1000 * s.bgSpeed; S.g += (S.want * s.bgGlow - S.g) * .08;
    if (rm && !dirty && Math.abs(S.want * s.bgGlow - S.g) < .01) return; dirty = false;
    const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
    const c3 = (k, v) => gl.uniform3fv(l[k], rgb(v).map(x => x / 255)), f1 = (k, v) => gl.uniform1f(l[k], v), e = s.bgRecede ? S.p * S.p * (3 - 2 * S.p) : 0, small = cv.clientWidth < 760, lp = (a, b) => a + (b - a) * e;
    gl.uniform2f(l.R, w, h); gl.uniform2f(l.M, S.m[0] * dpr, h - S.m[1] * dpr); f1('T', tm + 20); f1('C', Math.max(1, Math.round(s.bgCell * dpr))); f1('md', MD[s.bgDither]); f1('tones', s.bgTones); f1('gap', s.bgGap); f1('sc', SCN[s.bgScene]); f1('bright', s.bgBright); f1('contr', s.bgContrast); f1('neb', s.bgNebula); f1('stars', s.bgStars); f1('glow', S.g); f1('dim', 1 + (s.bgRest - 1) * Math.min(1, S.p * 1.3)); f1('acc', s.bgAccent); f1('soft', s.bgSoft); c3('ink', s.ink); c3('bg', s.bg); c3('ac', s.accent);
    const k = small ? .55 : 1, hz = s.bgScene === 'horizon'; gl.uniform3f(l.P, s.bgX * k + (hz ? 0 : .22 * e), hz ? lp(s.bgY, s.bgY - .25) : lp(s.bgY, s.bgY + .2), s.bgSize * (small && !hz ? .8 : 1) * (hz ? 1 : lp(1, .35)));
    if (s.bgScene === 'circuit') board(s.bgBoard);
    const q = new Float32Array(36); S.stars.forEach((a, i) => { q[i * 3] = a.x * dpr; q[i * 3 + 1] = h - a.y * dpr; q[i * 3 + 2] = U.clamp((now - a.t) / 350, .05, 1); }); gl.uniform3fv(l.Q, q); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  return { S, init, glyphs, start: () => requestAnimationFrame(frame), poke: () => dirty = true, star(x, y) { S.stars.push({ x, y, t: performance.now() }); if (S.stars.length > 12) S.stars.shift(); dirty = true; } };
})();
