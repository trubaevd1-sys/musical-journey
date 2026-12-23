'use strict';
/* ───────── стан ───────── */
let ME = { user: null, config: null, invites: [], payments: [], unread: 0 };
const blank = () => ({ type: '', from: '', guests: [{ name: '', letter: '' }], whenBy: 'me', when: '', placeBy: 'me', place: '', text: '', ask: '', options: [], question: '', theme: '', noMode: 'plain', secret: '' });
let D = blank(), PH = [], VO = '', rec = null, tone = 'tender', product = 'single', method = '', accept = false, errs = {}, back = 0, at = '';
try { D = { ...D, ...JSON.parse(sessionStorage.getItem('draft') || '{}') }; } catch {}
const keep = () => { try { sessionStorage.setItem('draft', JSON.stringify(D)); } catch {} };
const cfg = () => ME.config, T = () => cfg().types[D.type];
const freeNow = () => !ME.user?.freeUsed, planNow = () => !!ME.user?.planUntil, fullNow = () => freeNow() || planNow();
async function load() { ME = await api('GET', '/api/me'); }
const ROOT = LOCAL ? '' : '/'; // запрошення на сервері має адресу /i/…, тож шлях до головної повний
const go = h => { if (location.hash === h) render(); else location.hash = h; };
const top_ = () => scrollTo(0, 0);
const plate = (i = 0) => [D.from, D.guests[i]?.name || ''];
const pickTheme = () => { if (!D.themed || !D.theme) D.theme = TYPE[D.type]?.[fullNow() ? 'th' : 'base'] || (fullNow() ? 'gold' : 'sunset'); };
/* Показати сторінку: розмітка, розташування, тема й сцена */
const set = (html, { layout = 'page', theme = 'gold', stage } = {}) => {
  document.body.className = layout.split(' ').map(x => 'L-' + x).join(' '); paint(theme); app.innerHTML = html;
  if (stage) show(stage); else { scene = null; stage3d?.hide(true); }
};
const head = () => `<header class="top"><a class="brand" href="#/">${esc(BRAND)}</a><nav><a href="#/prices">Ціни</a><a href="#/my">Мої${ME.unread ? `<span class="badge" aria-label="нових відповідей: ${ME.unread}">${ME.unread}</span>` : ''}</a></nav></header>`;
const legal = () => `<footer class="legal"><a class="link" href="#/doc/privacy">Приватність</a><a class="link" href="#/doc/terms">Умови</a><a class="link" href="#/doc/offer">Оферта</a><a class="link" href="#/help">Підтримка</a></footer>`;
const page = (title, body, w = '') => `${head()}<div class="page stack ${w}"><h1>${title}</h1>${body}${legal()}</div>`;
const side = (title, body, stage) => { const k = title + stage.type, f = at !== k; at = k; set(`${head()}<section class="panel ${f ? 'in' : ''}"><h1>${title}</h1>${body}${legal()}</section>`, { layout: 'side', theme: stage.theme, stage }); };
const img = t => im('type-' + t);

/* ───────── приводи, плани й запитання, які легко взяти готовими ───────── */
const QUICK = [
  { type: 'coffee', ask: 'Смаколик? Відмова не приймається', text: 'Терміново потрібне щось солодке й ти. Саме в такому порядку. Або навпаки.', options: ['Круасан', 'Морозиво', 'Щось із матчею'] },
  { type: 'movie', ask: 'Серіал, плед і ти?', text: 'Обіцяю не дивитися наступну серію без тебе. З тебе лише гарний настрій.', options: ['Комедія', 'Щось страшне', 'Аніме'] },
  { type: 'walk', ask: 'Дали зарплату. Гуляємо?', text: 'Маю гроші й нуль планів. Рятуй, поки я не витрачаю все на дурниці.', options: ['Торговий центр', 'Щось смачне', 'Куди очі дивляться'] },
  { type: 'date', ask: 'Без приводу. Просто хочу тебе бачити', text: 'Свята немає. Просто з тобою будь-який вечір стає кращим.', options: [] },
  { type: 'walk', ask: 'Побачення за нуль гривень?', text: 'Захід сонця безкоштовний, розмови теж. Лишилося знайти компанію, і я вже знаю яку.', options: ['Захід сонця', 'Прогулянка з музикою', 'Лавка й довгі розмови'] },
  { type: 'walk', ask: 'Вийдеш подихати на пів години?', text: 'Без макіяжу, планів і серйозних розмов. Просто пройдемося.', options: [] },
];
const IDEAS = { date: ['Захід сонця', 'Готуємо разом', 'Настільні ігри', 'Кіно просто неба'], coffee: ['Кава з собою', 'Круасан', 'Матча', 'Морозиво'], walk: ['Парк', 'Набережна', 'Невідома вулиця', 'Прогулянка з музикою'], movie: ['Кінотеатр', 'Вдома з пледом', 'Комедія', 'Щось страшне'] };
const ASKS = ['Яка пісня зараз про тебе?', 'Який вечір був би для тебе ідеальним?', 'Про що можеш говорити годинами?', 'Що тебе востаннє дуже насмішило?'];
const canOpt = t => IDEAS[t] !== undefined;
/* голосове: до 30 секунд, запис лишається в браузері до надсилання */
const micOk = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const voiceBox = src => `<div class="voice"><button class="play" data-a="vplay" aria-label="Слухати голосове">${PLAY}</button><i class="wave" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<b style="height:${28 + Math.abs(Math.sin(i * 1.7) * 48 + Math.sin(i * .6) * 24)}%"></b>`).join('')}</i><audio preload="metadata" src="${esc(src)}"></audio></div>`;
const PLAY = '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 2.500v15l12.500-7.500z"/></svg>', STOP = '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>';
const b64 = blob => new Promise((ok, bad) => { const f = new FileReader(); f.onload = () => ok(String(f.result).replace(/;codecs=[^;,]+/, '')); f.onerror = bad; f.readAsDataURL(blob); });
async function record() {
  if (rec) return rec.stop(); let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { throw new Error('Немає доступу до мікрофона. Дозволь його в налаштуваннях браузера.'); }
  const ch = [], m = new MediaRecorder(st, { audioBitsPerSecond: 32000 }), t0 = Date.now(); rec = m; m.ondataavailable = e => e.data.size && ch.push(e.data);
  const tick = setInterval(() => { const q = Math.floor((Date.now() - t0) / 1000), b = $('[data-a=vrec]'); if (b) b.textContent = `Зупинити, 0:${pad(q)}`; if (q >= 30 || !b) m.state === 'recording' && m.stop(); }, 200);
  m.onstop = async () => { clearInterval(tick); st.getTracks().forEach(t => t.stop()); rec = null; if (Date.now() - t0 > 700 && ch.length) VO = await b64(new Blob(ch, { type: m.mimeType })); if (/^#\/new\/3/.test(location.hash)) redraw(); }; m.start(); $('[data-a=vrec]').textContent = 'Зупинити, 0:00';
}
/* картинка 9:16 для сторіс */
async function story(type, theme, title, names, name, sad) {
  const t = THEME[theme] || THEME.gold, W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, t.a); g.addColorStop(1, t.b); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffffff1c'; if (LK === 'kiss') for (let i = 0; i < 24; i++) for (let j = 0; j < 42; j++) { x.beginPath(); x.arc(i * 48 + (j % 2) * 24, j * 48, 9, 0, 7); x.fill(); } else if (LK === 'door') { x.fillStyle = '#00000014'; for (let j = 0; j < H; j += 96) x.fillRect(0, j, W, 6); }
  const p = new Image(); p.src = im(name); await p.decode(); const k = 1000 / p.width; x.drawImage(p, 40, 500, 1000, p.height * k); await document.fonts.load(`800 90px "${WD.head}"`, title);
  x.fillStyle = t.dark ? '#fff' : t.ink; x.textAlign = 'center'; let fs = LK === 'door' ? 150 : 92, L; const wrap = () => { x.font = `${LK === 'kiss' ? 400 : 800} ${fs}px "${WD.head}",sans-serif`; L = ['']; for (const w of title.split(' ')) { const q = (L.at(-1) + ' ' + w).trim(); if (x.measureText(q).width > 920 && L.at(-1)) L.push(w); else L[L.length - 1] = q; } }; wrap(); while ((L.length > 3 || L.some(l => x.measureText(l).width > 940)) && fs > 40) { fs -= 6; wrap(); }
  L.forEach((l, i) => x.fillText(l, W / 2, 330 + (i - (L.length - 1) / 2) * fs * 1.12 + fs * .35)); x.font = '600 76px Caveat'; x.fillStyle = t.dark ? '#fff' : t.ink; x.fillText(names, W / 2, 1700); x.font = `700 44px "${WD.head}",sans-serif`; x.globalAlpha = .8; x.fillText(BRAND, W / 2, 1810);
  const a = document.createElement('a'); a.download = (name === 'mood-yes' ? 'story-tak' : 'story-zaproshennya') + '.png'; a.href = c.toDataURL('image/png'); document.body.append(a); a.click(); a.remove(); toast('Картинку для сторіс збережено');
}

/* ───────── головна ───────── */
const FEATS = WEB ? ['Усі вісім тем, разом із PRO та VIP', 'Кнопка «Ні», що росте або тікає', 'Секретне повідомлення', 'Кілька гостей з особистими листами'] : ['Усі вісім тем, разом із PRO та VIP', 'До 5 фото', 'QR-серце та SMS', 'Кнопка «Ні», що росте або тікає', 'Секретне повідомлення', 'Голосове до 30 секунд'];
const PLAN_LIST = `<ul>${FEATS.map(f => `<li>${f}</li>`).join('')}</ul>`;
function plans() {
  const c = cfg(), card = (cls, t, p, sub, body) => `<div class="price ${cls}"><h3>${t}</h3><strong>${p}</strong><p class="small soft">${sub}</p>${body}</div>`;
  return `<div class="cols">${freeNow() ? card('', 'Перше запрошення', '0 <small>грн</small>', 'Один раз, з усіма функціями', `${PLAN_LIST}<button class="btn sm" data-a="new">Створити</button>`) : ''}${card('', 'Разове', `${esc(c.price_single)} <small>грн</small>`, 'Одне запрошення', '<ul><li>' + WD.perk + '</li><li>Три базові теми</li>' + (WEB ? '' : '<li>1 фото</li>') + '<li>Надсилання посиланням</li></ul><button class="btn alt sm" data-a="new">Створити</button>')}${card('', 'Тиждень', `${esc(c.price_week)} <small>грн</small>`, 'Без обмежень 7 днів', `${PLAN_LIST}<button class="btn alt sm" data-a="buy" data-v="week">${planNow() ? 'Продовжити' : 'Обрати'}</button>`)}${card('best', 'Місяць', `${esc(c.price_month)} <small>грн</small>`, 'Без обмежень 30 днів', `${PLAN_LIST}<button class="btn sm" data-a="buy" data-v="month">${planNow() ? 'Продовжити' : 'Обрати'}</button>`)}</div><p class="small soft">Тариф вимикається сам, повторно нічого не списується.</p>`;
}
const pic = (th, src) => `<div class="im" style="${ab(th)}"><img src="${im(src)}" alt="" loading="lazy"></div>`;
function vHome() {
  if (D.sent) { D = blank(); PH = []; VO = ''; keep(); }
  set(`${head()}<section class="hero"><h1 class="mark" style="--n:${Math.max(6, [...BRAND].length)}">${esc(BRAND)}</h1><div class="say"><p class="lead">${WD.lead}</p>
  <div class="plaque"><input type="text" data-m="from" aria-label="Твоє ім'я" placeholder="Твоє ім'я" maxlength="40" autocomplete="given-name" value="${esc(D.from)}"><svg viewBox="-46 -40 92 78" aria-hidden="true"><path d="${HEART}" fill="#b3172f"/></svg><input type="text" data-g="0" data-k="name" aria-label="Ім'я гостя" placeholder="Ім'я гостя" maxlength="40" autocomplete="off" value="${esc(D.guests[0].name)}"></div>
  <button class="btn wide" data-a="new">Створити запрошення</button><span class="small">${freeNow() ? 'Перше безкоштовно' : planNow() ? 'Тариф діє до ' + niceDay(ME.user.planUntil) : `Від ${esc(cfg().price_single)} грн`}</span></div></section>
  <div class="wire"></div>
  <section class="band stack"><h2>Куди покличеш?</h2><div class="gal">${Object.entries(TYPE).map(([k, t]) => `<button class="pic" style="${vars(t.th)}" data-a="start" data-v="${k}"><b>${t.name}</b><span>${t.ask}</span><img src="${img(k)}" alt="" loading="lazy"></button>`).join('')}</div><h3>Або візьми готовий привід</h3><div class="quick">${QUICK.map((q, i) => `<button data-a="quick" data-i="${i}">${q.ask}</button>`).join('')}</div></section>
  <section class="band stack" style="padding-top:20px"><h2>Що побачить гість</h2><div class="tale">${WD.tale.map(([p, th, h, t]) => `<article>${pic(th, p)}<div><h3>${h}</h3><p class="soft">${t}</p></div></article>`).join('')}</div></section>
  <section class="band stack"><h2>Ціни</h2>${plans()}</section>
  <div class="wire"></div><section class="band stack"><h2>${WD.end}</h2><div><button class="btn" data-a="new">Створити запрошення</button></div>${legal()}</section>${ME.canLook ? '<a class="btn sm lookb" href="#/look">Інший вигляд</a>' : ''}`, { layout: 'home', stage: { type: 'home', theme: 'gold', view: 'hero', names: plate() } });
}

/* ───────── майстер ───────── */
const STEPS = ['Куди покличеш?', 'Хто, коли й де', 'Твої слова', 'Оформлення', 'Перегляд', 'Останній крок'];
const E = k => errs[k] ? `<span class="err">${esc(errs[k])}</span>` : '';
const inp = (k, label, attrs = '') => `<label class="f">${label}<input type="text" data-m="${k}" value="${esc(D[k])}" class="${errs[k] ? 'bad' : ''}" ${attrs}>${E(k)}</label>`;
const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, t]) => `<button data-a="pick" data-k="${k}" data-v="${v}" aria-pressed="${D[k] === v}">${t}</button>`).join('')}</div>`;
const proTag = () => fullNow() ? '' : ' <span class="tag">тариф</span>';
const tile = (a, v, on, th, src, name, tag = '') => `<button class="tile" data-a="${a}" data-v="${v}" aria-pressed="${on}"><i style="${ab(th)}"><img src="${src}" alt="">${tag ? `<span class="tag">${tag}</span>` : ''}</i>${name}</button>`;
/* гірлянда замість смужки поступу: на кожному кроці загоряється ще один вогник */
const bulbs = n => { const x = i => 25 + i * 50, y = i => 9 + (i % 2) * 3; let d = 'M0 4'; for (let i = 0; i < 6; i++) d += `Q${x(i) - 25} ${y(i) + 9} ${x(i)} ${y(i)}`; return `<svg class="bulbs" viewBox="0 0 300 34" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${n}" aria-label="Крок ${n} з 6"><path d="${d}Q288 18 300 5"/>${STEPS.map((_, i) => `<g class="${i < n ? 'on' : ''}"><circle class="h" cx="${x(i)}" cy="${y(i) + 7}" r="12"/><circle cx="${x(i)}" cy="${y(i) + 7}" r="5.500"/></g>`).join('')}</svg>`; };
function check(step) {
  errs = {}; const t = T();
  if (step >= 1 && !t) errs.type = 'Обери тип запрошення.';
  if (step >= 2 && t) {
    if (!D.from.trim()) errs.from = 'Напиши своє ім\'я.';
    D.guests.forEach((g, i) => { if (!g.name.trim()) errs['g' + i] = 'Напиши ім\'я гостя.'; });
    if (D.whenBy === 'me' && !D.when) errs.when = 'Обери дату й час.'; else if (D.whenBy === 'me' && new Date(D.when) < new Date()) errs.when = 'Ця дата вже минула.';
    if (D.placeBy === 'me' && !D.place.trim()) errs.place = 'Напиши, де зустрінетеся.';
  }
  if (step >= 3 && !D.text.trim()) errs.text = 'Напиши кілька слів або візьми готовий текст.';
  return !Object.keys(errs).length;
}
const firstBad = n => { for (let s = 1; s <= Math.min(n, 3); s++) if (!check(s)) return s; errs = {}; return 0; };
function vNew(n) {
  const shown = errs, bad = n > 1 && firstBad(n - 1);
  if (bad) return location.replace('#/new/' + bad);
  pickTheme(); if (n === 5) return vPreview();
  errs = shown; let b = '';
  if (n === 1) b = `<div class="tiles">${Object.entries(TYPE).map(([k, t]) => tile('type', k, D.type === k, t.th, img(k), t.name)).join('')}</div>${E('type')}`;
  if (n === 2) {
    const t = T(), min = localIso(new Date());
    b = `${inp('from', 'Від кого', 'maxlength="40" autocomplete="given-name" placeholder="Твоє ім\'я"')}
    ${D.guests.map((g, i) => `<div class="${t.multi ? 'box ' : ''}stack t"><label class="f">${t.multi && D.guests.length > 1 ? 'Гість ' + (i + 1) : 'Кого запрошуєш'}<input type="text" maxlength="40" data-g="${i}" data-k="name" value="${esc(g.name)}" class="${errs['g' + i] ? 'bad' : ''}" placeholder="Ім'я">${E('g' + i)}</label>
      ${t.multi ? `<label class="f">Особистий лист<textarea style="min-height:84px" maxlength="500" data-g="${i}" data-k="letter" placeholder="Необов'язково. Побачить лише цей гість">${esc(g.letter)}</textarea></label>${D.guests.length > 1 ? `<button class="link small" data-a="gdel" data-i="${i}">Прибрати гостя</button>` : ''}` : ''}</div>`).join('')}
      ${t.multi && D.guests.length < cfg().max.guests ? '<button class="btn alt sm" data-a="gadd">Додати гостя</button>' : ''}
    <div class="stack t"><h3>Коли</h3>${t.guestPicks ? seg('whenBy', [['me', 'Обираю я'], ['guest', 'Обирає гість']]) : ''}${D.whenBy === 'me' ? `<label class="f"><input type="datetime-local" aria-label="Дата й час" data-m="when" min="${min}" value="${esc(D.when)}" class="${errs.when ? 'bad' : ''}">${E('when')}</label>` : ''}</div>
    <div class="stack t"><h3>Де</h3>${t.guestPicks ? seg('placeBy', [['me', 'Обираю я'], ['guest', 'Обирає гість']]) : ''}${D.placeBy === 'me' ? inp('place', '', 'aria-label="Місце" maxlength="120" placeholder="Адреса або назва закладу"') : ''}</div>
    ${canOpt(D.type) ? `<div class="stack t"><h3>Чим займетеся</h3><p class="small soft">Необов'язково. Додай до 4 планів, гість обере один.</p>${(D.options || []).map((o, i) => `<div class="optrow"><input type="text" data-o="${i}" maxlength="40" value="${esc(o)}" placeholder="План ${i + 1}" aria-label="План ${i + 1}"><button class="btn alt sm" data-a="odel" data-i="${i}" aria-label="Прибрати план ${i + 1}">×</button></div>`).join('')}${(D.options || []).length < 4 ? `<div class="row">${IDEAS[D.type].filter(x => !(D.options || []).includes(x)).map(x => `<button class="chip" data-a="oadd" data-v="${x}">+ ${x}</button>`).join('')}<button class="chip" data-a="oadd" data-v="">+ Свій</button></div>` : ''}</div>` : ''}`;
  }
  if (n === 3) b = `<label class="f">Головне запитання<input type="text" data-m="ask" maxlength="70" value="${esc(D.ask || '')}" placeholder="${esc(TYPE[D.type].ask)}"></label>
    <label class="f">Лист<textarea data-m="text" maxlength="700" style="min-height:180px;font-size:18px" class="${errs.text ? 'bad' : ''}" placeholder="Напиши так, як кажеш у житті">${esc(D.text)}</textarea>${E('text')}</label>
    <div class="box stack t"><h3>Бракує слів?</h3><p class="small soft">Обери настрій і візьми готовий текст, його можна змінити.</p><div class="row">${[['tender', 'Ніжно'], ['funny', 'Весело'], ['short', 'Коротко']].map(([v, l]) => `<button class="chip" data-a="tone" data-v="${v}" aria-pressed="${tone === v}">${l}</button>`).join('')}</div><button class="btn alt sm" data-a="suggest">Підібрати текст</button></div>
    ${WEB ? '' : `<div class="stack t"><h3>Голосове${proTag()}</h3>${VO ? voiceBox(VO) + '<div><button class="link small" data-a="vdel">Видалити й записати інше</button></div>' : micOk() ? '<p class="small soft">До 30 секунд. Живий голос чіпляє більше за текст.</p><div><button class="btn alt sm" data-a="vrec">Записати голосове</button></div>' : '<p class="small soft">Запис недоступний у цьому браузері. Потрібен захищений сайт (https) або цей комп\'ютер.</p>'}</div>`}
    <div class="stack t"><h3>Запитання до гостя</h3><p class="small soft">Необов'язково. Гість відповість разом із «так».</p><input type="text" data-m="question" maxlength="120" aria-label="Запитання до гостя" value="${esc(D.question || '')}" placeholder="Наприклад: ${ASKS[0]}"><div class="row">${ASKS.map(x => `<button class="chip small" data-a="qset" data-v="${x}">${x}</button>`).join('')}</div></div>`;
  if (n === 4) {
    const maxP = cfg().max.photosPlan;
    b = `<div class="themes">${Object.keys(THEME).map(k => tile('theme', k, D.theme === k, k, im('theme-' + k), THEME[k].name, TIER[cfg().themes[k]])).join('')}</div>
    ${WEB ? '' : `<div class="stack t"><h3>Фото</h3><p class="small soft">До ${maxP} фото${fullNow() ? '' : ' на тарифі, 1 у разовому'}. Їх побачить кожен, хто має посилання.</p><div class="phs">${PH.map((p, i) => `<div class="ph"><img src="${p}" alt="Фото ${i + 1}"><button data-a="phdel" data-i="${i}" aria-label="Прибрати фото ${i + 1}"><i>×</i></button></div>`).join('')}${PH.length < maxP ? '<label class="ph add" aria-label="Додати фото">+<input type="file" id="file" accept="image/*" multiple hidden></label>' : ''}</div></div>`}
    <div class="stack t"><h3>Кнопка «Ні»${proTag()}</h3>${seg('noMode', [['plain', 'Звичайна'], ['grow', 'Росте й лопається'], ['run', 'Тікає']])}<p class="small soft">${{ plain: 'Одне натискання, і відповідь надіслано.', grow: 'Росте з кожним натисканням, на п\'ятому лопається. Тоді тобі прийде відповідь «ні».', run: 'Чотири рази втікає з-під пальця, на п\'ятий здається.' }[D.noMode]}</p></div>
    ${T().romantic ? `<label class="f"><h3>Секретне повідомлення${proTag()}</h3><textarea data-m="secret" maxlength="300" style="min-height:92px" placeholder="Відкриється лише після відповіді «так»">${esc(D.secret)}</textarea></label>` : ''}`;
  }
  if (n === 6) b = vSend(); if (n !== 6) errs = {};
  const f = at !== 'new' + n; at = 'new' + n;
  set(`${head()}<section class="panel ${f ? 'in' : ''}"><div class="dots" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>${bulbs(n)}<h1>${STEPS[n - 1]}</h1>${b}
  <div class="foot">${n > 1 ? `<button class="btn alt back" data-a="step" data-n="${n - 1}">Назад</button>` : ''}${n < 6 ? `<button class="btn" data-a="next" data-n="${n}">Далі</button>` : `<button class="btn" data-a="create" ${accept ? '' : 'disabled'}>${fullNow() ? 'Отримати посилання' : `До оплати, ${esc(cfg()['price_' + product])} грн`}</button>`}</div></section>`,
  { layout: n === 2 || n === 3 ? 'side plate' : 'side', theme: D.theme, stage: { type: D.type || 'date', theme: D.theme, names: plate(), wrap: n === 6, view: n === 6 ? 'gift' : 'full' } });
}
function lost() {
  const l = [];
  if (cfg().themes[D.theme] !== 'base') l.push(`тема «${THEME[D.theme].name}» (буде «Ранок»)`);
  if (PH.length > 1) l.push(`${PH.length - 1} з ${PH.length} фото`);
  if (VO) l.push('голосове'); if (D.noMode !== 'plain') l.push('особлива кнопка «Ні»'); if (D.secret.trim() && T().romantic) l.push('секретне повідомлення'); return l;
}
function vSend() {
  const l = lost(), c = cfg(), opt = (v, t, s) => `<button class="opt" data-a="product" data-v="${v}" aria-pressed="${product === v}"><span><b>${t}</b><span class="small soft">${s}</span></span><span class="sum">${esc(c['price_' + v])} грн</span></button>`;
  const pay = freeNow() ? '<div class="price best"><strong>0 <small>грн</small></strong><p>Це твоє перше запрошення, тому доступні всі функції.</p></div>'
    : planNow() ? `<div class="price best"><strong>За тарифом</strong><p>Діє до ${niceDay(ME.user.planUntil)}. Доплачувати не треба.</p></div>`
    : `<div class="stack t">${opt('single', 'Разове', l.length ? `<b class="small" style="display:inline">Не ввійде:</b> ${esc(l.join(', '))}` : 'Лише це запрошення')}${opt('week', 'Тиждень', 'Усі функції, без обмежень')}${opt('month', 'Місяць', 'Усі функції, без обмежень')}</div>`;
  return `${pay}<label class="check"><input type="checkbox" id="accept" ${accept ? 'checked' : ''}><span>Приймаю <a href="#/doc/privacy">політику приватності</a>, <a href="#/doc/terms">умови користування</a> та <a href="#/doc/offer">публічну оферту</a></span></label>`;
}
async function shrink(f) {
  const u = URL.createObjectURL(f);
  try {
    const im = new Image(); im.src = u; await im.decode(); const k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = im.width * k; c.height = im.height * k; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .84);
  } finally { URL.revokeObjectURL(u); }
}

/* ───────── подарунок і лист ───────── */
let G = null; // { d, id, mode:'live'|'owner'|'draft', mood, no, gift }
function vPreview() { G = { d: { ...D, guest: D.guests[0], photos: PH, voice: VO, hasSecret: !!D.secret.trim() && T().romantic, answer: null }, mode: 'draft', mood: 'ask', no: 0, gift: true }; vInvite(); }
function meet(d) {
  const w = d.answer === 'yes' && d.pickedWhen || d.when, p = d.answer === 'yes' && d.pickedPlace || d.place, t = w && new Date(w);
  return `<div class="meet"><div class="day">${t ? `<b>${t.getDate()}</b>${t.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }).replace(/^\d+\s*/, '')}` : '<b>?</b>дата за тобою'}</div><div class="any">${t ? `<h3>${t.toLocaleDateString('uk-UA', { weekday: 'long' }).replace(/^./, x => x.toUpperCase())}, ${pad(t.getHours())}:${pad(t.getMinutes())}</h3>` : ''}<p>${p ? esc(p) : 'Місце обираєш ти'}</p></div></div>`;
}
const noteIcon = () => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>${music.on ? '' : '<path d="M3 3l18 18"/>'}</svg>`;
const muteLabel = () => (music.on ? 'Вимкнути' : 'Увімкнути') + ' музику';
/* на GitHub Pages гість сам повертає відповідь автору */
const ANS = { yes: 'Так!', no: 'На жаль, ні', maybe: 'Можливо, ще думаю' };
function sendBack(d) {
  const t = `${d.guest.name}: ${ANS[d.answer]}`;
  return `<div class="box stack t"><h3>Надіслати відповідь</h3><div class="row"><a class="btn sm" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(d.back)}&text=${encodeURIComponent(t)}">Telegram</a>${navigator.share ? `<button class="btn alt sm" data-a="share" data-x="${esc(t)}" data-t="${esc(d.back)}">Інший застосунок</button>` : ''}<button class="btn alt sm" data-a="copy" data-t="${esc(d.back)}">Скопіювати</button></div></div>`;
}
async function vReply(t) {
  let r; try { r = await Web.reply(t); await load(); } catch (e) { return set(page('Відповідь не відкрилася', `<p>${esc(e.message)}</p><a class="btn" href="#/">На головну</a>`)); }
  side(`${esc(r.name)}: ${ANS[r.answer]}`, `${r.picked_when || r.picked_place ? `<p class="any">${esc([r.picked_when && niceWhen(r.picked_when), r.picked_place].filter(Boolean).join(', '))}</p>` : ''}${r.picked_option ? `<p class="any">План: <b>${esc(r.picked_option)}</b></p>` : ''}${r.reply ? `<p class="any quote">${r.question ? `<span class="soft">${esc(r.question)}</span><br>` : ''}«${esc(r.reply)}»</p>` : ''}<p class="small soft">${r.mine ? 'Відповідь збережено в розділі «Мої».' : 'Щоб відповідь з\'явилася в розділі «Мої», відкрий це посилання в браузері, де ти створював(ла) запрошення.'}</p><a class="btn" href="${r.mine ? '#/my' : '#/'}">${r.mine ? 'До моїх запрошень' : 'На головну'}</a>`, { type: r.type, theme: 'gold', mood: r.answer === 'yes' ? 'yes' : 'sad', names: ['', r.name] });
  if (r.answer === 'yes') burst(innerWidth / 2, innerHeight * .3);
}
function vInvite() {
  const { d, mode, mood: m } = G, t = TYPE[d.type], ro = mode !== 'live', from = esc(d.from), name = esc(d.guest.name || 'Гість'), sees = ro ? 'побачить' : 'вже бачить', send = WEB && !ro && d.back ? sendBack(d) : '', got = send ? `Залишився один крок: надішли відповідь, щоб ${from} її побачив(ла).` : '';
  const body = m === 'pick' ? `<h1>Чудово! Ще одна дрібниця</h1>${d.whenBy === 'guest' ? `<label class="f">Коли тобі зручно?<input type="datetime-local" id="pw" min="${localIso(new Date())}" value="${esc(d.pickedWhen || '')}"></label>` : ''}${d.placeBy === 'guest' ? `<label class="f">Де зустрінемося?<input type="text" id="pp" maxlength="120" value="${esc(d.pickedPlace || '')}" placeholder="Адреса або назва закладу"></label>` : ''}${d.options?.length ? `<div class="stack t"><h3>Що обираєш?</h3><div class="row" id="po">${d.options.map(o => `<button class="chip" data-a="opick" data-v="${esc(o)}" aria-pressed="${d.pickedOption === o}">${esc(o)}</button>`).join('')}</div></div>` : ''}<label class="f">${d.question ? esc(d.question) : 'Хочеш щось додати?'}<textarea id="pr" maxlength="300" style="min-height:92px" placeholder="${d.question ? 'Твоя відповідь' : 'Необов\'язково'}">${esc(d.reply || '')}</textarea></label><span class="err" id="pe" role="alert"></span><button class="btn" data-a="pickok">Підтвердити</button><div><button class="link" data-a="mood" data-v="ask">Повернутися</button></div>`
    : m === 'yes' ? `<h1>${t.yes}</h1><p>${got || `${from} ${sees} твою відповідь.`}</p>${send}${meet(d)}${d.pickedOption ? `<p>Ваш план: <b>${esc(d.pickedOption)}</b></p>` : ''}${d.hasSecret ? (G.open ? `<div class="pers any pop">${esc(d.secret)}</div>` : '<button class="seal2" data-a="secret">Тут є секрет. Торкнися</button>') : ''}`
    : m === 'no' ? `<h1>Ех, шкода</h1><p>Зайчик трохи поплаче й заспокоїться. ${got || `${from} ${sees} твою відповідь.`}</p>${send}`
    : m === 'maybe' ? `<h1>Зайчик чекатиме</h1><p>${got || `${from} ${sees}, що ти ще думаєш.`} Коли вирішиш, повернися за цим самим посиланням.</p>${send}`
    : `<span class="to any">${name},</span><h1 class="any">${esc(d.ask || t.ask)}</h1>${d.voice ? voiceBox(photo(d.voice, 1)) : ''}<p class="txt any">${esc(d.text)}</p>${d.guest.letter ? `<div class="pers any">${esc(d.guest.letter)}</div>` : ''}${d.photos?.length ? `<div class="shots" tabindex="0" aria-label="Фото">${d.photos.map((p, i) => `<figure><img src="${mode === 'draft' ? p : esc(photo(p))}" alt="Фото ${i + 1} від автора"></figure>`).join('')}</div>` : ''}${meet(d)}<span class="sign any">${from}</span>`;
  const ans = m === 'ask' ? `<div class="answers ${d.noMode === 'plain' || !d.noMode ? 'line' : ''}" ${mode === 'draft' ? 'style="position:static;padding-bottom:0"' : ''}><button class="btn yes" data-a="ans" data-v="yes">Так!</button><div class="two"><button class="btn alt" data-a="ans" data-v="maybe">Можливо</button><button class="btn alt no" data-a="ans" data-v="no">Ні</button></div></div>`
    : m === 'pick' ? '' : `<button class="btn alt" data-a="mood" data-v="ask">${ro ? 'Назад до запрошення' : 'Змінити відповідь'}</button>`;
  const links = mode === 'live' ? `<div class="legal"><a class="link" href="${ROOT}#/">Створити своє запрошення</a><a class="link" href="${ROOT}#/help/${WEB ? '' : esc(G.id)}">Поскаржитися</a></div>` : '';
  set(`${ro ? `<div class="pv">Так це бачить гість. Реакція:<button class="link" data-a="mood" data-v="yes">на «так»</button><button class="link" data-a="mood" data-v="no">на «ні»</button></div>` : ''}<button class="mute" ${ro ? 'style="top:62px"' : ''} data-a="mute" aria-label="${muteLabel()}" ${G.gift ? 'hidden' : ''}>${noteIcon()}</button>
  <section class="panel letter ${G.gift || G.seen ? '' : 'in'} ${G.seen ? 'swapin' : ''}">${body}${m === 'ask' ? links + ans : ans + links}${mode === 'draft' ? '<div class="foot"><button class="btn alt back" data-a="step" data-n="4">Змінити</button><button class="btn" data-a="next" data-n="5">Далі</button></div>' : ''}</section>
  ${G.gift ? `<div class="gift"><div><span class="to any">${name},</span><h1 class="any">${WD.gift(from)}</h1></div><div><button class="btn" data-a="env">${WD.go[0]}</button>${ro ? '<button class="link" data-a="skip">Одразу до листа</button>' : ''}</div></div>` : ''}`,
  { layout: G.gift ? 'gift' : 'side letter', theme: d.theme, stage: { type: d.type, theme: d.theme, mood: m === 'yes' ? 'yes' : m === 'no' || m === 'maybe' ? 'sad' : 'ask', names: [d.from, d.guest.name], wrap: G.gift, view: G.gift ? 'gift' : 'full' } });
}
function mood(m) { G.seen = 1; G.mood = m; G.no = 0; G.gift = false; if (m === 'yes') G.open = false; vInvite(); top_(); if (m === 'yes') { if (noGL) burst(innerWidth / 2, innerHeight * .3); navigator.vibrate?.([30, 40, 60]); } }
async function answer(a, extra = {}) {
  const r = await api('POST', `/api/i/${G.id}/answer`, { answer: a, ...extra });
  Object.assign(G.d, { answer: a, secret: r.secret, back: r.back, pickedWhen: extra.when, pickedPlace: extra.place, pickedOption: extra.option, reply: extra.reply }); mood(a);
}
async function onAnswer(v, el) {
  if (G.mode !== 'live') return toast('Це перегляд: відповісти може лише гість.');
  if (v === 'no' && G.d.noMode !== 'plain') {
    G.no++; const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (G.no < 5) {
      if (G.d.noMode === 'grow') { el.style.transformOrigin = '100% 100%'; el.style.transform = `scale(${1 + G.no * .24})`; el.style.zIndex = 4; el.textContent = ['', 'Точно?', 'Ой, росту', 'Обережно', 'Зараз лусну!'][G.no]; }
      else { const b = $('.answers').getBoundingClientRect(), o = el.style.translate.split(' ').map(parseFloat), l = r.left - (o[0] || 0), left = G.no % 2 ? b.left : b.right - r.width; el.style.transition = 'translate .25s ease-out'; el.style.zIndex = 4; el.style.translate = `${left - l}px ${[0, -76, -8, -150, -60][G.no]}px`; el.textContent = ['', 'Не впіймаєш', 'І тут ні', 'Я швидка!', 'Втомилася'][G.no]; }
      navigator.vibrate?.(15); return;
    }
    el.style.visibility = 'hidden'; burst(cx, cy, 60, ['#fff3e8', '#ff9aac', '#f0b55f'], 10); await new Promise(r => setTimeout(r, 450));
  }
  if (v === 'yes' && (G.d.whenBy === 'guest' || G.d.placeBy === 'guest' || G.d.options?.length || G.d.question)) return mood('pick');
  await answer(v);
}
async function openGuest(id) {
  let d; try { d = await api('GET', '/api/i/' + id); } catch (e) { return set(`<section class="panel in"><h1>Запрошення не відкрилося</h1><p>${esc(e.message)}</p><a class="btn" href="${ROOT}#/">На головну</a></section>`, { layout: 'side', theme: 'lavender', stage: { type: 'walk', mood: 'sad', theme: 'lavender', names: ['', ''] } }); }
  G = { d, id, mode: d.owner ? 'owner' : 'live', mood: d.owner ? 'ask' : d.answer || 'ask', no: 0, gift: d.owner || !d.answer }; vInvite();
}
/* Стрічка розв'язується, спалахують вогники, у романтичних типах виростає серце, потім з'являється лист */
let skipLove = null;
async function openGift() {
  const g = G; if (!g?.gift || g.opening) return;
  g.taps = (g.taps || 0) + 1; if (WD.taps > 1) music.hit(LK, g.taps); stage3d?.tap(g.taps); navigator.vibrate?.(25);
  if (g.taps < WD.taps) { const b = $('.gift .btn'); if (b) b.textContent = WD.go[g.taps]; return; }
  g.opening = true; const rom = cfg().types[g.d.type].romantic, gl = stage3d && !calm;
  $('.gift')?.classList.add('bye'); document.body.classList.add('L-open'); music.start(g.d.type); navigator.vibrate?.(20); stage3d?.open();
  if (gl) {
    show({ ...scene, wrap: false, view: wide.matches ? 'full' : 'gift' }); await sleep(1300);
    if (rom && g.gift && G === g) { try { await document.fonts.load(`700 60px '${WD.head}'`, 'Ятебелюб'); } catch {} const l = stage3d.love(['Я тебе', 'люблю']); skipLove = l.skip; await l.ready; skipLove = null; await sleep(420); }
  } else { await sleep(calm ? 0 : 200); if (rom) await loveCard(); }
  if (g.gift && G === g) toLetter();
}
function toLetter() {
  G.gift = false; G.seen = 1; document.body.className = 'L-side L-letter'; $('.gift')?.remove(); $('.panel').classList.add('in'); const b = $('.mute'); b.hidden = false; b.innerHTML = noteIcon(); b.setAttribute('aria-label', muteLabel()); top_();
  show({ ...scene, wrap: false, view: 'full' });
}
/* запасне серце для пристроїв без 3D */
function loveCard() {
  return new Promise(done => {
    const l = document.createElement('div'); l.className = 'love pop'; l.innerHTML = `<svg class="beat" viewBox="-60 -50 120 100" role="img" aria-label="Я тебе люблю"><defs><linearGradient id="lg" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ff5f82"/><stop offset="1" stop-color="#c20d35"/></linearGradient></defs><path d="${HEART}" transform="scale(1.300)" fill="url(#lg)"/><text text-anchor="middle" font-family="Unbounded,Rubik,sans-serif" font-weight="700" font-size="11.500" letter-spacing="-.4" fill="#fff8ef"><tspan x="0" y="-12">Я тебе</tspan><tspan x="0" y="3">люблю</tspan></text></svg>`; document.body.append(l);
    const off = () => { if (l.dataset.x) return; l.dataset.x = 1; l.classList.remove('pop'); l.classList.add('out'); burst(innerWidth / 2, innerHeight / 2, 90); setTimeout(() => { l.remove(); done(); }, 380); }; l.onclick = off; setTimeout(off, 2200);
  });
}

/* ───────── мої запрошення ───────── */
const ST = { yes: ['yes', 'Так!'], no: ['no', 'Ні'], maybe: ['maybe', 'Можливо'] };
const STAT = { pending: 'Чекає на оплату', active: '', expired: 'Термін посилання минув', blocked: 'Заблоковано через скаргу' };
function vMy() {
  const c = ME.invites.map(i => {
    const pay = ME.payments.find(p => p.invite_id === i.id);
    return `<article class="it"><header>${pic(TYPE[i.type].th, 'type-' + i.type)}<div style="padding-right:16px"><h3>${TYPE[i.type].name}</h3><p class="small soft">${i.data.when ? esc(niceWhen(i.data.when)) : 'Дату обирає гість'}</p>${STAT[i.status] ? `<p class="small"><b>${STAT[i.status]}</b></p>` : ''}</div></header><div class="in">
    ${i.guests.map(g => `<div class="g"><div class="row sp"><b class="any">${esc(g.name)}</b>${g.answer ? `<span class="st ${ST[g.answer][0]}">${ST[g.answer][1]}${g.seen ? '' : ' <span class="badge">нове</span>'}</span>` : i.status === 'active' ? `<span class="soft small">${WEB ? 'Відповіді ще немає' : g.opened ? 'Відкрито, думає' : 'Ще не відкрито'}</span>` : ''}</div>${g.picked_option ? `<p class="small any">План: <b>${esc(g.picked_option)}</b></p>` : ''}${g.reply ? `<p class="small any quote">${i.data.question ? `<span class="soft">${esc(i.data.question)}</span><br>` : ''}«${esc(g.reply)}»</p>` : ''}${g.picked_when || g.picked_place ? `<p class="small any">${esc([g.picked_when && niceWhen(g.picked_when), g.picked_place].filter(Boolean).join(', '))}</p>` : ''}</div>`).join('')}
    <div class="row sp" style="padding-top:14px">${i.status === 'active' ? `<a class="btn sm" href="#/share/${i.id}">Поділитися</a>${i.guests.some(g => g.answer === 'yes') ? `<button class="btn alt sm" data-a="story" data-v="yes" data-id="${i.id}">У сторіс</button>` : ''}` : i.status === 'pending' && pay ? `<a class="btn sm" href="#/pay/${pay.id}">${pay.status === 'claimed' ? 'Перевіряємо оплату' : 'Оплатити'}</a>` : '<span></span>'}<button class="link small" data-a="del" data-id="${i.id}">Видалити</button></div></div></article>`;
  }).join('');
  set(page('Мої запрошення', `${planNow() ? `<p>Тариф діє до ${niceDay(ME.user.planUntil)}.</p>` : ''}${ME.payments.filter(p => !p.invite_id && ['waiting', 'claimed', 'rejected'].includes(p.status) && p.product !== 'single').map(p => `<a class="box row sp" style="text-decoration:none" href="#/pay/${p.id}"><b>Тариф: ${p.product === 'week' ? 'тиждень' : 'місяць'}</b><span class="small">${{ waiting: 'Чекає на оплату', claimed: 'Перевіряємо', rejected: 'Переказ не знайдено' }[p.status]}</span></a>`).join('')}
  ${c || '<p class="lead">Тут з\'являться твої запрошення й відповіді на них.</p>'}<div><button class="btn" data-a="new">Створити запрошення</button></div>
  ${WEB ? `<div class="box stack t"><h3>Інший пристрій</h3><p class="small soft">Запрошення й відповіді зберігаються лише в цьому браузері. Не очищай його дані, щоб їх не втратити. Оплачений тариф можна відкрити й на іншому пристрої за кодом оплати.</p>${ME.payments.filter(p => p.status === 'paid' && p.product !== 'single').map(p => `<p>${WHAT[p.product]}: <b>${esc(p.code)}</b></p>`).join('')}<form id="cf" class="stack t"><label class="f">Код оплати<input type="text" id="cc" autocomplete="off" placeholder="7-ABCD2345"></label><button class="btn sm">Відкрити тариф</button></form></div>` : `<div class="box stack t"><h3>Інший пристрій</h3><p class="small soft">Запрошення прив'язані до цього браузера. Збережи ключ, щоб відкрити їх деінде. Хто має ключ, той має доступ до всього тут.</p><div class="row">${ME.user ? '<button class="btn alt sm" data-a="key">Скопіювати ключ</button>' : ''}<button class="link small" data-a="restore">У мене є ключ</button></div><form id="rf" class="stack t" hidden><label class="f">Ключ доступу<input type="text" id="rk" autocomplete="off"></label><button class="btn sm">Відновити</button></form></div>`}`));
  if (ME.unread) api('POST', '/api/seen', {}).then(() => { ME.unread = 0; $('nav .badge')?.remove(); }).catch(() => {});
}
const local = () => /^(localhost|127\.|\[::1)/.test(location.hostname), lan = () => /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
function vShare(id) {
  const i = ME.invites.find(x => x.id === id); if (!i || i.status !== 'active') return go('#/my'); const full = i.kind !== 'single';
  side('Запрошення готове', `${WEB ? '<p class="box small">Запрошення вміщено в саме посилання, тому воно довге. Гість відповість і надішле тобі відповідь: відкрий її в цьому браузері.</p>' : LOCAL ? '<p class="box small"><b>Пробний режим.</b> Ти бачиш усе, як гість. Щоб отримати посилання для інших, запусти сайт на сервері.</p>' : local() || lan() ? `<p class="box small"><b>Сервіс поки без хостингу.</b> ${local() ? 'Це посилання відкриється лише на цьому комп\'ютері.' : 'Це посилання відкриється лише у твоїй мережі Wi-Fi.'}</p>` : ''}
  ${i.guests.map((g, n) => { const u = WEB ? g.url : LOCAL ? '#/i/' + g.id : location.origin + '/i/' + g.id; return `<section class="box stack t"><h2 class="any">${esc(g.name)}</h2>${FILE ? `<div><a class="btn sm" href="${u}">Переглянути очима гостя</a></div></section>` : `<p class="small soft any">${esc(WEB ? u.slice(0, 64) + '…' : u)}</p><div class="row"><button class="btn sm" data-a="copy" data-t="${esc(u)}">Скопіювати</button><a class="btn sm" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(WD.sms)}">Telegram</a>${navigator.share ? `<button class="btn alt sm" data-a="share" data-t="${esc(u)}">Надіслати</button>` : ''}<a class="btn alt sm" href="${WEB ? esc(u) : '/i/' + g.id}" target="_blank">Переглянути</a>${full && !WEB ? `<button class="btn alt sm" data-a="qr" data-t="${esc(u)}" data-n="${n}">QR-серце</button><a class="btn alt sm" href="sms:?&body=${encodeURIComponent(WD.sms + ': ' + u)}">SMS</a>` : ''}</div><div id="qr${n}"></div></section>`}`; }).join('')}
  ${i.guests.length > 1 ? '<p class="small soft">У кожного гостя своє посилання. Не переплутай, інакше хтось прочитає чужий лист.</p>' : ''}<button class="btn alt" data-a="story" data-v="ask" data-id="${i.id}">Картинка для сторіс</button><a class="btn alt" href="#/my">До моїх запрошень</a>`, { type: i.type, theme: i.data.theme, names: [i.data.from, i.guests[0]?.name], wrap: true, view: 'gift' });
}

/* ───────── ціни, оплата ───────── */
const vPrices = () => set(page('Ціни', plans(), 'w'));
const WHAT = { single: 'Разове запрошення', week: 'Тариф на тиждень', month: 'Тариф на місяць' };
const marks = a => `<span class="marks">${a.map(x => `<span>${x}</span>`).join('')}</span>`;
/* банк не завжди показує коментар, тож код можна надіслати й напряму */
const tellCode = p => { const c = cfg().support_contact, tg = /^@?([A-Za-z]\w{4,31})$/.exec(c) || /^(?:https:\/\/)?t\.me\/(\w{5,32})$/.exec(c); return c ? `<p class="small">Забув(ла) коментар або банк його не показує? Надішли код: ${tg ? `<a href="https://t.me/${tg[1]}?text=${encodeURIComponent(`Переказ ${p.amount} грн, код ${p.code}`)}" target="_blank" rel="noopener">написати в Telegram</a>` : `<b class="any">${esc(c)}</b>`}.</p>` : ''; };
function vPay(id) {
  const p = ME.payments.find(x => x.id === +id); if (!p) return go('#/my');
  const c = cfg(), inv = ME.invites.find(i => i.id === p.invite_id), ty = inv?.type || 'propose', th = inv?.data.theme || 'gold', st = m => ({ type: ty, theme: th, mood: m, names: inv ? [inv.data.from, inv.guests[0]?.name] : ['', ''] });
  if (p.status === 'paid') return side('Оплачено', `<p>${p.product === 'single' ? 'Запрошення активне.' : `Тариф діє до ${niceDay(ME.user.planUntil)}.`}</p>${inv ? `<a class="btn" href="#/share/${p.invite_id}">Отримати посилання</a>` : '<button class="btn" data-a="new">Створити запрошення</button>'}`, st('yes'));
  if (p.status === 'cancelled') return go('#/my');
  if (back === p.id) return side('Перевіряємо оплату', '<div class="spin"></div><p>Чекаємо на підтвердження від банку, зазвичай це кілька секунд. Вкладку можна закрити: оплата зарахується сама.</p><div><button class="link" data-a="payagain">Обрати інший спосіб</button></div>', st('ask'));
  if (p.status === 'claimed' && method !== 'again') return side('Перевіряємо переказ', `<p>Переказ підтверджує людина, тож це може зайняти трохи часу. Ця сторінка оновиться сама.</p>${WEB ? `<div class="box stack t"><span class="small soft">Твій код</span><span class="big">${esc(p.code)}</span>${tellCode(p)}</div><button class="btn" data-a="paycheck">Перевірити зараз</button>` : ''}${c.pay.mono || c.pay.liqpay ? '<div><button class="link" data-a="payagain">Ще не платив(ла), обрати інший спосіб</button></div>' : ''}`, st('ask'));
  const M = []; if (c.pay.mono) M.push(['mono', c.pay.liqpay ? 'Google Pay, Apple Pay, картка' : 'Google Pay, Apple Pay або картка', 'Захищена сторінка monobank', ['Google Pay', 'Apple Pay', 'Visa', 'Mastercard']]);
  if (c.pay.liqpay) M.push(['liqpay', c.pay.mono ? 'LiqPay і Приват24' : 'Google Pay, Apple Pay або картка', 'Захищена сторінка LiqPay', ['Google Pay', 'Apple Pay', 'Приват24', 'Visa', 'Mastercard']]);
  if (c.pay.card) M.push(['card', 'Переказ на картку', 'Підтверджуємо вручну, не миттєво']);
  if (p.status === 'revoked') return side('Доступ скасовано', '<p>Оплату за цим кодом скасовано. Якщо це помилка, напиши в підтримку.</p><a class="btn alt" href="#/help">Підтримка</a>', st('ask'));
  if (!M.length) return side('Оплату ще не підключено', '<p>Запрошення збережено в розділі «Мої». Спробуй пізніше або напиши в підтримку.</p><a class="btn alt" href="#/help">Підтримка</a>', st('ask'));
  if (!M.some(m => m[0] === method)) method = M[0][0];
  side('Оплата', `<div class="row sp"><span>${WHAT[p.product]}</span><span class="big">${p.amount} грн</span></div>${p.status === 'rejected' ? '<p class="err">Переказ не знайдено. Перевір суму й дані платника або обери інший спосіб.</p>' : ''}
  <div class="stack t">${M.map(([k, t, s, m]) => `<button class="opt" data-a="method" data-v="${k}" aria-pressed="${method === k}"><span><b>${t}</b><span class="small soft">${s}</span>${m ? marks(m) : ''}</span></button>`).join('')}</div>
  ${method === 'card' ? `<div class="box stack t"><span class="small soft">Картка${c.card_owner ? ', ' + esc(c.card_owner) : ''}</span><span class="big">${esc(niceCard(c.card_number))}</span><span class="small soft">${WEB ? 'Обов\'язково додай цей код у коментар до переказу' : 'Код для коментаря до переказу'}</span><span class="big">${esc(p.code || ME.user.code)}</span><div class="row"><button class="btn alt sm" data-a="copy" data-t="${esc(c.card_number)}">Скопіювати номер</button><button class="btn alt sm" data-a="copy" data-t="${esc(p.code || ME.user.code)}">Скопіювати код</button></div></div>
  <form id="pf" class="stack" data-id="${p.id}">${WEB ? tellCode(p) : `<label class="f">Хто переказав<input type="text" id="payer" maxlength="80" value="${esc(p.payer || ME.user.code)}"><span class="small soft">Код із коментаря або ПІБ власника картки</span></label>`}<button class="btn">Я переказав(ла) гроші</button></form>`
    : `<button class="btn" data-a="payon" data-id="${p.id}">Оплатити ${p.amount} грн</button><p class="small soft">Дані картки вводяться на сторінці платіжного сервісу, ми їх не бачимо й не зберігаємо. Google Pay та Apple Pay з'являться там, якщо їх підтримує твій пристрій.</p>`}`, st('ask'));
}

/* ───────── підтримка й документи ───────── */
function vHelp(gid) {
  if (WEB) { const c = cfg().support_contact, iss = `https://github.com/${SITE.repo}/issues/new`; return set(page('Підтримка', `<p>Напиши, що саме ти робиш, що мало статися і що сталося натомість. Якщо питання про оплату, додай код.</p>${c ? `<p class="big any">${esc(c)}</p>` : `<p>Поки що звернення приймаємо на GitHub. Вони відкриті для всіх, тож не пиши там особистих даних.</p><a class="btn" target="_blank" rel="noopener" href="${iss}">Написати на GitHub</a>`}`)); }
  set(page('Підтримка', `<p>${cfg().support_contact ? `Напиши тут або на ${esc(cfg().support_contact)}.` : 'Опиши, що сталося, і ми відповімо на твій контакт.'}</p><form id="hf" class="stack" data-g="${esc(gid || '')}"><label class="f">Тема<select id="ht"><option value="payment">Оплата</option><option value="link">Посилання не відкривається</option><option value="content" ${gid ? 'selected' : ''}>Скарга на запрошення</option><option value="other">Інше</option></select></label>
  <label class="f">Що сталося<textarea id="hb" maxlength="2000" placeholder="Що ти робиш, що мало статися і що сталося натомість"></textarea></label><label class="f">Куди відповісти<input type="text" id="hc" maxlength="100" placeholder="Телефон, пошта або Telegram"></label><span class="err" id="he" role="alert"></span><button class="btn">Надіслати</button></form>`));
}
function vDoc(k) {
  const c = cfg(), who = esc(c.owner_name || '[власник не вказаний]'), ct = esc(c.support_contact || 'розділ «Підтримка»');
  const life = +c.link_days ? `Посилання діє ${esc(c.link_days)} дн. від активації.` : 'Посилання діє, доки автор не видалить запрошення.';
  const docs = {
    privacy: ['Політика приватності', `<p>Дані обробляє ${who}. Зв'язок: ${ct}.</p><h3>Що ми зберігаємо</h3><ul><li>імена, тексти, фото, голосові, відповіді гостей, дату й місце, які вводить автор;</li><li>відповідь гостя та обрані ним дату й місце, а також час відкриття запрошення;</li><li>суму, час і спосіб оплати, а для переказу ще ПІБ або код платника. Даних картки ми не отримуємо;</li><li>звернення до підтримки й залишений контакт.</li></ul><h3>Файли cookie</h3><p>Один файл cookie впізнає твій браузер, щоб показувати твої запрошення. Реклами й сторонньої аналітики немає.</p><h3>Хто це бачить</h3><p>Запрошення бачить кожен, хто має посилання. Відповідь бачить автор. Платіжному сервісу передаємо лише суму й номер замовлення. Більше нікому дані не продаємо й не передаємо, крім випадків, передбачених законом.</p><h3>Видалення</h3><p>Кнопка «Видалити» в розділі «Мої» одразу стирає запрошення, фото й відповіді. Щоб видалити решту даних, напиши в підтримку. Неоплачені запрошення стираються через 7 днів.</p>`],
    terms: ['Умови користування', `<h3>Що можна</h3><p>Створювати запрошення для знайомих людей і надсилати їх особисто.</p><h3>Чого не можна</h3><ul><li>погрожувати, ображати, переслідувати чи видавати себе за іншу людину;</li><li>додавати чужі фото без згоди, інтимні зображення або незаконний вміст;</li><li>розсилати спам чи збирати чужі дані.</li></ul><h3>Відповідь гостя</h3><p>Гість вільно обирає «так», «ні» або «можливо» й може змінити рішення. Ефекти кнопки «Ні» жартівливі: відповідь «ні» завжди доходить до автора.</p><h3>Скарги</h3><p>На запрошення можна поскаржитися кнопкою внизу. Якщо воно порушує умови, ми його заблокуємо.</p><h3>Доступ</h3><p>${life} Доступ до розділу «Мої» прив'язаний до браузера, тому збережи ключ.</p>`],
    offer: ['Публічна оферта', `<p>${who} пропонує послугу створення електронних запрошень на умовах нижче. Оплата означає згоду з ними.</p><h3>Послуга й ціна</h3><ul><li>перше запрошення: безкоштовно;</li><li>разове: ${esc(c.price_single)} грн, базова тема, 1 фото, посилання;</li><li>тариф: ${esc(c.price_week)} грн за 7 днів або ${esc(c.price_month)} грн за 30 днів, усі функції.</li></ul><h3>Оплата</h3><p>${c.pay.mono || c.pay.liqpay ? 'Через платіжний сервіс або переказом на картку, залежно від доступних способів.' : 'Переказом на картку з кодом у коментарі.'} Послуга починає діяти після підтвердження оплати. Тариф завершується автоматично й сам не продовжується. Надіслані за тарифом запрошення працюють і після його завершення.</p><h3>Повернення</h3><p>Якщо послугу не надано з вини сервісу, кошти повертаємо повністю. Для цього напиши в підтримку й укажи свій код.</p><h3>Реквізити</h3><p>${who}. Зв'язок: ${ct}.</p>`],
  };
  if (WEB) {
    docs.privacy[1] = `<p>Сайт веде ${who}. Зв'язок: ${ct}.</p><h3>Де твої дані</h3><ul><li>запрошення й відповіді зберігаються у твоєму браузері та в самому посиланні. Бази даних сайт не має;</li><li>кожен, хто має посилання, може прочитати все, що в ньому є, зокрема секретне повідомлення;</li><li>для оплати ти передаєш код і робиш переказ у своєму банку. Дані твоєї картки ми не отримуємо;</li><li>список підтверджених кодів відкритий, але містить лише їхні відбитки, суму й дату, без імен.</li></ul><h3>Сторонні сервіси</h3><p>Сайт розміщено на GitHub Pages, тож GitHub бачить технічні дані, як-от IP-адресу. Реклами й аналітики немає.</p><h3>Видалення</h3><p>Кнопка «Видалити» прибирає запрошення з твого браузера. Уже надіслане посилання відкликати не можна.</p>`;
    docs.terms[1] = docs.terms[1].replace(/<h3>Скарги[\s\S]*/, '<h3>Скарги</h3><p>Якщо тобі надіслали образливе запрошення, напиши в підтримку.</p><h3>Доступ</h3><p>Запрошення й відповіді прив\'язані до браузера. Тариф на іншому пристрої відкриває код оплати. Надіслане посилання працює без обмеження в часі.</p>').replace('відповідь «ні» завжди доходить до автора', 'відповісти «ні» можна завжди');
    docs.offer[1] = docs.offer[1].replace('базова тема, 1 фото, посилання', 'базова тема, посилання');
  }
  const d = docs[k] || docs.terms; set(page(d[0], `<div class="doc stack t">${d[1]}</div><button class="btn alt" data-a="back">Назад</button>`));
}

/* ───────── адмінка ───────── */
let AT = 'payments', AD = null;
async function vAdmin() {
  try { AD = await api('GET', '/api/admin/data'); } catch (e) {
    if (e.status !== 401) return toast(e.message);
    return set(`<div class="page stack" style="max-width:460px;min-height:100svh;align-content:center"><h1>Адмінка</h1><form id="lf" class="stack"><label class="f">Пароль<input type="password" id="lp" autocomplete="current-password"></label><span class="err" id="le" role="alert"></span><button class="btn">Увійти</button></form></div>`);
  }
  drawAdmin();
}
function drawAdmin() {
  const d = AD, P = { single: 'Разове', week: 'Тиждень', month: 'Місяць' }, tm = t => new Date(t).toLocaleString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const tbl = (h, rows, none) => rows.length ? `<div class="tblw"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p>${none}</p>`;
  const tabs = { payments: ['Оплати', d.payments.filter(p => p.status === 'claimed').length], complaints: ['Скарги', d.complaints.filter(c => c.status === 'new').length], invites: ['Запрошення', 0], pay: ['Способи оплати', d.refunds.length], settings: ['Тарифи й дані', 0] };
  const F = (k, l, h = '') => `<label class="f">${l}<input type="text" name="${k}" value="${esc(d.settings[k])}">${h ? `<span class="small soft">${h}</span>` : ''}</label>`;
  const body = {
    payments: () => tbl(['Коли', 'Код', 'Платник', 'Що', 'Сума', ''], d.payments.map(p => [tm(p.created), `<b>${esc(p.code)}</b>`, esc(p.payer || 'ще не вказано'), P[p.product], p.amount + ' грн', p.status === 'paid' ? `<b class="st yes">Оплачено</b>${p.online ? `<br><span class="small soft">${esc(p.online.replace('mono', 'monobank').replace('liqpay', 'LiqPay').replace('google', 'Google Pay').replace('apple', 'Apple Pay').replace(' pan', ' картка').replace('gpay', 'Google Pay').replace('apay', 'Apple Pay').replace(' card', ' картка'))}</span>` : ''}` : `<div class="row"><button class="btn sm" data-a="apay" data-id="${p.id}" data-ok="1">Підтвердити</button>${p.status === 'claimed' ? `<button class="link small" data-a="apay" data-id="${p.id}">Не знайдено</button>` : `<span class="soft small">${p.status === 'rejected' ? 'Відхилено' : 'Ще не платив(ла)'}</span>`}</div>`]), 'Платежів ще немає.'),
    complaints: () => tbl(['Коли', 'Тема', 'Опис', 'Контакт', ''], d.complaints.map(c => [tm(c.created), { payment: 'Оплата', link: 'Посилання', content: 'Скарга', other: 'Інше' }[c.topic], `<div style="min-width:220px;white-space:pre-wrap;overflow-wrap:anywhere">${esc(c.body)}</div>${c.invite_id ? `<span class="small soft">Запрошення ${esc(c.invite_id)}</span>` : ''}`, esc(c.contact), `<button class="link small" data-a="acomp" data-id="${c.id}" data-done="${c.status === 'new' ? 1 : ''}">${c.status === 'new' ? 'Вирішено' : 'Відкрити знову'}</button>`]), 'Скарг немає.'),
    invites: () => '<p class="small soft">Тексти, імена й фото тут навмисно не показуються.</p>' + tbl(['Коли', 'Номер', 'Тип', 'Автор', 'Відповіді', ''], d.invites.map(i => [tm(i.created), esc(i.id), TYPE[i.type].name, esc(i.code), `${i.answers} з ${i.guests}`, i.status === 'pending' ? 'Чекає на оплату' : `<button class="link small" data-a="ablock" data-id="${esc(i.id)}" data-b="${i.status === 'active' ? 1 : ''}">${i.status === 'active' ? 'Заблокувати' : 'Розблокувати'}</button>`]), 'Запрошень ще немає.'),
    pay: () => `${d.refunds.length ? `<div class="box stack t"><h3>Треба повернути гроші</h3><p class="small">Ці оплати надійшли, але зарахувати їх нікуди: платіж уже закрито або сума інша. Поверни їх у кабінеті сервісу.</p>${d.refunds.map(k => `<div class="row sp"><span class="any">${tm(k.created)}, ${esc(k.code)}, ${k.amount} грн, ${esc(k.ext_id)}</span><button class="btn alt sm" data-a="aref" data-id="${esc(k.id)}">Повернуто</button></div>`).join('')}</div>` : ''}<div class="cols">${d.pay.mono ? `
      <div class="price"><div class="row sp"><h3>monobank</h3>${d.pay.mono ? '<b class="st yes">Підключено</b>' : ''}</div><p class="small soft">Google Pay, Apple Pay і картки. Потрібен ФОП або компанія.</p>${d.pay.mono ? '<button class="btn alt sm" data-a="akey" data-v="mono" data-off="1">Вимкнути</button>' : '<p class="small">Підключи еквайринг у кабінеті <a href="https://web.monobank.ua" target="_blank" rel="noopener">web.monobank.ua</a>, створи токен і встав його сюди.</p><label class="f">Токен<input type="password" id="k-mono" autocomplete="off"></label><button class="btn sm" data-a="akey" data-v="mono">Перевірити й підключити</button>'}</div>` : ''}${d.pay.liqpay ? `
      <div class="price"><div class="row sp"><h3>LiqPay</h3>${d.pay.liqpay ? `<b class="st yes">${d.test ? 'Тестовий режим' : 'Підключено'}</b>` : ''}</div><p class="small soft">Google Pay, Apple Pay, Приват24 і картки.</p>${d.pay.liqpay ? `${d.test ? '<p class="small">Ключі тестові: гроші не списуються, а запрошення активуються.</p>' : ''}<button class="btn alt sm" data-a="akey" data-v="liqpay" data-off="1">Вимкнути</button>` : '<p class="small">Створи компанію на <a href="https://www.liqpay.ua" target="_blank" rel="noopener">liqpay.ua</a> і скопіюй пару ключів. Для проби підійдуть тестові.</p><label class="f">Публічний ключ<input type="text" id="k-pub" autocomplete="off"></label><label class="f">Приватний ключ<input type="password" id="k-prv" autocomplete="off"></label><button class="btn sm" data-a="akey" data-v="liqpay">Підключити</button>'}</div>` : ''}
      <div class="price"><div class="row sp"><h3>Переказ на картку</h3>${d.pay.card ? '<b class="st yes">Увімкнено</b>' : ''}</div><p class="small soft">Без договору, але кожен переказ підтверджуєш вручну у вкладці «Оплати».</p><button class="btn alt sm" data-a="atab" data-v="settings">Вказати картку</button></div></div>`,
    settings: () => `<form id="sf" class="stack"><div class="set">${F('price_single', 'Разове, грн')}${F('price_week', 'Тиждень, грн')}${F('price_month', 'Місяць, грн')}${F('card_number', 'Номер картки', 'Для ручних переказів. Порожньо: спосіб вимкнено')}${F('card_owner', 'Отримувач переказу')}${F('owner_name', 'Власник сервісу для документів', 'ФОП або ПІБ')}${F('support_contact', 'Контакт підтримки')}${F('link_days', 'Скільки днів діє посилання', '0 означає без обмеження')}</div><button class="btn">Зберегти</button></form>`,
  }[AT]();
  set(`<div class="page w stack" style="padding-top:36px"><div class="row sp"><h1>Адмінка</h1><button class="link" data-a="alogout">Вийти</button></div><div class="nums">${[[d.stats.income + ' грн', 'отримано'], [d.stats.invites, 'активних запрошень'], [d.stats.answers, 'відповідей'], [d.stats.users, 'авторів']].map(([a, b]) => `<div><b>${a}</b><span class="small soft">${b}</span></div>`).join('')}</div>
  <div class="row">${Object.entries(tabs).map(([k, [l, n]]) => `<button class="chip" data-a="atab" data-v="${k}" aria-pressed="${AT === k}">${l}${n ? `<span class="badge">${n}</span>` : ''}</button>`).join('')}</div>${body}</div>`);
}

/* адмінка на GitHub Pages */
async function vWebAdmin() {
  const lay = b => set(`<div class="page stack" style="padding-top:36px;max-width:860px">${b}</div>`);
  if (Web.admin.on()) try { AD = await Web.admin.data(); } catch (e) { toast(e.message); if (e.status !== 401) return lay(`<h1>Адмінка</h1><p>${esc(e.message)}</p><div class="row"><button class="btn sm" data-a="wout">Ввести інший ключ</button></div>`); }
  if (!Web.admin.on()) { const u = 'https://github.com/settings/personal-access-tokens/new?' + new URLSearchParams({ name: BRAND + ' admin', target_name: SITE.repo.split('/')[0], expires_in: 90, contents: 'write' });
    return lay(`<h1>Адмінка</h1><p>Увійти може лише власник сайту, за своїм ключем GitHub.</p><form id="wl" class="stack"><label class="f">Ключ GitHub<input type="password" id="wt" autocomplete="current-password"></label><span class="err" id="we" role="alert"></span><button class="btn">Увійти</button></form><div class="box stack t"><h3>Де взяти ключ</h3><ol class="stack t" style="padding-left:20px"><li><a href="${esc(u)}" target="_blank" rel="noopener">Відкрий сторінку створення ключа</a> й увійди у свій GitHub.</li><li>У Repository access обери Only select repositories, а в списку ${esc(SITE.repo.split('/')[1])}.</li><li>У Permissions має стояти Contents: Read and write.</li><li>Натисни Generate token, скопіюй ключ і встав сюди.</li></ol><p class="small soft">Нікому його не показуй: з ним можна змінити сайт і номер картки. Сторінка забуде ключ, коли закриєш вкладку, тож збережи його в менеджері паролів.</p></div><a class="link" href="#/">На головну</a>`); }
  const g = Object.entries(AD.grants).sort((a, b) => b[1].t - a[1].t), F = (k, l, h = '') => `<label class="f">${l}<input type="text" name="${k}" value="${esc(AD.settings[k])}">${h ? `<span class="small soft">${h}</span>` : ''}</label>`;
  lay(`<div class="row sp"><h1>Адмінка</h1><button class="link" data-a="wout">Вийти</button></div><div class="nums"><div><b>${g.reduce((n, x) => n + (+x[1].a || 0), 0)} грн</b><span class="small soft">підтверджено</span></div><div><b>${g.length}</b><span class="small soft">доступів видано</span></div></div>
  <form id="wg" class="box stack"><h2>Дати доступ</h2><p class="small soft">Знайди переказ у своєму банку, перевір суму та введи код із коментаря. На початку коду видно, за що платили: 1 це разове (${esc(AD.settings.price_single)} грн), 7 це тиждень (${esc(AD.settings.price_week)} грн), 30 це місяць (${esc(AD.settings.price_month)} грн).</p><label class="f">Код із переказу<input type="text" id="wc" autocomplete="off" autocapitalize="characters" placeholder="7-ABCD2345"></label><span class="err" id="we" role="alert"></span><button class="btn">Дати доступ</button></form>
  <h2>Видані доступи</h2>${g.length ? `<div class="tblw"><table><thead><tr><th>Коли</th><th>Код</th><th>Що</th><th>Сума</th><th></th></tr></thead><tbody>${g.map(([h, x]) => `<tr><td>${new Date(x.t).toLocaleString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td><td><b>${esc(x.n)}</b></td><td>${esc(WHAT[x.p])}</td><td>${esc(x.a)} грн</td><td><button class="link small" data-a="wrev" data-id="${esc(h)}">Скасувати</button></td></tr>`).join('')}</tbody></table></div>` : '<p>Поки що нікому.</p>'}
  <h2>Ціни й дані</h2><form id="ws" class="stack"><div class="set">${F('price_single', 'Разове, грн')}${F('price_week', 'Тиждень, грн')}${F('price_month', 'Місяць, грн')}${F('card_number', 'Номер картки', 'Її побачить кожен, хто платить')}${F('card_owner', 'Отримувач переказу')}${F('support_contact', 'Контакт для покупців', 'Наприклад, @нік у Telegram')}${F('owner_name', 'Власник сервісу для документів', 'ФОП або ПІБ')}</div><button class="btn">Зберегти</button><p class="small soft">Для відвідувачів зміни з'являться протягом 5 хвилин.</p></form><a class="link" href="#/">На головну</a>`);
}

/* ───────── дії ───────── */
const redraw = () => { const y = scrollY; render(); scrollTo(0, y); };
const ACT = {
  start: el => { at = ''; accept = false; ACT.type(el); },
  new: () => { if (D.sent) { D = blank(); PH = []; VO = ''; keep(); } accept = false; go('#/new/1'); },
  type: el => { D.type = el.dataset.v; delete errs.type; const t = T(); if (!t.multi) D.guests = [{ name: D.guests[0].name, letter: '' }]; if (!t.guestPicks) D.whenBy = D.placeBy = 'me'; if (!canOpt(D.type)) D.options = []; if (!t.romantic) D.secret = ''; pickTheme(); keep(); if (at === 'new1') redraw(); else go('#/new/2'); },
  step: el => go('#/new/' + el.dataset.n),
  next: el => { const n = +el.dataset.n; if (n <= 3 && !check(n)) { render(); const b = $('.bad') || $('.err'); b?.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); b?.focus?.({ preventScroll: true }); errs = {}; return; } go('#/new/' + (n + 1)); },
  pick: el => { D[el.dataset.k] = el.dataset.v; keep(); redraw(); },
  theme: el => { D.theme = el.dataset.v; D.themed = 1; keep(); redraw(); },
  tone: el => { tone = el.dataset.v; redraw(); },
  suggest: async () => { D.text = (await api('POST', '/api/text', { type: D.type, tone, not: D.text })).text; keep(); redraw(); },
  gadd: () => { D.guests.push({ name: '', letter: '' }); keep(); redraw(); $$('[data-k=name]').at(-1).focus(); },
  gdel: el => { D.guests.splice(+el.dataset.i, 1); keep(); redraw(); },
  phdel: el => { PH.splice(+el.dataset.i, 1); redraw(); },
  product: el => { product = el.dataset.v; redraw(); },
  create: async () => {
    const r = await api('POST', '/api/invites', { data: { ...D, options: (D.options || []).filter(o => o.trim()) }, photos: PH, voice: VO, accept, product });
    D.sent = true; keep(); await load(); go(r.payment ? '#/pay/' + r.payment : '#/share/' + r.id); if (!r.payment) burst(innerWidth / 2, innerHeight * .3);
  },
  ans: el => onAnswer(el.dataset.v, el), mood: el => mood(el.dataset.v), env: () => { openGift(); }, skip: () => { stage3d?.open(); toLetter(); },
  pickok: async () => {
    const w = $('#pw')?.value, p = $('#pp')?.value.trim();
    if ($('#pw') && (!w || new Date(w) < new Date())) return $('#pe').textContent = 'Обери дату й час, які ще не минули.';
    if ($('#pp') && !p) return $('#pe').textContent = 'Напиши, де зустрінемося.'; if ($('#po') && !G.d.pickedOption) return $('#pe').textContent = 'Обери один із планів.'; await answer('yes', { when: w, place: p, option: G.d.pickedOption || '', reply: $('#pr')?.value.trim() || '' });
  },
  quick: el => { ACT.new(); const { type, ...q } = QUICK[el.dataset.i]; D = { ...blank(), from: D.from, guests: [D.guests[0]], type, ...q, options: [...q.options] }; pickTheme(); keep(); go('#/new/2'); },
  oadd: el => { (D.options ||= []).push(el.dataset.v); keep(); redraw(); if (!el.dataset.v) $$('[data-o]').at(-1).focus(); }, odel: el => { D.options.splice(+el.dataset.i, 1); keep(); redraw(); },
  qset: el => { D.question = el.dataset.v; keep(); redraw(); }, vrec: () => record(), vdel: () => { VO = ''; redraw(); },
  vplay: el => { const a = el.parentElement.querySelector('audio'), done = () => { el.innerHTML = PLAY; el.parentElement.classList.remove('on'); }; if (!a.paused) { a.pause(); return done(); } if (music.on) { music.stop(); const m = $('.mute'); if (m) m.innerHTML = noteIcon(); } a.onended = done; el.innerHTML = STOP; el.parentElement.classList.add('on'); return a.play().catch(() => { done(); throw new Error('Не вдалося відтворити голосове.'); }); },
  opick: el => { G.d.pickedOption = el.dataset.v; $$('#po .chip').forEach(b => b.setAttribute('aria-pressed', b === el)); $('#pe').textContent = ''; },
  story: el => { const i = ME.invites.find(x => x.id === el.dataset.id), y = el.dataset.v === 'yes', g = i.guests.find(g => g.answer === 'yes') || i.guests[0]; return story(i.type, y ? 'sunset' : i.data.theme, y ? 'Мені сказали «так»!' : i.data.ask || TYPE[i.type].ask, `${i.data.from} і ${g.name}`, y ? 'mood-yes' : 'type-' + i.type); },
  secret: el => { G.open = true; const r = el.getBoundingClientRect(); vInvite(); burst(r.left + r.width / 2, r.top, 40); },
  mute: el => { music.on ? music.stop() : music.start(G.d.type); el.innerHTML = noteIcon(); el.setAttribute('aria-label', muteLabel()); },
  copy: el => copy(el.dataset.t), share: el => navigator.share({ title: BRAND, text: el.dataset.x || WD.sms, url: el.dataset.t }).catch(() => {}),
  qr: el => { const b = $('#qr' + el.dataset.n); if (b.firstChild) return b.innerHTML = ''; b.className = 'stack t'; const c = document.createElement('canvas'); c.className = 'qr'; drawQrHeart(c, el.dataset.t); const a = document.createElement('a'); a.className = 'btn sm'; a.textContent = 'Зберегти картинку'; a.download = 'pidemo-qr.png'; a.href = c.toDataURL('image/png'); b.append(c, a); },
  del: async el => { if (!confirm((WEB ? 'Видалити запрошення й відповіді з цього браузера? Уже надіслане посилання й далі відкриватиметься.' : 'Видалити запрошення разом із фото й відповідями? Посилання перестане працювати.'))) return; await api('DELETE', '/api/invites/' + el.dataset.id); await load(); redraw(); },
  key: async () => copy((await api('POST', '/api/key', {})).key), restore: () => { $('#rf').hidden = false; $('#rk').focus(); },
  buy: async el => { const r = await api('POST', '/api/payments', { product: el.dataset.v }); await load(); go('#/pay/' + r.id); },
  back: () => history.back(),
  paycheck: async () => { await Web.fresh(); await load(); render(); if (/^#\/pay/.test(location.hash) && !$('.stack .st') && ME.payments.some(p => p.id === +location.hash.split('/')[2] && p.status === 'claimed')) toast('Поки не підтверджено. Спробуй трохи згодом.'); },
  wrev: async el => { if (!confirm('Скасувати цей доступ?')) return; await Web.admin.revoke(el.dataset.id); toast('Скасовано'); vWebAdmin(); }, wout: () => { Web.admin.logout(); vWebAdmin(); },
  method: el => { method = el.dataset.v; redraw(); }, payagain: () => { back = 0; method = 'again'; redraw(); },
  payon: async el => {
    el.disabled = true; el.textContent = 'Відкриваємо оплату…';
    try {
      const r = await api('POST', `/api/payments/${el.dataset.id}/checkout`, { provider: method });
      if (r.paid) { await load(); return render(); }
      if (!r.fields) return location.assign(r.url);
      const f = document.createElement('form'); f.method = 'POST'; f.action = r.url; f.acceptCharset = 'utf-8'; for (const k in r.fields) { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = r.fields[k]; f.append(i); } document.body.append(f); HTMLFormElement.prototype.submit.call(f);
    } catch (e) { redraw(); throw e; }
  },
  akey: async el => { const p = el.dataset.v; if (el.dataset.off) { if (!confirm('Вимкнути цей спосіб оплати?')) return; await api('POST', '/api/admin/keys', { provider: p, off: true }); } else { const r = await api('POST', '/api/admin/keys', p === 'mono' ? { provider: p, token: $('#k-mono').value } : { provider: p, public: $('#k-pub').value, private: $('#k-prv').value }); toast('Підключено' + (r.name ? ': ' + r.name : '')); } vAdmin(); },
  aref: async el => { if (!confirm('Гроші вже повернено платнику?')) return; await api('POST', '/api/admin/refunds/' + el.dataset.id, {}); vAdmin(); },
  atab: el => { AT = el.dataset.v; drawAdmin(); }, alogout: async () => { await api('POST', '/api/admin/logout', {}); vAdmin(); },
  apay: async el => { if (el.dataset.ok && !confirm('Гроші справді надійшли на картку?')) return; await api('POST', '/api/admin/payments/' + el.dataset.id, { ok: !!el.dataset.ok }); vAdmin(); },
  acomp: async el => { await api('POST', '/api/admin/complaints/' + el.dataset.id, { done: !!el.dataset.done }); vAdmin(); },
  ablock: async el => { await api('POST', '/api/admin/invites/' + el.dataset.id, { block: !!el.dataset.b }); vAdmin(); },
};
let busy = false;
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el || busy) return; busy = true;
  try { await ACT[el.dataset.a](el); } catch (x) { console.error(x); toast(x.message); } finally { busy = false; }
});
document.addEventListener('input', e => {
  const t = e.target; if (t.dataset.o !== undefined) { D.options[+t.dataset.o] = t.value; delete D.sent; keep(); return; } if (t.dataset.m) { D[t.dataset.m] = t.value; delete D.sent; keep(); } else if (t.dataset.g !== undefined && t.dataset.k) { D.guests[+t.dataset.g][t.dataset.k] = t.value; delete D.sent; keep(); } else return;
  t.classList.remove('bad'); t.parentElement.querySelector('.err')?.remove();
  if (scene && (t.dataset.m === 'from' || t.dataset.k === 'name')) show({ ...scene, names: plate(+t.dataset.g || 0) });
});
/* камера наближається до таблички, поки вводять імена, і до зайчиків, поки пишуть лист */
const look = e => { if (!scene || !/^#\/new\/[23]/.test(location.hash)) return; const d = e.type === 'focusin' ? e.target.dataset : {}, n = d.m === 'from' || d.k === 'name', view = n ? 'plate' : d.m === 'text' ? 'face' : 'full'; if (view !== scene.view || n) show({ ...scene, view, names: plate(+d.g || 0) }); };
document.addEventListener('focusin', look); document.addEventListener('focusout', look);
document.addEventListener('pointerdown', () => skipLove?.());
document.addEventListener('change', async e => {
  if (e.target.id === 'accept') { accept = e.target.checked; $('[data-a=create]').disabled = !accept; }
  if (e.target.id === 'file') { for (const f of [...e.target.files].slice(0, cfg().max.photosPlan - PH.length)) try { PH.push(await shrink(f)); } catch { toast('Не вдалося відкрити фото ' + f.name); } redraw(); }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); if (busy) return; busy = true; const f = e.target, v = i => $('#' + i).value;
  try {
    if (f.id === 'rf') { await api('POST', '/api/restore', { key: v('rk').trim() }); await load(); toast('Доступ відновлено'); render(); }
    if (f.id === 'pf') { await api('POST', `/api/payments/${f.dataset.id}/claim`, { payer: $('#payer')?.value }); method = ''; await load(); render(); top_(); }
    if (f.id === 'cf') { await Web.useCode(v('cc')); await load(); toast('Тариф відкрито'); render(); }
    if (f.id === 'wl') { await Web.admin.login(v('wt')); await vWebAdmin(); }
    if (f.id === 'wg') { const c = Web.admin.parse(v('wc')); if (!c) throw new Error('Код має вигляд 7-ABCD2345. Перевір його.'); const sum = AD.settings['price_' + c.product]; if (confirm(`${WHAT[c.product]}. На картку справді надійшло ${sum} грн?`)) { await Web.admin.grant(c.code); toast('Доступ видано'); await vWebAdmin(); } }
    if (f.id === 'ws') { await Web.admin.settings(Object.fromEntries(new FormData(f))); toast('Збережено'); await vWebAdmin(); }
    if (f.id === 'hf') { await api('POST', '/api/complaints', { topic: v('ht'), body: v('hb'), contact: v('hc'), guest: f.dataset.g }); set(page('Дякуємо', '<p>Звернення отримано. Відповімо на залишений контакт.</p><a class="btn" href="#/">На головну</a>')); }
    if (f.id === 'lf') { await api('POST', '/api/admin/login', { password: v('lp') }); await vAdmin(); }
    if (f.id === 'sf') { await api('POST', '/api/admin/settings', Object.fromEntries(new FormData(f))); toast('Збережено'); await vAdmin(); }
  } catch (x) { const b = $('#he') || $('#le') || $('#we'); if (b) b.textContent = x.message; else toast(x.message); } finally { busy = false; }
});

/* ───────── вибір вигляду й назви (лише власник сайту) ───────── */
const NAMES = ['Тук-тук', 'Цьом', 'Підемо?', 'Завітай', 'Вушка', 'Хоп!', 'Зая кличе'];
function vLook() {
  if (!ME.canLook) return go('#/');
  const u = (n, l) => window.IMG?.[l + '/' + n] || `/img/${l}/${n}.webp`;
  set(`<div class="page stack w pickers in"><h1>Який сайт твій?</h1><p>Торкнися варіанта, і він одразу відкриється. Обрати інший можна будь-коли.</p>
  <div class="cols3">${Object.entries(LOOKS).map(([k, l]) => `<button class="lookc" data-c="${k}" data-a="look" data-v="${k}" aria-pressed="${k === LK}"><strong>${l.brand}</strong><img src="${u('home', k)}" alt=""><span><b>${l.kind}</b>${l.about}</span></button>`).join('')}</div>
  <div class="box stack t"><h2>Назва</h2><p class="small soft">Її можна поєднати з будь-яким виглядом.</p><div class="row">${NAMES.map(n => `<button class="chip" data-a="named" data-v="${n}" aria-pressed="${n === BRAND}">${n}</button>`).join('')}</div>
  <label class="f">Або своя<input type="text" id="bn" maxlength="16" value="${esc(BRAND)}"></label><div><button class="btn sm" data-a="named">Зберегти назву</button></div></div><a class="btn alt" href="#/">На головну</a></div>`);
}
const saveLook = async (look, brand) => { await api('POST', '/api/look', { look, brand }); location.assign(LOCAL ? location.pathname + '#/' : '/#/'); location.reload(); };
Object.assign(ACT, { look: el => saveLook(el.dataset.v, LOOKS[el.dataset.v].brand), named: el => { const n = (el.dataset.v || $('#bn').value).trim(); if (!n) return toast('Напиши назву'); return saveLook(LK, n); } });

/* ───────── маршрути ───────── */
function render() {
  const [, a, b] = location.hash.split('/'); if (music.on) music.stop(); if (!['new', 'share', 'pay'].includes(a)) at = '';
  if (a === 'new') { if (D.sent) { D = blank(); PH = []; VO = ''; keep(); } return vNew(Math.min(6, Math.max(1, +b || 1))); }
  ({ my: vMy, prices: vPrices, share: vShare, pay: vPay, doc: vDoc, help: vHelp, look: vLook, i: openGuest, ...(WEB && { g: openGuest, r: vReply, admin: vWebAdmin }) }[a] || vHome)(b);
}
async function poll() {
  if (document.hidden) return; const old = ME;
  const pid = +(/^#\/pay\/(\d+)/.exec(location.hash) || [])[1], pp = pid && old.payments.find(p => p.id === pid && p.status !== 'paid');
  try { if (pp && (cfg().pay.mono || cfg().pay.liqpay)) await api('POST', `/api/payments/${pid}/check`, {}).catch(() => {}); await load(); } catch { return; }
  const news = ME.invites.flatMap(i => i.guests.filter(g => !g.seen && g.answered !== old.invites.find(x => x.id === i.id)?.guests.find(x => x.id === g.id)?.answered));
  for (const g of news.slice(0, 3)) toast(`${g.name}: ${ST[g.answer][1]}`);
  const a = location.hash.split('/')[1], ch = (x, k) => JSON.stringify(x[k]) !== JSON.stringify(ME[k]);
  if ((a === 'my' && (WEB ? !$('#cc')?.value : $('#rf')?.hidden) && (ch(old, 'invites') || ch(old, 'payments'))) || (a === 'pay' && ch(old, 'payments'))) redraw();
  else if (news.length && (!a || a === 'prices')) redraw();
}
(async () => {
  const p = LOCAL ? '/' : location.pathname; document.fonts.load('600 30px Caveat', 'Аа'); if (SITE.theme && THEME[SITE.theme]) paint(SITE.theme);
  try {
    if (FILE && await toServer()) return;
    if (p === '/admin') return await vAdmin();
    await load();
    const ret = +new URLSearchParams(location.search).get('pay'); if (p === '/' && ret) { back = ret; history.replaceState(null, '', '/#/pay/' + ret); }
    if (p.startsWith('/i/')) return await openGuest(p.slice(3));
    addEventListener('hashchange', () => { render(); top_(); }); if (ME.canLook && !LOCAL && !cfg().look && !trial && !location.hash) location.hash = '#/look'; render(); if (!FILE) setInterval(poll, WEB ? 6e4 : 12000);
    if (back) for (let i = 0; i < 12 && back; i++) { await poll(); if (ME.payments.find(p => p.id === back)?.status === 'paid') { back = 0; break; } await new Promise(r => setTimeout(r, 3000)); }
  } catch (e) { console.error(e); set(`<div class="page stack in"><h1>Не вдалося завантажити</h1><p>${esc(e.message)}</p><a class="btn" href="${esc(p)}">Спробувати ще раз</a></div>`); }
})();
