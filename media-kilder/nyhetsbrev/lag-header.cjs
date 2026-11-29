// Lager header-bildet til nyhetsbrevet KI-posten (1200×600, gjennomsiktig PNG).
// Bruk: node media-kilder/nyhetsbrev/lag-header.cjs  → innhold/media/nyhetsbrev/ki-posten-header.png (+ @2x)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const root = path.resolve(__dirname, '..', '..');
const ut = path.join(root, 'innhold', 'media', 'nyhetsbrev');
(async () => {
  fs.mkdirSync(ut, { recursive: true });
  const b = await chromium.launch();
  for (const [skala, navn] of [[1, 'ki-posten-header.png'], [2, 'ki-posten-header@2x.png']]) {
    const p = await b.newPage({ viewport: { width: 1200, height: 600 }, deviceScaleFactor: skala });
    await p.goto('file://' + path.join(__dirname, 'header.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.locator('svg').screenshot({ path: path.join(ut, navn), omitBackground: true });
    console.log('Skrev innhold/media/nyhetsbrev/' + navn);
  }
  await b.close();
})();
