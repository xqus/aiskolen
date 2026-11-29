// Liten klient for Ghost Admin-API. Ingen avhengigheter (Node 20+).
// Nøkkelen (GHOST_ADMIN_API_KEY) lages i Ghost: Settings → Integrations → Add custom integration.
// Den skal ALDRI committes. Legg den i miljøvariabler eller i ghost/.env (som er gitignored).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const b64url = (b) => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

function token(key) {
  const [id, secret] = key.split(':');
  if (!id || !secret) throw new Error('GHOST_ADMIN_API_KEY skal se slik ut: 24-tegns-id:64-tegns-hemmelighet');
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid: id }));
  const body = b64url(JSON.stringify({ iat: now, exp: now + 300, aud: '/admin/' }));
  const sig = b64url(crypto.createHmac('sha256', Buffer.from(secret, 'hex')).update(`${head}.${body}`).digest());
  return `${head}.${body}.${sig}`;
}

export function ghost({ url, key, versjon = 'v6.0' }) {
  const base = url.replace(/\/$/, '') + '/ghost/api/admin';
  // Pause før hvert kall, så en liten server ikke får for mye på en gang. Kallene går alltid ett om gangen.
  // GHOST_PAUSE = sekunder mellom kall (standard 0.5). Opplastinger venter dobbelt så lenge.
  const pause = Math.max(0, Number(process.env.GHOST_PAUSE ?? 0.5)) * 1000;
  async function kall(metode, sti, { json, form, query, råTekst = false } = {}) {
    if (pause) await new Promise((r) => setTimeout(r, form ? pause * 2 : pause));
    const q = query ? '?' + new URLSearchParams(query) : '';
    const headers = { Authorization: `Ghost ${token(key)}`, 'Accept-Version': versjon };
    let body;
    if (json) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
    if (form) body = form;
    for (let forsok = 1; ; forsok++) {
      let res;
      try { res = await fetch(base + sti + q, { method: metode, headers, body }); } catch (e) {
        if (forsok >= 6) throw e;
        console.log(`  … ${metode} ${sti} feilet (${e.cause?.code || e.message}), prøver igjen om ${15 * forsok} sekunder`);
        await new Promise((r) => setTimeout(r, 15000 * forsok)); continue;
      }
      // 429 = for mange kall, 502/503/504 = Ghost eller proxyen foran er opptatt eller starter på nytt. Prøv igjen litt senere.
      // 500 på et GET betyr som regel at serveren er overbelastet («cannot read post»), så det prøves også på nytt.
      // 500 på et PUT/POST prøves ikke her, for endringen kan ha gått gjennom. Det håndteres i flytt.mjs.
      if (([429, 502, 503, 504].includes(res.status) || (res.status === 500 && metode === 'GET')) && forsok < 6) {
        console.log(`  … ${metode} ${sti} ga ${res.status}, prøver igjen om ${15 * forsok} sekunder`);
        await new Promise((r) => setTimeout(r, 15000 * forsok)); continue;
      }
      const tekst = await res.text();
      if (!res.ok) {
        const e = new Error(`${metode} ${sti} → ${res.status}: ${tekst.slice(0, 500)}`);
        e.status = res.status;
        throw e;
      }
      if (råTekst) return tekst;
      return tekst ? JSON.parse(tekst) : {};
    }
  }
  return {
    kall,
    get: (sti, query) => kall('GET', sti, { query }),
    hentTekst: (sti, query) => kall('GET', sti, { query, råTekst: true }),
    post: (sti, json, query) => kall('POST', sti, { json, query }),
    put: (sti, json, query) => kall('PUT', sti, { json, query }),
    async lastOpp(sti, felt, fil, ekstra = {}) {
      const form = new FormData();
      const type = { '.svg': 'image/svg+xml', '.png': 'image/png', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.zip': 'application/zip', '.yaml': 'application/x-yaml', '.yml': 'application/x-yaml', '.json': 'application/json' }[path.extname(fil).toLowerCase()] || 'application/octet-stream';
      form.append(felt, new Blob([fs.readFileSync(fil)], { type }), path.basename(fil));
      for (const [k, v] of Object.entries(ekstra)) form.append(k, v);
      return kall('POST', sti, { form });
    },
  };
}

// Leser ghost/.env (KEY=verdi per linje) hvis den finnes. Miljøvariabler vinner.
export function lesEnv(fil) {
  if (!fs.existsSync(fil)) return;
  for (const linje of fs.readFileSync(fil, 'utf8').split('\n')) {
    const m = linje.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
