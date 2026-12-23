/* ───────── вигляди сайту: назва, слова й кольори ───────── */
const SITE = window.SITE || {}, WEB = !!SITE.pages, FILE = !WEB && !/^https?:$/.test(location.protocol), LOCAL = WEB || FILE;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { throw new Error('У браузері скінчилося місце. Прибери кілька фото.'); } } };
const LOOKS = {
  door: { brand: 'Тук-тук', head: 'Sofia Sans Extra Condensed', kind: 'Двері, у які стукають', about: 'Гість стукає тричі, двері відчиняються, а за ними зайчики.', taps: 3,
    lead: 'Запрошення, у яке треба постукати. За дверима гостя чекають зайчики й твій лист.', gift: f => `${f} чекає на тебе за дверима`, go: ['Постукати', 'Ще раз', 'І ще раз'], sms: 'Постукай, тут для тебе запрошення', closed: 'Зачинені двері з табличкою імен', at: 'у кімнаті',
    tale: [['wrap-gold', 'gold', 'Двері з іменами', 'На табличці імена вас обох, а за дверима хтось шарудить.'], ['type-propose', 'sakura', 'Тук, тук, тук', 'Після третього стуку двері відчиняються, грає музика, зайчики оживають.'], ['mood-yes', 'sunset', 'Серце вибухає на «так»', 'Відповідь одразу приходить тобі. На «ні» зайчик плаче під дощем.']], perk: 'Зайчики за дверима й імена на табличці', end: 'Хтось чекає, поки ти постукаєш' },
  kiss: { brand: 'Цьом', head: 'Dela Gothic One', kind: 'Яскраві наліпки', about: 'Гість надуває серце, воно лускає, і вистрибують зайчики.', taps: 3,
    lead: 'Запрошення-наліпка: гість надуває серце, воно лускає, а всередині зайчики й твій лист.', gift: f => `${f} дарує тобі серце. Надуй його!`, go: ['Надути серце', 'Сильніше', 'Ще трішки!'], sms: 'Надуй серце, всередині запрошення', closed: 'Велике серце з вашими іменами', at: '',
    tale: [['wrap-hearts3d', 'hearts3d', 'Серце з іменами', 'Росте з кожним дотиком і ось-ось лусне.'], ['type-propose', 'sakura', 'Лусь!', 'Вискакують зайчики, грає музика, з\'являється твій лист.'], ['mood-yes', 'sunset', 'Стрибки на «так»', 'Відповідь одразу приходить тобі. На «ні» зайчик плаче під дощем.']], perk: 'Зайчики-наліпки та імена на підставці', end: 'Кому сьогодні цьом?' },
  dome: { brand: 'Підемо?', head: 'Unbounded', kind: 'Подарунок під куполом', about: 'Гість розв\'язує стрічку, і під скляним куполом оживають зайчики.', taps: 1,
    lead: 'Запрошення на побачення, каву чи свято, яке гість розпаковує, як подарунок.', gift: f => `${f} має для тебе подарунок`, go: ['Розв\'язати стрічку'], sms: 'Маю для тебе подарунок', closed: 'Подарунок під стрічкою', at: 'під скляним куполом',
    tale: [['wrap-gold', 'gold', 'Подарунок із бантом', 'На табличці ваші імена, а під папером хтось ворушиться.'], ['type-propose', 'sakura', 'Стрічка розв\'язується', 'Вмикається гірлянда, грає музична скринька, зайчики оживають.'], ['mood-yes', 'sunset', 'Купол злітає на «так»', 'Вибухає серце, і відповідь приходить тобі. На «ні» зайчик плаче під дощем.']], perk: 'Зайчики під куполом та імена на табличці', end: 'Хтось уже чекає на твоє «підемо?»' },
};
const trial = !WEB && new URLSearchParams(location.search).get('look');
const LK = LOOKS[trial] ? trial : LOOKS[SITE.look] ? SITE.look : FILE && LOOKS[store.get('look')] ? store.get('look') : 'door', WD = LOOKS[LK];
const BRAND = (trial ? '' : FILE ? store.get('brand') : SITE.brand) || WD.brand;
document.documentElement.dataset.look = LK; document.title = BRAND;
const im = n => window.IMG?.[LK + '/' + n] || `/img/${LK}/${n}.webp`, photo = (p, v) => /^data:/.test(p) ? p : (v ? '/voice/' : '/photo/') + p;
const PAL = {
  dome: {},
  door: {
    morning: { a: '#ffd879', b: '#f3b03f', panel: '#fffaf0', ink: '#3a1a10', soft: '#76492f', accent: '#bf2c1c', btn: ['#de4029', '#c5301b'] },
    sunset: { dark: 1, a: '#dd6a4a', b: '#a93a2c', panel: '#5d1730', soft: '#f7c9b8', accent: '#ffc078' },
    lavender: { a: '#dccfff', b: '#ab94f0', panel: '#fcfaff', ink: '#2b1551', soft: '#5f4a88', accent: '#6a2bc7', btn: ['#7638d2', '#5f23b8'] },
    night: { dark: 1, a: '#2c41a3', b: '#141d58', panel: '#121a4c', soft: '#bfc8f4', accent: '#ffcb4d' },
    sakura: { a: '#ffcfdb', b: '#ff9fb8', panel: '#fffbfc', ink: '#431026', soft: '#7c4358', accent: '#bd1f55', btn: ['#cf2a5e', '#b31c4d'] },
    gold: { dark: 1, a: '#1f6f5a', b: '#0b3a30', panel: '#0a2f27', soft: '#b5d6c8', accent: '#f5c96f' },
    hearts3d: { a: '#ffa3bb', b: '#f76d92', panel: '#fff8fa', ink: '#480a20', soft: '#7e3850', accent: '#c30f42', btn: ['#d3174d', '#b50d3c'] },
    space3d: { dark: 1, a: '#5a35b8', b: '#1a0c49', panel: '#22104f', soft: '#cebdf6', accent: '#7fe6ff' },
  },
  kiss: {
    morning: { a: '#ffd83d', b: '#ffbe0b', panel: '#fffdf3', ink: '#2b1030', soft: '#6b4a5e', accent: '#d61a52', btn: ['#e2245c', '#e2245c'] },
    sunset: { a: '#ff9a5c', b: '#ff6b3d', panel: '#fff8f2', ink: '#2f0c1c', soft: '#774455', accent: '#c4163f', btn: ['#cf1b47', '#cf1b47'] },
    lavender: { a: '#c4adff', b: '#a386ff', panel: '#fcfaff', ink: '#1f0d45', soft: '#5b4688', accent: '#6a21d6', btn: ['#6a21d6', '#6a21d6'] },
    night: { dark: 1, a: '#3d4fe8', b: '#2230b4', panel: '#1a2288', soft: '#cdd3ff', accent: '#ffe14d' },
    sakura: { a: '#ffb3d1', b: '#ff8dbb', panel: '#fffafc', ink: '#3d0a28', soft: '#7c4360', accent: '#c4155e', btn: ['#cf1d68', '#cf1d68'] },
    gold: { dark: 1, a: '#f0385c', b: '#cf1541', panel: '#94102f', soft: '#ffd3da', accent: '#ffe14d' },
    hearts3d: { a: '#ff9cc8', b: '#ff6fab', panel: '#fff8fb', ink: '#3b0726', soft: '#7b3a5a', accent: '#c20e55', btn: ['#cd1460', '#cd1460'] },
    space3d: { dark: 1, a: '#7440f0', b: '#4718bd', panel: '#330f8c', soft: '#dccfff', accent: '#7df0ff' },
  },
}[LK];
