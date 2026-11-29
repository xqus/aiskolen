// Klikk-animasjoner til workshopen «Styrearbeid». Sett window.OPPSKRIFT før denne lastes, så ui-motor.js.
(function () {
  const H = (ui, innhold, aktiv = 'projects') => ui.side(aktiv) + `<div class="main">${innhold}</div>`;
  const filer = (liste) => liste.map((f) => `<div style="font-size:12px;margin-top:4px">📄 ${f}</div>`).join('');
  const prosjekt = (ui, liste, ekstra = '') => H(ui, `<h2 class="t">Styret i Solbakken</h2>
<div style="display:flex;gap:14px"><div style="flex:1.4">${ui.composer({ stil: 'position:relative;left:0;right:0;bottom:0;height:84px' })}<div class="lbl">Samtaler i prosjektet</div><div style="font-size:13px;color:#7A8591">Ingen samtaler ennå</div></div>
<div style="flex:1"><div class="kort" style="margin-bottom:10px"><b>Instructions</b> <span style="float:right;font-weight:800">✎</span><div style="font-size:12px;color:#4A5764;margin-top:4px">Jeg er styreleder i Solbakken borettslag …</div></div>
<div class="kort" data-id="filer"><b>Files</b> <span style="float:right;font-weight:800" data-id="pluss-fil">+</span>${liste.length ? filer(liste) : '<div style="font-size:12px;color:#4A5764;margin-top:4px">Legg til filer Claude skal kjenne til</div>'}</div></div></div>${ekstra}`);
  const velger = (valgt) => `<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div><div class="kort" style="position:absolute;left:220px;top:60px;width:420px"><b>Velg filer</b>${['Vedtekter Solbakken.pdf', 'Husordensregler.pdf', 'Årsberetning 2025.pdf', 'Ferie 2026'].map((f, i) => `<div class="rad" data-id="f${i}" style="${valgt > i ? 'background:#DCE7F1;border-radius:8px' : ''}">📄 ${f}</div>`).join('')}<div style="text-align:right;margin-top:10px"><span class="knapp" data-id="open">Open</span></div></div>`;
  const doc = `<b style="font-size:16px">Innkalling til styremøte</b><div style="font-size:12px;line-height:1.6;margin-top:8px">Tirsdag 8. desember kl. 19.00, styrerommet<br><b>Sak 1</b> Godkjenning av innkalling<br><b>Sak 2</b> Søknad om nye vinduer, leilighet 14<br><b>Sak 3</b> Brøyteavtale for vinteren<br><b>Sak 4</b> Eventuelt</div>`;
  const art = (ui, meny = '') => H(ui, `<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><b style="font-size:16px">Innkalling til styremøte</b><span class="chip on">Docs</span><span class="knapp lys" data-id="export" style="margin-left:auto">Export</span><span class="knapp" data-id="share">Share</span></div><div class="kort" style="height:270px">${doc}</div>${meny}`, 'artifacts');
  const R = {
    'styre-filer': {
      skjermer: {
        a: (ui) => prosjekt(ui, []),
        meny: (ui) => prosjekt(ui, [], ui.meny(470, 200, [{ id: 'enhet', t: 'Upload from device', ikon: ui.I.fil }, { t: 'Add text content', ikon: ui.I.art }, { t: 'Add from Google Drive', ikon: ui.I.mappe }])),
        velg1: (ui) => prosjekt(ui, []) + velger(0),
        velg2: (ui) => prosjekt(ui, []) + velger(1),
        velg3: (ui) => prosjekt(ui, []) + velger(2),
        ferdig: (ui) => prosjekt(ui, ['Vedtekter Solbakken.pdf', 'Husordensregler.pdf']),
      },
      steg: [
        { skjerm: 'a', pek: 'pluss-fil', tekst: 'Trykk <b>+</b> ved <b>Files</b> i prosjektet' },
        { skjerm: 'meny', pek: 'enhet', tekst: 'Velg <b>Upload from device</b>' },
        { skjerm: 'velg1', pek: 'f0', tekst: 'Velg vedtektene …' },
        { skjerm: 'velg2', pek: 'f1', tekst: '… og husordensreglene' },
        { skjerm: 'velg3', pek: 'open', tekst: 'Trykk <b>Open</b>' },
        { skjerm: 'ferdig', tekst: 'Nå kjenner Claude vedtektene i alle samtaler i prosjektet', utenNummer: true, hold: 2.8 },
      ],
    },
    'styre-eksport': {
      skjermer: {
        a: (ui) => art(ui),
        meny: (ui) => art(ui, ui.meny(330, 60, [{ id: 'word', t: 'Export as Word' }, { t: 'Export as PDF' }, { t: 'Export as Markdown' }, { t: 'Export to Google Docs' }])),
        ferdig: (ui) => art(ui) + '<div class="kort" style="position:absolute;right:20px;bottom:16px;font-size:13px;font-weight:700;border-color:#2F8A5F;color:#2F8A5F">✓ Innkalling styremøte.docx er lastet ned</div>',
      },
      steg: [
        { skjerm: 'a', pek: 'export', tekst: 'Trykk <b>Export</b> oppe til høyre' },
        { skjerm: 'meny', pek: 'word', tekst: 'Velg <b>Word</b> hvis du vil rette mer selv, eller PDF' },
        { skjerm: 'ferdig', tekst: 'Send filen til styret på e-post, eller heng den opp', utenNummer: true, hold: 2.6 },
      ],
    },
  };
  window.CFG = R[window.OPPSKRIFT];
})();
