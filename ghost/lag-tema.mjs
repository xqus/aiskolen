// Pakker Ghost-temaet til ghost/bygg/ki-lappen-tema.zip, klar til opplasting i Ghost
// (Settings → Design & branding → Change theme → Upload theme).
// Bruk: npm run ghost:tema
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tema = path.join(root, 'ghost', 'tema');
const ut = path.join(root, 'ghost', 'bygg', 'ki-lappen');
const zipFil = path.join(root, 'ghost', 'bygg', 'ki-lappen-tema.zip');

fs.rmSync(ut, { recursive: true, force: true });
fs.cpSync(tema, ut, { recursive: true });

// Minifiser CSS-en i pakken (kilden i ghost/tema/ er fortsatt lesbar). Strenger og url() røres ikke.
function minifiserCss(css) {
  const deler = css.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|url\([^)]*\))/);
  return deler.map((d, i) => i % 2 ? d : d
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/;}/g, '}')).join('').trim();
}
for (const fil of fs.readdirSync(path.join(ut, 'assets', 'css'))) {
  if (!fil.endsWith('.css')) continue;
  const f = path.join(ut, 'assets', 'css', fil);
  fs.writeFileSync(f, minifiserCss(fs.readFileSync(f, 'utf8')));
}

// Skriftene (Amulya og Synonym fra Fontshare) og logo/maskot ligger i ghost/tema/assets. Her legges bare de faste illustrasjonene til.
const bilder = path.join(ut, 'assets', 'bilder');
fs.mkdirSync(bilder, { recursive: true });
const media = path.join(root, 'innhold', 'media');
for (const [fra, til] of [
  [path.join(root, 'src', 'favicon.svg'), 'favicon.svg'],
  [path.join(media, 'forside', 'helt.svg'), 'helt.svg'],
  [path.join(media, 'forside', 'bunn-landskap.svg'), 'bunn-landskap.svg'],
  [path.join(media, 'blogg', 'hero.svg'), 'blogg-hero.svg'],
  [path.join(media, 'workshops', 'workshops.svg'), 'workshops.svg'],
]) fs.copyFileSync(fra, path.join(bilder, til));

// Enkel zip-skriver (deflate), så vi slipper avhengigheter og det virker på Windows, Mac og Linux.
const crcTab = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = crcTab[(c ^ x) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function filer(dir, pre = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap((e) =>
    e.isDirectory() ? filer(path.join(dir, e.name), pre + e.name + '/') : [[pre + e.name, path.join(dir, e.name)]]);
}
const lokale = []; const sentral = []; let off = 0;
for (const [navn, fil] of filer(ut)) {
  const data = fs.readFileSync(fil); const komp = zlib.deflateRawSync(data); const n = Buffer.from(navn);
  const crc = crc32(data);
  const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
  h.writeUInt32LE(0, 10); h.writeUInt32LE(crc, 14); h.writeUInt32LE(komp.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(n.length, 26);
  lokale.push(h, n, komp);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
  c.writeUInt32LE(0, 12); c.writeUInt32LE(crc, 16); c.writeUInt32LE(komp.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42);
  sentral.push(c, n);
  off += 30 + n.length + komp.length;
}
const sLen = sentral.reduce((s, b) => s + b.length, 0);
const slutt = Buffer.alloc(22); slutt.writeUInt32LE(0x06054b50, 0); slutt.writeUInt16LE(sentral.length / 2, 8); slutt.writeUInt16LE(sentral.length / 2, 10); slutt.writeUInt32LE(sLen, 12); slutt.writeUInt32LE(off, 16);
fs.writeFileSync(zipFil, Buffer.concat([...lokale, ...sentral, slutt]));
console.log(`Laget ${path.relative(root, zipFil)} (${Math.round(fs.statSync(zipFil).size / 1024)} kB, ${sentral.length / 2} filer).`);
