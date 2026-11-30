// Sender innholdet i innhold/ (kurs, leksjoner, workshops, KI-posten, Om-siden) til Ghost via Admin-API-et.
// GitHub-flyten «Synk til Ghost» kjører det automatisk ved push til main. Kan kjøres så mange ganger du vil.
//
// Slik oppfører det seg:
// - Det som ikke er endret siden forrige synk, hoppes over uten at Ghost spørres (ghost/tilstand/sendt-<vert>.json).
// - Det som er endret direkte i Ghost etter forrige synk, blir IKKE overskrevet (bruk --tving).
// - Nye sider og innlegg blir utkast. Audun publiserer dem i Ghost (eller bruk --publiser-nye).
// - Status (publisert/utkast) endres aldri på det som finnes fra før.
//
// Bruk:
//   npm run ghost:flytt                                   alt som er endret (innstillinger, ruter, kurs, leksjoner, KI-posten, Om)
//   npm run ghost:flytt -- --mål=claude                   bare ett kurs (kurssiden og leksjonene). Komma-liste for flere mål:
//                          --mål=claude/07-minne,innhold/blogg/2026-11-29-x.md,om,blogg,innstillinger,ruter,tagger,kurs,alt
//   npm run ghost:flytt -- --bare=blogg                   bare KI-posten (eller --bare=kurs)
//   npm run ghost:flytt -- --tving                        overskriv også det som er endret i Ghost
//   npm run ghost:flytt -- --alt-på-nytt                  send på nytt selv om det ikke er endret
//   npm run ghost:flytt -- --tørrkjøring                  ingenting sendes; skriver det som ville blitt sendt til ghost/bygg/tørrkjøring/
//   npm run ghost:flytt -- --bare-nye                     bare lag det som mangler i Ghost
//   npm run ghost:flytt -- --med-tema                     last også opp og aktiver temaet (ghost/bygg/ki-lappen-tema.zip)
//
// Trenger GHOST_URL og GHOST_ADMIN_API_KEY (miljøvariabler eller ghost/.env). Valgfritt: GHOST_FORFATTER (slug, standard «audun»).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import { ghost, lesEnv } from './ghost-api.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const innhold = path.join(root, 'innhold');
const arg = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.length ? v.join('=') : true]; }));
const tørr = !!(arg['tørrkjøring'] || arg['torrkjoring'] || arg['dry-run']);
const bareNye = !!arg['bare-nye'];
// --alt-på-nytt: send alt, også det som ikke er endret siden forrige vellykkede kjøring
const altPåNytt = !!(arg['alt-på-nytt'] || arg['alt-pa-nytt']);
const utkast = !!arg.utkast;
// --tving: overskriv også det som er endret direkte i Ghost siden forrige synk
const tving = !!arg.tving;
// --publiser-nye: nye sider/innlegg publiseres med en gang (ellers blir de utkast som Audun publiserer i Ghost)
const publiserNye = !!(arg['publiser-nye'] || arg.publiser);
const bare = arg.bare || 'alt';
// --mål=claude,grunnkurs/03-hverdagsbruk,innhold/blogg/x.md,om,blogg,innstillinger … (komma-liste). --fil=… er det samme.
const målListe = [arg['mål'], arg.maal, arg.fil].filter((x) => typeof x === 'string').join(',').split(',').map((x) => x.trim()).filter(Boolean);

lesEnv(path.join(root, 'ghost', '.env'));
const GHOST_URL = (process.env.GHOST_URL || '').replace(/\/$/, '');
const KEY = process.env.GHOST_ADMIN_API_KEY || '';
if (!tørr && (!GHOST_URL || !KEY)) {
  console.error('Mangler GHOST_URL eller GHOST_ADMIN_API_KEY. Legg dem i ghost/.env (se ghost/README.md) eller kjør med --tørrkjøring.');
  process.exit(1);
}
const api = tørr ? null : ghost({ url: GHOST_URL, key: KEY });
const tørrDir = path.join(root, 'ghost', 'bygg', 'tørrkjøring');
if (tørr) { fs.rmSync(tørrDir, { recursive: true, force: true }); fs.mkdirSync(tørrDir, { recursive: true }); }
const logg = (...a) => console.log(...a);

// ---------- Les innholdet (samme filer som scripts/build.js bruker) ----------
const lesYml = (fil) => matter('---\n' + fs.readFileSync(fil, 'utf8') + '\n---\n').data;
const site = lesYml(path.join(innhold, 'nettsted.yml'));
const kursDir = path.join(innhold, 'kurs');
const alleKurs = fs.readdirSync(kursDir)
  .filter((d) => /^[a-z0-9-]+$/.test(d) && fs.existsSync(path.join(kursDir, d, 'kurs.yml')))
  .map((id) => {
    const k = { ...lesYml(path.join(kursDir, id, 'kurs.yml')), id };
    const dir = path.join(kursDir, id, 'leksjoner');
    k.leksjoner = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((f) => /^\d\d-[a-z0-9-]+\.md$/.test(f)).sort().map((fil) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, fil), 'utf8'));
      return { id: fil.replace(/\.md$/, ''), fil: path.join(dir, fil), kursId: id, data, content };
    });
    k.erWorkshop = k.type === 'workshop';
    k.kommerListe = Object.values(k.kommer || {}).flatMap((v) => [].concat(v || []));
    return k;
  })
  .sort((a, b) => (a.rekkefølge ?? 99) - (b.rekkefølge ?? 99) || a.id.localeCompare(b.id));
const kursMap = Object.fromEntries(alleKurs.map((k) => [k.id, k]));
const bloggDir = path.join(innhold, 'blogg');
const innlegg = (fs.existsSync(bloggDir) ? fs.readdirSync(bloggDir) : []).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort().map((fil) => {
  const { data, content } = matter(fs.readFileSync(path.join(bloggDir, fil), 'utf8'));
  return { id: fil.replace(/\.md$/, ''), fil: path.join(bloggDir, fil), data, content };
});

// ---------- Hjelpere ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const kutt = (s, n) => { s = String(s ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; };
const isoDato = (d) => { const t = d instanceof Date ? d : new Date(d); return Number.isNaN(t.getTime()) ? '' : t.toISOString().slice(0, 10); };
const datoNorsk = (d) => new Date(isoDato(d) + 'T12:00:00Z').toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const htmlKort = (html) => `<!--kg-card-begin: html-->\n${html}\n<!--kg-card-end: html-->`;
const abonnementNavn = { alle: 'Alle abonnement', gratis: 'Gratis', betalt: 'Betalte abonnement', pro: 'Pro', max: 'Max', ultra: 'Ultra', team: 'Team', enterprise: 'Enterprise' };
const plattformNavn = { nett: 'Nett', pc: 'PC- og Mac-app', mobil: 'Mobil' };
const nivåSlug = (kursId, nr) => `${kursId}-niva-${nr}`;

// Størrelse på bilder (gir bredde/høyde i Ghost, så siden ikke hopper mens den laster)
function bildestørrelse(fil) {
  try {
    const b = fs.readFileSync(fil);
    if (b.slice(0, 3).toString() === 'GIF') return { w: b.readUInt16LE(6), h: b.readUInt16LE(8) };
    if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (fil.endsWith('.svg')) {
      const t = b.toString('utf8', 0, 2000);
      const vb = t.match(/viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      if (vb) return { w: Math.round(+vb[1]), h: Math.round(+vb[2]) };
    }
  } catch { /* ukjent */ }
  return null;
}

// ---------- Tilstand: hva som er lastet opp og sendt. Ligger i ghost/tilstand/ og committes av GitHub-flyten. ----------
const vert = (GHOST_URL || 'torr').replace(/^https?:\/\//, '').replace(/[^a-z0-9.-]/gi, '_');
const tilstandDir = path.join(root, 'ghost', 'tilstand');
const lesJson = (...filer) => { for (const f of filer) if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')); return {}; };
const skrivJson = (f, d) => { if (tørr) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(d, null, 1) + '\n'); };
// Bilder lastes opp én gang. Adressen huskes per fil sammen med et fingeravtrykk av innholdet.
const kartFil = path.join(tilstandDir, `bilder-${vert}.json`);
const bildekart = lesJson(kartFil, path.join(root, 'ghost', `.bildekart-${vert}.json`));
async function bilde(src) {
  if (!src || !String(src).startsWith('/media/')) return src;
  const fil = path.join(innhold, src);
  if (!fs.existsSync(fil)) { logg(`  ! finner ikke ${src}`); return src; }
  const hash = crypto.createHash('sha1').update(fs.readFileSync(fil)).digest('hex').slice(0, 12);
  const n = bildekart[src];
  if (n && n.hash === hash) return n.url;
  if (tørr) return `${GHOST_URL || 'https://ghost.example'}/content/images${src}`;
  // GIF-animasjoner lastes opp som filer: Ghost lager da ikke nedskalerte kopier av hver bildeserie,
  // noe som tar lang tid og kan få en liten server til å gå tom for minne (502).
  const somFil = /\.(gif|mp4|webm)$/i.test(fil);
  const r = somFil
    ? await api.lastOpp('/files/upload/', 'file', fil, { ref: src })
    : await api.lastOpp('/images/upload/', 'file', fil, { purpose: 'image', ref: src });
  bildekart[src] = { hash, url: (somFil ? r.files : r.images)[0].url };
  skrivJson(kartFil, bildekart);
  logg(`  ↑ ${src}`);
  return bildekart[src].url;
}

// ---------- Markdown → HTML som Ghost gjør om til vanlige kort i editoren ----------
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
md.renderer.rules.image = (tokens, idx, _o, env) => {
  const t = tokens[idx];
  const src = t.attrGet('src');
  env.bilder.push(src);
  return `<img src="@@BILDE:${esc(src)}@@" alt="${esc(t.content)}">`;
};
const linkOpen = md.renderer.rules.link_open || ((tokens, idx, opt, _env, self) => self.renderToken(tokens, idx, opt));
md.renderer.rules.link_open = (tokens, idx, opt, env, self) => {
  const t = tokens[idx];
  const href = t.attrGet('href') || '';
  // «NN-slug» lenker innen samme kurs, «kurs-id/NN-slug» til et annet kurs (som i build.js)
  const m = href.match(/^(?:\.\/|\/)?(?:([a-z0-9-]+)\/)?(\d\d-[a-z0-9-]+)\/?(#[\w-]*)?$/);
  if (m) t.attrSet('href', `/${m[1] || env.kursId}/${m[2]}/${m[3] || ''}`);
  return linkOpen(tokens, idx, opt, env, self);
};

async function tilHtml(markdown, { kursId = 'grunnkurs', fjernBilde } = {}) {
  const env = { bilder: [], kursId };
  let html = md.render(markdown.replace(/<!--[\s\S]*?-->/g, ''), env);
  html = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  // Forsidebildet vises av temaet øverst, så det tas ut av teksten
  if (fjernBilde) html = html.replace(new RegExp(`<p><img src="@@BILDE:${fjernBilde.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}@@"[^>]*></p>\\s*`), '');
  // Sjekklister: «- [ ] tekst» blir vanlige punkter under «Sjekkliste». Temaet lager avkrysningsboksene.
  html = html.replace(/<li>\[(?: |x)\]\s*/g, '<li>');
  // Bilder som står alene, blir bildekort
  html = html.replace(/<p>(<img [^>]+>)<\/p>/g, '<figure class="kg-card kg-image-card">$1</figure>');
  // Last opp bildene og sett inn adressene
  for (const src of [...new Set(env.bilder)]) {
    const url = await bilde(src);
    const str = bildestørrelse(path.join(innhold, src));
    const ekstra = str ? ` width="${str.w}" height="${str.h}"` : '';
    html = html.split(`src="@@BILDE:${esc(src)}@@"`).join(`src="${esc(url)}"${ekstra}`);
  }
  // Video (mp4/webm) blir et HTML-kort
  html = html.replace(/<figure class="kg-card kg-image-card"><img src="([^"]+\.(?:mp4|webm))"[^>]*alt="([^"]*)"[^>]*><\/figure>/g,
    (_m, src, alt) => htmlKort(`<video class="media" src="${src}" autoplay loop muted playsinline aria-label="${alt}"></video>`));
  return html;
}

function merkelapper(d) {
  const deler = [];
  const g = [].concat(d.gjelder || []);
  const p = [].concat(d.plattform || []);
  if (g.length && !(g.length === 1 && g[0] === 'alle')) deler.push(g.map((x) => abonnementNavn[x] || x).join(', '));
  if (p.length && p.length < 3) deler.push(p.map((x) => plattformNavn[x] || x).join(' og '));
  return deler.length ? `<p><strong>Gjelder:</strong> ${esc(deler.join(' · '))}</p>\n` : '';
}

// ---------- Ghost: finn eller lag ----------
// Henter bare id, updated_at og status (ikke hele innholdet), så serveren slipper tunge oppslag.
async function finn(type, slug) {
  try {
    const r = await api.get(`/${type}/slug/${encodeURIComponent(slug)}/`, { fields: type === 'tags' ? 'id,slug,updated_at' : 'id,slug,updated_at,status' });
    return r[type][0];
  } catch (e) { if (e.status === 404) return null; throw e; }
}

// Husker hva som er sendt: per side/innlegg/tagg et fingeravtrykk (a) og Ghosts updated_at etter lagring (u).
// - Er fingeravtrykket likt, hoppes det over uten å spørre Ghost (rask, og fortsetter der en krasjet kjøring stoppet).
// - Har noen endret saken i Ghost etter forrige synk (updated_at er ikke lenger u), blir den IKKE overskrevet.
const sendtFil = path.join(tilstandDir, `sendt-${vert}.json`);
const sendt = tørr ? {} : lesJson(sendtFil, path.join(root, 'ghost', `.flyttet-${vert}.json`));
const avtrykk = (data) => crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 20);
const forrigeAvtrykk = (x) => (typeof x === 'string' ? x : x?.a);
let hoppetOver = 0;
const endret = [];
const konflikter = [];

async function lagre(type, data, valg = {}) {
  const nøkkel = `${type}/${data.slug}`;
  const a = avtrykk({ data, valg });
  if (!tørr && !altPåNytt && !bareNye && forrigeAvtrykk(sendt[nøkkel]) === a) { hoppetOver++; return data; }
  // Ghost kan svare 500 eller 409 når serveren er presset. Da venter vi, slår opp på nytt og prøver igjen.
  for (let forsøk = 1; ; forsøk++) {
    try {
      const r = await lagreEn(type, data, valg);
      // Ved konflikt huskes fingeravtrykket også, så samme konflikt ikke meldes hver gang. Endres filen i repoet, sjekkes den på nytt.
      if (!tørr && r && r.konflikt) { sendt[nøkkel] = { ...(typeof sendt[nøkkel] === 'object' ? sendt[nøkkel] : {}), a, konflikt: true }; skrivJson(sendtFil, sendt); }
      else if (!tørr && r) { sendt[nøkkel] = { a, u: r.updated_at }; skrivJson(sendtFil, sendt); }
      return r;
    } catch (e) {
      if (![409, 500, 503].includes(e.status) || forsøk >= 4) throw e;
      logg(`  … ${nøkkel} ga ${e.status}, venter ${30 * forsøk} sekunder og prøver igjen`);
      await new Promise((r) => setTimeout(r, 30000 * forsøk));
    }
  }
}
async function lagreEn(type, data, { erstattInnhold = true } = {}) {
  if (tørr) {
    const dir = path.join(tørrDir, type); fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${data.slug}.json`), JSON.stringify(data, null, 1));
    if (data.html) fs.writeFileSync(path.join(dir, `${data.slug}.html`), data.html);
    logg(`  · ${type}/${data.slug}`);
    return data;
  }
  const nøkkel = `${type}/${data.slug}`;
  const finnes = await finn(type, data.slug);
  const q = type === 'tags' ? undefined : { source: 'html' };
  if (finnes) {
    if (bareNye) { logg(`  = ${nøkkel} (finnes, hoppet over)`); return finnes; }
    // Ikke overskriv det Audun har endret i Ghost. Gjelder sider og innlegg, ikke tagger.
    if (type !== 'tags' && !tving) {
      const f = sendt[nøkkel];
      const iGhost = `endret i Ghost ${finnes.updated_at.slice(0, 16).replace('T', ' ')}`;
      const grunn = !f ? 'finnes i Ghost, men er ikke sendt herfra før'
        : f.konflikt ? (f.u ? iGhost : 'finnes i Ghost, men er ikke sendt herfra før')
        : (typeof f === 'object' && f.u && f.u !== finnes.updated_at) ? iGhost : null;
      if (grunn) { logg(`  ! ${nøkkel}: ${grunn}. Ikke overskrevet.`); konflikter.push(`${nøkkel} (${grunn})`); return { ...finnes, konflikt: true }; }
    }
    const ny = { ...data, updated_at: finnes.updated_at };
    if (!erstattInnhold) delete ny.html;
    // Status (publisert/utkast) bestemmes i Ghost. Synken endrer bare innholdet.
    if (type !== 'tags') ny.status = finnes.status;
    const r = await api.put(`/${type}/${finnes.id}/`, { [type]: [ny] }, q);
    logg(`  ✎ ${nøkkel}`); endret.push(`✎ ${nøkkel}`);
    return r[type][0];
  }
  const nyData = type !== 'tags' && !publiserNye ? { ...data, status: 'draft' } : data;
  const r = await api.post(`/${type}/`, { [type]: [nyData] }, q);
  logg(`  + ${nøkkel}${nyData.status === 'draft' ? ' (utkast)' : ''}`); endret.push(`+ ${nøkkel}${nyData.status === 'draft' ? ' (utkast)' : ''}`);
  return r[type][0];
}

// Noen ting (innstillinger, ruter, omdirigeringer) kan bare endres med en «Staff access token», ikke med en vanlig integrasjonsnøkkel.
const manuelt = [];
async function kreverStab(fn, hva, gjørSelv) {
  try { return await fn(); } catch (e) {
    if (e.status !== 403) throw e;
    logg(`  ! ${hva}: nøkkelen har ikke lov. ${gjørSelv}`);
    manuelt.push(`${hva}: ${gjørSelv}`);
  }
}

// ---------- Forfatter ----------
let forfatter = null;
async function hentForfatter() {
  if (tørr) return { slug: process.env.GHOST_FORFATTER || 'audun' };
  const ønsket = process.env.GHOST_FORFATTER || 'audun';
  const r = await api.get('/users/', { limit: 'all', include: 'roles' });
  forfatter = r.users.find((u) => u.slug === ønsket) || r.users.find((u) => u.roles?.some((x) => x.name === 'Owner')) || r.users[0];
  logg(`Forfatter: ${forfatter.name} (${forfatter.slug})`);
  // Profilbilde og bio fra innhold/nettsted.yml, bare hvis de mangler i Ghost (krever Staff access token)
  const b = site.blogg_forfatter || {};
  if ((!forfatter.profile_image && b.bilde) || (!forfatter.bio && b.om)) {
    const endring = { ...(!forfatter.bio && b.om && { bio: b.om }) };
    const ok = await kreverStab(async () => {
      if (!forfatter.profile_image && b.bilde) endring.profile_image = await bilde(b.bilde);
      const r = await api.put(`/users/${forfatter.id}/`, { users: [endring] });
      forfatter = r.users[0];
      return true;
    }, `Profilbilde og bio for ${forfatter.name}`, `Legg dem inn i Ghost: Settings → Staff → ${forfatter.name} (avataren ligger i innhold${b.bilde}).`);
    if (ok) logg('  ✓ profilbilde og bio lagt inn');
  }
  return forfatter;
}

// ---------- Innstillinger, navigasjon ----------
async function innstillinger() {
  logg('Innstillinger og menyer');
  const settings = [
    { key: 'title', value: site.nettsted },
    { key: 'description', value: site.beskrivelse },
    { key: 'meta_description', value: site.beskrivelse },
    { key: 'locale', value: 'nb' },
    { key: 'timezone', value: 'Europe/Oslo' },
    { key: 'accent_color', value: '#1E4E79' },
    { key: 'navigation', value: JSON.stringify([
      { label: 'Kursene', url: '/kurs/' }, { label: 'Workshops', url: '/workshops/' }, { label: 'KI-posten', url: '/ki-posten/' }, { label: `Om ${site.nettsted}`, url: '/om/' }]) },
    { key: 'secondary_navigation', value: JSON.stringify([
      { label: 'Kursene', url: '/kurs/' }, { label: 'Workshops', url: '/workshops/' }, { label: 'KI-posten', url: '/ki-posten/' }, { label: `Om ${site.nettsted}`, url: '/om/' }, { label: 'Personvern', url: '/om/#personvern' }]) },
  ];
  const deling = path.join(innhold, 'media', 'deling', 'forside.png');
  if (fs.existsSync(deling)) {
    const u = await bilde('/media/deling/forside.png');
    settings.push({ key: 'og_image', value: u }, { key: 'twitter_image', value: u });
  }
  // Nyhetsbrevet heter det samme som bloggen: KI-posten
  if (!tørr) await kreverStab(async () => {
    const n = (await api.get('/newsletters/', { filter: 'status:active', limit: '1' })).newsletters[0];
    const beskrivelse = 'Ukens viktigste KI-nytt, forklart enkelt. Hver mandag.';
    if (n && (n.name !== 'KI-posten' || n.description !== beskrivelse)) await api.put(`/newsletters/${n.id}/`, { newsletters: [{ name: 'KI-posten', description: beskrivelse }] });
  }, 'Navnet på nyhetsbrevet', 'Gi det navnet «KI-posten» i Ghost: Settings → Newsletters.');
  if (tørr) { fs.writeFileSync(path.join(tørrDir, 'innstillinger.json'), JSON.stringify(settings, null, 1)); return; }
  const a = avtrykk(settings);
  if (!altPåNytt && forrigeAvtrykk(sendt['innstillinger']) === a) { hoppetOver++; return; }
  const ok = await kreverStab(async () => { await api.put('/settings/', { settings }); return true; }, 'Innstillingene (tittel, språk nb, tidssone, menyer)',
    'Sett dem i Ghost: Settings → General (tittel, beskrivelse, språk «nb», tidssone Europe/Oslo) og Settings → Navigation (se ghost/README.md).');
  if (ok) { sendt['innstillinger'] = { a }; skrivJson(sendtFil, sendt); endret.push('✎ innstillinger'); }
}

// ---------- Tagger ----------
async function tag(data) { return lagre('tags', data); }
async function tagger() {
  logg('Tagger');
  for (const [name, slug, description] of [
    ['#leksjon', 'hash-leksjon', 'Leksjon i et kurs. Gir leksjonsoppsettet med fremdrift, kopier-knapper og sjekkliste.'],
    ['#steg', 'hash-steg', 'Steg i en workshop. Som en leksjon, men uten nivå.'],
    ['#kurs', 'hash-kurs', 'Kursside. Vises på forsiden under «Velg et kurs».'],
    ['#workshop', 'hash-workshop', 'Workshopside. Vises på forsiden og på /workshops/.'],
    ['#under-arbeid', 'hash-under-arbeid', 'Workshop der noen steg er klare og resten kommer.'],
  ]) await tag({ name, slug, description });
  for (const k of alleKurs) {
    const og = fs.existsSync(path.join(innhold, 'media', 'deling', `${k.id}.png`)) ? await bilde(`/media/deling/${k.id}.png`) : null;
    await tag({ name: k.tittel, slug: k.id, description: kutt(k.kort || k.beskrivelse, 500), meta_description: kutt(k.beskrivelse, 500), ...(og && { og_image: og }) });
    for (const [nr, navn] of Object.entries(k.nivåer || {})) await tag({ name: `${k.tittel} · nivå ${nr}`, slug: nivåSlug(k.id, nr), description: navn });
  }
}

// ---------- Kurssider og workshopsider ----------
// Rekkefølgen på forsiden styres av published_at: kursene etter «rekkefølge», workshops med steg først.
const basis = Date.UTC(2026, 0, 1, 8, 0, 0);
function kursRekke() {
  const kurs = alleKurs.filter((k) => !k.erWorkshop);
  const ws = alleKurs.filter((k) => k.erWorkshop).sort((a, b) => (b.leksjoner.length > 0) - (a.leksjoner.length > 0) || (a.rekkefølge ?? 99) - (b.rekkefølge ?? 99));
  return [...kurs, ...ws];
}
async function kursside(k, i) {
  const deler = [];
  const forut = [].concat(k.forutsetter || []).map((id) => kursMap[id]).filter(Boolean);
  if (forut.length) deler.push(`<p>Ny med KI? Ta gjerne ${forut.map((f) => `<a href="/${f.id}/">${esc(f.tittel)}</a>`).join(' og ')} først.</p>`);
  if (k.erWorkshop) {
    const rad = (t, v) => (v ? `<div><dt>${t}</dt><dd>${esc([].concat(v).join(', '))}</dd></div>` : '');
    deler.push(htmlKort(`<dl class="ws-fakta">${rad('For deg som', k.for_hvem)}${rad('Du ender med', k.resultat)}${rad('Du bruker', k.bruker)}${rad('Abonnement', k.krever)}${rad('Tid', k.tid)}</dl>`));
    if (k.kommerListe.length) {
      const start = k.leksjoner.length;
      deler.push(`<h2>${start ? 'Stegene som kommer' : 'Planen'}</h2>`);
      deler.push(htmlKort(`<ol class="steg-kommer" start="${start + 1}">${k.kommerListe.map((t, j) => `<li><span class="steg-nr">Steg ${start + j + 1}</span><span class="steg-tittel">${esc(t)}</span></li>`).join('')}</ol>`));
      deler.push(`<p>${start ? 'Resten av stegene kommer snart.' : 'Denne workshopen er under arbeid. Stegene over er planen.'}</p>`);
    }
  } else if (k.kommerListe.length) {
    deler.push('<h2>Kommer snart</h2>');
    deler.push(`<ul>${Object.entries(k.kommer || {}).flatMap(([nr, v]) => [].concat(v || []).map((t) => `<li>${esc(t)}${k.nivåer?.[nr] ? ` (nivå ${nr})` : ''}</li>`)).join('')}</ul>`);
  }
  const og = fs.existsSync(path.join(innhold, 'media', 'deling', `${k.id}.png`)) ? await bilde(`/media/deling/${k.id}.png`) : null;
  const tags = [{ slug: k.erWorkshop ? 'hash-workshop' : 'hash-kurs' }];
  if (k.erWorkshop && k.leksjoner.length && k.kommerListe.length) tags.push({ slug: 'hash-under-arbeid' });
  return lagre('pages', {
    title: k.tittel, slug: k.id, status: 'published',
    custom_excerpt: kutt(k.kort, 300), meta_description: kutt(k.beskrivelse, 500),
    featured: !!k.merke,
    ...(k.bilde && { feature_image: await bilde(k.bilde), feature_image_alt: '' }),
    ...(og && { og_image: og, twitter_image: og }),
    tags, authors: [{ slug: forfatter.slug }],
    published_at: new Date(basis + i * 60_000).toISOString(),
    html: deler.join('\n') || '<p></p>',
  });
}

// ---------- Leksjoner og steg ----------
async function leksjon(k, l, i) {
  const d = l.data;
  const hero = d.media?.forsidebilde;
  const ingress = (l.content.match(/\*\*I (?:denne leksjonen|dette steget) lærer du\*\*\s*([^\n]+)/) || [])[1];
  const beskrivelse = ingress ? `Du lærer ${ingress.trim()}` : '';
  let html = merkelapper(d) + await tilHtml(l.content, { kursId: k.id, fjernBilde: hero });
  const kilder = [].concat(d.kilder || []);
  html += `\n<h2>Kilder</h2>\n<p>Sist sjekket ${esc(datoNorsk(d.sist_sjekket))}.</p>\n<ul>${kilder.map((u) => `<li><a href="${esc(u)}">${esc(String(u).replace(/^https?:\/\//, ''))}</a></li>`).join('')}</ul>`;
  const heroAlt = (l.content.match(new RegExp(`!\\[([^\\]]*)\\]\\(${hero?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`)) || [])[1] || '';
  const og = fs.existsSync(path.join(innhold, 'media', 'deling', k.id, `${l.id}.png`)) ? await bilde(`/media/deling/${k.id}/${l.id}.png`) : null;
  const tags = [{ slug: k.id }, { slug: k.erWorkshop ? 'hash-steg' : 'hash-leksjon' }];
  if (!k.erWorkshop && d.nivå !== undefined) tags.push({ slug: nivåSlug(k.id, d.nivå) });
  // Leksjonene sorteres etter slug (01-, 02-, …). published_at følger samme rekkefølge, så «forrige/neste» blir riktig.
  const pub = new Date(Date.UTC(2026, 0, 2 + i, 8, 0, 0) + Number(d.nummer || 0) * 60_000).toISOString();
  return lagre('posts', {
    title: d.tittel, slug: l.id, status: 'published',
    custom_excerpt: kutt(beskrivelse, 300), meta_description: kutt(beskrivelse, 500),
    ...(hero && { feature_image: await bilde(hero), feature_image_alt: kutt(heroAlt, 191) }),
    ...(og && { og_image: og, twitter_image: og }),
    tags, authors: [{ slug: forfatter.slug }], published_at: pub, html,
    // Workshop-stegene krever gratis medlemskap. Kursleksjonene er åpne for alle.
    visibility: k.erWorkshop ? 'members' : 'public',
  });
}

// ---------- Blogginnlegg ----------
const kildeObj = (k) => (typeof k === 'string' ? { url: k, tittel: k.replace(/^https?:\/\//, '').replace(/\/$/, '') } : { url: k.url, tittel: k.tittel || k.url });
async function blogginnlegg(p) {
  const d = p.data;
  let html = await tilHtml(p.content);
  const kilder = [].concat(d.kilder || []).map(kildeObj);
  if (kilder.length) html += `\n<h2>Kilder</h2>\n<ul>${kilder.map((k) => `<li><a href="${esc(k.url)}">${esc(k.tittel)}</a></li>`).join('')}</ul>\n<p>Innlegget er skrevet med hjelp av KI og sjekket mot kildene over.</p>`;
  else html += '\n<p>Innlegget er skrevet med hjelp av KI.</p>';
  const og = fs.existsSync(path.join(innhold, 'media', 'deling', 'blogg', `${p.id}.png`)) ? await bilde(`/media/deling/blogg/${p.id}.png`) : null;
  const stikkord = [].concat(d.stikkord || []);
  for (const s of stikkord) if (!tørr && !(await api.get('/tags/', { filter: `name:'${s.replace(/'/g, "\\'")}'` })).tags.length) await api.post('/tags/', { tags: [{ name: s }] });
  return lagre('posts', {
    title: d.tittel, slug: p.id, status: utkast ? 'draft' : 'published',
    custom_excerpt: kutt(d.beskrivelse, 300), meta_description: kutt(d.beskrivelse, 500),
    ...(d.illustrasjon && { feature_image: await bilde(String(d.illustrasjon)), feature_image_alt: kutt(d.illustrasjon_alt, 191) }),
    ...(og && { og_image: og, twitter_image: og }),
    tags: stikkord.map((name) => ({ name })), authors: [{ slug: forfatter.slug }],
    published_at: new Date(`${isoDato(d.dato)}T05:00:00Z`).toISOString(), html,
  });
}

// ---------- Om-siden ----------
async function omSiden() {
  const navn = site.nettsted;
  // Kortet «Hei, jeg er Audun!» øverst kommer fra temaet (partials/om-kort.hbs), så det får profilbildet fra Ghost.
  // Illustrasjonene ligger i temaet (assets/bilder/om/, laget av media-kilder/om-illustrasjoner.py og i Claude Design).
  const omBilde = (navn, alt) => htmlKort(`<figure class="om-bilde"><img src="/assets/bilder/om/om-${navn}.svg" alt="${alt}" width="1200" height="600" loading="lazy"></figure>`);
  const html = `<h2>Hvorfor ${esc(navn)}?</h2>
${omBilde('veien', 'Boble går langs en vei fra L-skiltet mot et Bestått-stempel som jubler')}
<p>KI er blitt en del av hverdagen nesten over natten. Mange har hørt om ChatGPT og Claude, men vet ikke helt hvor de skal begynne, hva de kan stole på, eller hva som er trygt å skrive inn. Det meste som er skrevet om KI, er dessuten på engelsk og full av fagord.</p>
<p>Derfor lager jeg ${esc(navn)}: gratis, norske nettkurs for nybegynnere. Tanken er den samme som med førerkortet. Du lærer litt teori, men mest av alt øver du, ett lite steg om gangen, til du føler deg trygg.</p>
<h2>Dette finner du her</h2>
${omBilde('tre-ting', 'Tre kort: et leksjonskort med sjekkliste, en verktøykasse og en avis')}
<ul>
<li><strong>Kurs.</strong> Korte leksjoner på 3–5 minutter, med én idé per leksjon. Hver leksjon har en prompt du kan kopiere og prøve selv, en vanlig feil å passe på og en liten sjekkliste.</li>
<li><strong>Workshops.</strong> Små, praktiske kurs der du bygger noe du faktisk får bruk for, som et husholdningsregnskap, en ukemeny eller en vedlikeholdsplan for huset. <a href="/workshops/">Se alle workshopene</a>.</li>
<li><strong>KI-posten.</strong> Bloggen og nyhetsbrevet mitt. Hver mandag samler jeg det viktigste som skjedde innen KI den siste uka, og forklarer hva det betyr for deg, med lenker til kildene. <a href="/ki-posten/">Les KI-posten</a>.</li>
</ul>
<h2>Kursene</h2>
<ul>${alleKurs.filter((k) => !k.erWorkshop).map((k) => `<li><a href="/${k.id}/"><strong>${esc(k.tittel)}</strong></a>: ${esc(k.kort || k.beskrivelse)}</li>`).join('')}</ul>
<h2>Hvem er det for?</h2>
${omBilde('for-alle', 'En pensjonist, en mann med mobilen, Boble og en ungdom vinker sammen')}
<p>Alle som vil komme i gang med KI, også deg som aldri har brukt en KI-assistent før. Du trenger ingen tekniske forkunnskaper. Start med grunnkurset, og ta så kurset for verktøyet du bruker.</p>
<h2>Slik lager jeg innholdet</h2>
${omBilde('sjekket', 'Boble sjekker en leksjon med forstørrelsesglass, ved siden av en kalender og et Bestått-stempel')}
<p>Jeg bruker selv KI når jeg lager kursene og skriver KI-posten. Det ville vært rart å la være. Men jeg leser gjennom alt, og leksjonene sjekkes mot de offisielle hjelpesidene til verktøyene. Hver leksjon viser når den sist ble sjekket. Finner du noe som er feil eller utdatert, vil jeg gjerne høre det.</p>
<h2 id="personvern">Personvern</h2>
${omBilde('personvern', 'Fremdriften din ligger bak en lås i nettleseren, og et overstreket øye betyr ingen sporing')}
<ul>
<li>Du trenger ingen konto eller innlogging for å ta kursene.</li>
<li>Workshopene krever et gratis medlemskap. Da lagrer vi e-postadressen din (og navnet hvis du oppgir det), slik at du kan logge inn med en lenke på e-post. Du kan slette medlemskapet ditt når du vil under «Min side».</li>
<li>Melder du deg på KI-posten, lagrer vi bare e-postadressen din (og navnet hvis du oppgir det) for å sende deg nyhetsbrevet. Vi måler ikke om du åpner e-postene eller trykker på lenkene. Du kan melde deg av når du vil, og da slettes du.</li>
<li>Vi bruker ingen analyseverktøy og ingen sporing. Den eneste informasjonskapselen er den som holder deg innlogget når du er medlem.</li>
<li>Fremdriften din (hvilke leksjoner du har fullført og hva du har krysset av) lagres bare i nettleseren din, i det som heter «localStorage». Hvert kurs har sin egen fremdrift. Den sendes aldri til oss.</li>
<li>Nettsiden og bildene ligger på servere i EU.</li>
</ul>
${htmlKort('<p><button type="button" class="knapp knapp-sekundar" data-nullstill>Slett fremdriften min i alle kursene</button></p>')}
<h2>Om verktøyene</h2>
<p>Claude er en KI-assistent laget av selskapet Anthropic. ChatGPT er laget av OpenAI. ${esc(navn)} er uavhengig og er ikke laget av eller tilknyttet noen av dem. Funksjoner og abonnement endrer seg, så hver leksjon viser når den sist ble sjekket mot hjelpesidene.</p>`;
  return lagre('pages', { title: `Om ${navn}`, slug: 'om', status: 'published', meta_description: site.beskrivelse, authors: [{ slug: forfatter.slug }], html });
}

// ---------- routes.yaml og omdirigeringer ----------
function lagRuter() {
  // Fast oppsett: nye kurs og leksjoner trenger ingen endring her.
  // Leksjoner og steg får adressen /<kurs-taggen>/<slug>/. Kurssiden er en vanlig Ghost-side med samme slug.
  return ['# Laget av ghost/flytt.mjs. Lastes opp automatisk, eller i Ghost: Settings → Labs → Routes.',
    '# Leksjoner og workshop-steg (#leksjon/#steg) får adressen /<kurs>/<NN-slug>/ ut fra første tagg.',
    '# Kurssidene er vanlige sider (/<kurs>/) med #kurs eller #workshop, og temaet lister leksjonene selv.',
    '# /kurs/ og /workshops/ er oversiktene over alle kursene og alle workshopene.',
    '# Et innlegg havner i den første samlingen som passer, så leksjonene står før bloggen.', '',
    'routes:', '  /:', '    template: home', '  /kurs/:', '    template: kursene', '  /workshops/:', '    template: workshops', '',
    'collections:',
    '  /leksjoner/:', '    permalink: /{primary_tag}/{slug}/', "    filter: 'tag:[hash-leksjon,hash-steg]'", '    template: workshops',
    '  /ki-posten/:', '    permalink: /ki-posten/{slug}/', "    filter: 'tag:-hash-leksjon+tag:-hash-steg'", '    template: blogg', '',
    'taxonomies:', '  tag: /emne/{slug}/', '  author: /forfatter/{slug}/', ''].join('\n');
}
function lagOmdirigeringer() {
  const r = [['/blogg/feed.xml', '/ki-posten/rss/'], ['/leksjoner/', '/kurs/'], ['/workshop/', '/workshops/'], ...Object.entries(site.omdirigeringer || {})];
  const esc = (fra) => fra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\/$/, '');
  return ['# Laget av ghost/flytt.mjs. Gamle adresser som sendes videre (301).', '301:',
    ...r.map(([fra, til]) => `  ^${esc(fra)}/?$: ${til}`),
    '  # Bloggen heter nå KI-posten', '  ^/blogg/?$: /ki-posten/', '  ^/blogg/rss/?$: /ki-posten/rss/', '  ^/blogg/(.+)$: /ki-posten/$1', ''].join('\n');
}
async function ruter() {
  logg('Ruter (routes.yaml) og omdirigeringer');
  const rFil = path.join(root, 'ghost', 'routes.yaml');
  const oFil = path.join(root, 'ghost', 'redirects.yaml');
  fs.writeFileSync(rFil, lagRuter());
  fs.writeFileSync(oFil, lagOmdirigeringer());
  if (tørr) return;
  for (const [nøkkel, fil, sti, felt, hva, hjelp] of [
    ['ruter', rFil, '/settings/routes/yaml/', 'routes', 'routes.yaml', 'Last opp ghost/routes.yaml i Ghost: Settings → Labs → Routes → Upload routes file.'],
    ['omdirigeringer', oFil, '/redirects/upload/', 'redirects', 'Omdirigeringene', 'Last opp ghost/redirects.yaml i Ghost: Settings → Labs → Redirects → Upload redirects file.'],
  ]) {
    const a = avtrykk(fs.readFileSync(fil, 'utf8'));
    if (!altPåNytt && forrigeAvtrykk(sendt[nøkkel]) === a) { hoppetOver++; continue; }
    const ok = await kreverStab(async () => { await api.lastOpp(sti, felt, fil); return true; }, hva, hjelp);
    if (ok) { sendt[nøkkel] = { a }; skrivJson(sendtFil, sendt); endret.push(`✎ ${nøkkel}`); }
  }
}

// ---------- Kjør ----------
const tid = Date.now();
logg(tørr ? 'Tørrkjøring: ingenting sendes til Ghost.' : `Ghost: ${GHOST_URL}`);
forfatter = await hentForfatter();

// Temaet lastes bare opp når noe i ghost/tema/ (eller lag-tema.mjs) er endret siden forrige gang.
const temaAvtrykk = () => {
  const h = crypto.createHash('sha256');
  const gå = (d) => fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => x.name.localeCompare(y.name)).forEach((e) => {
    const f = path.join(d, e.name); if (e.isDirectory()) gå(f); else h.update(path.relative(root, f)).update(fs.readFileSync(f));
  });
  gå(path.join(root, 'ghost', 'tema')); h.update(fs.readFileSync(path.join(root, 'ghost', 'lag-tema.mjs')));
  return h.digest('hex').slice(0, 20);
};
if (arg['med-tema'] && !tørr && !altPåNytt && forrigeAvtrykk(sendt.tema) === temaAvtrykk()) { hoppetOver++; arg['med-tema'] = false; }
if (arg['med-tema'] && !tørr) {
  const zip = path.join(root, 'ghost', 'bygg', 'ki-lappen-tema.zip');
  if (!fs.existsSync(zip)) { console.error('Finner ikke temaet. Kjør npm run ghost:tema først.'); process.exit(1); }
  logg('Tema');
  const r = await api.lastOpp('/themes/upload/', 'file', zip);
  const navn = r.themes[0].name;
  await api.put(`/themes/${navn}/activate/`);
  const feil = r.themes[0].errors || r.themes[0].gscan?.errors || [];
  logg(`  ✓ ${navn} er lastet opp og aktivert${feil.length ? ` (${feil.length} feil fra gscan)` : ''}`);
  sendt.tema = { a: temaAvtrykk() }; skrivJson(sendtFil, sendt); endret.push('✎ temaet');
}

// Hva skal sendes? Uten --mål: alt (eller --bare=kurs|blogg). Med --mål: bare det som er nevnt.
const rekke = kursRekke();
const plan = { innstillinger: false, ruter: false, tagger: false, om: false, kurs: new Set(), leksjoner: new Set(), blogg: new Set() };
const heltKurs = (k) => { plan.kurs.add(k.id); for (const l of k.leksjoner) plan.leksjoner.add(l.fil); };
if (!målListe.length) {
  if (bare === 'alt') plan.innstillinger = true;
  if (bare === 'alt' || bare === 'kurs') { plan.ruter = plan.tagger = plan.om = true; rekke.forEach(heltKurs); }
  if (bare === 'alt' || bare === 'blogg') innlegg.forEach((p) => plan.blogg.add(p.fil));
} else {
  for (const m of målListe) {
    const fil = path.resolve(root, m);
    const rel = path.relative(innhold, fil).split(path.sep);
    if (m === 'alt') { plan.innstillinger = plan.ruter = plan.tagger = plan.om = true; rekke.forEach(heltKurs); innlegg.forEach((p) => plan.blogg.add(p.fil)); }
    else if (m === 'kurs') { plan.tagger = true; rekke.forEach(heltKurs); }
    else if (m === 'blogg' || m === 'ki-posten') innlegg.forEach((p) => plan.blogg.add(p.fil));
    else if (['innstillinger', 'ruter', 'tagger', 'om'].includes(m)) plan[m] = true;
    else if (kursMap[m]) { plan.tagger = true; heltKurs(kursMap[m]); }
    else if (m.includes('/') && kursMap[m.split('/')[0]] && !m.startsWith('innhold')) {
      const [kid, lid] = m.split('/'); const l = kursMap[kid].leksjoner.find((x) => x.id === lid);
      if (!l) { console.error(`Fant ikke leksjonen ${m}.`); process.exit(1); }
      plan.leksjoner.add(l.fil);
    } else if (rel[0] === 'blogg' && innlegg.some((p) => p.fil === fil)) plan.blogg.add(fil);
    else if (rel[0] === 'kurs' && kursMap[rel[1]]) {
      const k = kursMap[rel[1]]; const l = k.leksjoner.find((x) => x.fil === fil);
      if (l) plan.leksjoner.add(fil); else { plan.kurs.add(k.id); plan.tagger = true; } // kurs.yml o.l. → kurssiden
    } else if (rel[0] === 'nettsted.yml') { plan.innstillinger = plan.ruter = plan.om = true; }
    else if (rel[0] === 'media') { /* bildene sendes sammen med sidene som bruker dem */ }
    else { console.error(`Skjønner ikke målet «${m}». Bruk et kurs (f.eks. claude), kurs/leksjon, en fil under innhold/, blogg, om, innstillinger, ruter eller alt.`); process.exit(1); }
  }
}

if (plan.innstillinger) await innstillinger();
if (plan.ruter) await ruter(); // før kurssidene, så de får riktig oppsett med en gang
if (plan.tagger) await tagger();
if (plan.kurs.size) { logg('Kurs og workshops'); for (const [i, k] of rekke.entries()) if (plan.kurs.has(k.id)) await kursside(k, i); }
if (plan.leksjoner.size) { logg('Leksjoner og steg'); for (const [i, k] of rekke.entries()) for (const l of k.leksjoner) if (plan.leksjoner.has(l.fil)) await leksjon(k, l, i); }
if (plan.om) await omSiden();
if (plan.blogg.size) { logg('KI-posten'); for (const p of innlegg) if (plan.blogg.has(p.fil)) await blogginnlegg(p); }

// Oppsummering for GitHub (vises på kjøringen)
if (process.env.GITHUB_STEP_SUMMARY && !tørr) {
  const linjer = ['## Synk til Ghost', '', endret.length ? endret.map((x) => `- ${x}`).join('\n') : 'Ingenting nytt å sende.', ''];
  if (hoppetOver) linjer.push(`${hoppetOver} uendret, hoppet over.`, '');
  if (konflikter.length) linjer.push('### Ikke overskrevet (endret i Ghost)', 'Kjør med «tving» hvis versjonen i repoet skal vinne.', '', ...konflikter.map((x) => `- ${x}`), '');
  if (manuelt.length) linjer.push('### Må gjøres for hånd', '', ...manuelt.map((x) => `- ${x}`), '');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, linjer.join('\n'));
}
if (hoppetOver) logg(`Hoppet over ${hoppetOver} som ikke var endret siden forrige kjøring (bruk --alt-på-nytt for å sende alt).`);
if (konflikter.length) logg(`\n${konflikter.length} ble ikke overskrevet fordi de er endret i Ghost (bruk --tving for å overskrive):\n- ${konflikter.join('\n- ')}`);
logg(`Ferdig på ${Math.round((Date.now() - tid) / 1000)} sekunder.`);
if (manuelt.length) logg(`\nDette må gjøres for hånd (eller kjør på nytt med en Staff access token, se ghost/README.md):\n- ${manuelt.join('\n- ')}`);
