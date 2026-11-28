// HTML-maler for Claude Skolen. Ingen sporing, ingen tredjepartsressurser.
export const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const stjerne = `<svg class="logo-stjerne" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c1.2 7.4 6.6 12.8 14 14-7.4 1.2-12.8 6.6-14 14-1.2-7.4-6.6-12.8-14-14 7.4-1.2 12.8-6.6 14-14z" fill="#D97757"/><circle cx="26" cy="6" r="2.2" fill="#E8B04B"/></svg>`;

const abonnementNavn = { alle: 'Alle abonnement', gratis: 'Gratis', betalt: 'Betalte abonnement', pro: 'Pro', max: 'Max', ultra: 'Ultra', team: 'Team', enterprise: 'Enterprise' };
const plattformNavn = { nett: 'Nett', pc: 'PC- og Mac-app', mobil: 'Mobil' };

function side({ tittel, beskrivelse, kurs, innhold, kanonisk, siteUrl, bilde, kropp = '' }) {
  const full = tittel ? `${tittel} · ${kurs.tittel}` : `${kurs.tittel}: ${kurs.undertittel}`;
  const url = siteUrl && kanonisk ? siteUrl + kanonisk : '';
  return `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(beskrivelse || kurs.beskrivelse)}">
${url ? `<link rel="canonical" href="${esc(url)}">` : ''}
<meta property="og:title" content="${esc(tittel || kurs.tittel)}">
<meta property="og:description" content="${esc(beskrivelse || kurs.beskrivelse)}">
<meta property="og:locale" content="nb_NO">
${siteUrl && bilde ? `<meta property="og:image" content="${esc(siteUrl + bilde)}">` : ''}
<meta name="theme-color" content="#FBF3E6">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/main.js" defer></script>
</head>
<body${kropp}>
<a class="hopp" href="#innhold">Hopp til innholdet</a>
<header class="topp"><div class="bredde">
<a class="logo" href="/">${stjerne}<span>${esc(kurs.tittel)}</span></a>
<nav aria-label="Hovedmeny"><a href="/#leksjoner">Leksjoner</a><a href="/om/">Om kurset</a></nav>
</div></header>
<main id="innhold">
${innhold}
</main>
<footer class="bunn"><div class="bredde">
<p>${esc(kurs.tittel)} er et gratis kurs. Vi sporer deg ikke og bruker ingen informasjonskapsler. Fremdriften din lagres bare i din egen nettleser.</p>
<p>Claude er laget av Anthropic. Dette kurset er uavhengig og ikke laget av Anthropic.</p>
</div></footer>
</body>
</html>
`;
}

function merkelapper(d) {
  const deler = [];
  const g = [].concat(d.gjelder || []);
  const p = [].concat(d.plattform || []);
  if (g.length && !(g.length === 1 && g[0] === 'alle')) deler.push(g.map((x) => abonnementNavn[x] || x).join(', '));
  if (p.length && p.length < 3) deler.push(p.map((x) => plattformNavn[x] || x).join(' og '));
  return deler.length ? `<p class="gjelder"><strong>Gjelder:</strong> ${esc(deler.join(' · '))}</p>` : '';
}

function datoNorsk(d) {
  const dt = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return esc(d);
  return dt.toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export const layout = {
  leksjon({ l, kurs, neste, forrige, siteUrl }) {
    const d = l.data;
    const hero = d.media?.forsidebilde;
    const kilder = [].concat(d.kilder || []);
    const innhold = `<article class="leksjon bredde-smal" data-leksjon="${esc(l.id)}">
<p class="leksjon-meta"><span class="niva niva-${esc(d.nivå)}">${esc(kurs.nivåer[d.nivå])}</span> Leksjon ${esc(d.nummer)} · ${esc(d.lesetid)}</p>
<h1>${esc(d.tittel)}</h1>
${merkelapper(d)}
${l.html}
<section class="fullfor" aria-live="polite">
<button type="button" class="knapp" data-fullfor>Merk leksjonen som fullført</button>
<p class="fullfort-tekst" hidden>Bra jobbet! Denne leksjonen er merket som fullført.</p>
</section>
<nav class="leksjon-nav" aria-label="Leksjoner">
${forrige ? `<a class="forrige" href="/${forrige.id}/">← ${esc(forrige.data.tittel)}</a>` : '<span></span>'}
${neste ? `<a class="neste" href="/${neste.id}/">${esc(neste.data.tittel)} →</a>` : '<span class="neste kommer">Neste leksjon kommer snart</span>'}
</nav>
<details class="kilder"><summary>Kilder og sist sjekket</summary>
<p>Sist sjekket mot Anthropic sine hjelpesider ${datoNorsk(d.sist_sjekket)}.</p>
<ul>${kilder.map((k) => `<li><a href="${esc(k)}" rel="noopener">${esc(k.replace(/^https?:\/\//, ''))}</a></li>`).join('')}</ul>
</details>
</article>`;
    const beskrivelse = (l.content.match(/\*\*I denne leksjonen lærer du\*\*\s*([^\n]+)/) || [])[1];
    return side({ tittel: d.tittel, beskrivelse: beskrivelse && `Du lærer ${beskrivelse.trim()}`, kurs, innhold, kanonisk: `/${l.id}/`, siteUrl, bilde: hero });
  },

  forside({ leksjoner, kurs, siteUrl }) {
    const nivåer = Object.entries(kurs.nivåer);
    const grupper = nivåer.map(([nr, navn]) => {
      const ls = leksjoner.filter((l) => String(l.data.nivå) === nr);
      const kort = ls.map((l) => `<li><a class="kort" href="/${l.id}/" data-kort="${esc(l.id)}">
<img src="${esc(l.data.media?.forsidebilde)}" alt="" loading="lazy">
<span class="kort-tekst"><span class="kort-nr">Leksjon ${esc(l.data.nummer)} · ${esc(l.data.lesetid)}</span>
<span class="kort-tittel">${esc(l.data.tittel)}</span>
<span class="kort-status" data-status></span></span></a></li>`).join('\n');
      return `<section class="niva-gruppe"><h2><span class="niva niva-${nr}">Nivå ${nr}</span> ${esc(navn)}</h2>
${kort ? `<ul class="kortliste">${kort}</ul>` : '<p class="kommer-tekst">Leksjonene på dette nivået kommer snart.</p>'}</section>`;
    }).join('\n');
    const innhold = `<section class="helt"><div class="bredde">
<div><h1>${esc(kurs.undertittel)}</h1>
<p class="ingress">${esc(kurs.beskrivelse)}</p>
<p>Du trenger ingen konto hos oss. Start med første leksjon, så husker nettleseren din hvor langt du har kommet.</p>
${leksjoner[0] ? `<p><a class="knapp" href="/${leksjoner[0].id}/" data-fortsett>Start kurset</a></p>` : ''}
<div class="fremdrift" data-fremdrift hidden><div class="fremdrift-linje"><span></span></div><p></p></div></div>
${leksjoner[0]?.data.media?.forsidebilde ? `<img class="helt-bilde" src="${esc(leksjoner[0].data.media.forsidebilde)}" alt="">` : ''}
</div></section>
<div class="bredde" id="leksjoner" data-antall="${leksjoner.length}" data-planlagt="${esc(kurs.planlagt_antall || leksjoner.length)}" data-ider="${esc(leksjoner.map((l) => l.id).join(','))}">
${grupper}
</div>`;
    return side({ kurs, innhold, kanonisk: '/', siteUrl, kropp: ' class="forside"' });
  },

  om({ kurs, siteUrl }) {
    const innhold = `<article class="leksjon bredde-smal">
<h1>Om kurset</h1>
<p>${esc(kurs.beskrivelse)}</p>
<h2>Hvem er kurset for?</h2>
<p>Alle som vil komme i gang med Claude, også deg som aldri har brukt en KI-assistent før. Du trenger ingen tekniske forkunnskaper.</p>
<h2>Personvern</h2>
<ul>
<li>Vi har ingen kontoer, ingen innlogging og ingen nyhetsbrev.</li>
<li>Vi bruker ingen analyseverktøy, ingen sporing og ingen informasjonskapsler.</li>
<li>Fremdriften din (hvilke leksjoner du har fullført og hva du har krysset av) lagres bare i nettleseren din, i det som heter «localStorage». Den sendes aldri til oss.</li>
<li>Nettsiden og bildene ligger på servere i EU.</li>
</ul>
<p><button type="button" class="knapp knapp-sekundar" data-nullstill>Slett fremdriften min</button></p>
<h2>Om Claude</h2>
<p>Claude er en KI-assistent laget av selskapet Anthropic. Dette kurset er uavhengig og er ikke laget av eller tilknyttet Anthropic. Funksjoner og abonnement endrer seg, så hver leksjon viser når den sist ble sjekket mot Anthropic sine hjelpesider.</p>
</article>`;
    return side({ tittel: 'Om kurset', kurs, innhold, kanonisk: '/om/', siteUrl });
  },

  ikkeFunnet({ kurs }) {
    const innhold = `<article class="leksjon bredde-smal"><h1>Denne siden finnes ikke (ennå)</h1>
<p>Kanskje leksjonen kommer snart, eller så er lenken feil.</p>
<p><a class="knapp" href="/">Gå til forsiden</a></p></article>`;
    return side({ tittel: 'Fant ikke siden', kurs, innhold });
  },
};
