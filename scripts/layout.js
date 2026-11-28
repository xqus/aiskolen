// HTML-maler for Claude Skolen. Ingen sporing, ingen tredjepartsressurser.
export const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Maskoten «Boble»: vår egen figur (ikke Anthropic sin logo). Samme tegning som src/favicon.svg.
export const boble = `<svg class="logo-boble" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#F2C14E" stroke="#1B2733" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="#1B2733"/><circle cx="25" cy="18" r="2.4" fill="#1B2733"/><path d="M15 23.5q5 4 10 0" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const pil = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ikon = {
  klokke: '<svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="22" r="18" fill="#F2C14E"/><path d="M22 12v10l7 4"/></svg>',
  kopier: '<svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="34" height="28" rx="6" fill="#D6E6DC"/><path d="M13 18h18M13 26h12"/></svg>',
  skjold: '<svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 5l15 6v10c0 9-6 15-15 18-9-3-15-9-15-18V11z" fill="#F5C9BB"/><path d="M15 22l5 5 9-10"/></svg>',
};

const abonnementNavn = { alle: 'Alle abonnement', gratis: 'Gratis', betalt: 'Betalte abonnement', pro: 'Pro', max: 'Max', ultra: 'Ultra', team: 'Team', enterprise: 'Enterprise' };
const plattformNavn = { nett: 'Nett', pc: 'PC- og Mac-app', mobil: 'Mobil' };

// Navnet på nettstedet (kurs.yml: nettsted) kan være et annet enn navnet på kurset (kurs.yml: tittel).
const nettsted = (kurs) => kurs.nettsted || kurs.tittel;

function side({ tittel, beskrivelse, kurs, innhold, kanonisk, siteUrl, bilde, kropp = '', etterTopp = '' }) {
  const navn = nettsted(kurs);
  const full = tittel ? `${tittel} · ${navn}` : `${navn}: ${kurs.undertittel}`;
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
<meta property="og:site_name" content="${esc(navn)}">
<meta property="og:locale" content="nb_NO">
${siteUrl && bilde ? `<meta property="og:image" content="${esc(siteUrl + bilde)}">` : ''}
<meta name="theme-color" content="#F7F3EC">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/bricolage-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/main.js" defer></script>
</head>
<body${kropp}>
<a class="hopp" href="#innhold">Hopp til innholdet</a>
<header class="topp"><div class="bredde">
<a class="logo" href="/">${boble}<span>${esc(navn)}</span></a>
<nav aria-label="Hovedmeny"><a href="/#leksjoner">Leksjoner</a><a href="/om/">Om kurset</a></nav>
</div>${etterTopp}</header>
<main id="innhold">
${innhold}
</main>
<footer class="bunn"><div class="bredde">
<div><p>${esc(kurs.tittel)} er et gratis kurs. Vi sporer deg ikke og bruker ingen informasjonskapsler. Fremdriften din lagres bare i din egen nettleser.</p>
<p>Claude er laget av Anthropic. Dette kurset er uavhengig og ikke laget av Anthropic.</p></div>
<p><a href="/om/">Om kurset og personvern</a></p>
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
<p class="leksjon-meta"><span class="niva niva-${esc(d.nivå)}">Nivå ${esc(d.nivå)} · ${esc(kurs.nivåer[d.nivå])}</span><span>Leksjon ${esc(d.nummer)} av ${esc(kurs.planlagt_antall || '')}</span><span aria-hidden="true">·</span><span>${esc(d.lesetid)}</span></p>
<h1>${esc(d.tittel)}</h1>
${merkelapper(d)}
${l.html}
<section class="fullfor" aria-live="polite">
<div><p class="fullfor-tittel">Ferdig med leksjon ${esc(d.nummer)}?</p>
<p>${neste ? `Neste: ${esc(neste.data.tittel)} · ${esc(neste.data.lesetid)}` : 'Neste leksjon kommer snart.'}</p>
<p class="fullfort-tekst" hidden>Bra jobbet! Denne leksjonen er merket som fullført.</p></div>
<button type="button" class="knapp knapp-sol" data-fullfor>Merk leksjonen som fullført</button>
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
    return side({ tittel: d.tittel, beskrivelse: beskrivelse && `Du lærer ${beskrivelse.trim()}`, kurs, innhold, kanonisk: `/${l.id}/`, siteUrl, bilde: hero,
      etterTopp: '<div class="lesestripe" aria-hidden="true"><span data-lesestripe></span></div>' });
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
      const kommer = [].concat(kurs.kommer?.[nr] || []);
      const kommerListe = kommer.length ? `<ul class="kommer-liste">${kommer.map((k) => `<li>${esc(k)}</li>`).join('')}<li>Kommer snart</li></ul>` : '';
      return `<section class="niva-gruppe"><h3><span class="niva niva-${nr}">Nivå ${nr}</span> ${esc(navn)}</h3>
${kort ? `<ul class="kortliste">${kort}</ul>` : ''}${kommerListe || (kort ? '' : '<p class="kommer-tekst">Leksjonene på dette nivået kommer snart.</p>')}</section>`;
    }).join('\n');
    const planlagt = kurs.planlagt_antall || leksjoner.length;
    const overskrift = esc(kurs.overskrift || kurs.undertittel).replace(/\*(.+?)\*/g, '<span class="uthev">$1</span>');
    const innhold = `<section class="helt"><div class="bredde">
<div class="helt-tekst">
<p class="merke">${esc(kurs.tittel)} · Gratis · Ingen innlogging · ${esc(planlagt)} korte leksjoner</p>
<h1>${overskrift}</h1>
<p class="ingress">${esc(kurs.beskrivelse)}</p>
<div class="knapper">
${leksjoner[0] ? `<a class="knapp" href="/${leksjoner[0].id}/" data-fortsett><span>Start med leksjon 1</span>${pil}</a>` : ''}
<a class="knapp knapp-sekundar" href="#leksjoner">Se alle leksjonene</a>
</div></div>
<img class="helt-bilde" src="/media/forside/helt.svg" alt="" width="520" height="440">
</div></section>
<div class="bredde"><ul class="fordeler">
<li class="fordel">${ikon.klokke}<span><strong>3 til 5 minutter</strong><span>Én idé per leksjon. Passer i lunsjpausen.</span></span></li>
<li class="fordel">${ikon.kopier}<span><strong>Kopier og prøv</strong><span>Ferdige oppgaver du limer rett inn i Claude.</span></span></li>
<li class="fordel">${ikon.skjold}<span><strong>Ingen sporing</strong><span>Fremdriften din blir bare i din egen nettleser.</span></span></li>
</ul></div>
<section class="kursvei" id="leksjoner" data-antall="${leksjoner.length}" data-planlagt="${esc(planlagt)}" data-ider="${esc(leksjoner.map((l) => l.id).join(','))}"><div class="bredde">
<div class="kursvei-topp"><div><h2>Din vei gjennom kurset</h2><p data-fremdrift-tekst>Start med leksjon 1, så husker nettleseren din hvor langt du har kommet.</p></div>
<div class="fremdrift" data-fremdrift hidden><div class="fremdrift-linje"><span></span></div></div></div>
${grupper}
</div></section>`;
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
