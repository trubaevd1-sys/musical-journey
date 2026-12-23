// «Підемо?»: сервер. Запуск: node server.js
// Змінні середовища (усі необов'язкові):
//   PORT            порт, типово 3000
//   DATA_DIR        де лежать база й фото, типово ./data
//   ADMIN_PASSWORD  пароль адмінки; без нього пароль створюється в data/admin-password.txt
//   MONO_TOKEN, LIQPAY_PUBLIC, LIQPAY_PRIVATE  ключі оплати (або впиши їх в адмінці)
//   TRUST_PROXY=1   вмикати лише за власним проксі (nginx, хостинг), щоб бачити справжні IP
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const { DatabaseSync } = require('node:sqlite');

const PORT = Number(process.env.PORT) || 3000;
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const PHOTOS = path.join(DATA, 'photos');
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const HOUR = 3600e3, DAY = 24 * HOUR;
fs.mkdirSync(PHOTOS, { recursive: true, mode: 0o700 });

/* ───────── Довідники ───────── */
const { TYPES, THEMES, NO_MODES, MAX, TEXTS } = require('./catalog.js');
const DEFAULTS = {
  look: '', brand: '', // вигляд сайту й назва, порожньо: ще не обрано
  price_single: '20', price_week: '49', price_month: '99', // тиждень і місяць: тимчасові ціни
  card_number: '', card_owner: '', owner_name: '', support_contact: '',
  link_days: '0', // скільки днів живе посилання, 0 = без обмеження
};

// Секрети зберігаються окремо від DEFAULTS, щоб ніколи не потрапити в publicConfig
const SECRETS = { mono_token: process.env.MONO_TOKEN || '', liqpay_public: process.env.LIQPAY_PUBLIC || '', liqpay_private: process.env.LIQPAY_PRIVATE || '' };

/* ───────── База ───────── */
const db = new DatabaseSync(path.join(DATA, 'pidemo.db'));
db.exec(`
PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY, token_hash TEXT UNIQUE NOT NULL, code TEXT UNIQUE NOT NULL,
  free_used INTEGER NOT NULL DEFAULT 0, plan_until INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS invites(
  id TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), type TEXT NOT NULL,
  kind TEXT NOT NULL, status TEXT NOT NULL, data TEXT NOT NULL,
  accepted INTEGER NOT NULL, created INTEGER NOT NULL, activated INTEGER);
CREATE TABLE IF NOT EXISTS guests(
  id TEXT PRIMARY KEY, invite_id TEXT NOT NULL REFERENCES invites(id) ON DELETE CASCADE, pos INTEGER NOT NULL,
  name TEXT NOT NULL, letter TEXT NOT NULL DEFAULT '', opened INTEGER, answer TEXT, picked_when TEXT,
  picked_place TEXT, answered INTEGER, seen INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS payments(
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id),
  invite_id TEXT REFERENCES invites(id) ON DELETE SET NULL, product TEXT NOT NULL, amount INTEGER NOT NULL,
  payer TEXT NOT NULL DEFAULT '', status TEXT NOT NULL, created INTEGER NOT NULL, decided INTEGER);
CREATE TABLE IF NOT EXISTS complaints(
  id INTEGER PRIMARY KEY, user_id INTEGER, invite_id TEXT, topic TEXT NOT NULL, body TEXT NOT NULL,
  contact TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS checkouts(
  id TEXT PRIMARY KEY, payment_id INTEGER NOT NULL REFERENCES payments(id), provider TEXT NOT NULL, ext_id TEXT NOT NULL,
  amount INTEGER NOT NULL, status TEXT NOT NULL, form TEXT NOT NULL, method TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS i_chk_pay ON checkouts(payment_id);
CREATE INDEX IF NOT EXISTS i_inv_user ON invites(user_id);
CREATE INDEX IF NOT EXISTS i_guest_inv ON guests(invite_id);
CREATE INDEX IF NOT EXISTS i_pay_user ON payments(user_id);
`);
// старі бази доповнюємо новими полями
for (const c of ['picked_option', 'reply']) if (!db.prepare('PRAGMA table_info(guests)').all().some(x => x.name === c)) db.exec(`ALTER TABLE guests ADD COLUMN ${c} TEXT`);
const stmts = new Map();
const q = sql => { if (!stmts.has(sql)) stmts.set(sql, db.prepare(sql)); return stmts.get(sql); };
const one = (sql, ...a) => q(sql).get(...a);
const all = (sql, ...a) => q(sql).all(...a);
const run = (sql, ...a) => q(sql).run(...a);
function tx(fn) {
  db.exec('BEGIN IMMEDIATE');
  try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; }
}
function settings() {
  const s = { ...DEFAULTS };
  for (const r of all('SELECT key,value FROM settings')) if (r.key in s) s[r.key] = r.value;
  return s;
}

function secret(k) { return one('SELECT value FROM settings WHERE key=?', k)?.value || SECRETS[k]; }
const payMethods = () => ({ mono: !!secret('mono_token'), liqpay: !!(secret('liqpay_public') && secret('liqpay_private')), card: !!settings().card_number });

/* ───────── Дрібниці ───────── */
const slug = n => crypto.randomBytes(n).toString('base64url');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const same = (a, b) => crypto.timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
class Oops extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const need = (cond, msg, status = 400) => { if (!cond) throw new Oops(status, msg); };
const str = (v, max) => typeof v === 'string' ? v.replace(/\r/g, '').trim().slice(0, max) : '';
const isWhen = v => /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v) && !isNaN(new Date(v)) && +new Date(v) > Date.now() - DAY;

const PASS_FILE = path.join(DATA, 'admin-password.txt');
let adminPassword = process.env.ADMIN_PASSWORD;
if (!adminPassword) {
  if (!fs.existsSync(PASS_FILE)) fs.writeFileSync(PASS_FILE, slug(12) + '\n', { mode: 0o600 });
  adminPassword = fs.readFileSync(PASS_FILE, 'utf8').trim();
}
const adminSessions = new Map(); // хеш токена → коли закінчується

const hits = new Map();
function limit(req, name, max, ms) {
  const k = name + '|' + req.ip, now = Date.now();
  let h = hits.get(k);
  if (!h || h.until < now) hits.set(k, h = { n: 0, until: now + ms });
  need(++h.n <= max, 'Забагато спроб. Зачекай трохи й повтори.', 429);
}

/* ───────── Готові тексти ─────────
   Сюди можна під'єднати ШІ: функція має повернути рядок тексту для { type, tone }. */
async function suggestText({ type, tone, not }) {
  const list = TEXTS[type][tone], other = list.filter(t => t !== not);
  return other[crypto.randomInt(other.length)] || list[0];
}

/* ───────── Користувач ───────── */
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(c => c.length === 2));
function setCookie(req, res, name, value, maxAge) {
  const secure = TRUST_PROXY && req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.appendHeader('Set-Cookie', `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}
function getUser(req) {
  const t = cookies(req).pid;
  return t ? one('SELECT * FROM users WHERE token_hash=?', sha(t)) : undefined;
}
function ensureUser(req, res) {
  const u = getUser(req);
  if (u) return u;
  limit(req, 'newuser', 20, HOUR);
  const token = slug(24), abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code;
  do { code = 'P-' + Array.from({ length: 5 }, () => abc[crypto.randomInt(abc.length)]).join(''); }
  while (one('SELECT 1 FROM users WHERE code=?', code));
  run('INSERT INTO users(token_hash,code,created) VALUES(?,?,?)', sha(token), code, Date.now());
  setCookie(req, res, 'pid', token, 400 * 86400);
  return one('SELECT * FROM users WHERE code=?', code);
}
const isAdmin = req => { const t = cookies(req).adm; return !!t && adminSessions.get(sha(t)) > Date.now(); };

/* ───────── Запрошення ───────── */
function cleanInvite(d, kind) {
  need(d && typeof d === 'object', 'Порожнє запрошення.');
  const T = Object.hasOwn(TYPES, d.type) && TYPES[d.type];
  need(T, 'Обери тип запрошення.');
  const full = kind !== 'single';
  const out = { type: d.type, from: str(d.from, MAX.name), text: str(d.text, MAX.text) };
  need(out.from, 'Вкажи, від кого запрошення.');
  need(out.text, 'Додай текст запрошення.');
  out.whenBy = T.guestPicks && d.whenBy === 'guest' ? 'guest' : 'me';
  out.placeBy = T.guestPicks && d.placeBy === 'guest' ? 'guest' : 'me';
  out.when = out.whenBy === 'me' ? str(d.when, 16) : '';
  out.place = out.placeBy === 'me' ? str(d.place, MAX.place) : '';
  need(out.whenBy === 'guest' || isWhen(out.when), 'Вкажи дату й час, які ще не минули.');
  need(out.placeBy === 'guest' || out.place, 'Вкажи місце.');
  out.ask = str(d.ask, MAX.ask); out.question = str(d.question, MAX.question);
  out.options = d.type === 'birthday' || d.type === 'propose' ? [] : [...new Set((Array.isArray(d.options) ? d.options : []).map(o => str(o, MAX.option)).filter(Boolean))].slice(0, MAX.options);
  out.theme = Object.hasOwn(THEMES, d.theme) ? d.theme : 'morning';
  if (!full && THEMES[out.theme] !== 'base') out.theme = 'morning';
  out.noMode = full && NO_MODES.includes(d.noMode) ? d.noMode : 'plain';
  out.secret = full && T.romantic ? str(d.secret, MAX.secret) : '';
  const guests = (Array.isArray(d.guests) ? d.guests : []).slice(0, T.multi ? MAX.guests : 1)
    .map(g => ({ name: str(g?.name, MAX.name), letter: T.multi ? str(g?.letter, MAX.letter) : '' }));
  need(guests.length && guests.every(g => g.name), "Вкажи ім'я кожного гостя.");
  return { data: out, guests };
}
function savePhotos(list, max) {
  const bufs = (Array.isArray(list) ? list : []).slice(0, max).map(p => {
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(typeof p === 'string' ? p : '');
    const b = m && Buffer.from(m[1], 'base64');
    need(b && b.length > 100 && b[0] === 0xff && b[1] === 0xd8, 'Не вдалося прочитати фото.');
    need(b.length <= 1.5e6, 'Фото завелике.');
    return b;
  });
  return bufs.map(b => { const n = slug(18) + '.jpg'; fs.writeFileSync(path.join(PHOTOS, n), b, { mode: 0o600 }); return n; });
}
const AUDIO = { webm: 'audio/webm', mp4: 'audio/mp4', ogg: 'audio/ogg' };
function saveVoice(v) {
  if (!v) return '';
  const m = /^data:audio\/(webm|mp4|ogg);base64,([A-Za-z0-9+/=]+)$/.exec(typeof v === 'string' ? v : ''), b = m && Buffer.from(m[2], 'base64');
  need(b && b.length > 100 && (b.readUInt32BE(0) === 0x1a45dfa3 || b.toString('latin1', 0, 4) === 'OggS' || b.toString('latin1', 4, 8) === 'ftyp'), 'Не вдалося прочитати голосове.');
  need(b.length <= 1e6, 'Голосове задовге.');
  const n = slug(18) + '.' + m[1]; fs.writeFileSync(path.join(PHOTOS, n), b, { mode: 0o600 }); return n;
}
function dropPhotos(names) { for (const n of names || []) fs.rmSync(path.join(PHOTOS, n), { force: true }); }
function deleteInvite(id) {
  const inv = one('SELECT data FROM invites WHERE id=?', id);
  if (!inv) return;
  run('DELETE FROM invites WHERE id=?', id);
  const d = JSON.parse(inv.data); dropPhotos([...(d.photos || []), ...(d.voice ? [d.voice] : [])]);
}
const expired = inv => { const d = Number(settings().link_days); return d > 0 && inv.activated && inv.activated + d * DAY < Date.now(); };
function newPayment(user, product, inviteId) {
  const amount = Number(settings()['price_' + product]);
  const r = run('INSERT INTO payments(user_id,invite_id,product,amount,status,created) VALUES(?,?,?,?,?,?)', user.id, inviteId, product, amount, 'waiting', Date.now());
  return Number(r.lastInsertRowid);
}
function publicConfig() {
  const s = settings();
  return { types: TYPES, themes: THEMES, max: MAX, pay: payMethods(), ...s };
}
function me(user) {
  if (!user) return { user: null, config: publicConfig(), invites: [], payments: [], unread: 0 };
  const invites = all('SELECT * FROM invites WHERE user_id=? ORDER BY created DESC', user.id).map(i => ({
    id: i.id, type: i.type, kind: i.kind, status: i.status === 'active' && expired(i) ? 'expired' : i.status, created: i.created,
    data: JSON.parse(i.data),
    guests: all('SELECT id,name,letter,opened,answer,picked_when,picked_place,picked_option,reply,answered,seen FROM guests WHERE invite_id=? ORDER BY pos', i.id)
      .map(g => i.status === 'active' ? g : { ...g, id: null }), // посилання видно лише після активації
  }));
  return {
    user: { code: user.code, freeUsed: !!user.free_used, planUntil: user.plan_until > Date.now() ? user.plan_until : 0 },
    config: publicConfig(), invites,
    payments: all('SELECT id,invite_id,product,amount,payer,status,created FROM payments WHERE user_id=? ORDER BY id DESC LIMIT 30', user.id),
    unread: invites.reduce((n, i) => n + i.guests.filter(g => !g.seen).length, 0),
  };
}

/* ───────── API ───────── */
const routes = [];
const on = (method, pattern, fn) => routes.push({ method, re: new RegExp('^' + pattern.replace(/:\w+/g, '([\\w-]+)') + '$'), fn });
const admin = fn => (c, ...a) => { need(isAdmin(c.req), 'Потрібен вхід.', 401); return fn(c, ...a); };

on('GET', '/api/ping', c => { c.res.setHeader('Access-Control-Allow-Origin', '*'); return { app: 'pidemo' }; }); // файл pidemo.html шукає так запущений сайт
// Вигляд і назву міняє власник: з цього самого комп'ютера або після входу в адмінку
const LOOKS = { door: 'Тук-тук', kiss: 'Цьом', dome: 'Підемо?' };
const brand = () => { const s = settings(); return s.brand || LOOKS[s.look] || LOOKS.door; };
const canLook = req => isAdmin(req) || (!TRUST_PROXY && /^(::1|(::ffff:)?127\.)/.test(req.socket.remoteAddress || '') && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || ''));
on('POST', '/api/look', c => {
  need(canLook(c.req), 'Вигляд міняє лише власник сайту.', 403);
  const look = c.body.look, name = str(c.body.brand, 16); need(Object.hasOwn(LOOKS, look), 'Невідомий вигляд.'); need(name, 'Напиши назву.');
  for (const [k, v] of [['look', look], ['brand', name]]) run('INSERT INTO settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', k, v);
  return { ok: true };
});
on('GET', '/api/me', c => ({ ...me(getUser(c.req)), canLook: canLook(c.req) }));

on('POST', '/api/text', async c => {
  const { type, tone, not } = c.body;
  need(Object.hasOwn(TEXTS, type) && Object.hasOwn(TEXTS[type], tone), 'Невідомий тип або настрій.');
  return { text: await suggestText({ type, tone, not }) };
});

on('POST', '/api/invites', c => {
  limit(c.req, 'create', 30, HOUR);
  need(c.body.accept === true, 'Спершу прийми правила сервісу.');
  const known = getUser(c.req), product = c.body.product;
  const kind = !known || !known.free_used ? 'free' : known.plan_until > Date.now() ? 'plan'
    : product === 'single' ? 'single' : ['week', 'month'].includes(product) ? 'plan-wait' : null;
  need(kind, 'Обери, як оплатити запрошення.', 402);
  const { data, guests } = cleanInvite(c.body.data, kind);
  const user = ensureUser(c.req, c.res);
  const wait = kind === 'single' || kind === 'plan-wait';
  if (wait) need(one("SELECT count(*) n FROM invites WHERE user_id=? AND status='pending'", user.id).n < 5, 'У тебе вже п\'ять неоплачених запрошень. Оплати або видали зайві.');
  data.photos = savePhotos(c.body.photos, kind === 'single' ? MAX.photosSingle : MAX.photosPlan);
  const id = slug(9), now = Date.now();
  try {
    data.voice = kind === 'single' ? '' : saveVoice(c.body.voice);
    const payment = tx(() => {
      run('INSERT INTO invites(id,user_id,type,kind,status,data,accepted,created,activated) VALUES(?,?,?,?,?,?,?,?,?)',
        id, user.id, data.type, kind === 'plan-wait' ? 'plan' : kind, wait ? 'pending' : 'active', JSON.stringify(data), now, now, wait ? null : now);
      guests.forEach((g, i) => run('INSERT INTO guests(id,invite_id,pos,name,letter) VALUES(?,?,?,?,?)', slug(12), id, i, g.name, g.letter));
      if (kind === 'free') run('UPDATE users SET free_used=1 WHERE id=?', user.id);
      return wait ? newPayment(user, product, id) : null;
    });
    return { id, payment };
  } catch (e) { dropPhotos([...data.photos, ...(data.voice ? [data.voice] : [])]); throw e; }
});
on('DELETE', '/api/invites/:id', (c, id) => {
  const u = getUser(c.req);
  need(u && one('SELECT 1 FROM invites WHERE id=? AND user_id=?', id, u.id), 'Запрошення не знайдено.', 404);
  tx(() => { run("UPDATE payments SET status='cancelled' WHERE invite_id=? AND status='waiting' AND product='single'", id); deleteInvite(id); });
  return { ok: true };
});
on('POST', '/api/seen', c => {
  const u = getUser(c.req);
  if (u) run('UPDATE guests SET seen=1 WHERE invite_id IN (SELECT id FROM invites WHERE user_id=?)', u.id);
  return { ok: true };
});

on('POST', '/api/payments', c => {
  limit(c.req, 'pay', 20, HOUR);
  need(['week', 'month'].includes(c.body.product), 'Обери тариф.');
  const u = ensureUser(c.req, c.res);
  const old = one("SELECT id FROM payments WHERE user_id=? AND product=? AND invite_id IS NULL AND status='waiting' AND amount=?", u.id, c.body.product, Number(settings()['price_' + c.body.product]));
  return { id: old ? old.id : newPayment(u, c.body.product, null) };
});
on('POST', '/api/payments/:id/claim', (c, id) => {
  const u = getUser(c.req), p = u && one('SELECT * FROM payments WHERE id=? AND user_id=?', Number(id), u.id);
  need(p, 'Платіж не знайдено.', 404);
  need(['waiting', 'rejected'].includes(p.status), 'Цей платіж уже опрацьовано.');
  need(!(p.product === 'single' && !p.invite_id), 'Це запрошення видалено.');
  need(settings().card_number, 'Оплату ще не налаштовано.');
  const payer = str(c.body.payer, 80);
  need(payer.length >= 3, 'Вкажи ПІБ платника або свій код.');
  run("UPDATE payments SET status='claimed',payer=? WHERE id=?", payer, p.id);
  return { ok: true };
});

on('POST', '/api/key', c => { need(getUser(c.req), 'Спершу створи запрошення.', 404); return { key: cookies(c.req).pid }; });
on('POST', '/api/restore', c => {
  limit(c.req, 'restore', 10, HOUR);
  const key = str(c.body.key, 60);
  need(/^[\w-]{32}$/.test(key) && one('SELECT 1 FROM users WHERE token_hash=?', sha(key)), 'Такого ключа немає. Перевір, чи скопійовано його повністю.');
  setCookie(c.req, c.res, 'pid', key, 400 * 86400);
  return { ok: true };
});

on('POST', '/api/complaints', c => {
  limit(c.req, 'complaint', 5, HOUR);
  const topic = str(c.body.topic, 40), body = str(c.body.body, 2000), contact = str(c.body.contact, 100);
  const words = new Set(body.toLowerCase().match(/[\p{L}\d]{2,}/gu) || []);
  need(['payment', 'link', 'content', 'other'].includes(topic), 'Обери тему.');
  need(body.length >= 30 && words.size >= 5, 'Опиши проблему конкретніше: що ти робиш, що мало статися і що сталося.');
  need(contact.length >= 4, 'Залиш контакт, щоб ми могли відповісти.');
  const g = one('SELECT invite_id FROM guests WHERE id=?', str(c.body.guest, 40));
  run('INSERT INTO complaints(user_id,invite_id,topic,body,contact,created) VALUES(?,?,?,?,?,?)', getUser(c.req)?.id ?? null, g?.invite_id ?? null, topic, body, contact, Date.now());
  return { ok: true };
});

/* ───────── Онлайн-оплата ─────────
   Рахунок створює сервер, а гроші вважаємо отриманими лише тоді, коли це підтвердив сам провайдер
   у відповідь на наш запит. Тому підробити «оплачено» з браузера неможливо, і працює це навіть без вебхуків. */
const MONO = process.env.MONO_API || 'https://api.monobank.ua', LIQ = process.env.LIQPAY_API || 'https://www.liqpay.ua';
const productName = p => ({ single: `Разове запрошення «${brand()}»`, week: `Тариф «${brand()}» на 7 днів`, month: `Тариф «${brand()}» на 30 днів` })[p];
function settle(p) { // викликати всередині tx
  const now = Date.now();
  run("UPDATE payments SET status='paid',decided=? WHERE id=?", now, p.id);
  if (p.product !== 'single') run('UPDATE users SET plan_until=max(plan_until,?)+? WHERE id=?', now, (p.product === 'week' ? 7 : 30) * DAY, p.user_id);
  if (p.invite_id) run("UPDATE invites SET status='active',activated=? WHERE id=? AND status='pending'", now, p.invite_id);
}
async function ask(url, opt = {}) {
  let r, j;
  try { r = await fetch(url, { ...opt, signal: AbortSignal.timeout(12000) }); j = await r.json(); }
  catch (e) { console.error('Платіжний сервіс:', e.message); throw new Oops(502, 'Платіжний сервіс не відповідає. Спробуй ще раз або обери інший спосіб.'); }
  return { ok: r.ok, status: r.status, j };
}
const liqSign = (data, priv) => crypto.createHash('sha3-256').update(priv + data + priv).digest('base64');
function liqForm(params) {
  const data = Buffer.from(JSON.stringify({ version: 7, public_key: secret('liqpay_public'), ...params })).toString('base64');
  return { data, signature: liqSign(data, secret('liqpay_private')) };
}
async function providerStatus(k) { // → { state: 'paid' | 'open' | 'dead', amount (копійки), method }
  if (k.provider === 'mono') {
    const { ok, j } = await ask(`${MONO}/api/merchant/invoice/status?invoiceId=${encodeURIComponent(k.ext_id)}`, { headers: { 'X-Token': secret('mono_token') } });
    if (!ok) return { state: 'open' };
    return { state: j.status === 'success' ? 'paid' : ['failure', 'expired', 'reversed'].includes(j.status) ? 'dead' : 'open', amount: j.ccy === 980 ? j.amount : -1, method: j.paymentInfo?.paymentMethod || '' };
  }
  const { j } = await ask(`${LIQ}/api/request`, { method: 'POST', body: new URLSearchParams(liqForm({ action: 'status', order_id: k.ext_id })) });
  const test = secret('liqpay_public').startsWith('sandbox_');
  const paid = j.status === 'success' || (test && j.status === 'sandbox');
  // «error» означає також «платіж ще не знайдено», тож закритими вважаємо лише явні відмови
  return { state: paid ? 'paid' : ['failure', 'reversed'].includes(j.status) ? 'dead' : 'open', amount: j.currency === 'UAH' ? Math.round(Number(j.amount) * 100) : -1, method: j.paytype || '' };
}
async function checkCheckout(k) {
  const st = await providerStatus(k);
  if (st.state === 'open') return;
  tx(() => {
    const cur = one('SELECT * FROM checkouts WHERE id=?', k.id);
    if (cur.status !== 'open') return;
    if (st.state === 'dead') return run("UPDATE checkouts SET status='dead' WHERE id=?", k.id);
    const p = one('SELECT * FROM payments WHERE id=?', k.payment_id), orphan = p.product === 'single' && !p.invite_id;
    // Гроші прийшли, але зарахувати їх нікуди: позначаємо для повернення
    const good = st.amount === k.amount * 100 && !orphan && ['waiting', 'claimed', 'rejected'].includes(p.status);
    run('UPDATE checkouts SET status=?,method=? WHERE id=?', good ? 'paid' : 'refund', str(st.method, 20), k.id);
    if (good) settle(p); else console.warn(`Оплату ${k.ext_id} треба перевірити й повернути: див. адмінку.`);
  });
}
const checking = new Map(); // одночасні перевірки того самого рахунку зливаємо в одну
function checkOnce(k) {
  if (!checking.has(k.id)) checking.set(k.id, checkCheckout(k).finally(() => checking.delete(k.id)));
  return checking.get(k.id);
}
const openCheckouts = pid => all("SELECT * FROM checkouts WHERE payment_id=? AND status='open'", pid);
const ownPayment = (c, id) => { const u = getUser(c.req), p = u && one('SELECT * FROM payments WHERE id=? AND user_id=?', Number(id), u.id); need(p, 'Платіж не знайдено.', 404); return p; };
on('POST', '/api/payments/:id/checkout', async (c, id) => {
  limit(c.req, 'checkout', 40, HOUR);
  const p = ownPayment(c, id), provider = c.body.provider;
  need(['mono', 'liqpay'].includes(provider) && payMethods()[provider], 'Цей спосіб оплати не підключено.');
  for (const k of openCheckouts(p.id)) await checkOnce(k); // раптом уже оплачено в сусідній вкладці
  const now = one('SELECT * FROM payments WHERE id=?', p.id);
  if (now.status === 'paid') return { paid: true };
  need(['waiting', 'rejected', 'claimed'].includes(now.status) && !(now.product === 'single' && !now.invite_id), 'Цей платіж уже закрито.');
  const old = one("SELECT form FROM checkouts WHERE payment_id=? AND provider=? AND status='open' AND created>?", p.id, provider, Date.now() - 50 * 60e3);
  if (old) return JSON.parse(old.form);
  const proto = TRUST_PROXY && c.req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  const host = /^[\w.:[\]-]+$/.test(c.req.headers.host || '') ? c.req.headers.host : 'localhost:' + PORT;
  const back = `${process.env.PUBLIC_URL || `${proto}://${host}`}/?pay=${p.id}`, order = 'pidemo-' + p.id + '-' + slug(6);
  let ext = order, form;
  if (provider === 'mono') {
    const { ok, j, status } = await ask(`${MONO}/api/merchant/invoice/create`, { method: 'POST', headers: { 'X-Token': secret('mono_token'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: p.amount * 100, ccy: 980, merchantPaymInfo: { reference: order, destination: productName(p.product) }, redirectUrl: back, validity: 3600, paymentType: 'debit' }) });
    if (!ok || !j.invoiceId || !/^https?:\/\//.test(j.pageUrl)) { console.error('monobank', status, j.errCode || '', j.errText || ''); throw new Oops(502, 'monobank не створив рахунок. Спробуй інший спосіб або напиши в підтримку.'); }
    ext = j.invoiceId; form = { url: j.pageUrl };
  } else form = { url: `${LIQ}/api/3/checkout`, fields: liqForm({ action: 'pay', amount: p.amount, currency: 'UAH', description: productName(p.product), order_id: order, result_url: back, language: 'uk', expired_date: new Date(Date.now() + HOUR).toISOString().slice(0, 19).replace('T', ' ') }) };
  run('INSERT INTO checkouts(id,payment_id,provider,ext_id,amount,status,form,created) VALUES(?,?,?,?,?,?,?,?)', slug(9), p.id, provider, ext, p.amount, 'open', JSON.stringify(form), Date.now());
  return form;
});
on('POST', '/api/payments/:id/check', async (c, id) => {
  limit(c.req, 'check', 600, HOUR);
  const p = ownPayment(c, id);
  for (const k of openCheckouts(p.id)) await checkOnce(k);
  return { status: one('SELECT status FROM payments WHERE id=?', p.id).status };
});
// Якщо людина закрила вкладку після оплати, рахунок усе одно зарахується
setInterval(async () => {
  for (const k of all("SELECT * FROM checkouts WHERE status='open' AND created>? ORDER BY created DESC LIMIT 40", Date.now() - 2 * HOUR)) await checkOnce(k).catch(() => {});
  run("UPDATE checkouts SET status='dead' WHERE status='open' AND created<?", Date.now() - 2 * DAY);
}, Number(process.env.CHECK_MS) || 30e3).unref();

/* Гість */
function guestInvite(id) {
  const g = one('SELECT * FROM guests WHERE id=?', id), inv = g && one('SELECT * FROM invites WHERE id=?', g.invite_id);
  need(inv && inv.status === 'active', 'Такого запрошення немає. Можливо, його видалили або посилання скопійовано не повністю.', 404);
  need(!expired(inv), 'Термін дії цього посилання минув.', 410);
  return { g, inv, data: JSON.parse(inv.data) };
}
on('GET', '/api/i/:id', (c, id) => {
  const { g, inv, data } = guestInvite(id);
  const owner = getUser(c.req)?.id === inv.user_id;
  if (!owner && !g.opened) run('UPDATE guests SET opened=? WHERE id=?', Date.now(), id);
  const { secret, ...open } = data;
  return {
    ...open, owner, guest: { name: g.name, letter: g.letter }, hasSecret: !!secret,
    secret: g.answer === 'yes' || owner ? secret : '',
    answer: g.answer, pickedWhen: g.picked_when, pickedPlace: g.picked_place, pickedOption: g.picked_option, reply: g.reply,
  };
});
on('POST', '/api/i/:id/answer', (c, id) => {
  limit(c.req, 'answer', 60, HOUR);
  const { inv, data } = guestInvite(id);
  need(getUser(c.req)?.id !== inv.user_id, 'Це твоє запрошення. Відповісти на нього може лише гість.', 403);
  const a = c.body.answer;
  need(['yes', 'no', 'maybe'].includes(a), 'Невідома відповідь.');
  let when = null, place = null, option = null, reply = null;
  if (a === 'yes') {
    if (data.whenBy === 'guest') { when = str(c.body.when, 16); need(isWhen(when), 'Обери дату й час, які ще не минули.'); }
    if (data.placeBy === 'guest') { place = str(c.body.place, MAX.place); need(place, 'Напиши, де зустрінемося.'); }
  }
  if (a === 'yes') {
    if (data.options?.length) { option = str(c.body.option, MAX.option); need(data.options.includes(option), 'Обери один із планів.'); }
    reply = str(c.body.reply, MAX.reply) || null;
  }
  run('UPDATE guests SET answer=?,picked_when=?,picked_place=?,picked_option=?,reply=?,answered=?,seen=0 WHERE id=?', a, when, place, option, reply, Date.now(), id);
  return { ok: true, secret: a === 'yes' ? data.secret : '' };
});

/* Адмінка */
on('POST', '/api/admin/login', c => {
  limit(c.req, 'login', 8, 15 * 60e3);
  need(same(str(c.body.password, 200), adminPassword), 'Неправильний пароль.', 403);
  const t = slug(24);
  adminSessions.set(sha(t), Date.now() + 12 * HOUR);
  setCookie(c.req, c.res, 'adm', t, 12 * 3600);
  return { ok: true };
});
on('POST', '/api/admin/logout', c => { adminSessions.delete(sha(cookies(c.req).adm || '')); setCookie(c.req, c.res, 'adm', '', 0); return { ok: true }; });
on('GET', '/api/admin/data', admin(() => ({
  settings: settings(),
  pay: payMethods(),
  test: secret('liqpay_public').startsWith('sandbox_'),
  refunds: all("SELECT k.id,k.provider,k.ext_id,k.amount,k.created,u.code FROM checkouts k JOIN payments p ON p.id=k.payment_id JOIN users u ON u.id=p.user_id WHERE k.status='refund'"),
  stats: {
    users: one('SELECT count(*) n FROM users').n,
    invites: one("SELECT count(*) n FROM invites WHERE status='active'").n,
    answers: one('SELECT count(*) n FROM guests WHERE answer IS NOT NULL').n,
    income: one("SELECT coalesce(sum(amount),0) n FROM payments WHERE status='paid'").n,
  },
  payments: all(`SELECT p.id,p.product,p.amount,p.payer,p.status,p.created,u.code,(SELECT provider||' '||method FROM checkouts k WHERE k.payment_id=p.id AND k.status='paid') online FROM payments p JOIN users u ON u.id=p.user_id
    WHERE p.status<>'cancelled' ORDER BY p.status='claimed' DESC, p.id DESC LIMIT 200`),
  complaints: all("SELECT * FROM complaints ORDER BY status='new' DESC, id DESC LIMIT 200"),
  // Тексти й фото запрошень адміністратору навмисно не віддаємо
  invites: all(`SELECT i.id,i.type,i.kind,i.status,i.created,u.code,count(g.id) guests,count(g.answer) answers
    FROM invites i JOIN users u ON u.id=i.user_id LEFT JOIN guests g ON g.invite_id=i.id GROUP BY i.id ORDER BY i.created DESC LIMIT 200`),
})));
on('POST', '/api/admin/payments/:id', admin((c, id) => tx(() => {
  const p = one('SELECT * FROM payments WHERE id=?', Number(id));
  need(p && ['waiting', 'claimed', 'rejected'].includes(p.status), 'Цей платіж уже опрацьовано.');
  if (c.body.ok !== true) { run("UPDATE payments SET status='rejected',decided=? WHERE id=?", Date.now(), p.id); return { ok: true }; }
  need(!(p.product === 'single' && !p.invite_id), 'Автор видалив це запрошення, активувати нічого.');
  settle(p);
  return { ok: true };
})));
on('POST', '/api/admin/complaints/:id', admin((c, id) => { run('UPDATE complaints SET status=? WHERE id=?', c.body.done ? 'done' : 'new', Number(id)); return { ok: true }; }));
on('POST', '/api/admin/invites/:id', admin((c, id) => {
  run('UPDATE invites SET status=? WHERE id=? AND status=?', c.body.block ? 'blocked' : 'active', id, c.body.block ? 'active' : 'blocked');
  return { ok: true };
}));
on('POST', '/api/admin/refunds/:id', admin((c, id) => { run("UPDATE checkouts SET status='refunded' WHERE id=? AND status='refund'", id); return { ok: true }; }));
on('POST', '/api/admin/keys', admin(async c => {
  const { provider, off } = c.body, save = (k, v) => run('INSERT INTO settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', k, v);
  if (provider === 'mono') {
    if (off) { save('mono_token', ''); return { ok: true }; }
    const t = str(c.body.token, 200); need(/^[\w-]{10,}$/.test(t), 'Встав токен повністю.');
    const { ok, j } = await ask(`${MONO}/api/merchant/details`, { headers: { 'X-Token': t } });
    need(ok, 'monobank не прийняв цей токен.'); save('mono_token', t); return { name: j.merchantName || '' };
  }
  need(provider === 'liqpay', 'Невідомий сервіс.');
  if (off) { save('liqpay_public', ''); save('liqpay_private', ''); return { ok: true }; }
  const a = str(c.body.public, 100), b = str(c.body.private, 200); need(/^[\w-]{8,}$/.test(a) && /^[\w-]{16,}$/.test(b), 'Встав обидва ключі повністю.');
  need(a.startsWith('sandbox_') === b.startsWith('sandbox_'), 'Один ключ тестовий, а другий бойовий. Потрібна пара.');
  tx(() => { save('liqpay_public', a); save('liqpay_private', b); }); return { ok: true };
}));
on('POST', '/api/admin/settings', admin(c => {
  const v = {};
  for (const k of Object.keys(DEFAULTS)) if (k in c.body) v[k] = str(String(c.body[k]), 200);
  for (const k of ['price_single', 'price_week', 'price_month']) if (k in v) need(/^[1-9]\d{0,5}$/.test(v[k]), 'Ціна має бути цілим числом від 1.');
  if ('link_days' in v) need(/^\d{1,4}$/.test(v.link_days), 'Термін посилання: ціле число днів або 0.');
  if (v.card_number) { v.card_number = v.card_number.replace(/\s/g, ''); need(/^\d{16}$/.test(v.card_number), 'Номер картки має 16 цифр.'); }
  tx(() => { for (const [k, x] of Object.entries(v)) run('INSERT INTO settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', k, x); });
  return { settings: settings() };
}));

/* ───────── HTTP ───────── */
const HTML = path.join(__dirname, 'index.html');
const CSP = `default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self' https://www.liqpay.ua${process.env.LIQPAY_API ? ' ' + process.env.LIQPAY_API : ''}; frame-ancestors 'none'`;
function readBody(req, max) {
  return new Promise((ok, bad) => {
    let size = 0; const parts = [];
    req.on('data', b => { size += b.length; if (size > max) { bad(new Oops(413, 'Забагато даних. Спробуй менші фото.')); req.pause(); } else parts.push(b); });
    req.on('end', () => { try { const v = JSON.parse(Buffer.concat(parts).toString() || '{}'); ok(v && typeof v === 'object' ? v : {}); } catch { bad(new Oops(400, 'Некоректний запит.')); } });
    req.on('error', bad);
  });
}
const packed = new Map(); // стиснені копії: файл → { mtime, buf }
function file(res, p, type, cache) {
  fs.stat(p, (e, st) => {
    if (e) { res.writeHead(404); return res.end(); }
    const gz = /^text|javascript|octet/.test(type) && /\bgzip\b/.test(res.req.headers['accept-encoding'] || ''), tag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
    const head = { 'Content-Type': type, 'Cache-Control': cache, ETag: tag };
    if (res.req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); }
    const had = packed.get(p);
    if (gz && had?.tag === tag) { res.writeHead(200, { ...head, 'Content-Encoding': 'gzip' }); return res.end(had.buf); }
    fs.readFile(p, (e, b) => {
      if (e) { res.writeHead(404); return res.end(); }
      if (!gz) { res.writeHead(200, head); return res.end(b); }
      zlib.gzip(b, (e, buf) => { packed.set(p, { tag, buf }); res.writeHead(200, { ...head, 'Content-Encoding': 'gzip' }); res.end(buf); });
    });
  });
}
// Safari програє звук лише тоді, коли сервер уміє віддавати частини файлу
function audio(req, res, p, type) {
  fs.readFile(p, (e, b) => {
    if (e) { res.writeHead(404); return res.end(); }
    const head = { 'Content-Type': type, 'Cache-Control': 'private, max-age=86400', 'Accept-Ranges': 'bytes' }, m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (!m || (!m[1] && !m[2])) { res.writeHead(200, { ...head, 'Content-Length': b.length }); return res.end(b); }
    const from = m[1] ? +m[1] : Math.max(0, b.length - +m[2]), to = Math.min(b.length - 1, m[1] && m[2] ? +m[2] : b.length - 1);
    if (from > to) { res.writeHead(416, { 'Content-Range': `bytes */${b.length}` }); return res.end(); }
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${from}-${to}/${b.length}`, 'Content-Length': to - from + 1 }); res.end(b.subarray(from, to + 1));
  });
}
// Сторінка: назва, вигляд і тема запрошення потрібні ще до завантаження скриптів
function page(req, res, p) {
  const s = settings(), x = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`); let theme = '';
  if (p.startsWith('/i/')) { const r = one('SELECT i.data FROM guests g JOIN invites i ON i.id=g.invite_id WHERE g.id=?', p.slice(3)); if (r) theme = JSON.parse(r.data).theme; }
  const site = JSON.stringify({ look: s.look, brand: s.brand, theme }).replace(/</g, '\\u003c');
  const b = Buffer.from(fs.readFileSync(HTML, 'utf8').replaceAll('{{site}}', () => site).replaceAll('{{brand}}', () => x(brand())).replaceAll('{{look}}', LOOKS[s.look] ? s.look : 'door')), tag = '"' + sha(b).slice(0, 20) + '"';
  const head = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', ETag: tag };
  if (req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); }
  if (!/\bgzip\b/.test(req.headers['accept-encoding'] || '')) { res.writeHead(200, head); return res.end(b); }
  res.writeHead(200, { ...head, 'Content-Encoding': 'gzip' }); res.end(zlib.gzipSync(b));
}
const server = http.createServer(async (req, res) => {
  const p = req.url.split('?')[0];
  req.ip = (TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',').pop().trim()) || req.socket.remoteAddress;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  let m;
  if (p.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'no-store');
    let status = 200, out;
    try {
      const r = routes.find(r => r.method === req.method && (m = r.re.exec(p)));
      need(r, 'Не знайдено.', 404);
      let body = {};
      if (req.method === 'POST') {
        need((req.headers['content-type'] || '').startsWith('application/json'), 'Очікується JSON.', 415);
        body = await readBody(req, p === '/api/invites' ? 11e6 : 64e3);
      }
      out = await r.fn({ req, res, body }, ...m.slice(1));
    } catch (e) {
      status = e.status || 500;
      if (status === 500) console.error(e);
      if (status === 413) res.setHeader('Connection', 'close');
      out = { error: status === 500 ? 'Щось зламалося на сервері. Спробуй ще раз.' : e.message };
    }
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(out));
  }
  if (req.method === 'POST' && p === '/') { req.resume(); res.writeHead(303, { Location: /^\/\?pay=\d+$/.test(req.url) ? req.url : '/' }); return res.end(); } // LiqPay повертає людину POST-запитом
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  if ((m = /^\/fonts\/([a-z-]+\.woff2)$/.exec(p))) return file(res, path.join(__dirname, 'fonts', m[1]), 'font/woff2', 'public, max-age=31536000');
  if (p === '/scene.js') return file(res, path.join(__dirname, p.slice(1)), 'text/javascript', 'no-cache');
  if (p === '/models/bunny.bin') return file(res, path.join(__dirname, 'models', 'bunny.bin'), 'application/octet-stream', 'no-cache');
  if ((m = /^\/img\/((?:door|kiss|dome)\/[a-z0-9-]+)\.(webp|jpg)$/.exec(p))) return file(res, path.join(__dirname, 'img', m[1] + '.' + m[2]), m[2] === 'jpg' ? 'image/jpeg' : 'image/webp', 'public, max-age=86400');
  if ((m = /^\/photo\/([\w-]{24}\.jpg)$/.exec(p))) return file(res, path.join(PHOTOS, m[1]), 'image/jpeg', 'private, max-age=86400');
  if ((m = /^\/voice\/([\w-]{24}\.(webm|mp4|ogg))$/.exec(p))) return audio(req, res, path.join(PHOTOS, m[1]), AUDIO[m[2]]);
  if (p === '/' || p === '/admin' || /^\/i\/[\w-]+$/.test(p)) {
    res.setHeader('Content-Security-Policy', CSP);
    if (p !== '/') res.setHeader('X-Robots-Tag', 'noindex');
    return page(req, res, p);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Не знайдено');
});

// Прибирання: неоплачені запрошення старші за 7 днів і застарілі лічильники
function cleanup() {
  const now = Date.now();
  for (const r of all(`SELECT id FROM invites i WHERE status='pending' AND created<? AND NOT EXISTS
    (SELECT 1 FROM payments p WHERE p.invite_id=i.id AND p.status='claimed')`, now - 7 * DAY)) deleteInvite(r.id);
  for (const [k, h] of hits) if (h.until < now) hits.delete(k);
  for (const [k, t] of adminSessions) if (t < now) adminSessions.delete(k);
}
cleanup(); setInterval(cleanup, HOUR).unref();

server.listen(PORT, () => {
  console.log(`\n«${brand()}» працює: http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) for (const a of list)
    if (a.family === 'IPv4' && !a.internal) console.log(`У домашній мережі: http://${a.address}:${PORT}`);
  console.log(`Адмінка: http://localhost:${PORT}/admin (пароль: ${process.env.ADMIN_PASSWORD ? 'зі змінної ADMIN_PASSWORD' : PASS_FILE})\n`);
});
