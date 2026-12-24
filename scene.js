/* One cloud of points plays every part: portrait, screen, API, database, projects, and the portrait again.
   Plain WebGL2, no library. Shapes are drawn on small canvases or computed, then sampled into points. */
window.startScene = async () => {
const cv = document.getElementById('gl'), root = document.documentElement;
const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
if (!gl) return root.classList.add('flat');
const small = innerWidth < 861, N = small ? 42000 : 78000, TAU = Math.PI * 2, GAP = 1.3, rnd = Math.random;

/* ---------- shapes: x, y, z, light ---------- */
const make = f => { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const p = f(i, i / N); a[i * 4] = p[0]; a[i * 4 + 1] = p[1]; a[i * 4 + 2] = p[2]; a[i * 4 + 3] = p[3]; } return a; };
const draw = (w, h, fn) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 3; x.lineJoin = x.lineCap = 'round'; fn(x);
  const d = x.getImageData(0, 0, w, h).data, on = []; for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 90) on.push(i);
  return k => { const i = on[k === undefined ? rnd() * on.length | 0 : k % on.length]; return [(i % w + rnd() - w / 2) / 200, (h / 2 - (i / w | 0) - rnd()) / 200, d[i * 4] / 255 * d[i * 4 + 3] / 255]; };
};
const box = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
const ui = draw(620, 420, x => {
  box(x, 6, 6, 608, 408, 18); x.stroke(); x.fillRect(6, 56, 608, 3); [34, 58, 82].forEach(a => { x.beginPath(); x.arc(a, 32, 7, 0, TAU); x.fill(); });
  x.font = '700 40px Archivo'; x.fillText('Your booking', 40, 122); x.font = '500 25px Archivo';
  [['Service', 'Home cleaning'], ['Date', 'Saturday, 10:00'], ['Number', '1042']].forEach(([a, b], i) => { const y = 176 + i * 52; x.fillStyle = '#999'; x.fillText(a, 40, y); x.fillStyle = '#fff'; x.textAlign = 'right'; x.fillText(b, 580, y); x.textAlign = 'left'; x.fillStyle = '#666'; x.fillRect(40, y + 17, 540, 2); x.fillStyle = '#fff'; });
  box(x, 40, 322, 250, 62, 10); x.fill(); x.globalCompositeOperation = 'destination-out'; x.font = '700 29px Archivo'; x.fillText('Confirmed', 72, 363);
});
const json = draw(620, 420, x => { x.font = '600 31px ui-monospace,Consolas,monospace'; ['GET /bookings/1042', '200 OK', '{', '  "id": 1042,', '  "service": "Home cleaning",', '  "status": "confirmed"', '}'].forEach((t, i) => { x.fillStyle = i < 2 ? '#999' : '#fff'; x.fillText(t, 30, 52 + i * 54); }); });
const table = draw(620, 420, x => { box(x, 6, 6, 608, 408, 6); x.stroke(); for (let i = 1; i < 6; i++) x.fillRect(6, 6 + i * 68, 608, 2); [150, 420].forEach(a => x.fillRect(a, 6, 2, 408)); x.font = '600 28px ui-monospace,Consolas,monospace'; ['id', '1040', '1041', '1042', '1043', '1044'].forEach((t, i) => { x.fillText(t, 34, 50 + i * 68); x.fillText(i ? ['Plumbing', 'Painting', 'Home cleaning', 'Repairs', 'Carpentry'][i - 1].slice(0, 13) : 'service', 172, 50 + i * 68); x.fillText(i ? i === 3 ? 'pending' : 'confirmed' : 'status', 440, 50 + i * 68); }); });
const dash = draw(460, 440, x => { /* 2017 sales dashboard: KPI cards, profit by sub-category, Tables below zero */
  x.lineWidth = 6; box(x, 6, 6, 448, 428, 26); x.stroke(); x.font = '700 28px Archivo'; x.fillText('Sales 2017', 34, 58);
  [['$733K', 'Sales'], ['$93K', 'Profit'], ['1,687', 'Orders']].forEach(([v, l], i) => { const c = 34 + i * 134; x.lineWidth = 3; box(x, c, 82, 122, 78, 12); x.stroke(); x.font = '700 27px Archivo'; x.fillText(v, c + 16, 124); x.fillStyle = '#888'; x.font = '500 17px Archivo'; x.fillText(l, c + 16, 148); x.fillStyle = '#fff'; });
  x.fillRect(34, 350, 392, 3);
  [25.0, 15.7, 12.8, 12.0, 7.6, -8.1].forEach((v, i) => { const h = Math.abs(v) * 6; x.fillStyle = v < 0 ? '#888' : '#fff'; box(x, 44 + i * 66, v < 0 ? 353 : 350 - h, 44, h, 6); x.fill(); });
});
const lockBody = draw(420, 300, x => { box(x, 4, 4, 412, 292, 34); x.fill(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(210, 126, 34, 0, TAU); x.fill(); x.fillRect(196, 140, 28, 80); });
const flame = draw(400, 560, x => { x.beginPath(); x.moveTo(205, 8); x.bezierCurveTo(245, 130, 390, 210, 390, 370); x.bezierCurveTo(390, 490, 300, 552, 200, 552); x.bezierCurveTo(100, 552, 10, 490, 10, 374); x.bezierCurveTo(10, 280, 60, 240, 84, 176); x.bezierCurveTo(104, 220, 122, 232, 148, 246); x.bezierCurveTo(162, 160, 150, 90, 205, 8); x.fill(); });

const img = new Image(); img.src = document.querySelector('.still').getAttribute('src');
let face, faceGap;
try {
  await img.decode();
  let w = 420, h, d, px;
  for (;;) { /* the largest grid whose every pixel can have its own point */
    h = Math.round(w * 525 / 560); const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h);
    d = x.getImageData(0, 0, w, h).data; px = []; for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 130) px.push(i);
    if (px.length < N * .97) break; w -= 6;
  }
  for (let i = px.length - 1; i > 0; i--) { const k = rnd() * (i + 1) | 0; [px[i], px[k]] = [px[k], px[i]]; }
  const S = 3.2 / h; faceGap = S;
  face = make(i => {
    const extra = i >= px.length, q = px[i % px.length], u = q % w, v = q / w | 0, l = (d[q * 4] * .3 + d[q * 4 + 1] * .59 + d[q * 4 + 2] * .11) / 255;
    if (extra) return [(rnd() - .5) * 9, (rnd() - .5) * 5, -2 - rnd() * 3, .1 + rnd() * .22];
    const X = u / w, Y = v / h, dome = Math.exp(-(((X - .43) / .2) ** 2 + ((Y - .36) / .3) ** 2)) * .55, side = 1 - Math.max(0, .34 - X) * 1.1;
    const ju = (rnd() - .5) * .5, jv = (rnd() - .5) * .5; return [(u + ju - w / 2) * S, (h / 2 - v + jv) * S, dome + l * .16, Math.min(1, Math.pow(l, 1.25) * 1.38 * side) + .02];
  });
} catch { return root.classList.add('flat'); }

const shapes = [
  face,
  make(() => { const p = ui(); const back = rnd() < .1; return [p[0], p[1], back ? -rnd() * .5 : 0, (.25 + p[2] * .75) * (back ? .3 : 1)]; }),
  make((i, t) => { if (t < .72) { const p = json(); return [p[0], p[1], 0, .25 + p[2] * .75]; } const k = 1 + (rnd() * 5 | 0), p = json(); return [p[0], p[1], -k * .42, p[2] * .26 / k + .03]; }),
  make((i, t) => { /* database: three drums */ const k = i % 3, y0 = (1 - k) * .94, a = rnd() * TAU, R = 1.12; if (t < .3) { const r = R * Math.sqrt(rnd()); return [Math.cos(a) * r, y0 + .33, Math.sin(a) * r, .16 + .3 * (r / R) ** 6]; } if (t < .55) { const s = rnd() < .5 ? .33 : -.33; return [Math.cos(a) * R, y0 + s, Math.sin(a) * R, 1]; } const row = (rnd() * 7 | 0) / 7; return [Math.cos(a) * R, y0 - .33 + row * .66, Math.sin(a) * R, .3 + .25 * rnd()]; }),
  make(i => { /* the three layers, one above another */ const k = i % 3, p = [ui, json, table][k](); return [p[0] * .85, (1 - k) * GAP, -p[1] * .85, .2 + p[2] * .8]; }),
  make((i, t) => { /* two agents and what passes between them */ const s = i % 2 ? 1 : -1; if (t < .7) { const u = rnd() * 2 - 1, a = rnd() * TAU, q = s > 0 ? Math.round(u * 13) / 13 : u, r = .72, m = Math.sqrt(Math.max(0, 1 - q * q)); return [s * 1.1 + Math.cos(a) * m * r, q * r, Math.sin(a) * m * r, s > 0 ? .75 : .2 + .6 * rnd()]; } const u = rnd(), n = (rnd() * 9 | 0) - 4, b = Math.sin(u * Math.PI); return [-1.1 + 2.2 * u, n * .2 * b + n * .04, Math.cos(n * 1.7) * .4 * b, .25 + .6 * rnd()]; }),
  make((i, t) => { const p = dash(); return [p[0], p[1], t < .75 ? .06 : -.1 * rnd(), (.2 + p[2] * .8) * (t < .75 ? 1 : .35)]; }),
  make((i, t) => { /* padlock */ if (t < .34) { const a = rnd() * Math.PI, b = rnd() * TAU, r = .15, R = .62, leg = rnd() < .35; if (leg) { const s = rnd() < .5 ? -1 : 1; return [s * R + Math.cos(b) * r, .3 + rnd() * .5, Math.sin(b) * r, .4 + .5 * Math.max(0, Math.cos(b - .8))]; } return [Math.cos(a) * (R + r * Math.cos(b)), .8 + Math.sin(a) * (R + r * Math.cos(b)), Math.sin(b) * r, .4 + .5 * Math.max(0, Math.cos(b - .8))]; } const p = lockBody(), e = rnd(), f = e < .55 ? .26 : e < .75 ? -.26 : rnd() * .52 - .26; if (e >= .75) { const q = rnd() * 4 | 0, u = rnd() * 2 - 1; return q < 2 ? [(q ? 1 : -1) * 1.03, -.45 + u * .66, f, .8] : [u * .97, -.45 + (q === 2 ? .73 : -.73), f, .8]; } return [p[0], p[1] - .45, f, e < .55 ? .28 + .4 * rnd() : .1]; }),
  make(() => { const p = flame(), y = (p[1] + 1.4) / 2.8, r = Math.max(0, 1 - Math.abs(p[0]) / .98), z = (rnd() * 2 - 1) * .75 * Math.sqrt(r) * (1 - y * .7); return [p[0], p[1], z, Math.min(1, .16 + r * (1 - y) * 1.3 + rnd() * .2)]; }),
  make(() => { const z = -5 + rnd() * 8; return [(rnd() - .5) * 13, -1.25, z, .22 + .5 * rnd()]; })
];
shapes.push(shapes[0]);

/* where each scene sits: x and y in half-screens, size, turn, tilt, brightness, red, wave, flame, spin */
const S = (x, y, k, yaw, pitch, a, red = 0, wave = 0, fire = 0, spin = 0) => ({ x, y, k, yaw, pitch, a, red, wave, fire, spin });
const wide = [S(.0, -.12, 1.16, 0, 0, 1), S(.4, .02, .98, -.42, .05, .8), S(.4, 0, .98, -.55, .06, .85), S(.42, 0, .98, .3, .42, .75), S(.44, -.02, .8, -.5, .4, .85), S(.5, 0, .74, .3, .12, .8, 0, 0, 0, .12), S(-.42, 0, 1.0, .5, .05, .8), S(.42, -.02, .98, -.5, .1, .8), S(-.42, -.02, .98, 0, 0, .8, 1, 0, 1), S(0, -.22, 1, 0, .1, .24, 0, 1), S(.44, -.16, 1.12, -.12, 0, .8)];
const tall = [S(0, -.04, .76, 0, 0, 1), S(0, .4, .5, -.25, .05, .85), S(0, .4, .5, -.3, .06, .9), S(0, .42, .56, .3, .42, .8), S(0, .36, .43, -.5, .42, .9), S(0, .5, .42, .3, .12, .8, 0, 0, 0, .12), S(0, .5, .46, .4, .05, .8), S(0, .5, .46, -.5, .1, .8), S(0, .5, .46, 0, 0, .8, 1, 0, 1), S(0, -.2, .8, 0, .1, .22, 0, 1), S(0, .62, .4, 0, 0, .95)];
/* the one red point, in each shape's own space */
const red = [[-.02, -.8, .35], [-.06, -.72, .03], [.72, -.5, .03], [.6, 0, .95], [.81, -1.3, .15], [0, .02, .1], [.83, -.79, .1], [0, -.33, .3], [0, -.75, .5], [1.2, -.75, .4], [0, -4, 0]];

/* ---------- WebGL ---------- */
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
const pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, `#version 300 es
layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec3 r;
uniform float m,T,asp,px,intro,burst;uniform vec4 wf;uniform vec2 rot,mouse,jit;uniform vec3 look;
out float L;out float H;
void main(){
  float d=r.x*.42,t=smoothstep(d,d+.58,m),s=sin(t*3.14159);
  vec4 A=a,B=b;
  A.y+=wf.x*(sin(A.x*1.3+T*.7)*.16+sin(A.z*1.7+T*.9+A.x*.6)*.2);B.y+=wf.y*(sin(B.x*1.3+T*.7)*.16+sin(B.z*1.7+T*.9+B.x*.6)*.2);
  float fa=(A.y+1.4)*.36,fb=(B.y+1.4)*.36;
  A.x+=wf.z*sin(A.y*3.2-T*3.4+A.z*2.)*.16*fa*fa*2.;B.x+=wf.w*sin(B.y*3.2-T*3.4+B.z*2.)*.16*fb*fb*2.;
  vec3 p=mix(A.xyz,B.xyz,t);
  vec3 q=p*1.4+r*2.;
  vec3 flow=vec3(sin(q.y*2.1+T*.3)+cos(q.z*1.7),sin(q.z*1.9+q.x)-.35,cos(q.x*2.3+T*.2)+sin(q.y*1.5));
  p+=flow*s*burst*(.25+r.y);
  float th=s*(r.z-.5)*2.2;p.xz=mat2(cos(th),-sin(th),sin(th),cos(th))*p.xz;
  float o=1.-smoothstep(r.x*.5,r.x*.5+.5,intro);p+=(normalize(r-.5)*(2.5+r.y*4.)+flow*.5)*o*o;
  p+=sin(T*vec3(.7,.9,.8)+r*40.)*mix(jit.x,jit.y,t);
  float cy=cos(rot.x),sy=sin(rot.x),cx=cos(rot.y),sx=sin(rot.y);
  p.xz=mat2(cy,-sy,sy,cy)*p.xz;p.yz=mat2(cx,sx,-sx,cx)*p.yz;p*=look.z;
  float w=max(.2,4.6-p.z);vec2 n=vec2(p.x*2.5/asp,p.y*2.5)/w+look.xy;
  vec2 dm=(n-mouse)*vec2(asp,1.);float g=exp(-dot(dm,dm)*26.);n+=normalize(dm+1e-4)/vec2(asp,1.)*g*.045*(.3+r.y);
  gl_Position=vec4(n,0,1);
  L=mix(A.w,B.w,t)*(1.+s*.35)*(1.-o*.6);H=clamp(1.-p.y*.4,0.,1.);
  gl_PointSize=max(1.4,px*look.z*(.72+.55*mix(A.w,B.w,t)+s*.5)*4.6/w);
}`));
gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision mediump float;in float L;in float H;uniform float al,hot;out vec4 c;
void main(){float d=length(gl_PointCoord-.5);float k=smoothstep(.52,.28,d);vec3 base=mix(vec3(.93,.95,1.),mix(vec3(1.,.62,.3),vec3(1.,.17,.09),H*.0+(1.-L)),hot);c=vec4(base*L*al*k,1.);}`));
gl.linkProgram(pr); gl.useProgram(pr);
const U = {}; ['m', 'T', 'asp', 'px', 'intro', 'burst', 'wf', 'rot', 'mouse', 'look', 'al', 'hot', 'jit'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
const buf = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
const vb = shapes.slice(0, 10).map(buf); vb.push(vb[0]);
const rb = buf(Float32Array.from({ length: N * 3 }, rnd));
[0, 1, 2].forEach(i => gl.enableVertexAttribArray(i)); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);
let bf = -1, bt = -1;
const bind = (f, t) => { if (f !== bf) { gl.bindBuffer(gl.ARRAY_BUFFER, vb[f]); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); bf = f; } if (t !== bt) { gl.bindBuffer(gl.ARRAY_BUFFER, vb[t]); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); bt = t; } };
gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(.0314, .0275, .0314, 1);
let q = Math.min(devicePixelRatio || 1, small ? 2 : 1.75), W, H;
const size = () => { W = innerWidth; H = cv.clientHeight || innerHeight; cv.width = W * q; cv.height = H * q; gl.viewport(0, 0, cv.width, cv.height); };

/* ---------- scroll position to stage: each stop holds a shape between two scroll offsets ---------- */
let stops = [];
const measure = () => {
  size(); const vh = innerHeight, y = e => e.getBoundingClientRect().top + scrollY, $ = s => document.querySelector(s), dive = $('.dive'), D = y(dive), R = dive.offsetHeight - vh;
  stops = [[0, 0, vh * .12]];
  [1, 2, 3, 4].forEach(i => stops.push([i, D + R * [0, .27, .53, .78][i - 1], D + R * [.13, .39, .65, 1][i - 1]]));
  stops.push([9, y($('#about')) - vh * .2, y($('#projects')) - vh * .75]);
  document.querySelectorAll('.scene').forEach(s => { const t = y(s); stops.push([+s.dataset.stage, t - vh * .08, t + s.offsetHeight - vh * 1.05]); });
  stops.push([9, y($('#platform')) - vh * .35, y($('#contact')) - vh * .8]);
  stops.push([10, document.documentElement.scrollHeight - vh - Math.min(vh * .3, 200), 1e9]);
};
const at = y => { let i = 0; while (i < stops.length - 1 && y >= stops[i + 1][1]) i++; const s = stops[i], n = stops[i + 1]; return !n || y <= s[2] ? i : i + (y - s[2]) / Math.max(1, n[1] - s[2]); };
measure(); new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure);

/* ---------- frame ---------- */
const ms = { x: 9, y: 9, tx: 9, ty: 9, px: 0, py: 0 };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { ms.tx = e.clientX / W * 2 - 1; ms.ty = 1 - e.clientY / H * 2; } }, { passive: true });
root.addEventListener('pointerleave', () => { ms.tx = ms.ty = 9; });
const dot = document.querySelector('.dot'), wire = document.querySelector('.wire'), mk = [...document.querySelectorAll('.mk')];
const mixf = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
let pos = at(scrollY), jump = null, t0 = performance.now(), last = t0, slow = 0, spin = 0;
root.classList.add('gl');
cv.addEventListener('webglcontextlost', () => { root.classList.remove('gl'); root.classList.add('flat'); });
const project = (p, c, yaw, pitch) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch), x = cy * p[0] + sy * p[2], z0 = -sy * p[0] + cy * p[2], y = cx * p[1] - sx * z0, z = sx * p[1] + cx * z0, w = 4.6 - z * c.k; return [((x * c.k * 2.5 / (W / H) / w + c.x) * .5 + .5) * W, (.5 - (y * c.k * 2.5 / w + c.y) * .5) * H]; };
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000), raw = now - last; last = now; if (document.hidden) return;
  /* step the resolution down on slower machines */
  if (now - t0 > 3500) { slow = slow * .95 + (raw > 24 ? .05 : 0); if (slow > .6 && q > .8) { q *= .8; slow = 0; size(); } }
  const T = (now - t0) / 1000, goal = at(scrollY);
  let f, t, m;
  if (!jump && Math.abs(goal - pos) > 1.7) jump = { f: Math.round(pos), t: Math.round(goal), s: now };
  if (jump) { m = Math.min(1, (now - jump.s) / 1300); f = jump.f; t = jump.t; if (m >= 1) { pos = jump.t; jump = null; } }
  else { pos += (goal - pos) * (1 - Math.exp(-dt * 7)); f = Math.min(stops.length - 1, Math.floor(pos + 1e-4)); t = Math.min(stops.length - 1, f + 1); m = Math.max(0, Math.min(1, pos - f)); }
  const kf = stops[f][0], kt = stops[t][0], set = W < 861 && H > W ? tall : wide, A = set[kf], B = set[kt], e = ease(m), c = {}; for (const k in A) c[k] = mixf(A[k], B[k], e);
  if (set === tall && H < 720) { c.k *= .8; c.y += .13; if (kt === 10) c.a *= 1 - .75 * (kf === 10 ? 1 : e); }
  const near = ms.tx < 5; ms.px += ((near ? ms.tx : 0) - ms.px) * dt * 2.5; ms.py += ((near ? ms.ty : 0) - ms.py) * dt * 2.5;
  if (near && ms.x > 5) { ms.x = ms.tx; ms.y = ms.ty; } ms.x += ((near ? ms.tx : 9) - ms.x) * dt * 9; ms.y += ((near ? ms.ty : 9) - ms.y) * dt * 9;
  spin = Math.sin(T * .35) * c.spin * 4;
  const yaw = c.yaw + ms.px * .2 + Math.sin(T * .4) * .05 + spin, pitch = c.pitch - ms.py * .1 + Math.sin(T * .31) * .02;
  bind(kf, kt);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(U.m, m); gl.uniform1f(U.T, T); gl.uniform1f(U.asp, W / H); gl.uniform1f(U.px, faceGap * 2.5 / 4.6 * H * q * .5 * 1.28); gl.uniform1f(U.intro, Math.min(1, T / 2.6)); gl.uniform1f(U.burst, W < 861 ? .3 : .42);
  gl.uniform2f(U.jit, kf % 10 ? .0045 : .0011, kt % 10 ? .0045 : .0011); gl.uniform4f(U.wf, A.wave, B.wave, A.fire, B.fire); gl.uniform2f(U.rot, yaw, pitch); gl.uniform2f(U.mouse, ms.x, ms.y); gl.uniform3f(U.look, c.x, c.y, c.k); gl.uniform1f(U.al, c.a); gl.uniform1f(U.hot, c.red);
  gl.drawArrays(gl.POINTS, 0, N);
  /* the red point and its labels ride on top */
  const ra = red[kf], rb2 = red[kt], arc = Math.sin(e * Math.PI) * .5, P = project([mixf(ra[0], rb2[0], e) + arc * .6, mixf(ra[1], rb2[1], e) + arc * .4, mixf(ra[2], rb2[2], e) + arc], c, yaw, pitch);
  const seen = Math.min(1, Math.max(0, (T - 2.4) / .8)) * (kf === 9 || kt === 9 ? mixf(kf === 9 ? 0 : 1, kt === 9 ? 0 : 1, e) : 1);
  dot.style.transform = `translate(${P[0].toFixed(1)}px,${P[1].toFixed(1)}px)`; dot.style.opacity = seen * (kf === 10 ? 0 : kt === 10 ? 1 - e : 1); dot.classList.toggle('ok', (kf === 1 || kf === 2) && e < .6 || kt === 1 && e >= .6 || kt === 2 && e > .1);
  const st = (kf === 4 ? 1 - e : 0) + (kt === 4 ? e : 0), only = [1, 2, 3].map(k => (kf === k ? Math.max(0, 1 - e * 3) : 0) + (kt === k ? Math.max(0, e * 3 - 2) : 0));
  const full = Math.max(0, st * 3 - 2), pts = [0, 1, 2].map(k => project([red[4][0], (1 - k) * GAP, red[4][2]], c, yaw, pitch));
  mk.forEach((el, k) => { const o = Math.max(full, only[k]), at2 = full > only[k] ? pts[k] : P; el.style.opacity = o; if (o) el.style.transform = `translate(${Math.min(at2[0] + 20, W - el.offsetWidth - 12).toFixed(1)}px,${(at2[1] - 17 + (W < 861 && !full ? 30 : 0)).toFixed(1)}px)`; });
  wire.style.opacity = full; if (full) { const dx = pts[2][0] - pts[0][0], dy = pts[2][1] - pts[0][1]; wire.style.transform = `translate(${pts[0][0]}px,${pts[0][1]}px) rotate(${Math.atan2(dy, dx)}rad) scaleX(${Math.hypot(dx, dy) * full})`; }
}
requestAnimationFrame(frame);
};
