// Збирає сайт із src: index.html і scene.js для сервера та самодостатній pidemo.html для подвійного кліку.
// Запуск: npm i -D esbuild && npm run build
'use strict';
const fs = require('node:fs'), path = require('node:path'), R = path.join(__dirname, '..'), at = (...p) => path.join(R, ...p), rd = p => fs.readFileSync(at(p), 'utf8');
const esbuild = require(process.env.ESBUILD || 'esbuild');
(async () => {
  const map = { '/vendor/three.module.min.js': at('vendor/three.module.min.js'), '/bunny3d.js': at('src/bunny3d.js') };
  await esbuild.build({ entryPoints: [at('src/scene3d.js')], bundle: true, minify: true, format: 'iife', globalName: 'Scene3D', target: 'es2021', outfile: at('scene.js'), plugins: [{ name: 'abs', setup(b) { b.onResolve({ filter: /^\// }, a => map[a.path] && { path: map[a.path] }); } }] });
  const vh = s => { const [a, b] = s.split(':root{color-scheme'); return a + ':root{color-scheme' + b.replace(/(?<!\w)(\d+)svh/g, 'calc($1*var(--vh))'); };
  const css = vh(rd('src/style.css')), safe = s => s.replace(/<\/script/gi, '<\\/script'), js = ['src/base.js', 'src/looks.js', 'src/local.js', 'src/web.js', 'src/app.js'].map(rd);
  // looks.js має стояти перед темами, але після основи
  const [head, rest] = js[0].split('/* ───────── типи й теми ───────── */'); const code = head + js[1] + js[2] + js[3] + '/* ───────── типи й теми ───────── */' + rest + '\n' + js[4].replace(/^'use strict';\n/, '');
  const page = (cssText, before, site) => rd('src/page.html').replace('/*css*/', () => cssText).replace('<!--before-->', () => before).replace('/*site*/', () => site).replace('/*js*/', () => safe(code));
  fs.writeFileSync(at('index.html'), page(css, '', '{{site}}'));
  const b64 = p => fs.readFileSync(at(p)).toString('base64'), IMG = {};
  for (const d of fs.readdirSync(at('img'))) for (const f of fs.readdirSync(at('img', d))) if (f.endsWith('.webp')) IMG[d + '/' + f.slice(0, -5)] = 'data:image/webp;base64,' + b64(path.join('img', d, f));
  const inl = css.replace(/url\(\/fonts\/([\w-]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${b64('fonts/' + f)})`);
  const big = `<script>window.IMG=${JSON.stringify(IMG)};window.BUNNY="${b64('models/bunny.bin')}";</script>\n<script>${safe(rd('catalog.js'))}</script>\n<script>${safe(rd('scene.js'))}</script>`;
  fs.writeFileSync(at('pidemo.html'), page(inl, big, '{}').replaceAll('{{brand}}', 'Підемо?').replaceAll('{{look}}', 'door').replace(/<link rel="preload"[^>]*>/, ''));
  // GitHub Pages: ті самі файли з відносними адресами в папці docs
  const P = JSON.parse(rd('pages.json')), rel = s => s.replace(/(["'`(])\/(img|models|fonts|scene\.js)/g, '$1$2'), escH = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  fs.rmSync(at('docs'), { recursive: true, force: true }); fs.mkdirSync(at('docs/img'), { recursive: true });
  fs.writeFileSync(at('docs/index.html'), rel(page(css, '<script src="catalog.js"></script>', JSON.stringify({ pages: true, url: P.url, repo: P.repo, look: P.look, brand: P.brand }))).replaceAll('{{brand}}', () => escH(P.brand)).replaceAll('{{look}}', P.look).replace('content="img/', `content="${P.url}img/`));
  fs.writeFileSync(at('docs/scene.js'), rel(rd('scene.js'))); fs.copyFileSync(at('catalog.js'), at('docs/catalog.js')); fs.writeFileSync(at('docs/.nojekyll'), '');
  for (const d of ['fonts', 'models', 'img/' + P.look]) fs.cpSync(at(d), at('docs', d), { recursive: true });
  for (const f of ['index.html', 'scene.js', 'pidemo.html', 'docs/index.html']) console.log(f, Math.round(fs.statSync(at(f)).size / 1024) + ' КБ');
})().catch(e => { console.error(e.message); process.exit(1); });
