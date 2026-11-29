// Sikkerhetskopi av Ghost til repoet: alt som er laget eller endret i Ghost havner i ghost/backup/.
// GitHub-flyten «Sikkerhetskopi av Ghost» kjører dette hver natt og committer endringene.
//
//   npm run ghost:backup
//
// Lagres (én fil per sak, så endringer er lette å se i Git):
//   ghost/backup/innlegg/<slug>.json   leksjoner, workshop-steg og KI-posten (også utkast), med HTML og Lexical
//   ghost/backup/sider/<slug>.json     kurssider, workshopsider, Om-siden
//   ghost/backup/tagger.json, innstillinger.json, routes.yaml, redirects.*
//   ghost/backup/filer/content/...     bilder og filer lastet opp i Ghost som innholdet bruker
// Medlemmer, e-postadresser og brukerkontoer tas IKKE med (repoet er offentlig).
// Trenger GHOST_URL og GHOST_ADMIN_API_KEY (Staff access token), som flytt.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ghost, lesEnv } from './ghost-api.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
lesEnv(path.join(root, 'ghost', '.env'));
const GHOST_URL = (process.env.GHOST_URL || '').replace(/\/$/, '');
const KEY = process.env.GHOST_ADMIN_API_KEY || '';
if (!GHOST_URL || !KEY) { console.error('Mangler GHOST_URL eller GHOST_ADMIN_API_KEY (se ghost/README.md).'); process.exit(1); }
const api = ghost({ url: GHOST_URL, key: KEY });
const ut = path.join(root, 'ghost', 'backup');
const logg = (...a) => console.log(...a);
const skriv = (fil, innhold) => {
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  const tekst = typeof innhold === 'string' ? innhold : JSON.stringify(innhold, null, 1) + '\n';
  if (fs.existsSync(fil) && fs.readFileSync(fil, 'utf8') === tekst) return false;
  fs.writeFileSync(fil, tekst); return true;
};

async function alle(type, query) {
  const liste = [];
  for (let side = 1; ; side++) {
    const r = await api.get(`/${type}/`, { limit: '15', page: String(side), ...query });
    liste.push(...r[type]);
    if (!r.meta?.pagination?.next) return liste;
  }
}

const FELT = ['id', 'uuid', 'title', 'slug', 'status', 'visibility', 'featured', 'created_at', 'updated_at', 'published_at',
  'custom_excerpt', 'feature_image', 'feature_image_alt', 'feature_image_caption', 'meta_title', 'meta_description',
  'og_image', 'og_title', 'og_description', 'twitter_image', 'twitter_title', 'twitter_description',
  'codeinjection_head', 'codeinjection_foot', 'custom_template', 'canonical_url', 'url'];
const filer = new Set();
const finnFiler = (tekst) => {
  for (const m of String(tekst || '').matchAll(/(?:__GHOST_URL__|https?:\/\/[^/"'\s]+)(\/content\/(?:images|files|media)\/[^"'\s)<>\\]+)/g)) {
    if (!m[1].includes('/size/')) filer.add(decodeURIComponent(m[1]));
  }
};

let endret = 0;
async function lagreSaker(type, mappe) {
  const saker = await alle(type, { formats: 'html,lexical', include: 'tags,authors' });
  const dir = path.join(ut, mappe);
  const finnes = new Set();
  for (const s of saker) {
    const d = Object.fromEntries(FELT.filter((f) => s[f] !== undefined).map((f) => [f, s[f]]));
    d.tags = (s.tags || []).map((t) => t.slug);
    d.authors = (s.authors || []).map((a) => a.slug);
    d.html = s.html;
    try { d.lexical = s.lexical ? JSON.parse(s.lexical) : null; } catch { d.lexical = s.lexical; }
    finnFiler(JSON.stringify(d));
    const fil = `${s.slug}.json`;
    finnes.add(fil);
    if (skriv(path.join(dir, fil), d)) { endret++; logg(`  ✎ ${mappe}/${fil}`); }
  }
  // Det som er slettet i Ghost, slettes også her (Git har den gamle versjonen).
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (!finnes.has(f)) { fs.rmSync(path.join(dir, f)); endret++; logg(`  − ${mappe}/${f}`); }
  logg(`${saker.length} ${mappe}`);
}

logg(`Sikkerhetskopi av ${GHOST_URL}`);
await lagreSaker('posts', 'innlegg');
await lagreSaker('pages', 'sider');

const tagger = await alle('tags', { include: 'count.posts' });
tagger.forEach((t) => finnFiler(t.feature_image));
if (skriv(path.join(ut, 'tagger.json'), tagger.map(({ id, name, slug, description, visibility, feature_image, meta_title, meta_description, accent_color, count }) =>
  ({ id, name, slug, description, visibility, feature_image, meta_title, meta_description, accent_color, innlegg: count?.posts })))) { endret++; logg('  ✎ tagger.json'); }

// Innstillinger (bare det som gjelder innhold og utseende, ingen nøkler eller e-postoppsett)
const TRYGGE = ['title', 'description', 'logo', 'cover_image', 'icon', 'accent_color', 'locale', 'timezone', 'navigation', 'secondary_navigation',
  'meta_title', 'meta_description', 'og_image', 'og_title', 'og_description', 'twitter_image', 'twitter_title', 'twitter_description',
  'codeinjection_head', 'codeinjection_foot', 'members_signup_access', 'default_content_visibility', 'portal_name', 'portal_button',
  'portal_button_style', 'portal_button_signup_text', 'portal_plans', 'comments_enabled'];
try {
  const s = (await api.get('/settings/')).settings.filter((x) => TRYGGE.includes(x.key)).map(({ key, value }) => ({ key, value }));
  s.forEach((x) => finnFiler(x.value));
  if (skriv(path.join(ut, 'innstillinger.json'), s)) { endret++; logg('  ✎ innstillinger.json'); }
} catch (e) { logg(`  ! innstillinger: ${e.status === 403 ? 'nøkkelen har ikke lov (bruk en Staff access token)' : e.message}`); }
try {
  if (skriv(path.join(ut, 'routes.yaml'), await api.hentTekst('/settings/routes/yaml/'))) { endret++; logg('  ✎ routes.yaml'); }
} catch (e) { logg(`  ! routes.yaml: ${e.status || e.message}`); }
try {
  const r = await api.hentTekst('/redirects/download/');
  const navn = r.trim().startsWith('[') || r.trim().startsWith('{') ? 'redirects.json' : 'redirects.yaml';
  if (skriv(path.join(ut, navn), r)) { endret++; logg(`  ✎ ${navn}`); }
} catch (e) { logg(`  ! redirects: ${e.status || e.message}`); }

// Bilder og filer lastet opp i Ghost. Lastes bare ned første gang (Ghost endrer ikke en fil som er lastet opp).
// Det som synken har lastet opp fra innhold/media/, ligger allerede i repoet og hoppes over.
const vert = GHOST_URL.replace(/^https?:\/\//, '').replace(/[^a-z0-9.-]/gi, '_');
const kartFil = path.join(root, 'ghost', 'tilstand', `bilder-${vert}.json`);
const kart = [kartFil, path.join(root, 'ghost', `.bildekart-${vert}.json`)].find((f) => fs.existsSync(f));
const fraRepoet = new Set(Object.values(kart ? JSON.parse(fs.readFileSync(kart, 'utf8')) : {}).map((x) => { try { return decodeURIComponent(new URL(x.url).pathname); } catch { return ''; } }));
let nye = 0;
for (const f of [...filer].sort()) {
  if (fraRepoet.has(f)) continue;
  const mål = path.join(ut, 'filer', f);
  if (fs.existsSync(mål)) continue;
  try {
    await new Promise((r) => setTimeout(r, 300));
    const res = await fetch(GHOST_URL + encodeURI(f));
    if (!res.ok) { logg(`  ! ${f}: ${res.status}`); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 20 * 1024 * 1024) { logg(`  ! ${f}: over 20 MB, ikke tatt med`); continue; }
    fs.mkdirSync(path.dirname(mål), { recursive: true });
    fs.writeFileSync(mål, buf); nye++; endret++;
  } catch (e) { logg(`  ! ${f}: ${e.message}`); }
}
logg(`${filer.size} filer i bruk (${fraRepoet.size} ligger allerede i innhold/media), ${nye} nye lastet ned`);
logg(endret ? `${endret} endringer i ghost/backup/` : 'Ingen endringer siden forrige sikkerhetskopi.');
