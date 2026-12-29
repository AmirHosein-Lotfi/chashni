// Every spice is drawn, not photographed: a few thousand grains on a low heap, lit from the upper left.
const SPICES = [
  { id: 'saffron', name: 'Saffron', fa: 'زعفران', note: 'Threads, not powder. Steep ten of them in warm water first.', price: 14, page: '#e4501a', on: '#260b12', shape: 'thread', tones: ['#7a0d0a', '#a3150c', '#c9260f', '#e2511a', '#4f0708'] },
  { id: 'turmeric', name: 'Turmeric', fa: 'زردچوبه', note: 'Fry it for a minute before anything wet goes in.', price: 6, page: '#f3b21c', on: '#2b1120', shape: 'powder', tones: ['#d98a06', '#e89c0c', '#f2ae1a', '#c77704', '#f8c23c'] },
  { id: 'mint', name: 'Dried mint', fa: 'نعناع خشک', note: 'Hot butter, off the heat, over soup.', price: 5, page: '#24452f', on: '#eef3dc', shape: 'leaf', tones: ['#4c6236', '#647a46', '#39502c', '#8a9a5c', '#2b3d22'] },
  { id: 'rose', name: 'Rose petals', fa: 'گل محمدی', note: 'For rice, yoghurt, and showing off.', price: 8, page: '#f0a3ae', on: '#3a0c1f', shape: 'petal', tones: ['#c24b6e', '#d96f8c', '#a5345a', '#eb9bb0', '#7f2445'] },
  { id: 'pepper', name: 'Black pepper', fa: 'فلفل سیاه', note: 'Crack it late. The smell is the point.', price: 6, page: '#26212b', on: '#f3e7d8', shape: 'ball', tones: ['#2a221f', '#3b302a', '#1c1715', '#54453a', '#463830'] },
  { id: 'cumin', name: 'Cumin', fa: 'زیره', note: 'Toast it in a dry pan until the kitchen notices.', price: 5, page: '#cf9f56', on: '#2b1610', shape: 'seed', tones: ['#8a6a34', '#a88445', '#6d5128', '#c3a262', '#54401f'] },
  { id: 'sumac', name: 'Sumac', fa: 'سماق', note: 'Sour and dark red. Good on anything off the grill.', price: 7, page: '#86132f', on: '#fbe6d8', shape: 'flake', tones: ['#7d1029', '#9c1a35', '#5d0a1e', '#b52d48', '#430614'] },
];
const COUNT = { powder: 15000, flake: 9000, seed: 1500, ball: 900, thread: 900, leaf: 1900, petal: 260 };

const random = (a) => () => { // mulberry32: the same heap every time
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shade = (hex, k) => { // k < 1 darker, k > 1 towards white
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${c.map((v) => Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1))).join(' ')})`;
};

function grain(g, shape, x, y, s, a, colour, light) {
  g.fillStyle = g.strokeStyle = shade(colour, light);
  if (shape === 'powder' || shape === 'flake') { g.fillRect(x, y, s * (shape === 'flake' ? 1.9 : 1), s * (shape === 'flake' ? 1.4 : 1)); return; }
  g.save(); g.translate(x, y); g.rotate(a);
  g.shadowColor = 'rgb(0 0 0 / .5)'; g.shadowBlur = s * 1.2; g.shadowOffsetX = s * 0.5; g.shadowOffsetY = s * 0.8;
  g.beginPath();
  if (shape === 'ball') {
    const f = g.createRadialGradient(-s, -s * 1.4, 0, 0, 0, s * 3.4); g.rotate(-a);
    f.addColorStop(0, shade(colour, light + 0.38)); f.addColorStop(0.5, shade(colour, light)); f.addColorStop(1, shade(colour, 0.3)); g.fillStyle = f; g.arc(0, 0, s * 2.9, 0, 7); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = 'rgb(0 0 0 / .35)'; g.lineWidth = s * 0.3; g.beginPath(); g.arc(s * 0.7, s * 0.3, s * 1.6, a, a + 2); g.stroke();
  } else if (shape === 'seed') {
    g.ellipse(0, 0, s * 4.6, s * 1.15, 0, 0, 7); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = 'rgb(255 240 200 / .35)'; g.lineWidth = s * 0.28; g.beginPath(); g.moveTo(-s * 3.8, -s * 0.2); g.lineTo(s * 3.8, -s * 0.2); g.stroke();
  } else if (shape === 'thread') {
    g.lineCap = 'round'; g.lineWidth = s * 0.95; g.moveTo(-s * 9, 0); g.bezierCurveTo(-s * 3, -s * 5 * Math.sin(a * 3), s * 3, s * 5 * Math.cos(a * 5), s * 9, s); g.stroke(); g.lineWidth = s * 1.9; g.beginPath(); g.moveTo(s * 7, s * 0.5); g.lineTo(s * 9.6, s * 1.3); g.stroke();
  } else { // leaf, petal: a curled flake, its lit edge drawn over it
    const w = shape === 'petal' ? 7.5 : 2.6, h = shape === 'petal' ? 5.4 : 1.7;
    g.moveTo(-s * w, 0); g.bezierCurveTo(-s * w * 0.6, -s * h * 1.3, s * w * 0.7, -s * h * 1.1, s * w, s * h * 0.2); g.bezierCurveTo(s * w * 0.5, s * h, -s * w * 0.5, s * h * 1.1, -s * w, 0); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = shade(colour, Math.min(1.5, light + 0.3)); g.lineWidth = s * 0.35; g.beginPath(); g.moveTo(-s * w * 0.8, -s * h * 0.2); g.quadraticCurveTo(0, -s * h * 0.9, s * w * 0.8, 0); g.stroke();
  }
  g.restore();
}

function heap(canvas, spice, size, rim = true) {
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d'), rnd = random(spice.name.length * 7919 + spice.price), c = size / 2, R = c * (rim ? 0.86 : 0.98), unit = size / 260;
  if (rim) { // steel bowl
    const m = g.createConicGradient(-0.8, c, c);
    ['#8b9197', '#dfe2e5', '#777d83', '#c3c8cc', '#f5f6f7', '#fdfdfd', '#a2a8ad', '#8b9197'].forEach((v, i) => m.addColorStop(i / 7, v));
    g.fillStyle = m; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  }
  g.save(); g.beginPath(); g.arc(c, c, R, 0, 7); g.clip();
  g.fillStyle = shade(spice.tones[0], 0.6); g.fillRect(0, 0, size, size);
  const n = COUNT[spice.shape];
  for (let i = 0; i < n; i++) {
    const r = Math.sqrt(1 - i / n * 0.98) * R, a = rnd() * 6.283; // from the rim inwards, so the top of the heap lies on top
    const jitter = (rnd() - 0.5) * R * 0.5, d = Math.min(R, Math.abs(r + jitter)), x = c + Math.cos(a) * d, y = c + Math.sin(a) * d;
    const slope = (d / R) ** 1.5, facing = -(Math.cos(a) * 0.62 + Math.sin(a) * 0.78) * slope; // light from the upper left
    const light = 0.86 + facing * 0.42 + (rnd() - 0.5) * 0.3 - (d / R > 0.86 ? 0.18 : 0);
    grain(g, spice.shape, x, y, unit * (0.9 + rnd() * 0.8), rnd() * 6.283, spice.tones[(rnd() * spice.tones.length) | 0], Math.max(0.25, light));
  }
  if (rim) { // the bowl's wall throws its shadow on the heap
    const s = g.createRadialGradient(c + R * 0.13, c + R * 0.17, R * 0.72, c, c, R * 1.02);
    s.addColorStop(0, 'rgb(20 8 16 / 0)'); s.addColorStop(1, 'rgb(20 8 16 / .62)'); g.fillStyle = s; g.fillRect(0, 0, size, size);
  }
  g.restore();
  if (rim) { g.strokeStyle = 'rgb(255 255 255 / .8)'; g.lineWidth = unit * 1.4; g.beginPath(); g.arc(c, c, c - unit * 1.6, 2.7, 5.2); g.stroke(); }
}

// ---- the tin
const $ = (s) => document.querySelector(s), root = document.documentElement, tin = $('.tin'), still = matchMedia('(prefers-reduced-motion: reduce)');
let bag = 0, current;
const put = () => { $('#count').textContent = ++bag; };
function choose(s) {
  current = s;
  root.style.setProperty('--spice', s.page); root.style.setProperty('--on', s.on);
  $('meta[name=theme-color]').content = s.page;
  $('#name').innerHTML = `${s.name} <bdi lang="fa">${s.fa}</bdi>`; $('#note').textContent = s.note; $('#add').textContent = `Add 60 g, $${s.price}`;
  for (const b of tin.children) b.setAttribute('aria-pressed', b.dataset.id === s.id);
}
SPICES.forEach((s, i) => {
  const b = document.createElement('button'), c = document.createElement('canvas');
  b.type = 'button'; b.className = 'bowl'; b.dataset.id = s.id; b.setAttribute('aria-label', s.name);
  b.style.cssText = i ? `--turn:${i * 60 - 90}deg` : '--turn:0deg;--r:0%';
  heap(c, s, 440); b.append(c); b.onclick = () => choose(s); tin.append(b);
});
$('#add').onclick = put;
choose(SPICES.find((s) => s.id === location.hash.slice(1)) || SPICES[1]);

// ---- jars
$('#jars').innerHTML = SPICES.map((s) => `<li><article class="card" style="--tone:${s.page};--c-on:${s.on}"><div class="shot"><canvas aria-hidden="true"></canvas></div><h3>${s.name}</h3><p>${s.note}</p><div class="card-foot"><span>$${s.price}</span><button class="add" type="button" aria-label="Add ${s.name}">+</button></div></article></li>`).join('');
document.querySelectorAll('#jars canvas').forEach((c, i) => heap(c, SPICES[i], 440));
document.querySelectorAll('#jars .add').forEach((b) => { b.onclick = put; });

// ---- the name, spilled across the counter. Grains step aside for the pointer and settle again.
const cv = $('.spill canvas'), g = cv.getContext('2d');
let grains = [], W = 0, H = 0, P = null, raf = 0;
function spill() {
  const box = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
  if (!box.width || (W === Math.round(box.width) && H === Math.round(box.height))) return;
  W = Math.round(box.width); H = Math.round(box.height); cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const t = new OffscreenCanvas(W, H), k = t.getContext('2d', { willReadFrequently: true }), word = 'Attari';
  k.font = '100px Lalezar'; const m = k.measureText(word), size = Math.min(W * 0.9 / m.width * 100, H * 0.94 / (m.actualBoundingBoxAscent / 100));
  k.font = `${size}px Lalezar`; k.textAlign = 'center'; k.fillText(word, W / 2, H * 0.97);
  const px = k.getImageData(0, 0, W, H).data, rnd = random(42), tones = SPICES[6].tones, n = Math.min(30000, W * H / 11), big = Math.max(1, Math.sqrt(W * H / 230000));
  grains = [];
  for (let i = 0; i < n * 6 && grains.length < n; i++) {
    const x = rnd() * W, y = rnd() * H, inside = px[((y | 0) * W + (x | 0)) * 4 + 3] > 120;
    if (!inside && rnd() > 0.006) continue; // a few always miss
    grains.push({ x, y, dx: 0, dy: 0, s: (1.1 + rnd() * 1.8) * big, c: shade(tones[(rnd() * 5) | 0], 0.75 + rnd() * 0.45) });
  }
  draw();
}
function draw() {
  raf = 0; g.clearRect(0, 0, W, H); let busy = false;
  for (const p of grains) {
    let tx = 0, ty = 0;
    if (P) { const ax = p.x - P.x, ay = p.y - P.y, d = Math.hypot(ax, ay) || 1; if (d < 70) { const f = (70 - d) * 0.75 / d; tx = ax * f; ty = ay * f; } }
    p.dx += (tx - p.dx) * 0.16; p.dy += (ty - p.dy) * 0.16;
    if (Math.abs(tx - p.dx) + Math.abs(ty - p.dy) > 0.1) busy = true;
    g.fillStyle = p.c; g.fillRect(p.x + p.dx, p.y + p.dy, p.s, p.s);
  }
  if (busy) raf = requestAnimationFrame(draw); // sleeps as soon as everything has settled
}
const wake = () => { raf ||= requestAnimationFrame(draw); };
cv.addEventListener('pointermove', (e) => { if (still.matches) return; const b = cv.getBoundingClientRect(); P = { x: e.clientX - b.left, y: e.clientY - b.top }; wake(); });
cv.addEventListener('pointerleave', () => { P = null; wake(); });
document.fonts.load('100px Lalezar', 'Attari').finally(() => new ResizeObserver(spill).observe(cv));
