// Lager kanalbildene på nytt: node video/kanal/lag-bilder.cjs (krever Playwright).
const { chromium } = require('playwright');
const path = require('path');
const kilder = path.join(__dirname, 'kilder');
const jobber = [
  { side: 'avatar.html', ut: 'avatar.png', w: 800, h: 800 },
  { side: 'avatar.html?bg=%231E4E79', ut: 'avatar-fjord.png', w: 800, h: 800 },
  { side: 'banner.html', ut: 'banner.png', w: 2560, h: 1440 },
  { side: 'banner.html', ut: 'banner-trygg-sone.png', w: 2560, h: 1440, soner: true },
  { side: 'vannmerke.html', ut: 'vannmerke.png', w: 150, h: 150, gjennomsiktig: true },
];
(async () => {
  const b = await chromium.launch();
  for (const j of jobber) {
    const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.join(kilder, j.side.split('?')[0]) + (j.side.includes('?') ? '?' + j.side.split('?')[1] : ''));
    await p.evaluate(() => document.fonts.ready);
    if (j.soner) await p.addStyleTag({ content: `body::after{content:"";position:fixed;inset:0;pointer-events:none;background:
      linear-gradient(#0000,#0000) 507px 508px/1546px 423px no-repeat;
      box-shadow: inset 0 0 0 0 #000;}
      .s{position:fixed;border:6px dashed;font:700 34px Synonym;padding:8px 14px;box-sizing:border-box}` }).then(() => p.evaluate(() => {
        for (const [x, y, w, h, c, t] of [[0, 0, 2560, 1440, '#888', 'TV: 2560×1440'], [0, 508, 2560, 423, '#1E4E79', 'PC: 2560×423'], [352, 508, 1855, 423, '#2F8A5F', 'Nettbrett: 1855×423'], [507, 508, 1546, 423, '#E36B4B', 'Mobil / trygg sone: 1546×423']]) {
          const d = document.createElement('div'); d.className = 's'; Object.assign(d.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderColor: c, color: c }); d.textContent = t; if (c === '#E36B4B') d.style.textAlign = 'right'; document.body.append(d);
        }
      }));
    await p.screenshot({ path: path.join(__dirname, j.ut), omitBackground: !!j.gjennomsiktig });
    await p.close();
    console.log('laget', j.ut);
  }
  await b.close();
})();
