/* ───────── робота без сервера: файл відкрито подвійним кліком ───────── */
const Local = (() => {
  const C = window.CATALOG, st = () => JSON.parse(store.get('pidemo') || '{"invites":[]}'), save = s => store.set('pidemo', JSON.stringify(s)), rid = () => Math.random().toString(36).slice(2, 12);
  const no = m => { throw new Error(m); }, off = 'Це працює, коли сайт запущено на сервері. Тут пробний режим.';
  return async (method, url, b = {}) => {
    const s = st(); let m;
    if (url === '/api/me') return { user: null, invites: s.invites, payments: [], unread: 0, canLook: true, config: { types: C.TYPES, themes: C.THEMES, max: C.MAX, pay: {}, price_single: '20', price_week: '49', price_month: '99', card_number: '', owner_name: '', support_contact: '', link_days: '0' } };
    if (url === '/api/text') { const l = C.TEXTS[b.type][b.tone], o = l.filter(t => t !== b.not); return { text: o[Math.random() * o.length | 0] || l[0] }; }
    if (url === '/api/invites') { const id = rid(), { guests, ...data } = b.data; s.invites.unshift({ id, type: data.type, kind: 'free', status: 'active', created: Date.now(), data: { ...data, photos: b.photos || [], voice: b.voice || '' }, guests: guests.map(g => ({ id: rid(), name: g.name, letter: g.letter, seen: 1 })) }); save(s); return { id }; }
    if (method === 'DELETE') { s.invites = s.invites.filter(i => i.id !== url.split('/').pop()); save(s); return { ok: true }; }
    if ((m = /^\/api\/i\/(\w+)$/.exec(url))) { for (const i of s.invites) { const g = i.guests.find(g => g.id === m[1]); if (g) return { ...i.data, owner: true, guest: { name: g.name, letter: g.letter }, hasSecret: !!i.data.secret, answer: null }; } no('Такого запрошення немає в цьому браузері.'); }
    if (url === '/api/look') { store.set('look', b.look); store.set('brand', b.brand); return { ok: true }; }
    if (url === '/api/seen') return { ok: true };
    no(off);
  };
})();
/* якщо сервер запущено, переходимо на справжній сайт */
const toServer = async () => { for (const h of ['http://localhost:3000']) try { const j = await (await fetch(h + '/api/ping', { signal: AbortSignal.timeout(1200) })).json(); if (j.app === 'pidemo') { location.replace(h + '/' + location.hash); return true; } } catch {} return false; };
