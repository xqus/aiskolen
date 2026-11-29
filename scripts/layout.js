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

function side({ tittel, beskrivelse, site, innhold, kanonisk, siteUrl, bilde, kropp = '', etterTopp = '', ogTittel, ogType = 'website', jsonld, noindex = false, ekstraHead = '' }) {
  const navn = site.nettsted;
  const full = tittel ? `${tittel} · ${navn}` : `${navn}: ${site.undertittel}`;
  const url = siteUrl && kanonisk ? siteUrl + kanonisk : '';
  return `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(beskrivelse || site.beskrivelse)}">
${url ? `<link rel="canonical" href="${esc(url)}">` : ''}
<meta property="og:title" content="${esc(ogTittel || tittel || navn)}">
<meta property="og:description" content="${esc(beskrivelse || site.beskrivelse)}">
<meta property="og:site_name" content="${esc(navn)}">
<meta property="og:locale" content="nb_NO">
<meta property="og:type" content="${ogType}">
${url ? `<meta property="og:url" content="${esc(url)}">` : ''}
${siteUrl && bilde ? `<meta property="og:image" content="${esc(siteUrl + bilde)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogTittel || tittel || navn)}">
<meta name="twitter:card" content="summary_large_image">` : ''}
${noindex ? '<meta name="robots" content="noindex">' : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
<meta name="theme-color" content="#F7F3EC">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="${esc(navn)}: bloggen" href="/blogg/feed.xml">${ekstraHead}
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/bricolage-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/main.js" defer></script>
</head>
<body${kropp}>
<a class="hopp" href="#innhold">Hopp til innholdet</a>
<header class="topp"><div class="bredde">
<a class="logo" href="/">${boble}<span>${esc(navn)}</span></a>
<nav aria-label="Hovedmeny"><a href="/#kurs">Kursene</a><a href="/workshops/">Workshops</a><a href="/blogg/">Blogg</a><a href="/om/">Om ${esc(navn)}</a></nav>
</div>${etterTopp}</header>
<main id="innhold">
${innhold}
</main>
<footer class="bunn">
<div class="bredde bunn-innhold">
<section class="bunn-forfatter" aria-label="Hvem står bak">
${site.blogg_forfatter?.bilde ? `<img src="${esc(site.blogg_forfatter.bilde)}" alt="" width="88" height="88" loading="lazy">` : ''}
<div><p class="bunn-hei">Hei, jeg er ${esc(site.blogg_forfatter?.navn || navn)}!</p>
<p>Jeg lager ${esc(navn)} for at alle skal kunne bruke KI trygt og smart, uten fagprat. På bloggen skriver jeg om det viktigste som skjer, hver morgen.</p>
<p><a href="/blogg/">Les bloggen</a> · <a href="/blogg/feed.xml">Følg med RSS</a></p></div>
</section>
<nav class="bunn-lenker" aria-label="Bunnmeny">
<p class="bunn-tittel">Utforsk</p>
<ul><li><a href="/#kurs">Kursene</a></li><li><a href="/workshops/">Workshops</a></li><li><a href="/blogg/">Bloggen</a></li><li><a href="/om/">Om ${esc(navn)}</a></li><li><a href="/om/#personvern">Personvern</a></li></ul>
</nav>
<div class="bunn-personvern">
<p class="bunn-tittel">Ingen sporing</p>
<p>${esc(navn)} er gratis. Vi sporer deg ikke og bruker ingen informasjonskapsler. Fremdriften din lagres bare i din egen nettleser.</p>
<p>Claude er laget av Anthropic, ChatGPT av OpenAI. ${esc(navn)} er uavhengig og ikke laget av noen av dem.</p>
</div>
</div>
<div class="bunn-landskap" aria-hidden="true"></div>
</footer>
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

const isoDato = (d) => { const t = d instanceof Date ? d : new Date(d); return Number.isNaN(t.getTime()) ? undefined : t.toISOString().slice(0, 10); };
const utgiver = (site, siteUrl) => ({ '@type': 'Organization', name: site.nettsted, ...(siteUrl && { url: `${siteUrl}/`, logo: `${siteUrl}/favicon.svg` }) });
const brødsmuler = (siteUrl, ledd) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: ledd.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(siteUrl && { item: siteUrl + url }) })),
});
const pilTekst = (tekst, attr = '') => `<a class="knapp" ${attr}><span>${esc(tekst)}</span>${pil}</a>`;
const uthev = (t) => esc(t).replace(/\*(.+?)\*/g, '<span class="uthev">$1</span>');
const kursIder = (kurs) => esc(kurs.leksjoner.map((l) => l.id).join(','));

// Fremdriften lagres per kurs (se main.js). data-kurs, data-ider og data-planlagt leses der.
function kursvei(kurs) {
  return Object.entries(kurs.nivåer || {}).map(([nr, navn]) => {
    const ls = kurs.leksjoner.filter((l) => String(l.data.nivå) === nr);
    const kort = ls.map((l) => `<li><a class="kort" href="/${kurs.id}/${l.id}/" data-kort="${esc(l.id)}">
<img src="${esc(l.data.media?.forsidebilde)}" alt="" loading="lazy">
<span class="kort-tekst"><span class="kort-nr">Leksjon ${esc(l.data.nummer)} · ${esc(l.data.lesetid)}</span>
<span class="kort-tittel">${esc(l.data.tittel)}</span>
<span class="kort-status" data-status></span></span></a></li>`).join('\n');
    const kommer = [].concat(kurs.kommer?.[nr] || []);
    const kommerListe = kommer.length ? `<ul class="kommer-liste">${kommer.map((k) => `<li>${esc(k)}</li>`).join('')}<li>Kommer snart</li></ul>` : '';
    return `<section class="niva-gruppe"><h3><span class="niva niva-${nr}">Nivå ${nr}</span> ${esc(navn)}</h3>
${kort ? `<ul class="kortliste">${kort}</ul>` : ''}${kommerListe || (kort ? '' : '<p class="kommer-tekst">Leksjonene på dette nivået kommer snart.</p>')}</section>`;
  }).join('\n');
}

// Workshops: én liste med steg i rekkefølge. Ferdige steg er kort, de som kommer står stiplet med nummer.
function stegliste(kurs) {
  const klare = kurs.leksjoner.map((l) => `<li><a class="kort" href="/${kurs.id}/${l.id}/" data-kort="${esc(l.id)}">
<img src="${esc(l.data.media?.forsidebilde)}" alt="" loading="lazy">
<span class="kort-tekst"><span class="kort-nr">Steg ${esc(l.data.nummer)} · ${esc(l.data.lesetid)}</span>
<span class="kort-tittel">${esc(l.data.tittel)}</span>
<span class="kort-status" data-status></span></span></a></li>`).join('\n');
  const kommer = Object.values(kurs.kommer || {}).flatMap((v) => [].concat(v || []));
  const start = kurs.leksjoner.length;
  const kommerListe = kommer.length ? `<ol class="steg-kommer" start="${start + 1}">${kommer.map((k, i) => `<li><span class="steg-nr">Steg ${start + i + 1}</span><span class="steg-tittel">${esc(k)}</span></li>`).join('')}</ol>
<p class="kommer-tekst">${start ? 'Resten av stegene kommer snart.' : 'Denne workshopen er under arbeid. Stegene over er planen.'}</p>` : '';
  return `<section class="niva-gruppe">${klare ? `<ul class="kortliste">${klare}</ul>` : ''}${kommerListe}</section>`;
}

// Faktaboks øverst på en workshop-side.
function workshopFakta(kurs) {
  const rad = (t, v) => (v ? `<div><dt>${t}</dt><dd>${esc([].concat(v).join(', '))}</dd></div>` : '');
  return `<dl class="ws-fakta">${rad('For deg som', kurs.for_hvem)}${rad('Du ender med', kurs.resultat)}${rad('Du bruker', kurs.bruker)}${rad('Abonnement', kurs.krever)}${rad('Tid', kurs.tid)}</dl>`;
}

function workshopKort(k) {
  const klar = k.leksjoner.length > 0;
  const status = !klar ? 'Kommer' : k.antallKommer ? `${k.leksjoner.length} av ${k.planlagt} steg klare` : 'Klar';
  return `<li><article class="wskort${klar ? ' wskort-klar' : ''}" data-kurskort="${esc(k.id)}" data-planlagt="${esc(k.planlagt)}" data-ider="${kursIder(k)}" data-enhet="steg">
<img src="${esc(k.bilde)}" alt="" loading="lazy" width="1200" height="520">
<div class="wskort-tekst">
<p class="wskort-status${klar ? ' klar' : ''}">${esc(status)}</p>
<h3><a href="/${k.id}/">${esc(k.tittel)}</a></h3>
<p>${esc(k.kort)}</p>
<p class="wskort-meta">${esc(k.planlagt)} steg${k.tid ? ` · ${esc(k.tid)}` : ''} · ${esc([].concat(k.bruker || []).join(', '))}</p>
<div class="fremdrift" data-fremdrift hidden><div class="fremdrift-linje"><span></span></div><p data-fremdrift-tekst></p></div>
${klar ? `<a class="knapp" href="/${k.id}/${k.leksjoner[0].id}/" data-kurs-knapp><span>Start workshopen</span>${pil}</a>` : `<a class="knapp-lenke" href="/${k.id}/">Se planen</a>`}
</div></article></li>`;
}
const workshopListe = (ws) => `<ul class="wsliste">${ws.map(workshopKort).join('\n')}</ul>`;

const innleggDato = (p) => p.data.dato;
const kilde = (k) => (typeof k === 'string' ? { url: k, tittel: k.replace(/^https?:\/\//, '').replace(/\/$/, '') } : { url: k.url, tittel: k.tittel || k.url });
const stikkord = (p) => [].concat(p.data.stikkord || []);
function innleggKort(p, site) {
  return `<li><article class="innleggkort">
${p.data.illustrasjon ? `<img src="${esc(p.data.illustrasjon)}" alt="" loading="lazy" width="1200" height="520">` : ''}
<p class="innlegg-meta">${forfatter(site, p).navn ? `${esc(forfatter(site, p).navn)} · ` : ''}<time datetime="${esc(isoDato(innleggDato(p)))}">${datoNorsk(innleggDato(p))}</time>${stikkord(p).length ? ` · ${esc(stikkord(p).join(', '))}` : ''}</p>
<h3><a href="/blogg/${esc(p.id)}/">${esc(p.data.tittel)}</a></h3>
<p>${esc(p.data.beskrivelse)}</p>
</article></li>`;
}
const forfatter = (site, p) => ({ ...(site.blogg_forfatter || {}), ...(typeof p.data.forfatter === 'string' ? { navn: p.data.forfatter, bilde: undefined } : p.data.forfatter || {}) });
const xml = (s) => esc(s).replace(/'/g, '&apos;');

export const layout = {
  innlegg({ p, site, siteUrl, nyere, eldre, bilde }) {
    const d = p.data;
    const kilder = [].concat(d.kilder || []).map(kilde);
    const url = `/blogg/${p.id}/`;
    const f = forfatter(site, p);
    const innhold = `<article class="leksjon bredde-smal innlegg">
<p class="leksjon-meta"><a class="kurs-lenke" href="/blogg/">Bloggen</a><span aria-hidden="true">·</span><time datetime="${esc(isoDato(d.dato))}">${datoNorsk(d.dato)}</time>${stikkord(p).length ? `<span aria-hidden="true">·</span><span>${esc(stikkord(p).join(', '))}</span>` : ''}</p>
<h1>${esc(d.tittel)}</h1>
${f.navn ? `<p class="byline">${f.bilde ? `<img src="${esc(f.bilde)}" alt="" width="56" height="56">` : ''}<span><span class="byline-navn">Skrevet av ${esc(f.navn)}</span>${f.om ? `<span class="byline-om">${esc(f.om)}</span>` : ''}</span></p>` : ''}
<p class="ingress">${esc(d.beskrivelse)}</p>
${d.illustrasjon ? `<img class="media innlegg-bilde" src="${esc(d.illustrasjon)}" alt="${esc(d.illustrasjon_alt)}" width="1200" height="520">` : ''}
${p.html}
${kilder.length ? `<section class="boks innlegg-kilder"><h2>Kilder</h2>
<ul>${kilder.map((k) => `<li><a href="${esc(k.url)}" rel="noopener">${esc(k.tittel)}</a></li>`).join('')}</ul>
<p class="dempet">Innlegget er skrevet med hjelp av KI og sjekket mot kildene over.</p></section>` : '<p class="dempet">Innlegget er skrevet med hjelp av KI.</p>'}
<nav class="leksjon-nav" aria-label="Flere innlegg">
${eldre ? `<a class="forrige" href="/blogg/${eldre.id}/">← ${esc(eldre.data.tittel)}</a>` : '<span></span>'}
${nyere ? `<a class="neste" href="/blogg/${nyere.id}/">${esc(nyere.data.tittel)} →</a>` : '<a class="neste" href="/blogg/">Alle innleggene →</a>'}
</nav>
<p class="alle-leksjoner"><a class="knapp knapp-sekundar" href="/#kurs">Lær mer i kursene våre</a></p>
</article>`;
    const jsonld = [{
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: d.tittel, description: d.beskrivelse, inLanguage: 'nb',
      datePublished: isoDato(d.dato), dateModified: isoDato(d.oppdatert || d.dato),
      ...(siteUrl && { url: siteUrl + url, mainEntityOfPage: siteUrl + url }),
      ...(siteUrl && bilde && { image: siteUrl + bilde }),
      ...(stikkord(p).length && { keywords: stikkord(p).join(', ') }),
      author: f.navn ? { '@type': 'Person', name: f.navn, ...(siteUrl && f.bilde && { image: siteUrl + f.bilde }) } : utgiver(site, siteUrl), publisher: utgiver(site, siteUrl),
      citation: kilder.map((k) => k.url),
    }, brødsmuler(siteUrl, [[site.nettsted, '/'], ['Bloggen', '/blogg/'], [d.tittel, url]])];
    return side({ tittel: d.tittel, beskrivelse: d.beskrivelse, ogType: 'article', jsonld, site, innhold, kanonisk: url, siteUrl, bilde,
      ekstraHead: `\n<meta property="article:published_time" content="${esc(isoDato(d.dato))}">` });
  },

  bloggliste({ innlegg, site, siteUrl, bilde }) {
    const innhold = `<section class="helt kurs-helt"><div class="bredde"><div class="helt-tekst">
<p class="merke">Bloggen · Nytt hver morgen</p>
<h1>Nytt om KI, *forklart enkelt*</h1>
<p class="ingress">Nye funksjoner og modeller, lover og regler, sikkerhet og svindel. Vi plukker ut det som betyr noe for deg, og lenker alltid til kildene.</p>
<div class="knapper"><a class="knapp knapp-sekundar" href="/blogg/feed.xml">Følg med RSS</a></div>
</div>
<img class="helt-bilde" src="/media/blogg/hero.svg" alt="" width="1200" height="520">
</div></section>
<section class="kursvei"><div class="bredde">
${innlegg.length ? `<ul class="innleggsliste">${innlegg.map((p) => innleggKort(p, site)).join('\n')}</ul>` : '<p class="kommer-tekst">Det første innlegget kommer snart.</p>'}
</div></section>`.replace('*forklart enkelt*', '<span class="uthev">forklart enkelt</span>');
    const jsonld = [{
      '@context': 'https://schema.org', '@type': 'Blog', name: `${site.nettsted}: bloggen`, inLanguage: 'nb',
      description: 'Nytt om KI forklart enkelt på norsk: funksjoner, modeller, lover og regler, sikkerhet og svindel.',
      ...(siteUrl && { url: `${siteUrl}/blogg/` }), publisher: utgiver(site, siteUrl),
      blogPost: innlegg.slice(0, 20).map((p) => ({ '@type': 'BlogPosting', headline: p.data.tittel, datePublished: isoDato(p.data.dato), ...(siteUrl && { url: `${siteUrl}/blogg/${p.id}/` }) })),
    }, brødsmuler(siteUrl, [[site.nettsted, '/'], ['Bloggen', '/blogg/']])];
    return side({ tittel: 'Bloggen: nytt om KI, forklart enkelt', ogTittel: 'Nytt om KI, forklart enkelt', beskrivelse: 'Nytt om KI forklart enkelt på norsk: nye funksjoner og modeller, lover og regler, sikkerhet og svindel. Med lenker til kildene.', jsonld, site, innhold, kanonisk: '/blogg/', siteUrl, bilde, kropp: ' class="forside"' });
  },

  rss({ innlegg, site, siteUrl }) {
    const u = siteUrl || '';
    const rfc = (d) => new Date(isoDato(d) + 'T06:00:00Z').toUTCString();
    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${xml(site.nettsted)}: bloggen</title>
<link>${u}/blogg/</link>
<atom:link href="${u}/blogg/feed.xml" rel="self" type="application/rss+xml"/>
<description>Nytt om KI, forklart enkelt på norsk.</description>
<language>nb</language>
${innlegg[0] ? `<lastBuildDate>${rfc(innlegg[0].data.oppdatert || innlegg[0].data.dato)}</lastBuildDate>` : ''}
${innlegg.map((p) => `<item>
<title>${xml(p.data.tittel)}</title>
<link>${u}/blogg/${p.id}/</link>
<guid isPermaLink="true">${u}/blogg/${p.id}/</guid>
<pubDate>${rfc(p.data.dato)}</pubDate>
<description>${xml(p.data.beskrivelse)}</description>
${forfatter(site, p).navn ? `<dc:creator>${xml(forfatter(site, p).navn)}</dc:creator>` : ''}
${stikkord(p).map((s) => `<category>${xml(s)}</category>`).join('')}
<content:encoded><![CDATA[${p.html.replace(/]]>/g, ']]&gt;')}]]></content:encoded>
</item>`).join('\n')}
</channel>
</rss>
`;
  },

  leksjon({ l, kurs, site, neste, forrige, siteUrl, bilde }) {
    const d = l.data;
    const enhet = kurs.erWorkshop ? 'steg' : 'leksjon';
    const hero = d.media?.forsidebilde;
    const kilder = [].concat(d.kilder || []);
    const innhold = `<article class="leksjon bredde-smal" data-kurs="${esc(kurs.id)}" data-leksjon="${esc(l.id)}">
<p class="leksjon-meta"><a class="kurs-lenke" href="/${esc(kurs.id)}/">${esc(kurs.tittel)}</a><span aria-hidden="true">·</span>${kurs.erWorkshop ? `<span class="niva niva-ws">Workshop</span><span>Steg ${esc(d.nummer)} av ${esc(kurs.planlagt)}</span>` : `<span class="niva niva-${esc(d.nivå)}">Nivå ${esc(d.nivå)} · ${esc(kurs.nivåer[d.nivå])}</span><span>Leksjon ${esc(d.nummer)} av ${esc(kurs.planlagt)}</span>`}<span aria-hidden="true">·</span><span>${esc(d.lesetid)}</span></p>
<h1>${esc(d.tittel)}</h1>
${merkelapper(d)}
${l.html}
<section class="fullfor" aria-live="polite">
<div><p class="fullfor-tittel">Ferdig med ${enhet} ${esc(d.nummer)}?</p>
<p>${neste ? `Neste: ${esc(neste.data.tittel)} · ${esc(neste.data.lesetid)}` : kurs.erWorkshop ? (kurs.antallKommer ? 'Neste steg kommer snart.' : 'Dette var siste steg. Godt jobbet!') : 'Neste leksjon i dette kurset kommer snart.'}</p>
<p class="fullfort-tekst" hidden>Bra jobbet! ${kurs.erWorkshop ? 'Dette steget' : 'Denne leksjonen'} er merket som fullført.</p></div>
<button type="button" class="knapp knapp-sol" data-fullfor data-enhet="${enhet}">Merk ${kurs.erWorkshop ? 'steget' : 'leksjonen'} som fullført</button>
</section>
<nav class="leksjon-nav" aria-label="Leksjoner">
${forrige ? `<a class="forrige" href="/${kurs.id}/${forrige.id}/">← ${esc(forrige.data.tittel)}</a>` : `<a class="forrige" href="/${kurs.id}/">← Til ${esc(kurs.tittel)}</a>`}
${neste ? `<a class="neste" href="/${kurs.id}/${neste.id}/">${esc(neste.data.tittel)} →</a>` : `<a class="neste" href="/${kurs.id}/">Til kursoversikten →</a>`}
</nav>
<p class="alle-leksjoner"><a class="knapp knapp-sekundar" href="/${kurs.id}/#leksjoner">Se alle ${kurs.erWorkshop ? 'stegene' : 'leksjonene'} i ${esc(kurs.tittel)}</a></p>
<details class="kilder"><summary>Kilder og sist sjekket</summary>
<p>Sist sjekket ${datoNorsk(d.sist_sjekket)}.</p>
<ul>${kilder.map((k) => `<li><a href="${esc(k)}" rel="noopener">${esc(k.replace(/^https?:\/\//, ''))}</a></li>`).join('')}</ul>
</details>
</article>`;
    const beskrivelse = (l.content.match(/\*\*I (?:denne leksjonen|dette steget) lærer du\*\*\s*([^\n]+)/) || [])[1];
    const minutter = parseInt(d.lesetid, 10);
    const jsonld = [{
      '@context': 'https://schema.org', '@type': 'LearningResource', name: d.tittel, inLanguage: 'nb',
      ...(beskrivelse && { description: `Du lærer ${beskrivelse.trim()}` }),
      ...(siteUrl && { url: `${siteUrl}/${kurs.id}/${l.id}/` }),
      ...(siteUrl && bilde && { image: siteUrl + bilde }),
      ...(minutter && { timeRequired: `PT${minutter}M` }),
      ...(d.sist_sjekket && { dateModified: isoDato(d.sist_sjekket) }),
      learningResourceType: kurs.erWorkshop ? 'Øvelse' : 'Leksjon', educationalLevel: 'Nybegynner', isAccessibleForFree: true,
      position: Number(d.nummer),
      isPartOf: { '@type': 'Course', name: kurs.tittel, ...(siteUrl && { url: `${siteUrl}/${kurs.id}/` }) },
      publisher: utgiver(site, siteUrl),
    }, brødsmuler(siteUrl, [[site.nettsted, '/'], [kurs.tittel, `/${kurs.id}/`], [d.tittel, `/${kurs.id}/${l.id}/`]])];
    return side({ tittel: d.tittel, ogType: 'article', jsonld, beskrivelse: beskrivelse && `Du lærer ${beskrivelse.trim()}`, site, innhold, kanonisk: `/${kurs.id}/${l.id}/`, siteUrl, bilde,
      etterTopp: '<div class="lesestripe" aria-hidden="true"><span data-lesestripe></span></div>' });
  },

  kursside({ kurs, kursMap, site, siteUrl, bilde }) {
    const forste = kurs.leksjoner[0];
    const ws = kurs.erWorkshop;
    const flertall = ws ? 'stegene' : 'leksjonene';
    const forutsetter = [].concat(kurs.forutsetter || []).map((id) => kursMap[id]).filter(Boolean);
    const innhold = `<section class="helt kurs-helt"><div class="bredde">
<div class="helt-tekst">
<p class="merke">${ws ? `<a href="/workshops/">Workshop</a> · Gratis · ${esc(kurs.planlagt)} små steg` : `Gratis · Ingen innlogging · ${esc(kurs.planlagt)} korte leksjoner`}</p>
<h1>${esc(kurs.tittel)}</h1>
<p class="ingress">${esc(kurs.beskrivelse)}</p>
${forutsetter.length ? `<p class="forutsetter">Ny med KI? Ta gjerne ${forutsetter.map((f) => `<a href="/${f.id}/">${esc(f.tittel)}</a>`).join(' og ')} først.</p>` : ''}
<div class="knapper">
${forste ? pilTekst(`Start med ${ws ? 'steg' : 'leksjon'} 1`, `href="/${kurs.id}/${forste.id}/" data-fortsett`) : `<p class="kommer-tekst">${ws ? 'Denne workshopen kommer snart.' : 'De første leksjonene kommer snart.'}</p>`}
<a class="knapp knapp-sekundar" href="#leksjoner">Se alle ${flertall}</a>
</div></div>
${ws && kurs.bilde ? `<img class="helt-bilde" src="${esc(kurs.bilde)}" alt="" width="1200" height="520">` : ''}
</div>${ws ? `<div class="bredde">${workshopFakta(kurs)}</div>` : ''}</section>
<section class="kursvei" id="leksjoner"><div class="bredde" data-kurs="${esc(kurs.id)}" data-planlagt="${esc(kurs.planlagt)}" data-ider="${kursIder(kurs)}"${ws ? ' data-enhet="steg"' : ''}>
<div class="kursvei-topp"><div><h2>Alle ${flertall}</h2><p data-fremdrift-tekst>${forste ? `Start med ${ws ? 'steg' : 'leksjon'} 1, så husker nettleseren din hvor langt du har kommet.` : `${ws ? 'Stegene' : 'Leksjonene'} kommer snart.`}</p></div>
<div class="fremdrift" data-fremdrift hidden><div class="fremdrift-linje"><span></span></div></div></div>
${ws ? stegliste(kurs) : kursvei(kurs)}
</div></section>`;
    const jsonld = [{
      '@context': 'https://schema.org', '@type': 'Course', name: kurs.tittel, description: kurs.beskrivelse, inLanguage: 'nb',
      ...(siteUrl && { url: `${siteUrl}/${kurs.id}/` }),
      ...(siteUrl && bilde && { image: siteUrl + bilde }),
      isAccessibleForFree: true, educationalLevel: 'Nybegynner',
      ...(kurs.erWorkshop && { learningResourceType: 'Workshop', teaches: kurs.resultat }),
      provider: utgiver(site, siteUrl),
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'NOK', category: 'Free' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${Math.max(1, kurs.leksjoner.reduce((n, l) => n + (parseInt(l.data.lesetid, 10) || 4), 0))}M` },
      hasPart: kurs.leksjoner.map((l) => ({ '@type': 'LearningResource', name: l.data.tittel, ...(siteUrl && { url: `${siteUrl}/${kurs.id}/${l.id}/` }) })),
    }, brødsmuler(siteUrl, [[site.nettsted, '/'], [kurs.tittel, `/${kurs.id}/`]])];
    return side({ tittel: `${kurs.tittel}: gratis ${kurs.erWorkshop ? 'workshop' : 'kurs'} på norsk`, ogTittel: kurs.tittel, jsonld, beskrivelse: kurs.beskrivelse, site, innhold, kanonisk: `/${kurs.id}/`, siteUrl, bilde, kropp: ' class="forside"' });
  },

  forside({ alleKurs: alle, site, siteUrl, bilde, innlegg = [] }) {
    const alleKurs = alle.filter((k) => !k.erWorkshop);
    const workshops = alle.filter((k) => k.erWorkshop);
    // Klare workshops først, så de planlagte. Forsiden viser seks.
    const utvalg = [...workshops].sort((a, b) => (b.leksjoner.length > 0) - (a.leksjoner.length > 0)).slice(0, 6);
    const forste = alleKurs[0];
    const kort = alleKurs.map((k, i) => `<li><article class="kurskort kurskort-${i % 3 + 1}" data-kurskort="${esc(k.id)}" data-planlagt="${esc(k.planlagt)}" data-ider="${kursIder(k)}">
<div class="kurskort-topp">${k.merke ? `<span class="kurskort-merke">${esc(k.merke)}</span>` : ''}<h3><a href="/${k.id}/">${esc(k.tittel)}</a></h3></div>
<p>${esc(k.kort || k.beskrivelse)}</p>
<p class="kurskort-tall">${k.leksjoner.length ? `${k.leksjoner.length} av ${k.planlagt} leksjoner er klare` : `${k.planlagt} leksjoner er på vei`}</p>
<div class="fremdrift" data-fremdrift hidden><div class="fremdrift-linje"><span></span></div><p data-fremdrift-tekst></p></div>
<div class="kurskort-knapper">
<a class="knapp${i ? ' knapp-sekundar' : ''}" href="/${k.id}/${k.leksjoner[0] ? `${k.leksjoner[0].id}/` : ''}" data-kurs-knapp><span>${k.leksjoner.length ? 'Start kurset' : 'Se hva som kommer'}</span>${pil}</a>
<a class="knapp-lenke" href="/${k.id}/#leksjoner">Se alle leksjonene</a>
</div>
</article></li>`).join('\n');
    const senere = [].concat(site.kommende_kurs || []);
    const innhold = `<section class="helt"><div class="bredde">
<div class="helt-tekst">
<p class="merke">Gratis · Ingen innlogging · ${esc(alleKurs.length)} kurs${workshops.length ? ` og ${esc(workshops.length)} workshops` : ''}</p>
<h1>${uthev(site.overskrift || site.undertittel)}</h1>
<p class="ingress">${esc(site.beskrivelse)}</p>
<div class="knapper">
${forste ? pilTekst(`Start med ${forste.tittel.toLowerCase().startsWith('grunnkurs') ? 'grunnkurset' : forste.tittel}`, `href="/${forste.id}/"`) : ''}
<a class="knapp knapp-sekundar" href="#kurs">Se alle kursene</a>
</div></div>
<img class="helt-bilde" src="/media/forside/helt.svg" alt="" width="520" height="440">
</div></section>
<div class="bredde"><ul class="fordeler">
<li class="fordel">${ikon.klokke}<span><strong>3 til 5 minutter</strong><span>Én idé per leksjon. Passer i lunsjpausen.</span></span></li>
<li class="fordel">${ikon.kopier}<span><strong>Kopier og prøv</strong><span>Ferdige oppgaver du limer rett inn i KI-assistenten.</span></span></li>
<li class="fordel">${ikon.skjold}<span><strong>Ingen sporing</strong><span>Fremdriften din blir bare i din egen nettleser.</span></span></li>
</ul></div>
<section class="kursvei" id="kurs"><div class="bredde">
<div class="kursvei-topp"><div><h2>Velg et kurs</h2><p>Start med grunnkurset. Det gjelder uansett hvilken KI-assistent du bruker. Hvert kurs husker sin egen fremdrift.</p></div></div>
<ul class="kursliste">${kort}
${senere.length ? `<li><div class="kurskort kurskort-senere"><h3>Flere kurs kommer</h3><p>For eksempel ${esc(senere.join(', '))}.</p></div></li>` : ''}</ul>
</div></section>
${workshops.length ? `<section class="workshops-forside" id="workshops"><div class="bredde">
<div class="kursvei-topp"><div><h2>Workshops: lær ved å gjøre</h2><p>Hver workshop er et lite kurs der du bygger noe du faktisk får bruk for, steg for steg. Ta gjerne grunnkurset først.</p></div><a class="knapp-lenke" href="/workshops/">Alle ${esc(workshops.length)} workshops</a></div>
${workshopListe(utvalg)}
</div></section>` : ''}
${innlegg.length ? `<section class="blogg-forside"><div class="bredde">
<div class="kursvei-topp"><div><h2>Nytt fra bloggen</h2><p>Det viktigste som skjer med KI, forklart enkelt.</p></div><a class="knapp-lenke" href="/blogg/">Alle innleggene</a></div>
<ul class="innleggsliste">${innlegg.map((p) => innleggKort(p, site)).join('\n')}</ul>
</div></section>` : ''}`;
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.nettsted, inLanguage: 'nb', ...(siteUrl && { url: `${siteUrl}/` }), description: site.beskrivelse, publisher: utgiver(site, siteUrl) },
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Kursene', itemListElement: alle.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: k.tittel, ...(siteUrl && { url: `${siteUrl}/${k.id}/` }) })) },
    ];
    return side({ site, innhold, kanonisk: '/', siteUrl, bilde, jsonld, kropp: ' class="forside"', ogTittel: site.nettsted });
  },

  workshops({ alleKurs, site, siteUrl, bilde }) {
    const ws = alleKurs.filter((k) => k.erWorkshop);
    const klare = ws.filter((k) => k.leksjoner.length);
    const kommer = ws.filter((k) => !k.leksjoner.length);
    const innhold = `<section class="helt kurs-helt"><div class="bredde"><div class="helt-tekst">
<p class="merke">Workshops · Gratis · Ingen innlogging</p>
<h1>Lær KI ved å <span class="uthev">gjøre noe ekte</span></h1>
<p class="ingress">En workshop er et lite kurs med 4 til 8 korte steg. Du bygger noe du får bruk for, som et regnskap, en vedlikeholdsplan eller et spill for familien. Hvert steg tar 3 til 5 minutter, og nettleseren husker hvor langt du har kommet.</p>
<p class="forutsetter">Ny med KI? Ta gjerne <a href="/grunnkurs/">grunnkurset</a> først. Workshopene bruker Claude, og <a href="/claude/">Claude-kurset</a> forklarer funksjonene grundigere.</p>
</div>
<img class="helt-bilde" src="/media/workshops/workshops.svg" alt="" width="1200" height="520">
</div></section>
<section class="kursvei"><div class="bredde">
${klare.length ? `<div class="kursvei-topp"><div><h2>Klare nå</h2></div></div>${workshopListe(klare)}` : ''}
${kommer.length ? `<div class="kursvei-topp ws-kommer-topp"><div><h2>Kommer snart</h2><p>Planen for hver workshop ligger klar. Trykk på en for å se stegene.</p></div></div>${workshopListe(kommer)}` : ''}
</div></section>`;
    const jsonld = [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Workshops', itemListElement: ws.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: k.tittel, ...(siteUrl && { url: `${siteUrl}/${k.id}/` }) })) },
      brødsmuler(siteUrl, [[site.nettsted, '/'], ['Workshops', '/workshops/']])];
    return side({ tittel: 'Workshops: lær KI ved å gjøre noe ekte', ogTittel: 'Workshops: lær KI ved å gjøre noe ekte', beskrivelse: 'Gratis, praktiske workshops på norsk. Bruk Claude til regnskap, styrearbeid, hus og hjem, bil, båt, hytte, lekser, spill og hobbyer, steg for steg.', jsonld, site, innhold, kanonisk: '/workshops/', siteUrl, bilde, kropp: ' class="forside"' });
  },

  om({ alleKurs, site, siteUrl }) {
    const navn = site.nettsted;
    const innhold = `<article class="leksjon bredde-smal">
<h1>Om ${esc(navn)}</h1>
<p>${esc(site.beskrivelse)}</p>
<h2>Kursene</h2>
<ul>${alleKurs.filter((k) => !k.erWorkshop).map((k) => `<li><a href="/${k.id}/"><strong>${esc(k.tittel)}</strong></a>: ${esc(k.kort || k.beskrivelse)}</li>`).join('')}</ul>
${alleKurs.some((k) => k.erWorkshop) ? `<p>I tillegg har vi <a href="/workshops/">workshops</a>: små, praktiske kurs der du bygger noe du får bruk for, som et husholdningsregnskap eller en vedlikeholdsplan for huset.</p>` : ''}
<h2>Hvem er kursene for?</h2>
<p>Alle som vil komme i gang med KI, også deg som aldri har brukt en KI-assistent før. Du trenger ingen tekniske forkunnskaper. Start med grunnkurset, og ta så kurset for verktøyet du bruker.</p>
<h2 id="personvern">Personvern</h2>
<ul>
<li>Vi har ingen kontoer, ingen innlogging og ingen nyhetsbrev.</li>
<li>Vi bruker ingen analyseverktøy, ingen sporing og ingen informasjonskapsler.</li>
<li>Fremdriften din (hvilke leksjoner du har fullført og hva du har krysset av) lagres bare i nettleseren din, i det som heter «localStorage». Hvert kurs har sin egen fremdrift. Den sendes aldri til oss.</li>
<li>Nettsiden og bildene ligger på servere i EU.</li>
</ul>
<p><button type="button" class="knapp knapp-sekundar" data-nullstill>Slett fremdriften min i alle kursene</button></p>
<h2>Om verktøyene</h2>
<p>Claude er en KI-assistent laget av selskapet Anthropic. ChatGPT er laget av OpenAI. ${esc(navn)} er uavhengig og er ikke laget av eller tilknyttet noen av dem. Funksjoner og abonnement endrer seg, så hver leksjon viser når den sist ble sjekket mot hjelpesidene.</p>
</article>`;
    return side({ tittel: `Om ${navn}`, site, innhold, kanonisk: '/om/', siteUrl });
  },

  omdiriger({ til, siteUrl }) {
    return `<!doctype html>
<html lang="nb"><head><meta charset="utf-8"><title>Flyttet</title>
<meta name="robots" content="noindex">
${siteUrl ? `<link rel="canonical" href="${esc(siteUrl + til)}">` : ''}
<meta http-equiv="refresh" content="0; url=${esc(til)}">
</head><body><p>Denne leksjonen har flyttet. <a href="${esc(til)}">Gå til den nye adressen</a>.</p></body></html>
`;
  },

  ikkeFunnet({ site }) {
    const innhold = `<article class="leksjon bredde-smal"><h1>Denne siden finnes ikke (ennå)</h1>
<p>Kanskje leksjonen kommer snart, eller så er lenken feil.</p>
<p><a class="knapp" href="/">Gå til forsiden</a></p></article>`;
    return side({ tittel: 'Fant ikke siden', site, innhold, noindex: true });
  },
};
