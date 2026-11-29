// Felles oppskrift for «lag et prosjekt»-animasjonen. Sett window.P = { navn, instruks } først.
(function () {
  const P = window.P;
  const hoved = (ui, innhold, aktiv = 'projects') => ui.side(aktiv) + `<div class="main">${innhold}</div>`;
  const prosjektside = (ui, instr) => hoved(ui, `<h2 class="t">${P.navn}</h2>
<div style="display:flex;gap:14px"><div style="flex:1.4">${ui.composer({ stil: 'position:relative;left:0;right:0;bottom:0;height:84px' })}<div class="lbl">Samtaler i prosjektet</div><div style="font-size:13px;color:#7A8591">Ingen samtaler ennå</div></div>
<div style="flex:1"><div class="kort" data-id="instr" style="margin-bottom:10px"><b>Instructions</b> <span style="float:right;font-weight:800">${instr ? '✎' : '+'}</span><div style="font-size:12px;color:#4A5764;margin-top:4px">${instr ? P.instruks.slice(0, 60) + ' …' : 'Fortell Claude hvordan du vil ha svarene'}</div></div>
<div class="kort" data-id="filer"><b>Files</b> <span style="float:right;font-weight:800">+</span><div style="font-size:12px;color:#4A5764;margin-top:4px">Legg til filer Claude skal kjenne til</div></div></div></div>`);
  window.CFG = {
    skjermer: {
      hjem: (ui) => hoved(ui, `<div class="hei">God kveld!</div>${ui.composer()}`, 'chats'),
      liste: (ui) => hoved(ui, `<h2 class="t">Projects <span class="knapp" data-id="nytt" style="float:right;font-family:Inter;font-size:13px">+ New project</span></h2><div class="rad">${ui.I.mappe}<b>Oppussing av bad</b><span style="margin-left:auto;color:#7A8591;font-size:12px">i går</span></div><div class="rad">${ui.I.mappe}<b>Styret i borettslaget</b><span style="margin-left:auto;color:#7A8591;font-size:12px">for 3 dager siden</span></div>`),
      nytt: (ui) => hoved(ui, `<h2 class="t">New project</h2><div class="lbl">Navn</div><div class="felt" data-id="navn"></div><div class="lbl">Hva handler prosjektet om? (valgfritt)</div><div class="felt" style="height:60px"></div><div style="margin-top:16px;text-align:right"><span class="knapp lys" style="margin-right:8px">Cancel</span><span class="knapp" data-id="lag">Create project</span></div>`),
      prosjekt: (ui) => prosjektside(ui, false),
      instr: (ui) => prosjektside(ui, false) + `<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div><div class="kort" style="position:absolute;left:200px;top:50px;width:500px"><b style="font-size:16px">Instructions</b><div class="felt" data-id="instrfelt" style="margin-top:10px;height:150px;font-size:13px;line-height:1.5;white-space:pre-wrap"></div><div style="margin-top:12px;text-align:right"><span class="knapp" data-id="lagre">Save</span></div></div>`,
      ferdig: (ui) => prosjektside(ui, true),
    },
    steg: [
      { skjerm: 'hjem', pek: 'projects', tekst: 'Trykk <b>Projects</b> i sidemenyen' },
      { skjerm: 'liste', pek: 'nytt', tekst: 'Trykk <b>New project</b>' },
      { skjerm: 'nytt', skriv: 'navn', verdi: P.navn, tekst: `Gi prosjektet et navn, for eksempel «${P.navn}»` },
      { skjerm: 'nytt', pek: 'lag', tekst: 'Trykk <b>Create project</b>' },
      { skjerm: 'prosjekt', pek: 'instr', tekst: 'Trykk <b>Instructions</b> for å skrive faste beskjeder' },
      { skjerm: 'instr', skriv: 'instrfelt', verdi: P.instruks, tekst: 'Lim inn instruksjonene' },
      { skjerm: 'instr', pek: 'lagre', tekst: 'Trykk <b>Save</b>' },
      { skjerm: 'ferdig', pek: 'filer', tekst: 'Legg gjerne til filer under <b>Files</b>' },
      { skjerm: 'ferdig', tekst: 'Ferdig! Samtaler du starter her, får med seg instruksjonene', utenNummer: true, hold: 2.8 },
    ],
  };
})();
