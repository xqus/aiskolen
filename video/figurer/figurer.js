/* KI-lappen video: figurene som SVG-tekst.
 * Virker både i nettleseren (window.KLFigurer) og i Node (require).
 * Alle figurer tegnes i et 200 × 200-rutenett med 7 px blekk-strek (designsystemet: 3,5 % av høyden).
 * Bruk: KLFigurer.boble({ armer: 'vinker', oyne: 'apne', munn: 'smil' }) gir en <svg>-streng.
 * I en animasjon bytter du bare munn og øyne per bilde (lip sync og blunk), og flytter hele figuren.
 */
(function (root) {
  const F = {
    papir: '#F7F3EC', flate: '#FFFDF8', blekk: '#1B2733', fjord: '#1E4E79', fjordLys: '#DCE7F1',
    sol: '#F2C14E', solLys: '#FBEBC0', mose: '#2F8A5F', moseLys: '#E3EEE7', rogn: '#E36B4B', rognLys: '#F9E0D8',
  };
  const S = 7; // strek
  const strek = (d, w = S, ekstra = '') => `<path d="${d}" fill="none" stroke="${F.blekk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${ekstra}/>`;

  // ---------- Felles deler ----------
  // En arm: fra skulder, gjennom kontrollpunkt, til hånd (prikk).
  function arm([sx, sy], [kx, ky], [hx, hy]) {
    return strek(`M${sx} ${sy}Q${kx} ${ky} ${hx} ${hy}`) + `<circle cx="${hx}" cy="${hy}" r="8" fill="${F.blekk}"/>`;
  }
  // Bein med sko. steg: -1..1 forskyver føttene for gange.
  function bein(x1, x2, topp, bunn, steg = 0, sko = F.sol) {
    const a = steg * 6, b = -steg * 6;
    const fot = (x, dx, venstre) => {
      const y = bunn + 12;
      return venstre
        ? `<path d="M${x + dx - 16} ${y}a10 10 0 0 1 10-12h10a8 8 0 0 1 8 8v4z" fill="${sko}" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/>`
        : `<path d="M${x + dx - 2} ${y}v-4a8 8 0 0 1 8-8h10a10 10 0 0 1 10 12z" fill="${sko}" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/>`;
    };
    return strek(`M${x1} ${topp}L${x1 + a} ${bunn}M${x2} ${topp}L${x2 + b} ${bunn}`) + fot(x1, a, true) + fot(x2, b, false);
  }
  // Øyne rundt to sentre. form: apne | blunk | glade | opp | side | store | skeptisk
  function oyne(form, [lx, ly], [rx, ry], farge = F.blekk) {
    const r = 7.5;
    switch (form) {
      case 'blunk': return strek(`M${lx - 8} ${ly}h16M${rx - 8} ${ry}h16`, 6);
      case 'glade': return strek(`M${lx - 8} ${ly + 3}q8-10 16 0M${rx - 8} ${ry + 3}q8-10 16 0`, 6);
      case 'opp': return `<circle cx="${lx + 2}" cy="${ly - 6}" r="${r}" fill="${farge}"/><circle cx="${rx + 2}" cy="${ry - 6}" r="${r}" fill="${farge}"/>`;
      case 'side': return `<circle cx="${lx + 6}" cy="${ly}" r="${r}" fill="${farge}"/><circle cx="${rx + 6}" cy="${ry}" r="${r}" fill="${farge}"/>`;
      case 'store': return `<circle cx="${lx}" cy="${ly}" r="11" fill="${F.flate}" stroke="${farge}" stroke-width="5"/><circle cx="${lx}" cy="${ly}" r="5" fill="${farge}"/><circle cx="${rx}" cy="${ry}" r="11" fill="${F.flate}" stroke="${farge}" stroke-width="5"/><circle cx="${rx}" cy="${ry}" r="5" fill="${farge}"/>`;
      case 'skeptisk': return `<circle cx="${lx}" cy="${ly}" r="${r}" fill="${farge}"/><circle cx="${rx}" cy="${ry}" r="${r}" fill="${farge}"/>` + strek(`M${lx - 10} ${ly - 14}l16 5M${rx + 10} ${ry - 16}l-16 3`, 5);
      default: return `<circle cx="${lx}" cy="${ly}" r="${r}" fill="${farge}"/><circle cx="${rx}" cy="${ry}" r="${r}" fill="${farge}"/>`;
    }
  }
  // Munner rundt (cx, cy). Munnformene A–E brukes til lip sync (se figurer.md).
  function munn(form, cx, cy) {
    switch (form) {
      case 'A': return strek(`M${cx - 12} ${cy}h24`, 6); // lukket: m, b, p og pauser
      case 'B': return `<path d="M${cx - 13} ${cy - 3}q13 14 26 0z" fill="${F.blekk}" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/>`; // litt åpen: de fleste konsonanter
      case 'C': return `<path d="M${cx - 16} ${cy - 5}h32q0 20-16 20t-16-20z" fill="${F.blekk}"/><path d="M${cx - 8} ${cy + 10}q8-6 16 0" fill="none" stroke="${F.rogn}" stroke-width="5" stroke-linecap="round"/>`; // vid: a, æ
      case 'D': return `<ellipse cx="${cx}" cy="${cy + 4}" rx="8" ry="10" fill="${F.blekk}"/>`; // rund: o, å, u
      case 'E': return `<ellipse cx="${cx}" cy="${cy + 2}" rx="14" ry="5" fill="${F.blekk}"/>`; // bred: e, i, y
      case 'oi': return `<ellipse cx="${cx}" cy="${cy + 4}" rx="6" ry="8" fill="none" stroke="${F.blekk}" stroke-width="5"/>`;
      case 'flat': return strek(`M${cx - 10} ${cy + 2}q10-4 20 0`, 6);
      case 'stor': return `<path d="M${cx - 18} ${cy - 6}h36q0 24-18 24t-18-24z" fill="${F.blekk}"/><path d="M${cx - 9} ${cy + 12}q9-7 18 0" fill="none" stroke="${F.rogn}" stroke-width="5" stroke-linecap="round"/>`;
      default: return strek(`M${cx - 17} ${cy - 3}q17 15 34 0`); // smil
    }
  }
  const svg = (innhold, tittel, vb = '0 0 200 200') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${tittel}"><title>${tittel}</title>${innhold}</svg>`;

  // ---------- Boble ----------
  // Kroppen er den firkantede snakkeboblen fra logoen. Fargen er ALLTID sol (designsystemet).
  const BOBLE_KROPP = 'M62 30h76a22 22 0 0 1 22 22v52a22 22 0 0 1-22 22H90l-28 22v-22a22 22 0 0 1-22-22V52a22 22 0 0 1 22-22z';
  const BOBLE_ARMER = {
    hvile: [[[42, 100], [28, 112], [30, 136]], [[158, 100], [172, 112], [170, 136]]],
    vinker: [[[42, 100], [28, 112], [30, 136]], [[158, 82], [178, 74], [182, 46]]],
    peker: [[[42, 100], [28, 112], [30, 136]], [[158, 90], [176, 84], [194, 84]]],
    jubler: [[[42, 82], [22, 74], [18, 44]], [[158, 82], [178, 74], [182, 44]]],
    tenker: [[[42, 100], [28, 112], [30, 136]], [[160, 112], [150, 138], [130, 116]]],
    viser: [[[42, 92], [24, 96], [8, 84]], [[158, 92], [176, 96], [192, 84]]],
    holder: [[[42, 100], [40, 124], [66, 128]], [[158, 100], [160, 124], [134, 128]]],
    skuldre: [[[42, 96], [22, 92], [18, 74]], [[158, 96], [178, 92], [182, 74]]],
  };
  const BOBLE_SNU = { // ansiktets forskyvning ved dreining
    front: 0, 'tre-kvart': 14, side: 26,
  };
  function boble(o = {}) {
    const { armer = 'hvile', oyne: oy = 'apne', munn: mu = 'smil', steg = 0, snu = 'front', ekstra = '', tittel = 'Boble' } = o;
    if (snu === 'bak') {
      return svg(bein(88, 114, 126, 170, steg) + arm(...BOBLE_ARMER.hvile[0]) + arm(...BOBLE_ARMER.hvile[1]) +
        `<path d="M138 30H62a22 22 0 0 0-22 22v52a22 22 0 0 0 22 22h48l28 22v-22a22 22 0 0 0 22-22V52a22 22 0 0 0-22-22z" fill="${F.sol}" stroke="${F.blekk}" stroke-width="${S}" stroke-linejoin="round"/>`, tittel + ' bakfra');
    }
    if (snu === 'side') {
      // Profil: smal plate med halen bak, ett øye og halvt smil.
      return svg(bein(96, 108, 126, 170, steg) + arm([108, 100], [126, 112], [128, 136]) +
        `<path d="M86 30h36a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16h-14l-24 20v-24a14 14 0 0 1-12-14V46a16 16 0 0 1 14-16z" fill="${F.sol}" stroke="${F.blekk}" stroke-width="${S}" stroke-linejoin="round"/>` +
        `<circle cx="124" cy="72" r="7.5" fill="${F.blekk}"/>` + strek('M114 94q10 9 20 2'), tittel + ' fra siden');
    }
    const dx = BOBLE_SNU[snu] || 0;
    const [venstre, hoyre] = BOBLE_ARMER[armer] || BOBLE_ARMER.hvile;
    const ekstraLinjer = armer === 'vinker' ? strek('M186 26q8 6 8 16M172 20q6-2 12 2', 4) : armer === 'jubler' ? strek('M8 28l-6-8M30 26l2-10M170 26l-2-10M192 28l6-8', 4) : '';
    return svg(
      bein(88, 114, 126, 170, steg) + arm(...venstre) + (armer === 'tenker' ? '' : arm(...hoyre)) + ekstraLinjer +
      `<path d="${BOBLE_KROPP}" fill="${F.sol}" stroke="${F.blekk}" stroke-width="${S}" stroke-linejoin="round"/>` +
      (armer === 'tenker' ? arm(...hoyre) : '') +
      `<g transform="translate(${dx} 0)">${oyne(oy, [82, 72], [118, 72])}${munn(mu, 100, 95)}</g>` + ekstra,
      tittel);
  }

  // ---------- Vakta (fareskiltet) ----------
  // Varseltrekant i rogn. Dukker opp ved «Vanlig feil», svindel og kildekritikk. Skeptisk, men snill.
  function vakta(o = {}) {
    const { armer = 'hvile', oyne: oy = 'skeptisk', munn: mu = 'flat', steg = 0, tittel = 'Vakta' } = o;
    const A = {
      hvile: [[[62, 110], [34, 120], [22, 146]], [[138, 110], [166, 120], [178, 146]]],
      stopp: [[[58, 118], [42, 130], [44, 154]], [[142, 112], [168, 104], [176, 76]]],
      peker: [[[58, 118], [42, 130], [44, 154]], [[142, 114], [166, 108], [192, 104]]],
      hender: [[[58, 112], [32, 104], [24, 78]], [[142, 112], [168, 104], [176, 78]]],
    }[armer] || [[[58, 118], [42, 130], [44, 154]], [[142, 118], [158, 130], [156, 154]]];
    return svg(
      bein(86, 114, 156, 176, steg, F.rognLys) + arm(...A[0]) + arm(...A[1]) +
      `<path d="M100 18L176 154H24z" fill="${F.rogn}" stroke="${F.blekk}" stroke-width="${S}" stroke-linejoin="round"/>` +
      `<path d="M100 54L146 136H54z" fill="${F.flate}" stroke="${F.rogn}" stroke-width="6" stroke-linejoin="round"/>` +
      oyne(oy, [88, 104], [112, 104]) + munn(mu, 100, 122).replace(/stroke-width="6"/, 'stroke-width="5"'),
      tittel);
  }

  // ---------- Stempel («Bestått») ----------
  // Rundt mose-stempel som feirer når sjekklisten er ferdig. Litt på skrå, alltid fornøyd.
  function stempel(o = {}) {
    const { armer = 'jubler', oyne: oy = 'glade', munn: mu = 'stor', steg = 0, tittel = 'Stempel' } = o;
    const A = {
      jubler: [[[50, 92], [28, 80], [24, 50]], [[150, 92], [172, 80], [176, 50]]],
      hvile: [[[46, 104], [34, 120], [36, 144]], [[154, 104], [166, 120], [164, 144]]],
      tommel: [[[46, 104], [34, 120], [36, 144]], [[154, 96], [176, 96], [180, 70]]],
    }[armer];
    return svg(
      bein(88, 112, 146, 172, steg, F.moseLys) + arm(...A[0]) + arm(...A[1]) +
      `<g transform="rotate(-8 100 92)"><circle cx="100" cy="92" r="58" fill="${F.moseLys}" stroke="${F.blekk}" stroke-width="${S}"/>` +
      `<circle cx="100" cy="92" r="46" fill="none" stroke="${F.mose}" stroke-width="5" stroke-dasharray="10 7"/>` +
      strek('M86 58l10 10 20-20', 7).replace(F.blekk, F.mose) +
      oyne(oy, [84, 88], [116, 88]) + munn(mu, 100, 110) + '</g>',
      tittel);
  }

  // ---------- Hverdagsfolk ----------
  // Enkle mennesker: prikk-øyne og smil, ulike hudtoner og hår. Ingen faste navn; gi dem navn i manuset.
  const FOLK = {
    randi: { hud: '#F1C9A5', klaer: F.fjord, har: (h) => `<path d="M72 58a28 28 0 0 1 56 0c0-6-4-10-4-10a24 24 0 0 0-48 0s-4 4-4 10z" fill="#C9CED3" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="24" r="10" fill="#C9CED3" stroke="${F.blekk}" stroke-width="5"/>`, briller: true, beskrivelse: 'pensjonist med grått hår i knute og briller' },
    jonas: { hud: '#C68A5E', klaer: F.mose, har: () => `<path d="M74 52c2-18 14-24 26-24s24 6 26 24c-8-6-18-8-26-8s-18 2-26 8z" fill="#3B2A20" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/>`, skjegg: true, beskrivelse: 'småbarnsforelder med kort hår og skjegg' },
    amira: { hud: '#8D5A3B', klaer: F.rogn, har: () => `<path d="M70 60c-6-26 10-38 30-38s36 12 30 38c-2-14-14-22-30-22s-28 8-30 22z" fill="#1B2733" stroke="${F.blekk}" stroke-width="5" stroke-linejoin="round"/><circle cx="72" cy="44" r="9" fill="#1B2733"/><circle cx="128" cy="44" r="9" fill="#1B2733"/><circle cx="84" cy="28" r="9" fill="#1B2733"/><circle cx="116" cy="28" r="9" fill="#1B2733"/>`, hette: true, beskrivelse: 'ungdom med krøllete hår og hettegenser' },
  };
  function person(navn = 'randi', o = {}) {
    const p = FOLK[navn];
    const { oyne: oy = 'apne', munn: mu = 'smil', armer = 'hvile' } = o;
    const A = armer === 'vinker'
      ? [[[70, 112], [54, 130], [58, 156]], [[130, 108], [152, 96], [156, 70]]]
      : armer === 'mobil'
        ? [[[70, 112], [66, 140], [92, 140]], [[130, 112], [134, 140], [108, 140]]]
        : [[[70, 112], [54, 130], [58, 156]], [[130, 112], [146, 130], [142, 156]]];
    const mobil = armer === 'mobil' ? `<rect x="88" y="118" width="24" height="36" rx="5" fill="${F.flate}" stroke="${F.blekk}" stroke-width="5"/>` : '';
    return svg(
      strek('M90 168v22M110 168v22') +
      `<rect x="64" y="96" width="72" height="80" rx="28" fill="${p.klaer}" stroke="${F.blekk}" stroke-width="${S}"/>` +
      (p.hette ? strek('M84 98q16 14 32 0', 5).replace(F.blekk, F.flate) : '') +
      arm(...A[0]).replace(new RegExp(`fill="${F.blekk}"`), `fill="${p.hud}" stroke="${F.blekk}" stroke-width="4"`) +
      arm(...A[1]).replace(new RegExp(`fill="${F.blekk}"`), `fill="${p.hud}" stroke="${F.blekk}" stroke-width="4"`) + mobil +
      `<circle cx="100" cy="60" r="30" fill="${p.hud}" stroke="${F.blekk}" stroke-width="${S}"/>` + p.har() +
      (p.skjegg ? `<path d="M74 66c4 22 16 24 26 24s22-2 26-24c-6 8-14 10-26 10s-20-2-26-10z" fill="#3B2A20" stroke="${F.blekk}" stroke-width="4" stroke-linejoin="round"/>` : '') +
      oyne(oy, [89, 60], [111, 60]).replace(/r="7.5"/g, 'r="5"') +
      (p.briller ? `<circle cx="89" cy="60" r="10" fill="none" stroke="${F.blekk}" stroke-width="4"/><circle cx="111" cy="60" r="10" fill="none" stroke="${F.blekk}" stroke-width="4"/>` + strek('M99 60h2', 4) : '') +
      (p.skjegg ? `<path d="M92 74q8 6 16 0" fill="none" stroke="${F.flate}" stroke-width="4" stroke-linecap="round"/>` : munn(mu, 100, 76).replace(/stroke-width="7"/, 'stroke-width="5"').replace(/M(\d+) (\d+)q17 15 34 0/, (m, x, y) => `M${+x + 7} ${y}q10 9 20 0`)),
      `Hverdagsperson: ${p.beskrivelse}`);
  }

  // ---------- Rekvisitter ----------
  function lskilt() {
    return svg(`<rect x="40" y="40" width="120" height="120" rx="26" fill="${F.fjord}" stroke="${F.blekk}" stroke-width="10"/><path d="M80 66v66h44" fill="none" stroke="${F.papir}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`, 'L-skilt');
  }

  const api = { farger: F, boble, vakta, stempel, person, lskilt, FOLK: Object.keys(FOLK), BOBLE_ARMER: Object.keys(BOBLE_ARMER) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KLFigurer = api;
})(typeof window !== 'undefined' ? window : globalThis);
