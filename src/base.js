'use strict';
/* ───────── основа ───────── */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite = calm || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 3;
if (lite) document.documentElement.classList.add('lite');
async function api(method, url, body) {
  if (LOCAL) return (WEB ? Web.call : Local)(method, url, body);
  let r;
  try { r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body && JSON.stringify(body) }); }
  catch { throw new Error('Немає зв\'язку із сервером. Перевір інтернет.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'Щось пішло не так.'), { status: r.status });
  return j;
}
function toast(t) { const d = document.createElement('div'); d.className = 'pop'; d.textContent = t; $('#toast').append(d); setTimeout(() => d.remove(), 4200); }
async function copy(t) {
  try { await navigator.clipboard.writeText(t); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast('Скопійовано');
}
const pad = n => String(n).padStart(2, '0');
const localIso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const niceWhen = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' }) + ' о ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const niceDay = t => new Date(t).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });
const niceCard = n => String(n).replace(/(\d{4})(?=\d)/g, '$1 ');

/* ───────── типи й теми ───────── */
const TYPE = { // th: тема картки й типова тема на повному доступі, base: типова для разового
  date: { name: 'Побачення', ask: 'Підеш зі мною на побачення?', yes: 'Це побачення!', th: 'gold', base: 'sunset' },
  propose: { name: 'Освідчення', ask: 'Будеш зі мною?', yes: 'Тепер ми разом!', th: 'sakura', base: 'sunset' },
  coffee: { name: 'Кава', ask: 'Підемо на каву?', yes: 'Кава чекає на нас!', th: 'morning', base: 'morning' },
  walk: { name: 'Прогулянка', ask: 'Підемо гуляти?', yes: 'Гуляємо!', th: 'sunset', base: 'sunset' },
  movie: { name: 'Кіно', ask: 'Підемо в кіно?', yes: 'Попкорн уже готовий!', th: 'night', base: 'lavender' },
  birthday: { name: 'День народження', ask: 'Прийдеш на моє свято?', yes: 'Свято буде з тобою!', th: 'hearts3d', base: 'morning' },
};
const THEME = { // a, b: світло кімнати; panel: папір; btn: кнопка у світлих темах
  morning: { name: 'Ранок', a: '#ffe4c4', b: '#ff9f78', panel: '#fffaf4', ink: '#3b1810', soft: '#7d4e3d', accent: '#c92f33', btn: ['#db4540', '#bd2430'] },
  sunset: { name: 'Захід', dark: 1, a: '#e67445', b: '#7e112e', panel: '#560f27', soft: '#f5c4b4', accent: '#ffb98a' },
  lavender: { name: 'Лаванда', a: '#efe6ff', b: '#ab90f1', panel: '#fcfaff', ink: '#2b1551', soft: '#65508c', accent: '#7030cc', btn: ['#874ddd', '#6527bd'] },
  night: { name: 'Ніч', dark: 1, a: '#2f3a8c', b: '#080b2a', panel: '#141b50', soft: '#bcc3f0', accent: '#ffcb6e' },
  sakura: { name: 'Сакура', a: '#ffecf1', b: '#ff9dba', panel: '#fffbfc', ink: '#431026', soft: '#80495d', accent: '#c5265b', btn: ['#d43b6e', '#b62252'] },
  gold: { name: 'Золото', dark: 1, a: '#8a1a3e', b: '#1d0410', panel: '#34091d', soft: '#e6bfb8', accent: '#ff9aac' },
  hearts3d: { name: 'Серця', a: '#ffcddb', b: '#ff6d95', panel: '#fff8fa', ink: '#480a20', soft: '#853f56', accent: '#cf1248', btn: ['#df1f5a', '#bb0e40'] },
  space3d: { name: 'Космос', dark: 1, a: '#5a30b0', b: '#0a0524', panel: '#25115a', soft: '#cdbaf5', accent: '#ff9be6' },
};
for (const k in PAL) { delete THEME[k].btn; delete THEME[k].dark; delete THEME[k].ink; Object.assign(THEME[k], PAL[k]); }
const TIER = { base: '', pro: 'PRO', vip: 'VIP' };
const ab = id => { const t = THEME[id] || THEME.gold; return `--a:${t.a};--b:${t.b}`; };
const vars = id => { const t = THEME[id] || THEME.gold, k = t.ink || '#fff3e8'; return `${ab(id)};--panel:${t.panel};--ink:${k};--soft:${t.soft};--accent:${t.accent};--line:${t.dark ? '#ffe0bb2b' : k + '26'};--field:${t.dark ? '#ffffff12' : k + '0a'};--b1:${t.btn?.[0] || '#ffe9c0'};--b2:${t.btn?.[1] || '#f0b55f'};--bink:${t.btn ? '#fff' : '#43140a'};--ring:${t.dark ? '#ffd592' : t.accent};--err:${t.dark ? '#ffb0a6' : '#b3141f'}`; };
const HEART = 'M0 32C-46 2-38-34-16-34-6-34 0-26 0-19 0-26 6-34 16-34 38-34 46 2 0 32Z';

/* ───────── кімната: одна сцена на весь сайт ───────── */
const room = $('#room'), wide = matchMedia('(min-width:900px),(min-width:640px) and (max-height:520px)'), sleep = ms => new Promise(r => setTimeout(r, ms));
let stage3d = null, stageLoad = null, noGL = false, scene = null, painted = '';
function paint(id) { if (painted === id) return; painted = id; const t = THEME[id]; document.documentElement.style.cssText = vars(id) + ';color-scheme:' + (t.dark ? 'dark' : 'light'); $('meta[name=theme-color]').content = t.b; }
const poster = o => im(o.wrap ? 'wrap-' + o.theme : o.mood === 'yes' || o.mood === 'sad' ? 'mood-' + o.mood : o.type === 'home' ? 'home' : 'type-' + o.type);
const label = o => o.wrap ? WD.closed : o.mood === 'sad' ? 'Зайчик плаче під дощем' : o.mood === 'yes' ? 'Зайчики стрибають від радості' : o.type === 'home' ? 'Сором\'язливий зайчик ' + (LK === 'door' ? 'визирає з-за дверей' : 'обіймає серце') : 'Двоє зайчиків. ' + TYPE[o.type].name;
/* картинка на час завантаження: лише коли вона збігається зі сценою, інакше чекаємо 3D */
const exact = o => o.wrap || o.type === 'home' || (o.mood === 'ask' && TYPE[o.type].th === o.theme);
const loadStage = () => window.Scene3D ? Promise.resolve() : new Promise((ok, bad) => { const c = document.createElement('script'); c.src = '/scene.js'; c.onload = ok; c.onerror = () => bad(new Error('scene.js')); document.head.append(c); });
function show(o) {
  scene = { mood: 'ask', view: 'full', ...o }; room.setAttribute('aria-label', label(scene)); const [t, b] = gap(); room.style.setProperty('--gt', t + 'px'); room.style.setProperty('--gb', b + 'px');
  if (!stage3d) {
    const i = $('img', room), src = poster(scene); if (i.getAttribute('src') !== src) i.src = src; i.hidden = !noGL && !exact(scene);
    if (!noGL) stageLoad ||= loadStage().then(() => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); room.append(c); return Scene3D.createStage(c, { look: LK, brand: BRAND, lite, calm, onPoke: w => { if (w === 'wrap') ACT.env(); } }); })
      .then(s => { stage3d = s; s.music(music.on); if (scene) show(scene); return s.warm(); }).then(() => room.classList.add('on')).catch(e => { console.warn('3D недоступне', e); noGL = true; $('canvas', room)?.remove(); if (scene) show(scene); });
    return;
  }
  place();
}
/* скільки місця згори й знизу закрито написами або панеллю: сцена стає між ними */
function gap() {
  if (wide.matches || !scene) return [0, 0]; const H = room.clientHeight || innerHeight, g = $('.gift'), h = $('.say'), p = $('.panel');
  if (g && scene.wrap) { const [x, y] = g.children; return [x.offsetTop + x.offsetHeight, g.clientHeight - y.offsetTop + 4]; }
  if (h) return [$('.mark').offsetTop + $('.mark').offsetHeight, H - h.offsetTop + (LK === 'door' ? -10 : 40)];
  return p && document.body.classList.contains('L-side') ? [0, Math.max(0, H - parseFloat(getComputedStyle(p).marginTop))] : [0, 0];
}
function place() {
  const L = document.body.classList, w = wide.matches, h = w && L.contains('L-home'), s = w && (L.contains('L-side') || (L.contains('L-gift') && !L.contains('L-open')));
  const [t, b] = gap(), H = stage3d.canvas.clientHeight || innerHeight; stage3d.hide(false); stage3d.set({ ...scene, tall: Math.max(.2, (H - t - b) / H), drop: (t - b) / 2 / H, shift: h ? .24 : s ? -.22 : 0, fit: h ? .52 : s ? .56 : 1 });
}
addEventListener('resize', () => scene && show(scene));
addEventListener('scroll', () => { if (stage3d && scene && !wide.matches && document.body.classList.contains('L-side')) stage3d.hide(scrollY > parseFloat(getComputedStyle($('.panel')).marginTop)); }, { passive: true });
/* ───────── частинки поверх сторінки ───────── */
const fx = $('#fx'), fc = fx.getContext('2d'); let parts = [], fxOn = false;
function heartPath(c) { c.beginPath(); c.moveTo(0, 32); c.bezierCurveTo(-46, 2, -38, -34, -16, -34); c.bezierCurveTo(-6, -34, 0, -26, 0, -19); c.bezierCurveTo(0, -26, 6, -34, 16, -34); c.bezierCurveTo(38, -34, 46, 2, 0, 32); c.closePath(); }
function burst(x, y, n = 90, colors = ['#d81b5b', '#ff7fa8', '#ffd84f', '#fff'], pow = 11) {
  if (calm) return;
  for (let i = 0; i < (lite ? n / 3 : n); i++) { const a = Math.random() * 6.283, v = pow * (.25 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, s: .12 + Math.random() * .34, r: Math.random() * 6, vr: Math.random() * .3 - .15, c: colors[i % colors.length], l: 1 }); }
  if (!fxOn) { fxOn = true; requestAnimationFrame(fxTick); }
}
function fxTick() {
  const w = innerWidth, h = innerHeight; if (fx.width !== w || fx.height !== h) { fx.width = w; fx.height = h; }
  fc.clearRect(0, 0, w, h);
  parts = parts.filter(p => p.l > 0 && p.y < h + 40);
  for (const p of parts) { p.vy += .27; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= .009; fc.save(); fc.globalAlpha = Math.min(1, p.l * 2.5); fc.translate(p.x, p.y); fc.rotate(p.r); fc.scale(p.s, p.s); fc.fillStyle = p.c; heartPath(fc); fc.fill(); fc.restore(); }
  if (parts.length) requestAnimationFrame(fxTick); else fxOn = false;
}
/* ───────── музична скринька ───────── */
const music = {
  ctx: null, timer: 0, on: false,
  start(type) {
    if (this.on) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ctx ||= new AC(); this.ctx.resume(); this.on = true;
    const slow = type === 'date' || type === 'propose', step = slow ? .42 : .27, chords = slow ? [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 7]] : [[0, 4, 7, 12], [-5, -1, 2, 7], [-3, 0, 4, 9], [-7, -3, 0, 5]];
    let i = 0, next = this.ctx.currentTime + .1; const ord = [0, 2, 1, 3, 2, 3, 1, 2];
    const tick = () => { while (next < this.ctx.currentTime + .5) { const ch = chords[(i >> 3) % 4]; this.note(ch[ord[i % 8]] + 12, next, .05); if (i % 8 === 0) this.note(ch[0], next, .06); if (i % 16 === 11) this.note(ch[2] + 24, next, .03); next += step; i++; } };
    tick(); this.timer = setInterval(tick, 150); stage3d?.music(true);
  },
  note(n, t, v) { const f = 261.63 * 2 ** (n / 12); for (const [m, g] of [[1, 1], [3, .22]]) { const o = this.ctx.createOscillator(), a = this.ctx.createGain(); o.frequency.value = f * m; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * g, t + .008); a.gain.exponentialRampToValueAtTime(.0001, t + 1.5); o.connect(a).connect(this.ctx.destination); o.start(t); o.stop(t + 1.6); } },
  hit(kind, n = 1) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; this.ctx ||= new AC(); this.ctx.resume(); const c = this.ctx, t = c.currentTime + .01, o = c.createOscillator(), a = c.createGain(), knock = kind === 'door', d = knock ? .13 : .22; o.type = knock ? 'triangle' : 'sine'; o.frequency.setValueAtTime(knock ? 190 : 240 + n * 90, t); o.frequency.exponentialRampToValueAtTime(knock ? 70 : 420 + n * 150, t + d); a.gain.setValueAtTime(knock ? .5 : .16, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a).connect(c.destination); o.start(t); o.stop(t + d + .02); },
  stop() { clearInterval(this.timer); this.on = false; this.ctx?.suspend(); stage3d?.music(false); },
};
document.addEventListener('visibilitychange', () => { if (document.hidden) music.ctx?.suspend(); else if (music.on) music.ctx?.resume(); });

/* ───────── QR-код (байтовий режим, корекція M, версії 1–10) ───────── */
function qr(text) {
  const bytes = [...new TextEncoder().encode(text)], EC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BL = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const raw = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = (v / 7 | 0) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; } return r >> 3; };
  let v = 1; for (; v <= 10; v++) if (raw(v) - EC[v - 1] * BL[v - 1] >= bytes.length + (v > 9 ? 3 : 2)) break;
  if (v > 10) throw new Error('Посилання задовге для QR');
  const cap = raw(v) - EC[v - 1] * BL[v - 1], bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); };
  put(4, 4); put(bytes.length, v > 9 ? 16 : 8); bytes.forEach(b => put(b, 8)); put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 0xec; data.length < cap; p ^= 0xfd) data.push(p);
  const mul = (a, b) => { let r = 0; for (; b; b >>= 1) { if (b & 1) r ^= a; a = a << 1 ^ (a >> 7) * 0x11d; } return r; };
  const n = EC[v - 1], gen = Array(n).fill(0); gen[n - 1] = 1; for (let i = 0, r = 1; i < n; i++, r = mul(r, 2)) for (let j = 0; j < n; j++) { gen[j] = mul(gen[j], r); if (j + 1 < n) gen[j] ^= gen[j + 1]; }
  const nb = BL[v - 1], tot = raw(v), short = nb - tot % nb, len = tot / nb | 0, blocks = [];
  for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k += len - n + (i < short ? 0 : 1)), e = Array(n).fill(0); for (const b of d) { const f = b ^ e.shift(); e.push(0); gen.forEach((g, j) => e[j] ^= mul(g, f)); } blocks.push([d, e]); }
  const out = []; for (let i = 0; i <= len - n; i++) for (const [d] of blocks) if (i < d.length) out.push(d[i]); for (let i = 0; i < n; i++) for (const [, e] of blocks) out.push(e[i]);
  const N = v * 4 + 17, M = Array.from({ length: N }, () => Array(N).fill(0)), F = Array.from({ length: N }, () => Array(N).fill(false)), set = (x, y, d) => { if (x >= 0 && y >= 0 && x < N && y < N) { M[y][x] = d ? 1 : 0; F[y][x] = true; } };
  for (let i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [x, y] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const d = Math.max(Math.abs(a), Math.abs(b)); set(x + a, y + b, d !== 2 && d !== 4); }
  if (v > 1) { const na = (v / 7 | 0) + 2, st = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2, ps = [6]; for (let p = N - 7; ps.length < na; p -= st) ps.splice(1, 0, p); ps.forEach((x, i) => ps.forEach((y, j) => { if ((!i && !j) || (!i && j === na - 1) || (i === na - 1 && !j)) return; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) set(x + a, y + b, Math.max(Math.abs(a), Math.abs(b)) !== 1); })); }
  if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1f25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = N - 11 + i % 3, c = i / 3 | 0; set(a, c, b >> i & 1); set(c, a, b >> i & 1); } }
  const fmt = m => { let r = m; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const b = (m << 10 | r) ^ 0x5412, g = i => b >> i & 1; for (let i = 0; i < 6; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(N - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, g(i)); set(8, N - 8, 1); };
  fmt(0); let i = 0; for (let r = N - 1; r > 0; r -= 2) { if (r === 6) r = 5; for (let k = 0; k < N; k++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) === 0 ? N - 1 - k : k; if (!F[y][x] && i < out.length * 8) { M[y][x] = out[i >> 3] >> 7 - (i & 7) & 1; i++; } } }
  const MK = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const flip = m => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x] && !MK[m](x, y)) M[y][x] ^= 1; };
  const score = () => { let s = 0, dark = 0; for (let a = 0; a < N; a++) for (const L of [M[a], M.map(r => r[a])]) { let run = 1; for (let b = 1; b <= N; b++) { if (b < N && L[b] === L[b - 1]) run++; else { if (run > 4) s += run - 2; run = 1; } } s += (L.join('').match(/(?=00001011101|10111010000)/g) || []).length * 40; } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { dark += M[y][x]; if (x && y && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x] && M[y][x] === M[y - 1][x - 1]) s += 3; } return s + Math.floor(Math.abs(dark / N / N - .5) * 20) * 10; };
  let best = 0, bs = 1e9; for (let m = 0; m < 8; m++) { fmt(m); flip(m); const s = score(); if (s < bs) { bs = s; best = m; } flip(m); } fmt(best); flip(best); return M;
}
/* Серце: квадрат QR, повернутий на 45°, і два півкола з декоративних модулів */
function drawQrHeart(cv, text) {
  const M = qr(text), n = M.length, q = 3, T = n + q * 2, sz = 1000, c = cv.getContext('2d'); cv.width = cv.height = sz;
  const u = sz * .94 / (T * 1.7072); c.fillStyle = '#ffe1ea'; c.fillRect(0, 0, sz, sz); c.save(); c.translate(sz / 2, sz / 2 + T * u * .148); c.rotate(Math.PI / 4); c.scale(u, u); c.translate(-T / 2, -T / 2);
  const shape = p => { c.beginPath(); c.moveTo(0, T); c.lineTo(T, T); c.lineTo(T, 0); c.arc(T / 2, 0, T / 2, 0, Math.PI, true); c.lineTo(0, 0); c.arc(0, T / 2, T / 2, -Math.PI / 2, Math.PI / 2, true); c.closePath(); };
  shape(); c.lineWidth = 2.4; c.strokeStyle = '#d81b5b'; c.lineJoin = 'round'; c.stroke(); c.fillStyle = '#fff'; c.fill();
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, dot = (x, y) => c.fillRect(x, y, 1.02, 1.02);
  c.fillStyle = '#ff9dba'; const r2 = (T / 2 - 1.2) ** 2; for (let a = 0; a < T; a++) for (let b = 1; b <= T / 2; b++) if ((a + .5 - T / 2) ** 2 + (b + .2) ** 2 < r2 && rnd() < .5) { dot(a, -b - .5); dot(-b - .5, a); }
  c.fillStyle = '#8f0d3c'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (M[y][x]) dot(x + q, y + q);
  c.restore();
}
