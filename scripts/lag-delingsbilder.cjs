// Lager delingsbilder (1200×630 PNG) for forsiden, hvert kurs og hver leksjon.
// Facebook, LinkedIn og meldingsapper viser ikke SVG, så vi trenger PNG.
// Bruk: npm run build && node scripts/lag-delingsbilder.cjs   (krever Playwright, kjøres lokalt)
// Bildene havner i innhold/media/deling/ og committes. Bare manglende bilder lages, bruk --alle for å lage alle på nytt.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const ut = path.join(root, 'innhold', 'media', 'deling');
const alle = process.argv.includes('--alle');
const liste = JSON.parse(fs.readFileSync(path.join(root, 'dist', 'delingsbilder.json'), 'utf8'));
const font = (f) => 'file://' + path.join(root, 'node_modules', '@fontsource', ...f);
const boble = fs.readFileSync(path.join(root, 'src', 'favicon.svg'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = ({ overlinje, tittel, under, farge }) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: B; src: url(${font(['bricolage-grotesque', 'files', 'bricolage-grotesque-latin-800-normal.woff2'])}); }
@font-face { font-family: I; font-weight: 600; src: url(${font(['inter', 'files', 'inter-latin-600-normal.woff2'])}); }
body { margin: 0; width: 1200px; height: 630px; background: #F7F3EC; font-family: I; color: #1B2733; }
.ramme { position: absolute; inset: 36px; border-radius: 36px; background: ${farge}; border: 5px solid #1B2733; box-shadow: 0 12px 0 #1B2733; padding: 56px 64px; display: flex; flex-direction: column; box-sizing: border-box; height: 546px; }
.topp { display: flex; align-items: center; gap: 18px; font: 800 40px B; }
.topp svg { width: 72px; height: 72px; }
.over { margin-top: auto; font-size: 30px; color: #3D4A57; }
h1 { font: 800 ${'${S}'}px/1.05 B; letter-spacing: -0.02em; margin: 12px 0 0; max-width: 1000px; }
.under { margin-top: 20px; font-size: 28px; color: #3D4A57; }
</style></head><body><div class="ramme"><div class="topp">${boble}<span>KI-lappen</span></div>
<div class="over">${esc(overlinje)}</div><h1>${esc(tittel)}</h1>${under ? `<div class="under">${esc(under)}</div>` : ''}</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  let n = 0;
  for (const bilde of liste) {
    const fil = path.join(ut, bilde.fil);
    if (!alle && fs.existsSync(fil)) continue;
    fs.mkdirSync(path.dirname(fil), { recursive: true });
    const S = bilde.tittel.length > 60 ? 64 : bilde.tittel.length > 34 ? 76 : 96;
    fs.writeFileSync('/tmp/delingsbilde.html', html(bilde).replace('${S}', S));
    await p.goto('file:///tmp/delingsbilde.html');
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: fil, type: 'png' });
    n++;
  }
  await b.close();
  console.log(`Laget ${n} delingsbilde(r) i innhold/media/deling/`);
})();
