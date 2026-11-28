// Bruk: node lag-gif.cjs kilde.html ut.gif [bredde] [høyde] [fps]
// Leser varigheten fra window.DUR hvis siden setter den.
const { chromium } = require('playwright'); const { execFileSync } = require('child_process');
const fs = require('fs'); const os = require('os'); const path = require('path');
const [, , html, ut, w = 800, h = 500, fps = 15] = process.argv;
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gif-'));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(300);
  const dur = await p.evaluate(() => window.DUR || 10); const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) { await p.evaluate((t) => render(t), i / fps); await p.screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.png` }); }
  await b.close();
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', `${dir}/f%04d.png`, '-vf', 'split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', ut]);
  fs.copyFileSync(`${dir}/f${String(n - 1).padStart(4, '0')}.png`, ut.replace(/\.gif$/, '.siste.png'));
  fs.rmSync(dir, { recursive: true });
  console.log(`${ut}: ${n} bilder, ${(fs.statSync(ut).size / 1024).toFixed(0)} kB`);
})();
