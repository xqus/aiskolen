// Lager SVG-filer av alle figurene i figurer/svg/. Kjør: node video/figurer/lag-svg.cjs
// Filene kan dras rett inn i HyperFrames, Claude Design eller et redigeringsprogram.
const fs = require('fs'); const path = require('path');
require('./figurer.js'); const K = globalThis.KLFigurer;
const ut = path.join(__dirname, 'svg'); fs.mkdirSync(ut, { recursive: true });
const skriv = (navn, s) => fs.writeFileSync(path.join(ut, navn + '.svg'), s + '\n');
for (const a of K.BOBLE_ARMER) skriv(`boble-${a}`, K.boble({ armer: a, tittel: `Boble (${a})` }));
for (const s of ['tre-kvart', 'side', 'bak']) skriv(`boble-snu-${s}`, K.boble({ snu: s }));
for (const m of ['A', 'B', 'C', 'D', 'E', 'oi', 'stor']) skriv(`boble-munn-${m}`, K.boble({ munn: m, tittel: `Boble, munnform ${m}` }));
for (const o of ['blunk', 'glade', 'opp', 'side', 'store', 'skeptisk']) skriv(`boble-oyne-${o}`, K.boble({ oyne: o, tittel: `Boble, øyne ${o}` }));
for (const st of [-1, 1]) skriv(`boble-gange-${st < 0 ? 'a' : 'b'}`, K.boble({ steg: st, tittel: 'Boble går' }));
for (const a of ['hvile', 'stopp', 'peker', 'hender']) skriv(`vakta-${a}`, K.vakta({ armer: a }));
skriv('vakta-oi', K.vakta({ armer: 'hender', oyne: 'store', munn: 'oi' }));
for (const a of ['jubler', 'hvile', 'tommel']) skriv(`stempel-${a}`, K.stempel({ armer: a }));
for (const p of K.FOLK) { skriv(`folk-${p}`, K.person(p)); skriv(`folk-${p}-mobil`, K.person(p, { armer: 'mobil' })); skriv(`folk-${p}-vinker`, K.person(p, { armer: 'vinker' })); }
skriv('l-skilt', K.lskilt());
console.log(fs.readdirSync(ut).length + ' SVG-filer i ' + ut);
