// Bygger Claude Skolen til en statisk nettside i dist/.
// Bruk: node scripts/build.js          (bygg)
//       node scripts/build.js --check  (bygg og avslutt med feil hvis noe mangler)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import { layout, esc } from './layout.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const innhold = path.join(root, 'innhold');
const dist = path.join(root, 'dist');
const strict = process.argv.includes('--check');

const kurs = matter('---\n' + fs.readFileSync(path.join(innhold, 'kurs.yml'), 'utf8') + '\n---\n').data;

// Adresser settes i innhold/kurs.yml (kan overstyres med miljøvariablene SITE_URL og MEDIA_CDN_URL).
// media_cdn_url: video (mp4/webm) hentes fra Bunny CDN i stedet for /media.
const siteUrl = (process.env.SITE_URL ?? kurs.site_url ?? '').replace(/\/$/, '');
const mediaCdn = (process.env.MEDIA_CDN_URL ?? kurs.media_cdn_url ?? '').replace(/\/$/, '');

const feil = [];
const advarsler = [];

// ---------- Les leksjoner ----------
const leksjonDir = path.join(innhold, 'leksjoner');
const leksjoner = fs.readdirSync(leksjonDir)
  .filter((f) => /^\d\d-[a-z0-9-]+\.md$/.test(f))
  .sort()
  .map((fil) => {
    const id = fil.replace(/\.md$/, '');
    const { data, content } = matter(fs.readFileSync(path.join(leksjonDir, fil), 'utf8'));
    return { id, fil, data, content };
  });
const ids = new Set(leksjoner.map((l) => l.id));
// Antall leksjoner i kurset = publiserte leksjoner + de som står under «kommer» i kurs.yml.
const antallKommer = Object.values(kurs.kommer || {}).reduce((n, liste) => n + [].concat(liste || []).length, 0);
kurs.planlagt_antall = leksjoner.length + antallKommer;

// ---------- Markdown ----------
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
md.use(anchor, { slugify: (s) => s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') });

const erVideo = (src) => /\.(mp4|webm)$/i.test(src);

md.renderer.rules.image = (tokens, idx, _opt, env) => {
  const t = tokens[idx];
  const src = t.attrGet('src');
  const alt = t.content;
  env.bilder.push({ src, alt });
  if (erVideo(src)) {
    const url = mediaCdn && src.startsWith('/media/') ? mediaCdn + src.slice('/media'.length) : src;
    return `<video class="media" src="${esc(url)}" autoplay loop muted playsinline aria-label="${esc(alt)}"></video>`;
  }
  const kl = /\.gif$/i.test(src) ? 'media animasjon' : 'media';
  return `<img class="${kl}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
};

const linkOpen = md.renderer.rules.link_open || ((tokens, idx, opt, _env, self) => self.renderToken(tokens, idx, opt));
md.renderer.rules.link_open = (tokens, idx, opt, env, self) => {
  const t = tokens[idx];
  const href = t.attrGet('href') || '';
  const m = href.match(/^(?:\.\/)?(\d\d-[a-z0-9-]+)\/?$/);
  if (m) {
    t.attrSet('href', `/${m[1]}/`);
    if (!ids.has(m[1])) {
      t.attrSet('class', 'kommer');
      t.attrSet('title', 'Denne leksjonen kommer snart');
      env.manglendeLenker.push(m[1]);
    }
  } else if (/^https?:\/\//.test(href)) {
    t.attrSet('rel', 'noopener');
  }
  return linkOpen(tokens, idx, opt, env, self);
};

const kopierIkon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';

// Kodeblokker får en «Kopier»-knapp (se main.js).
md.renderer.rules.fence = (tokens, idx) => {
  const t = tokens[idx];
  return `<div class="kopier-boks"><div class="kopier-topp"><span>Kopier og lim inn i Claude</span>` +
    `<button type="button" class="kopier-knapp">${kopierIkon}<span>Kopier</span></button></div>` +
    `<pre><code>${md.utils.escapeHtml(t.content)}</code></pre></div>\n`;
};

function render(leksjon) {
  const env = { bilder: [], manglendeLenker: [] };
  const kilde = leksjon.content.replace(/<!--[\s\S]*?-->/g, '');
  let html = md.render(kilde, env);
  // Sjekklister: «- [ ] tekst» blir avkrysningsbokser som huskes i nettleseren.
  let n = 0;
  html = html.replace(/<li>\[( |x)\]\s*/g, (_m, x) => {
    const nr = n++;
    return `<li class="sjekk"><input type="checkbox" id="sjekk-${nr}" data-sjekk="${nr}"${x === 'x' ? ' checked' : ''}><label for="sjekk-${nr}">`;
  });
  html = html.replace(/(<li class="sjekk">[\s\S]*?)<\/li>/g, '$1</label></li>');
  html = html.replace(/<ul>(\s*<li class="sjekk">)/g, '<ul class="sjekkliste">$1');
  // Tabeller kan rulles sidelengs på mobil.
  html = html.replace(/<table>/g, '<div class="tabell"><table>').replace(/<\/table>/g, '</table></div>');
  // «I denne leksjonen lærer du» blir ingress, «Tommelfingerregel:»/«Tips:» blir tipsboks.
  html = html.replace(/<blockquote>(\s*<p><strong>I denne leksjonen lærer du)/, '<blockquote class="intro">$1');
  html = html.replace(/<p>(<strong>(?:Tommelfingerregel|Tips):?<\/strong>[\s\S]*?)<\/p>/g, '<div class="tips"><p>$1</p></div>');
  // «Vanlig feil»-seksjonen får egen boks (fram til neste H2 eller strek).
  html = html.replace(/(<h2 id="vanlig-feil"[\s\S]*?)(?=<h2|<hr|$)/, '<section class="boks boks-feil">$1</section>\n');
  // Tittelen vises i toppen av siden, så vi fjerner den første H1-en.
  html = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  return { html, env, antallSjekk: n };
}

// ---------- Validering ----------
const påkrevd = ['nummer', 'nivå', 'tittel', 'slug', 'lesetid', 'sist_sjekket', 'kilder'];
function valider(l, r) {
  const hvor = `innhold/leksjoner/${l.fil}`;
  for (const k of påkrevd) if (l.data[k] === undefined || l.data[k] === '') feil.push(`${hvor}: mangler «${k}» i frontmatter`);
  if (l.data.slug && !l.id.endsWith(l.data.slug)) feil.push(`${hvor}: slug «${l.data.slug}» stemmer ikke med filnavnet`);
  if (Number(l.data.nummer) !== Number(l.id.slice(0, 2))) feil.push(`${hvor}: nummer ${l.data.nummer} stemmer ikke med filnavnet`);
  if (!kurs.nivåer?.[l.data.nivå]) feil.push(`${hvor}: ukjent nivå ${l.data.nivå} (se innhold/kurs.yml)`);
  const hero = l.data.media?.forsidebilde;
  if (!hero) feil.push(`${hvor}: mangler media.forsidebilde`);
  const alle = [...r.env.bilder];
  if (hero) alle.push({ src: hero, alt: 'forsidebilde' });
  for (const b of alle) {
    if (!b.alt?.trim()) feil.push(`${hvor}: bildet ${b.src} mangler alt-tekst`);
    if (b.src.startsWith('/media/')) {
      if (!fs.existsSync(path.join(innhold, b.src))) {
        if (erVideo(b.src) && mediaCdn) continue; // ligger på Bunny
        feil.push(`${hvor}: finner ikke ${b.src} (skal ligge i innhold${b.src})`);
      } else if (/\.gif$/i.test(b.src) && fs.statSync(path.join(innhold, b.src)).size > 600_000) {
        advarsler.push(`${hvor}: ${b.src} er over 600 kB. Vurder MP4 på Bunny i stedet.`);
      }
    }
  }
  if (!r.env.bilder.some((b) => /\.(gif|mp4|webm)$/i.test(b.src))) feil.push(`${hvor}: hver leksjon må ha minst én animasjon (GIF/MP4)`);
  if (r.antallSjekk === 0) feil.push(`${hvor}: mangler sjekkliste («- [ ] …»)`);
  for (const m of r.env.manglendeLenker) advarsler.push(`${hvor}: lenker til ${m}, som ikke finnes ennå (vises som «kommer snart»)`);
}

// ---------- Skriv filer ----------
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const skriv = (rel, innholdTekst) => {
  const fil = path.join(dist, rel);
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil, innholdTekst);
};

const rendret = leksjoner.map((l) => {
  const r = render(l);
  valider(l, r);
  return { ...l, ...r };
});

rendret.forEach((l, i) => {
  const neste = l.data.neste && ids.has(l.data.neste) ? rendret.find((x) => x.id === l.data.neste) : rendret[i + 1];
  const forrige = rendret[i - 1];
  skriv(`${l.id}/index.html`, layout.leksjon({ l, kurs, neste, forrige, siteUrl }));
});

skriv('index.html', layout.forside({ leksjoner: rendret, kurs, siteUrl }));
skriv('om/index.html', layout.om({ kurs, siteUrl }));
skriv('404.html', layout.ikkeFunnet({ kurs }));

// Statiske filer
fs.cpSync(path.join(root, 'src', 'assets'), path.join(dist, 'assets'), { recursive: true });
fs.cpSync(path.join(innhold, 'media'), path.join(dist, 'media'), {
  recursive: true,
  filter: (src) => !(mediaCdn && erVideo(src)),
});
const fontDir = path.join(root, 'node_modules', '@fontsource', 'inter', 'files');
fs.mkdirSync(path.join(dist, 'assets', 'fonts'), { recursive: true });
for (const w of [400, 600, 700]) {
  fs.copyFileSync(path.join(fontDir, `inter-latin-${w}-normal.woff2`), path.join(dist, 'assets', 'fonts', `inter-${w}.woff2`));
}
fs.copyFileSync(path.join(root, 'node_modules', '@fontsource', 'bricolage-grotesque', 'files', 'bricolage-grotesque-latin-800-normal.woff2'), path.join(dist, 'assets', 'fonts', 'bricolage-800.woff2'));
fs.copyFileSync(path.join(root, 'src', 'favicon.svg'), path.join(dist, 'favicon.svg'));
skriv('robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`);
if (siteUrl) {
  const urls = ['/', '/om/', ...rendret.map((l) => `/${l.id}/`)];
  skriv('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${siteUrl}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
}

// ---------- Rapport ----------
for (const a of advarsler) console.warn(`Advarsel: ${a}`);
for (const f of feil) console.error(`Feil: ${f}`);
console.log(`Bygget ${rendret.length} leksjon(er) til dist/ med ${feil.length} feil og ${advarsler.length} advarsler.`);
if (feil.length && strict) process.exit(1);
