// Bygger KI-lappen (alle kursene) til en statisk nettside i dist/.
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

const lesYml = (fil) => matter('---\n' + fs.readFileSync(fil, 'utf8') + '\n---\n').data;
const site = lesYml(path.join(innhold, 'nettsted.yml'));

// Adresser settes i innhold/nettsted.yml (kan overstyres med miljøvariablene SITE_URL og MEDIA_CDN_URL).
// media_cdn_url: video (mp4/webm) hentes fra Bunny CDN i stedet for /media.
const siteUrl = (process.env.SITE_URL ?? site.site_url ?? '').replace(/\/$/, '');
const mediaCdn = (process.env.MEDIA_CDN_URL ?? site.media_cdn_url ?? '').replace(/\/$/, '');

const feil = [];
const advarsler = [];

// ---------- Les kursene og leksjonene ----------
// Hvert kurs er en mappe i innhold/kurs/<kurs-id>/ med kurs.yml og leksjoner/NN-slug.md.
const kursDir = path.join(innhold, 'kurs');
const alleKurs = fs.readdirSync(kursDir)
  .filter((d) => /^[a-z0-9-]+$/.test(d) && fs.existsSync(path.join(kursDir, d, 'kurs.yml')))
  .map((id) => {
    const k = { ...lesYml(path.join(kursDir, id, 'kurs.yml')), id };
    const dir = path.join(kursDir, id, 'leksjoner');
    k.leksjoner = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
      .filter((f) => /^\d\d-[a-z0-9-]+\.md$/.test(f))
      .sort()
      .map((fil) => {
        const lid = fil.replace(/\.md$/, '');
        const { data, content } = matter(fs.readFileSync(path.join(dir, fil), 'utf8'));
        return { id: lid, fil, kursId: id, data, content };
      });
    k.antallKommer = Object.values(k.kommer || {}).reduce((n, v) => n + [].concat(v || []).length, 0);
    k.planlagt = k.leksjoner.length + k.antallKommer;
    // Workshops (type: workshop i kurs.yml) er praktiske kurs med små steg. De vises i en egen seksjon og på /workshops/.
    k.erWorkshop = k.type === 'workshop';
    return k;
  })
  .sort((a, b) => (a.rekkefølge ?? 99) - (b.rekkefølge ?? 99) || a.id.localeCompare(b.id));
for (const k of alleKurs) if (['om', 'media', 'assets', 'fonts', 'blogg', 'workshops'].includes(k.id)) feil.push(`innhold/kurs/${k.id}: kurs-id-en «${k.id}» er reservert`);
const kursMap = Object.fromEntries(alleKurs.map((k) => [k.id, k]));
const finnes = (kursId, lid) => !!kursMap[kursId]?.leksjoner.some((l) => l.id === lid);

// ---------- Les blogginnleggene ----------
// Hvert innlegg er innhold/blogg/ÅÅÅÅ-MM-DD-slug.md. Adressen blir /blogg/ÅÅÅÅ-MM-DD-slug/.
const bloggDir = path.join(innhold, 'blogg');
const innlegg = (fs.existsSync(bloggDir) ? fs.readdirSync(bloggDir) : [])
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .map((fil) => {
    const { data, content } = matter(fs.readFileSync(path.join(bloggDir, fil), 'utf8'));
    return { id: fil.replace(/\.md$/, ''), fil, data, content };
  })
  .sort((a, b) => b.id.localeCompare(a.id));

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
  // «NN-slug» lenker innen samme kurs, «kurs-id/NN-slug» til et annet kurs.
  const m = href.match(/^(?:\.\/|\/)?(?:([a-z0-9-]+)\/)?(\d\d-[a-z0-9-]+)\/?(#[\w-]*)?$/);
  if (m) {
    const kursId = m[1] || env.kursId;
    t.attrSet('href', `/${kursId}/${m[2]}/${m[3] || ''}`);
    if (!finnes(kursId, m[2])) {
      t.attrSet('class', 'kommer');
      t.attrSet('title', 'Denne leksjonen kommer snart');
      env.manglendeLenker.push(`${kursId}/${m[2]}`);
    }
  } else if (/^https?:\/\//.test(href)) {
    t.attrSet('rel', 'noopener');
  }
  return linkOpen(tokens, idx, opt, env, self);
};

const kopierIkon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';

// Kodeblokker får en «Kopier»-knapp (se main.js).
md.renderer.rules.fence = (tokens, idx, _opt, env) => {
  const t = tokens[idx];
  return `<div class="kopier-boks"><div class="kopier-topp"><span>${esc(env.kopierTekst || 'Kopier og lim inn i Claude')}</span>` +
    `<button type="button" class="kopier-knapp">${kopierIkon}<span>Kopier</span></button></div>` +
    `<pre><code>${md.utils.escapeHtml(t.content)}</code></pre></div>\n`;
};

function render(leksjon) {
  const env = { bilder: [], manglendeLenker: [], kursId: leksjon.kursId, kopierTekst: kursMap[leksjon.kursId].kopier_tekst };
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
  html = html.replace(/<blockquote>(\s*<p><strong>I (?:denne leksjonen|dette steget) lærer du)/, '<blockquote class="intro">$1');
  html = html.replace(/<p>(<strong>(?:Tommelfingerregel|Tips):?<\/strong>[\s\S]*?)<\/p>/g, '<div class="tips"><p>$1</p></div>');
  // «Vanlig feil»-seksjonen får egen boks (fram til neste H2 eller strek).
  html = html.replace(/(<h2 id="vanlig-feil"[\s\S]*?)(?=<h2|<hr|$)/, '<section class="boks boks-feil">$1</section>\n');
  // Tittelen vises i toppen av siden, så vi fjerner den første H1-en.
  html = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  return { html, env, antallSjekk: n };
}

// ---------- Validering ----------
const påkrevd = ['nummer', 'tittel', 'slug', 'lesetid', 'sist_sjekket', 'kilder'];
function valider(l, r) {
  const kurs = kursMap[l.kursId];
  const hvor = `innhold/kurs/${l.kursId}/leksjoner/${l.fil}`;
  for (const k of påkrevd) if (l.data[k] === undefined || l.data[k] === '') feil.push(`${hvor}: mangler «${k}» i frontmatter`);
  if (!kurs.erWorkshop && l.data.nivå === undefined) feil.push(`${hvor}: mangler «nivå» i frontmatter`);
  if (l.data.slug && !l.id.endsWith(l.data.slug)) feil.push(`${hvor}: slug «${l.data.slug}» stemmer ikke med filnavnet`);
  if (Number(l.data.nummer) !== Number(l.id.slice(0, 2))) feil.push(`${hvor}: nummer ${l.data.nummer} stemmer ikke med filnavnet`);
  if (!kurs.nivåer?.[l.data.nivå] && !(kurs.erWorkshop && l.data.nivå === undefined)) feil.push(`${hvor}: ukjent nivå ${l.data.nivå} (se innhold/kurs/${l.kursId}/kurs.yml)`);
  const hero = l.data.media?.forsidebilde;
  if (!hero) feil.push(`${hvor}: mangler media.forsidebilde`);
  const alle = [...r.env.bilder];
  if (hero) alle.push({ src: hero, alt: 'forsidebilde' });
  for (const b of alle) {
    if (!b.alt?.trim()) feil.push(`${hvor}: bildet ${b.src} mangler alt-tekst`);
    if (b.src.startsWith('/media/')) {
      if (!b.src.startsWith(`/media/${l.kursId}/`)) advarsler.push(`${hvor}: ${b.src} bør ligge i /media/${l.kursId}/${l.id}/`);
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

const bloggPåkrevd = ['tittel', 'dato', 'beskrivelse', 'kilder', 'illustrasjon', 'illustrasjon_alt'];
function validerInnlegg(p) {
  const hvor = `innhold/blogg/${p.fil}`;
  if (!/^\d{4}-\d\d-\d\d-[a-z0-9-]+\.md$/.test(p.fil)) feil.push(`${hvor}: filnavnet skal være ÅÅÅÅ-MM-DD-slug.md (små bokstaver, uten æøå)`);
  // «personlig: true» (f.eks. et velkomstinnlegg) trenger ingen kilder.
  for (const k of bloggPåkrevd) if (!(k === 'kilder' && p.data.personlig)) if (p.data[k] === undefined || p.data[k] === '' || (Array.isArray(p.data[k]) && !p.data[k].length)) feil.push(`${hvor}: mangler «${k}» i frontmatter`);
  const d = p.data.dato instanceof Date ? p.data.dato.toISOString().slice(0, 10) : String(p.data.dato ?? '');
  if (d && !p.id.startsWith(d)) feil.push(`${hvor}: dato ${d} stemmer ikke med filnavnet`);
  if (String(p.data.beskrivelse || '').length > 200) advarsler.push(`${hvor}: beskrivelsen er over 200 tegn (blir kuttet i Google)`);
  for (const k of [].concat(p.data.kilder || [])) {
    const url = typeof k === 'string' ? k : k?.url;
    if (!/^https?:\/\//.test(url || '')) feil.push(`${hvor}: kilden ${JSON.stringify(k)} mangler gyldig url`);
  }
  const ill = p.data.illustrasjon;
  if (ill && !String(ill).startsWith(`/media/blogg/${p.id}/`)) advarsler.push(`${hvor}: illustrasjonen bør ligge i /media/blogg/${p.id}/`);
  for (const b of [...p.env.bilder, ...(ill ? [{ src: String(ill), alt: p.data.illustrasjon_alt }] : [])]) {
    if (!b.alt?.trim()) feil.push(`${hvor}: bildet ${b.src} mangler alt-tekst`);
    if (b.src.startsWith('/media/') && !fs.existsSync(path.join(innhold, b.src)) && !(erVideo(b.src) && mediaCdn)) feil.push(`${hvor}: finner ikke ${b.src}`);
  }
  for (const m of p.env.manglendeLenker) advarsler.push(`${hvor}: lenker til ${m}, som ikke finnes`);
}

// ---------- Delingsbilder (PNG, lages av scripts/lag-delingsbilder.cjs) ----------
const kursFarger = ['#FCEFD0', '#DCE7F1', '#E3EEE7'];
const delingsbilder = [{ fil: 'forside.png', overlinje: 'Gratis, norske nettkurs i KI', tittel: site.overskrift?.replace(/\*/g, '') || site.nettsted, farge: '#FCEFD0' }];
alleKurs.forEach((k, i) => {
  const farge = kursFarger[i % kursFarger.length];
  delingsbilder.push({ fil: `${k.id}.png`, overlinje: k.erWorkshop ? 'Gratis workshop' : 'Gratis kurs', tittel: k.tittel, under: `${k.planlagt} ${k.erWorkshop ? 'små steg' : 'korte leksjoner'}`, farge });
  for (const l of k.leksjoner) delingsbilder.push({ fil: `${k.id}/${l.id}.png`, overlinje: `${k.tittel} · ${k.erWorkshop ? 'Steg' : 'Leksjon'} ${l.data.nummer}`, tittel: l.data.tittel, under: l.data.lesetid, farge });
});
for (const p of innlegg) delingsbilder.push({ fil: `blogg/${p.id}.png`, overlinje: `Bloggen · ${new Date(p.id.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}`, tittel: String(p.data.tittel || ''), farge: '#DCE7F1' });
delingsbilder.push({ fil: 'workshops.png', overlinje: 'Workshops', tittel: 'Lær KI ved å gjøre noe ekte', under: 'Små steg, ett prosjekt du får bruk for', farge: '#E3EEE7' });
delingsbilder.push({ fil: 'blogg.png', overlinje: 'Bloggen', tittel: 'Nytt om KI, forklart enkelt', under: 'Nye funksjoner, lover og regler, sikkerhet og svindel', farge: '#DCE7F1' });
// Gir adressen til delingsbildet, eller det nærmeste som finnes (leksjon → kurs → forside).
const delingsbilde = (...kandidater) => {
  for (const f of kandidater) if (f && fs.existsSync(path.join(innhold, 'media', 'deling', f))) return `/media/deling/${f}`;
  return undefined;
};

// ---------- Skriv filer ----------
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const skriv = (rel, innholdTekst) => {
  const fil = path.join(dist, rel);
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil, innholdTekst);
};

for (const kurs of alleKurs) {
  kurs.leksjoner = kurs.leksjoner.map((l) => {
    const r = render(l);
    valider(l, r);
    return { ...l, ...r };
  });
  if (kurs.erWorkshop) {
    for (const k of ['kort', 'for_hvem', 'resultat', 'bruker', 'krever', 'bilde']) if (!kurs[k]) feil.push(`innhold/kurs/${kurs.id}/kurs.yml: workshopen mangler «${k}»`);
    if (kurs.bilde && !fs.existsSync(path.join(innhold, kurs.bilde))) feil.push(`innhold/kurs/${kurs.id}/kurs.yml: finner ikke ${kurs.bilde}`);
  }
  for (const f of [].concat(kurs.forutsetter || [])) if (!kursMap[f]) feil.push(`innhold/kurs/${kurs.id}/kurs.yml: forutsetter ukjent kurs «${f}»`);
  const ls = kurs.leksjoner;
  ls.forEach((l, i) => {
    const neste = (l.data.neste && ls.find((x) => x.id === l.data.neste)) || ls[i + 1];
    const bilde = delingsbilde(`${kurs.id}/${l.id}.png`, `${kurs.id}.png`, 'forside.png');
    skriv(`${kurs.id}/${l.id}/index.html`, layout.leksjon({ l, kurs, site, neste, forrige: ls[i - 1], siteUrl, bilde }));
  });
  skriv(`${kurs.id}/index.html`, layout.kursside({ kurs, kursMap, site, siteUrl, bilde: delingsbilde(`${kurs.id}.png`, 'forside.png') }));
}

// Blogg
for (const p of innlegg) {
  const env = { bilder: [], manglendeLenker: [], kursId: 'grunnkurs' };
  p.html = md.render(p.content.replace(/<!--[\s\S]*?-->/g, ''), env)
    .replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '')
    .replace(/<table>/g, '<div class="tabell"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<p>(<strong>(?:Tommelfingerregel|Tips|Husk):?<\/strong>[\s\S]*?)<\/p>/g, '<div class="tips"><p>$1</p></div>');
  p.env = env;
  validerInnlegg(p);
}
const bloggBilde = delingsbilde('blogg.png', 'forside.png');
innlegg.forEach((p, i) => {
  skriv(`blogg/${p.id}/index.html`, layout.innlegg({ p, site, siteUrl, nyere: innlegg[i - 1], eldre: innlegg[i + 1], bilde: delingsbilde(`blogg/${p.id}.png`, 'blogg.png', 'forside.png') }));
});
skriv('blogg/index.html', layout.bloggliste({ innlegg, site, siteUrl, bilde: bloggBilde }));
skriv('blogg/feed.xml', layout.rss({ innlegg: innlegg.slice(0, 30), site, siteUrl }));

skriv('workshops/index.html', layout.workshops({ alleKurs, site, siteUrl, bilde: delingsbilde('workshops.png', 'forside.png') }));
skriv('index.html', layout.forside({ alleKurs, site, siteUrl, bilde: delingsbilde('forside.png'), innlegg: innlegg.slice(0, 3) }));
skriv('delingsbilder.json', JSON.stringify(delingsbilder, null, 1));
const mangler = delingsbilder.filter((b) => !fs.existsSync(path.join(innhold, 'media', 'deling', b.fil)));
if (mangler.length) advarsler.push(`${mangler.length} side(r) mangler eget delingsbilde. Kjør: node scripts/lag-delingsbilder.cjs`);
skriv('om/index.html', layout.om({ alleKurs, site, siteUrl }));
skriv('404.html', layout.ikkeFunnet({ site }));
for (const [fra, til] of Object.entries(site.omdirigeringer || {})) {
  skriv(`${fra.replace(/^\/|\/$/g, '')}/index.html`, layout.omdiriger({ til, siteUrl }));
}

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
  const dato = (d) => { const t = d instanceof Date ? d : new Date(d); return Number.isNaN(t.getTime()) ? '' : t.toISOString().slice(0, 10); };
  const nyest = (ls) => ls.map((l) => dato(l.data.sist_sjekket)).filter(Boolean).sort().pop() || '';
  const bloggDato = (p) => dato(p.data.oppdatert || p.data.dato);
  const urls = [['/', nyest(alleKurs.flatMap((k) => k.leksjoner))], ['/om/', ''], ['/workshops/', nyest(alleKurs.filter((k) => k.erWorkshop).flatMap((k) => k.leksjoner))],
    ...(innlegg.length ? [['/blogg/', bloggDato(innlegg[0])], ...innlegg.map((p) => [`/blogg/${p.id}/`, bloggDato(p)])] : [['/blogg/', '']]),
    ...alleKurs.flatMap((k) => [[`/${k.id}/`, nyest(k.leksjoner)], ...k.leksjoner.map((l) => [`/${k.id}/${l.id}/`, dato(l.data.sist_sjekket)])])];
  skriv('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${siteUrl}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
}

// ---------- Rapport ----------
for (const a of advarsler) console.warn(`Advarsel: ${a}`);
for (const f of feil) console.error(`Feil: ${f}`);
console.log(`Bygget ${alleKurs.filter((k) => !k.erWorkshop).length} kurs og ${alleKurs.filter((k) => k.erWorkshop).length} workshops med ${alleKurs.filter((k) => k.leksjoner.length).map((k) => `${k.leksjoner.length} (${k.id})`).join(', ')} leksjon(er) og ${innlegg.length} blogginnlegg til dist/ med ${feil.length} feil og ${advarsler.length} advarsler.`);
if (feil.length && strict) process.exit(1);
