// index.html (fonte) + pwa/ -> docs/ (o que o GitHub Pages serve). Uso: node build.mjs
import { readFileSync as rd, writeFileSync as wr, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const once = (s, a, b) => { if (s.split(a).length !== 2) throw Error('marca não encontrada: ' + a); return s.replace(a, () => b); };
let h = rd('index.html', 'utf8');
const js = h.match(/<script>([\s\S]*)<\/script>/)[1], css = h.match(/href="(https:\/\/fonts\.googleapis\.com[^"]+)"/g).at(-1).slice(6, -1);
const url = css.replaceAll('&amp;', '&'), pj = '\n' + rd('pwa/pwa.js', 'utf8').replace('__CSS__', url), sha = t => `'sha256-${createHash('sha256').update(t).digest('base64')}'`;
const csp = `default-src 'none'; script-src ${sha(js)} ${sha(pj)}; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'`;
h = once(h, '<meta charset="utf-8">', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${csp}">`);
h = once(h, `<link rel="stylesheet" href="${css}">\n`, '');
h = once(h, '<meta name="claude:search"', '<meta name="description"');
h = once(h, 'content="width=device-width,initial-scale=1">', `content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" type="image/png" href="icon-192.png">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Timbila"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#ffd640" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0f666a" media="(prefers-color-scheme:dark)">`);
h = once(h, '  </div></div>\n</section>\n\n<section class="band" id="tocar">', `  </div>
  <div class="box row" id="ios" hidden style="margin-top:12px;justify-content:space-between"><p style="flex:1 1 240px"><b>Para a teres como app:</b> no Safari abre Partilhar (pode estar no menu •••) e escolhe «Adicionar ao ecrã principal».</p><button type="button">Fechar</button></div>
  </div>
</section>

<section class="band" id="tocar">`);
h = once(h, '</body>', `<script>${pj}</script>\n</body>`);
const mf = rd('pwa/manifest.webmanifest', 'utf8'); JSON.parse(mf);
const sw = rd('pwa/sw.js', 'utf8'), v = createHash('sha256').update(h + mf + sw).digest('hex').slice(0, 10);
mkdirSync('docs', { recursive: true });
wr('docs/index.html', h); wr('docs/manifest.webmanifest', mf); wr('docs/.nojekyll', '');
wr('docs/sw.js', sw.replace('__V__', v).replace('__CSS__', url));
console.log('docs/ pronto, versão', v);
