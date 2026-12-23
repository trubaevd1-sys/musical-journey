/* ───────── GitHub Pages: сервера немає ─────────
   Запрошення й відповідь передаються в самому посиланні, а ціни, картка й видані доступи лежать у access.json (гілка access). */
const Web = (() => {
  const C = window.CATALOG, DAY = 864e5, KEY = 'zavitay', CACHE = 'zavitay-access', FILE_ = 'access.json', BR = 'access';
  const DEF = { price_single: '20', price_week: '49', price_month: '99', card_number: '', card_owner: '', owner_name: '', support_contact: '', link_days: '0' };
  const st = () => ({ invites: [], payments: [], answers: {}, free: 0, ...JSON.parse(store.get(KEY) || '{}') }), save = s => store.set(KEY, JSON.stringify(s));
  const no = m => { throw new Error(m); }, need = (x, m) => x || no(m), str = (v, n) => String(v ?? '').trim().slice(0, n), has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const AB = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', rnd = (n, a = AB.toLowerCase()) => Array.from(crypto.getRandomValues(new Uint32Array(n)), x => a[x % a.length]).join('');
  const PRE = { single: '1', week: '7', month: '30' };
  /* код оплати: 1- разове, 7- тиждень, 30- місяць; схожі українські літери виправляємо */
  const parse = v => { const s = String(v || '').toUpperCase().replace(/[АВЕКМНРСТХУ]/g, c => 'ABEKMHPCTXY'['АВЕКМНРСТХУ'.indexOf(c)]).replace(/[^A-Z0-9]/g, ''), m = /^(30|7|1)([A-HJKMNP-Z2-9]{8})$/.exec(s); return m && { code: m[1] + '-' + m[2], product: Object.keys(PRE).find(k => PRE[k] === m[1]) }; };
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('zavitay:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 40);

  /* стислі дані в посиланні */
  const pipe = async (u8, S) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
  const pack = async o => { let b = new TextEncoder().encode(JSON.stringify(o)), k = 'j'; if (window.CompressionStream) try { b = await pipe(b, CompressionStream); k = 'z'; } catch {} let s = ''; for (const c of b) s += String.fromCharCode(c); return k + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unpack = async t => {
    try { let b = Uint8Array.from(atob(t.slice(1).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); if (t[0] === 'z') { if (!window.DecompressionStream) no('old'); b = await pipe(b, DecompressionStream); } const o = JSON.parse(new TextDecoder().decode(b)); if (o && typeof o === 'object') return o; } catch (e) { if (e.message === 'old') no('Цей браузер застарий. Онови його або відкрий посилання в іншому.'); }
    no('Посилання скопійовано не повністю. Попроси надіслати його ще раз.');
  };
  const isWhen = w => /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(w) && !isNaN(new Date(w));
  /* посилання може змінити будь-хто, тож беремо лише відомі поля */
  function clean(d, full) {
    const T = has(C.TYPES, d.type) && C.TYPES[d.type]; need(T, 'Обери тип запрошення.');
    const M = C.MAX, o = { type: d.type, from: str(d.from, M.name), text: str(d.text, M.text), photos: [], voice: '' };
    o.whenBy = T.guestPicks && d.whenBy === 'guest' ? 'guest' : 'me'; o.placeBy = T.guestPicks && d.placeBy === 'guest' ? 'guest' : 'me';
    o.when = o.whenBy === 'me' ? str(d.when, 16) : ''; o.place = o.placeBy === 'me' ? str(d.place, M.place) : '';
    need(o.from && o.text && (o.whenBy === 'guest' || isWhen(o.when)) && (o.placeBy === 'guest' || o.place), 'У запрошенні бракує даних.');
    o.ask = str(d.ask, M.ask); o.question = str(d.question, M.question);
    o.options = ['birthday', 'propose'].includes(d.type) || !Array.isArray(d.options) ? [] : [...new Set(d.options.map(x => str(x, M.option)).filter(Boolean))].slice(0, M.options);
    o.theme = has(C.THEMES, d.theme) && (full || C.THEMES[d.theme] === 'base') ? d.theme : 'morning';
    o.noMode = full && C.NO_MODES.includes(d.noMode) ? d.noMode : 'plain'; o.secret = full && T.romantic ? str(d.secret, M.secret) : '';
    return o;
  }

  /* доступи й налаштування */
  let A = (() => { try { return JSON.parse(store.get(CACHE)) || {}; } catch { return {}; } })(), last = 0;
  const raw = () => `https://raw.githubusercontent.com/${SITE.repo}/${BR}/${FILE_}`, gh = () => `https://api.github.com/repos/${SITE.repo}/contents/${FILE_}`;
  const keepA = j => { if (!j || typeof j !== 'object' || !j.settings || (j.v || 0) < (A.v || 0)) return; A = j; // старіша копія не скасовує щойно виданий доступ
    try { store.set(CACHE, JSON.stringify(j)); } catch {} };
  /* fresh: одразу після видачі доступу; звичайна адреса оновлюється із затримкою до 5 хвилин */
  async function pull(fresh) {
    if (!fresh && Date.now() - last < 5e4) return; last = Date.now();
    const get = async (u, h) => { const r = await fetch(u, { headers: h, cache: 'no-store', signal: AbortSignal.timeout(6000) }); if (!r.ok) throw new Error(r.status); return r.json(); };
    try { keepA(fresh ? await get(gh() + '?ref=' + BR, { Accept: 'application/vnd.github.raw+json' }) : await get(raw())); }
    catch { if (fresh) try { keepA(await get(raw())); } catch {} }
  }
  const conf = () => ({ ...DEF, ...(A.settings || {}) });
  async function settle() {
    const s = st(), g = A.grants || {}; let ch = 0;
    for (const p of s.payments) { const x = p.code && g[await sha(p.code)]; if (x && p.status !== 'paid') { p.status = 'paid'; p.t = x.t; ch = 1; const i = s.invites.find(i => i.id === p.invite_id); if (i && i.status === 'pending') i.status = 'active'; } else if (!x && p.status === 'paid' && A.grants) { p.status = 'revoked'; ch = 1; } }
    if (ch) save(s); return s;
  }
  const until = s => s.payments.filter(p => p.status === 'paid' && p.product !== 'single').sort((a, b) => a.t - b.t).reduce((u, p) => Math.max(u, p.t) + (p.product === 'week' ? 7 : 30) * DAY, 0);
  const order = (s, product, invite_id) => { const id = Math.max(0, ...s.payments.map(p => p.id)) + 1; s.payments.unshift({ id, invite_id, product, amount: +conf()['price_' + product], status: 'waiting', created: Date.now(), payer: '', code: PRE[product] + '-' + rnd(8, AB) }); return id; };
  const link = async (i, g) => SITE.url + '#/g/' + await pack({ i: i.id, g: g.id, n: g.name, l: g.letter, f: i.kind === 'single' ? 0 : 1, d: Object.fromEntries(Object.entries(i.data).filter(([, v]) => v && v.length)) });

  async function call(method, url, b = {}) {
    let m;
    if (url === '/api/me') {
      if (!/^#\/[gr]\//.test(location.hash)) await pull(/^#\/pay\//.test(location.hash) && st().payments.some(p => p.status === 'claimed')); else pull();
      const s = await settle(), u = until(s);
      return { user: s.invites.length || s.payments.length || s.free ? { code: '', freeUsed: !!s.free, planUntil: u > Date.now() ? u : 0 } : null, invites: s.invites, payments: s.payments, unread: s.invites.reduce((n, i) => n + i.guests.filter(g => g.seen === 0).length, 0), canLook: false, config: { types: C.TYPES, themes: C.THEMES, max: C.MAX, pay: { card: !!conf().card_number }, ...conf() } };
    }
    if (url === '/api/text') return Local(method, url, b);
    if (url === '/api/invites') {
      need(b.accept === true, 'Спершу прийми правила сервісу.'); const s = await settle(), plan = until(s) > Date.now(), kind = !s.free ? 'free' : plan ? 'plan' : b.product === 'single' ? 'single' : 'plan-wait', wait = kind === 'single' || kind === 'plan-wait';
      if (wait) need(conf().card_number, 'Не вдалося отримати дані для оплати. Перевір інтернет і спробуй ще раз.');
      const data = clean(b.data, kind !== 'single'), T = C.TYPES[data.type], id = rnd(10), guests = b.data.guests.slice(0, T.multi ? C.MAX.guests : 1).map(g => ({ id: rnd(6), name: str(g.name, C.MAX.name), letter: T.multi ? str(g.letter, C.MAX.letter) : '', seen: 1 }));
      const i = { id, type: data.type, kind: wait && kind !== 'single' ? 'plan' : kind, status: wait ? 'pending' : 'active', created: Date.now(), data, guests }; for (const g of guests) g.url = await link(i, g);
      s.invites.unshift(i); if (kind === 'free') s.free = 1; const payment = wait ? order(s, b.product, id) : null; save(s); return { id, payment };
    }
    if (method === 'DELETE') { const s = st(), id = url.split('/').pop(); s.invites = s.invites.filter(i => i.id !== id); s.payments = s.payments.filter(p => p.invite_id !== id || p.status !== 'waiting'); save(s); return { ok: true }; }
    if (url === '/api/seen') { const s = st(); s.invites.forEach(i => i.guests.forEach(g => g.seen = 1)); save(s); return { ok: true }; }
    if (url === '/api/payments') { const s = st(), old = s.payments.find(p => p.product === b.product && !p.invite_id && p.status === 'waiting' && p.amount === +conf()['price_' + b.product]), id = old ? old.id : order(s, b.product, null); save(s); return { id }; }
    if ((m = /^\/api\/payments\/(\d+)\/claim$/.exec(url))) { const s = st(), p = s.payments.find(p => p.id === +m[1]); if (p && p.status !== 'paid') p.status = 'claimed'; save(s); return { ok: true }; }
    if ((m = /^\/api\/i\/([\w-]+)$/.exec(url))) {
      const o = await unpack(m[1]); need(o.d && typeof o.d === 'object', 'Посилання пошкоджено.'); const d = clean(o.d, !!o.f), s = st(), k = str(o.i, 20) + '.' + str(o.g, 20), owner = s.invites.some(i => i.id === o.i), a = !owner && s.answers[k] || {};
      return { ...d, owner, guest: { name: str(o.n, C.MAX.name), letter: str(o.l, C.MAX.letter) }, hasSecret: !!d.secret, answer: a.a || null, pickedWhen: a.w, pickedPlace: a.p, pickedOption: a.o, reply: a.r, back: a.a ? await back(o, a) : null };
    }
    if ((m = /^\/api\/i\/([\w-]+)\/answer$/.exec(url))) {
      const o = await unpack(m[1]), d = clean(o.d, !!o.f), s = st(), y = b.answer === 'yes'; need(!s.invites.some(i => i.id === o.i), 'Це твоє запрошення. Відповісти на нього може лише гість.');
      const a = { a: b.answer, w: y ? b.when : '', p: y ? b.place : '', o: y ? b.option : '', r: y ? str(b.reply, C.MAX.reply) : '', t: Date.now() }; s.answers[str(o.i, 20) + '.' + str(o.g, 20)] = a; save(s); return { ok: true, secret: y ? d.secret : '', back: await back(o, a) };
    }
    no('Ця дія тут недоступна.');
  }
  const back = async (o, a) => SITE.url + '#/r/' + await pack({ i: o.i, g: o.g, n: o.n, y: o.d.type, q: o.d.question, ...a });
  /* автор відкрив відповідь гостя */
  async function reply(t) {
    const o = await unpack(t); need(['yes', 'no', 'maybe'].includes(o.a), 'Посилання пошкоджено.');
    const r = { answer: o.a, name: str(o.n, C.MAX.name), type: has(C.TYPES, o.y) ? o.y : 'date', question: str(o.q, C.MAX.question), picked_when: isWhen(o.w) ? o.w : '', picked_place: str(o.p, C.MAX.place), picked_option: str(o.o, C.MAX.option), reply: str(o.r, C.MAX.reply), answered: +o.t || 1 };
    const s = st(), i = s.invites.find(i => i.id === o.i), g = i?.guests.find(g => g.id === o.g); r.mine = !!g;
    if (g && (g.answered || 0) <= r.answered) { for (const k of ['answer', 'picked_when', 'picked_place', 'picked_option', 'reply', 'answered']) g[k] = r[k]; save(s); }
    return r;
  }
  /* код тарифу з іншого пристрою */
  async function useCode(v) {
    const c = need(parse(v), 'Такого коду немає. Перевір, чи введено його повністю.'); need(c.product !== 'single', 'Це код разового запрошення. Він діє лише в браузері, де його створено.');
    await pull(true); need((A.grants || {})[await sha(c.code)], 'Оплату за цим кодом ще не підтверджено.'); const s = st(); if (!s.payments.some(p => p.code === c.code)) { const id = order(s, c.product, null), p = s.payments.find(p => p.id === id); p.code = c.code; p.status = 'claimed'; } save(s);
  }

  /* адмінка: ключ GitHub живе лише до закриття вкладки */
  const tok = v => { try { return v === undefined ? sessionStorage.getItem('gh') : v ? sessionStorage.setItem('gh', v) : sessionStorage.removeItem('gh'); } catch { return null; } };
  const auth = async (method, body, t = tok()) => {
    const r = await fetch(gh() + (method === 'GET' ? `?ref=${BR}&t=${Date.now()}` : ''), { method, headers: { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), cache: 'no-store' }).catch(() => no('Немає зв\'язку з GitHub. Перевір інтернет.'));
    if (r.status === 401) { tok(''); throw Object.assign(new Error('GitHub не прийняв ключ. Він неправильний або його термін минув.'), { status: 401 }); }
    if (r.status === 409 || r.status === 422) throw Object.assign(new Error('Список щойно змінився. Спробуй ще раз.'), { status: 409 });
    if (r.status === 403 || r.status === 404) no('Ключ не має права змінювати цей репозиторій. Потрібен дозвіл Contents: Read and write.');
    if (!r.ok) no('GitHub відповів помилкою ' + r.status + '.'); return r.json();
  };
  const read = async t => { const j = await auth('GET', null, t); return { sha: j.sha, d: JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\s/g, '')), c => c.charCodeAt(0)))) }; };
  async function edit(fn, message) {
    for (let k = 0; ; k++) { const { sha, d } = await read(); d.settings ||= {}; d.grants ||= {}; await fn(d); d.v = Math.max(Date.now(), (d.v || 0) + 1); let s = ''; for (const c of new TextEncoder().encode(JSON.stringify(d, null, 1))) s += String.fromCharCode(c); try { await auth('PUT', { message, branch: BR, sha, content: btoa(s) }); keepA(d); return d; } catch (e) { if (e.status !== 409 || k) throw e; } }
  }
  const admin = {
    on: () => !!tok(), login: async t => { t = t.trim(); need(/^[\w-]{20,}$/.test(t), 'Встав ключ повністю.'); keepA((await read(t)).d); tok(t); }, logout: () => tok(''),
    data: async () => { const { d } = await read(); keepA(d); return { settings: { ...DEF, ...d.settings }, grants: d.grants || {} }; }, parse,
    grant: async code => { const c = need(parse(code), 'Код має вигляд 7-ABCD2345. Перевір його.'), h = await sha(c.code); return edit(d => { need(!d.grants[h], 'За цим кодом доступ уже видано.'); d.grants[h] = { p: c.product, a: +({ ...DEF, ...d.settings })['price_' + c.product], t: Date.now(), n: c.code.slice(0, -5) + '…' }; }, 'Видано доступ'); },
    revoke: h => edit(d => { delete d.grants[h]; }, 'Скасовано доступ'),
    settings: v => { const o = {}; for (const k in DEF) if (k in v) o[k] = str(v[k], 100); for (const k of ['price_single', 'price_week', 'price_month']) need(/^[1-9]\d{0,5}$/.test(o[k]), 'Ціна має бути цілим числом від 1.'); o.card_number = o.card_number.replace(/\s/g, ''); need(!o.card_number || /^\d{16}$/.test(o.card_number), 'Номер картки має 16 цифр.'); return edit(d => { d.settings = { ...d.settings, ...o }; }, 'Оновлено налаштування'); },
  };
  return { call, reply, useCode, admin, fresh: () => pull(true) };
})();
