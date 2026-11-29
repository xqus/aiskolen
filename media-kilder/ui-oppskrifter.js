// Oppskrifter for «Slik gjør du det»-animasjonene i Claude-kurset og workshopene.
// Hver HTML-fil setter window.OPPSKRIFT = 'navn' og laster denne og ui-motor.js.
// Etiketter på engelsk følger support.claude.com (sjekket 2026-11-29). Grensesnittet er forenklet.
(function () {
  const H = (ui, innhold, aktiv = 'chats', ekstra) => ui.side(aktiv, ekstra) + `<div class="main">${innhold}</div>`;
  const hjem = (ui, comp = {}, ekstra) => H(ui, `<div class="hei">God kveld!</div>${ui.composer(comp)}`, 'chats', ekstra);
  // Plussmenyen over meldingsfeltet (feltet starter 40 px inn i hovedfeltet)
  const plussMeny = (ui, o = {}) => ui.meny(48, 110, [
    { id: 'filer', t: 'Add files or photos', ikon: ui.I.fil },
    { id: 'drive', t: 'Add from Google Drive', ikon: ui.I.mappe },
    { id: 'websok', t: 'Web search', ikon: ui.I.sok, h: o.web },
    { id: 'research', t: 'Research', ikon: ui.I.lupe, h: o.research },
    { id: 'koblinger', t: 'Connectors', ikon: ui.I.plugg, pil: true },
    { id: 'minne', t: 'Memory', ikon: ui.I.minne, tg: o.minne !== false },
  ]);
  const iMain = (html) => `<div style="position:absolute;left:178px;top:0;right:0;bottom:0">${html}</div>`;
  const settings = (ui, fane, innhold) => H(ui, `<h2 class="t">Settings</h2><div style="display:flex;gap:18px"><div style="width:130px;font-size:13.5px">${['General', 'Your Claude', 'Privacy', 'Capabilities', 'Usage'].map((f) => `<div class="nav${f === fane ? ' on' : ''}" data-id="s-${f.replace(' ', '')}">${f}</div>`).join('')}</div><div style="flex:1">${innhold}</div></div>`, '');
  const customize = (ui, fane, innhold) => H(ui, `<h2 class="t">Customize</h2><div style="display:flex;gap:8px;margin-bottom:12px">${['Connectors', 'Skills'].map((f) => `<span class="chip${f === fane ? ' on' : ''}" data-id="c-${f}">${f}</span>`).join('')}</div>${innhold}`, 'customize');
  const artifact = (ui, tittel, type, innhold, meny) => H(ui, `<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><b style="font-size:16px">${tittel}</b><span class="chip on">${type}</span><span class="knapp lys" data-id="export" style="margin-left:auto">Export</span><span class="knapp" data-id="share">Share</span></div><div class="kort" style="height:270px">${innhold}</div>${meny || ''}`, 'artifacts');
  const plakat = '<div style="margin:6px auto;width:150px;height:240px;background:#FCEFD0;border:2px solid #1B2733;border-radius:6px;text-align:center;padding:14px 8px"><div style="font-size:9px;font-weight:700;color:#1E4E79">SOLBAKKEN BORETTSLAG</div><div style="font-family:\'Bricolage Grotesque\',Inter;font-weight:800;font-size:26px;color:#E36B4B;line-height:1;margin:12px 0">Loppe-<br>marked</div><div style="font-weight:800;font-size:13px">Lørdag 6. juni</div><div style="font-size:11px">kl. 11–15</div></div>';
  const R = {};

  R['01-output-docs'] = {
    skjermer: {
      hjem: (ui) => hjem(ui, { chips: [['output', 'Output']] }),
      meny: (ui) => hjem(ui, { chips: [['output', 'Output']] }) + ui.meny(130, 130, [{ id: 'docs', t: 'Docs', ikon: ui.I.art }, { id: 'slides', t: 'Slides', ikon: ui.I.art }, { id: 'design', t: 'Design', ikon: ui.I.art }]),
      docs: (ui) => hjem(ui, { chips: [['output', 'Docs', true]] }),
      sendt: (ui) => H(ui, `<div style="display:flex;gap:16px"><div style="flex:1;font-size:13px"><div style="background:#DCE7F1;border-radius:12px;padding:9px 12px;margin-bottom:10px">Lag et dokument med en pakkeliste for hytteturen</div>Her er pakkelista di.</div><div class="kort" style="flex:1.3;height:330px"><b style="font-size:17px">Pakkeliste: hyttetur</b><div style="font-size:12.5px;margin-top:8px;line-height:1.6"><b>Klær</b><br>• Ullundertøy<br>• Votter og lue<br><b>Mat</b><br>• Kakao og kvikklunsj</div></div></div>`),
      galleri: (ui) => H(ui, `<h2 class="t">Artifacts</h2><div class="grid"><div class="kort"><b>Pakkeliste: hyttetur</b><div style="font-size:12px;color:#7A8591">Dokument · nå nettopp</div></div><div class="kort"><b>Plakat: loppemarked</b><div style="font-size:12px;color:#7A8591">Design · i går</div></div><div class="kort"><b>Budsjett</b><div style="font-size:12px;color:#7A8591">Regneark · forrige uke</div></div></div>`, 'artifacts'),
    },
    steg: [
      { skjerm: 'hjem', pek: 'output', tekst: 'Trykk <b>Output</b> i meldingsfeltet' },
      { skjerm: 'meny', pek: 'docs', tekst: 'Velg <b>Docs</b>' },
      { skjerm: 'docs', skriv: 'input', verdi: 'Lag et dokument med en pakkeliste for hytteturen', tekst: 'Skriv hva dokumentet skal handle om, og send' },
      { skjerm: 'sendt', pek: 'artifacts', tekst: 'Dokumentet åpner seg. Senere finner du det under <b>Artifacts</b>' },
      { skjerm: 'galleri', tekst: 'Alt du har laget, ligger samlet her', utenNummer: true, hold: 2.6 },
    ],
  };

  R['02-eksport'] = {
    skjermer: {
      a: (ui) => artifact(ui, 'Plakat: loppemarked', 'Design', plakat),
      meny: (ui) => artifact(ui, 'Plakat: loppemarked', 'Design', plakat, ui.meny(330, 60, [{ id: 'pdf', t: 'Export as PDF' }, { t: 'Export as PPTX' }, { t: 'Export to Google Slides' }, { t: 'Download as .zip' }, { t: 'Export as standalone HTML' }])),
      ferdig: (ui) => artifact(ui, 'Plakat: loppemarked', 'Design', plakat) + '<div class="kort" style="position:absolute;right:20px;bottom:16px;font-size:13px;font-weight:700;border-color:#2F8A5F;color:#2F8A5F">✓ plakat-loppemarked.pdf er lastet ned</div>',
    },
    steg: [
      { skjerm: 'a', pek: 'export', tekst: 'Trykk <b>Export</b> oppe til høyre' },
      { skjerm: 'meny', pek: 'pdf', tekst: 'Velg formatet, for eksempel <b>PDF</b>' },
      { skjerm: 'ferdig', tekst: 'Filen lastes ned, klar til å skrive ut eller sende', utenNummer: true, hold: 2.6 },
    ],
  };

  const maler = (ui) => H(ui, `<h2 class="t">Artifacts</h2><div class="lbl" style="margin-top:0">Start fra en mal</div><div class="grid" style="grid-template-columns:repeat(4,1fr)">${[['Docs', '#DCE7F1'], ['Slides', '#FCEFD0'], ['Design', '#F6DDD3'], ['Sheets', '#E3EEE7']].map(([m, f]) => `<div class="kort" data-id="m-${m}" style="background:${f};text-align:center;padding:22px 8px;font-weight:800">${m}</div>`).join('')}</div><div class="lbl">Nylige</div><div class="rad">${ui.I.art}Pakkeliste: hyttetur</div>`, 'artifacts');
  R['03-sheets'] = {
    skjermer: {
      hjem: (ui) => hjem(ui),
      maler,
      sheets: (ui) => H(ui, `<h2 class="t">Sheets</h2><div class="lbl">Hva slags regneark vil du lage?</div><div class="felt" data-id="beskriv" style="height:70px"></div><div style="margin-top:12px;text-align:right"><span class="knapp lys" style="margin-right:8px">Blank sheet</span><span class="knapp" data-id="lag">Create</span></div>`, 'artifacts'),
      ferdig: (ui) => artifact(ui, 'Husholdningsbudsjett', 'Regneark', '<table style="border-collapse:collapse;width:100%;font-size:12.5px">' + [['Post', 'Kr'], ['Inntekt', '52 000'], ['Husleie', '14 500'], ['Mat', '9 000'], ['Strøm', '1 800'], ['Igjen', '26 700']].map((r, i) => `<tr>${r.map((c) => `<td style="border:1px solid #D5D9E1;padding:5px 8px;${i === 0 || i === 5 ? 'font-weight:700' : ''}">${c}</td>`).join('')}</tr>`).join('') + '</table>'),
    },
    steg: [
      { skjerm: 'hjem', pek: 'artifacts', tekst: 'Trykk <b>Artifacts</b> i sidemenyen' },
      { skjerm: 'maler', pek: 'm-Sheets', tekst: 'Velg <b>Sheets</b>' },
      { skjerm: 'sheets', skriv: 'beskriv', verdi: 'Husholdningsbudsjett med inntekt og faste utgifter', tekst: 'Beskriv regnearket' },
      { skjerm: 'sheets', pek: 'lag', tekst: 'Trykk <b>Create</b>' },
      { skjerm: 'ferdig', tekst: 'Regnearket er klart, og du kan skrive rett i cellene', utenNummer: true, hold: 2.6 },
    ],
  };

  const meMeny = (ui) => ui.meny(12, 250, [{ id: 'settings', t: 'Settings' }, { t: 'Get help' }, { t: 'Log out' }]);
  const dinClaude = (ui) => `<div class="rad"><div><b>Your memory</b><div style="font-size:12px;color:#7A8591">Det Claude husker om deg</div></div><span class="knapp lys" data-id="manage" style="margin-left:auto">Manage</span></div><div class="rad">Generate memory from chats<span class="tg on"></span></div><div class="rad">Search and reference chats<span class="tg on"></span></div><div class="rad">Include sensitive topics in memory<span class="tg"></span></div>`;
  const temaer = (ui, slettet) => `<div class="kort" style="position:absolute;left:230px;top:40px;width:470px"><b style="font-size:16px">Topics</b>${['Liker korte svar i punkter', 'Har to barn på 6 og 9 år', 'Kollega Per er sykmeldt', 'Er vegetarianer'].filter((t) => !(slettet && t.startsWith('Kollega'))).map((t) => `<div class="rad" style="margin-top:8px">${t}<span style="margin-left:auto;font-size:14px">✎</span><span class="knapp lys" ${t.startsWith('Kollega') ? 'data-id="slett"' : ''} style="padding:4px 10px;font-size:12px;border-color:#E36B4B;color:#E36B4B">Delete</span></div>`).join('')}</div>`;
  R['07-minne'] = {
    skjermer: {
      hjem: (ui) => hjem(ui),
      meny: (ui) => hjem(ui) + meMeny(ui),
      gen: (ui) => settings(ui, 'General', '<div class="rad">Navn: Kari</div><div class="rad">Språk: Norsk</div>'),
      din: (ui) => settings(ui, 'Your Claude', dinClaude(ui)),
      tema: (ui) => settings(ui, 'Your Claude', dinClaude(ui)) + '<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div>' + temaer(ui, false),
      tema2: (ui) => settings(ui, 'Your Claude', dinClaude(ui)) + '<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div>' + temaer(ui, true),
    },
    steg: [
      { skjerm: 'hjem', pek: 'me', tekst: 'Trykk på navnet ditt nede til venstre' },
      { skjerm: 'meny', pek: 'settings', tekst: 'Velg <b>Settings</b>' },
      { skjerm: 'gen', pek: 's-YourClaude', tekst: 'Velg <b>Your Claude</b>' },
      { skjerm: 'din', pek: 'manage', tekst: 'Trykk <b>Manage</b> ved <b>Your memory</b>' },
      { skjerm: 'tema', pek: 'slett', tekst: 'Trykk <b>Delete</b> på det du ikke vil at Claude skal huske' },
      { skjerm: 'tema2', tekst: 'Borte! Bryterne under styrer om minnet er på', utenNummer: true, hold: 2.6 },
    ],
  };

  const filvelger = (ui, navn, valgt) => `<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div><div class="kort" style="position:absolute;left:220px;top:60px;width:420px"><b>Velg fil</b>${[navn, 'Ferie 2026', 'Skjermbilde.png'].map((f, i) => `<div class="rad" ${i === 0 ? 'data-id="fil1"' : ''} style="margin-top:8px;${i === 0 && valgt ? 'border-color:#1E4E79;background:#DCE7F1' : ''}">${ui.I.fil}${f}</div>`).join('')}<div style="text-align:right;margin-top:8px"><span class="knapp" data-id="open">Open</span></div></div>`;
  const vedlegg = (navn) => `<span class="chip" style="display:inline-block;margin-right:8px">${navn}</span>`;
  const lastOpp = (navn, prosjekt) => {
    const base = (ui, comp) => (prosjekt ? H(ui, `<h2 class="t">${prosjekt}</h2>${ui.composer(Object.assign({ stil: 'top:60px;bottom:auto' }, comp))}`, 'projects') : hjem(ui, comp));
    const my = prosjekt ? 140 : 110;
    return {
      skjermer: {
        a: (ui) => base(ui, {}),
        meny: (ui) => base(ui, {}) + plussMeny(ui).replace('top:110px', `top:${prosjekt ? 150 : 110}px`),
        velg: (ui) => base(ui, {}) + filvelger(ui, navn, false),
        valgt: (ui) => base(ui, {}) + filvelger(ui, navn, true),
        ferdig: (ui) => base(ui, { tekst: vedlegg(navn) + '<span style="color:#1B2733">Hva står det i denne filen?</span>' }),
      },
      steg: [
        { skjerm: 'a', pek: 'pluss', tekst: 'Trykk <b>+</b> nede til venstre i meldingsfeltet' },
        { skjerm: 'meny', pek: 'filer', tekst: 'Velg <b>Add files or photos</b>' },
        { skjerm: 'velg', pek: 'fil1', tekst: `Velg filen, for eksempel «${navn}»` },
        { skjerm: 'valgt', pek: 'open', tekst: 'Trykk <b>Open</b>' },
        { skjerm: 'ferdig', tekst: 'Filen ligger i meldingen. Skriv hva du vil, og send', utenNummer: true, hold: 2.6 },
      ],
    };
  };
  R['08-last-opp'] = lastOpp('kjoleskap.jpg');
  R['regnskap-last-opp'] = lastOpp('transaksjoner-oktober.csv', 'Regnskap');
  R['um-last-opp'] = lastOpp('kjoleskap.jpg', 'Middag');
  R['hh-last-opp'] = lastOpp('flekk-i-taket.jpg', 'Huset');
  R['bi-last-opp'] = lastOpp('varsellampe.jpg', 'Bilen');
  R['lh-last-opp'] = lastOpp('oppgave-4b.jpg', 'Leksehjelp');

  R['09-nettsok'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      meny: (ui) => hjem(ui) + plussMeny(ui),
      pa: (ui) => hjem(ui) + plussMeny(ui, { web: true }),
      ferdig: (ui) => hjem(ui, { tekst: '<span style="color:#1B2733">Søk på nettet: Når har gjenbruksstasjonen åpent på lørdag?</span>' }),
    },
    steg: [
      { skjerm: 'a', pek: 'pluss', tekst: 'Trykk <b>+</b> nede til venstre i meldingsfeltet' },
      { skjerm: 'meny', pek: 'websok', tekst: 'Trykk <b>Web search</b>' },
      { skjerm: 'pa', tekst: 'Haken viser at nettsøk er på', hold: 1.8, utenNummer: true },
      { skjerm: 'ferdig', tekst: 'Spør som vanlig. Svaret får kilder du kan klikke på', utenNummer: true, hold: 2.6 },
    ],
  };

  R['fe-nettsok'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      meny: (ui) => hjem(ui) + plussMeny(ui),
      pa: (ui) => hjem(ui) + plussMeny(ui, { web: true }),
      ferdig: (ui) => hjem(ui, { tekst: '<span style="color:#1B2733">Søk på nettet: Må vi bestille stadionbesøket på forhånd?</span>' }),
    },
    steg: [
      { skjerm: 'a', pek: 'pluss', tekst: 'Trykk <b>+</b> nede til venstre i meldingsfeltet' },
      { skjerm: 'meny', pek: 'websok', tekst: 'Trykk <b>Web search</b>' },
      { skjerm: 'pa', tekst: 'Haken viser at nettsøk er på', hold: 1.8, utenNummer: true },
      { skjerm: 'ferdig', tekst: 'Spør som vanlig. Svaret får kilder du kan klikke på', utenNummer: true, hold: 2.6 },
    ],
  };

  R['10-research'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      meny: (ui) => hjem(ui) + plussMeny(ui, { web: true }),
      pa: (ui) => hjem(ui, { chips: [['rs', 'Research', true]] }),
    },
    steg: [
      { skjerm: 'a', pek: 'pluss', tekst: 'Trykk <b>+</b> nede til venstre i meldingsfeltet' },
      { skjerm: 'meny', pek: 'research', tekst: 'Velg <b>Research</b> (nettsøk må være på)' },
      { skjerm: 'pa', skriv: 'input', verdi: 'Vi vurderer varmepumpe i et rekkehus fra 1975 …', tekst: 'Den blå markeringen viser at Research er på. Beskriv saken' },
      { skjerm: 'pa', tekst: 'Send, og vent noen minutter på rapporten', utenNummer: true, hold: 2.4 },
    ],
  };

  const katalog = (ui) => customize(ui, 'Connectors', `<div class="grid">${['Gmail', 'Google Calendar', 'Google Drive', 'Notion', 'Canva', 'Slack'].map((k) => `<div class="kort" data-id="k-${k.replace(' ', '')}" style="text-align:center;font-weight:700;font-size:13.5px;padding:16px 6px">${k}</div>`).join('')}</div>`);
  R['11-koble-til'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      liste: (ui) => customize(ui, 'Connectors', `<div class="rad"><b>Dine koblinger</b><span class="knapp" data-id="leggtil" style="margin-left:auto">+</span></div><div style="font-size:13px;color:#7A8591;padding:6px 4px">Ingen koblinger ennå</div>`),
      katalog,
      detalj: (ui) => customize(ui, 'Connectors', `<div class="kort"><b style="font-size:17px">Google Calendar</b><div style="font-size:13px;color:#4A5764;margin:6px 0 14px">Se, lag og endre avtaler i kalenderen din.</div><span class="knapp" data-id="connect">Connect</span></div>`),
      ferdig: (ui) => customize(ui, 'Connectors', `<div class="rad"><b>Google Calendar</b><span style="margin-left:auto;color:#2F8A5F;font-weight:800">✓ Connected</span></div>`),
    },
    steg: [
      { skjerm: 'a', pek: 'customize', tekst: 'Trykk <b>Customize</b> i sidemenyen' },
      { skjerm: 'liste', pek: 'leggtil', tekst: 'Trykk <b>+</b> for å åpne katalogen' },
      { skjerm: 'katalog', pek: 'k-GoogleCalendar', tekst: 'Velg appen, for eksempel <b>Google Calendar</b>' },
      { skjerm: 'detalj', pek: 'connect', tekst: 'Trykk <b>Connect</b> og logg inn hos Google' },
      { skjerm: 'ferdig', tekst: 'Koblet til! Nå kan du slå den på i en samtale', utenNummer: true, hold: 2.6 },
    ],
  };
  const undermeny = (ui, pa) => ui.meny(275, 140, [{ t: 'Gmail', tg: false }, { id: 'kal', t: 'Google Calendar', tg: pa }, { t: 'Google Drive', tg: false }]);
  R['11-slaa-paa'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      meny: (ui) => hjem(ui) + plussMeny(ui),
      under: (ui) => hjem(ui) + plussMeny(ui) + undermeny(ui, false),
      pa: (ui) => hjem(ui) + plussMeny(ui) + undermeny(ui, true),
    },
    steg: [
      { skjerm: 'a', pek: 'pluss', tekst: 'Trykk <b>+</b> i meldingsfeltet' },
      { skjerm: 'meny', pek: 'koblinger', tekst: 'Pek på <b>Connectors</b>' },
      { skjerm: 'under', pek: 'kal', tekst: 'Slå på koblingen du vil bruke i denne samtalen' },
      { skjerm: 'pa', tekst: 'Nå kan Claude lese kalenderen din i denne samtalen', utenNummer: true, hold: 2.6 },
    ],
  };

  const skillListe = (ui, ny) => customize(ui, 'Skills', `<div class="rad"><b>Skills</b><span class="knapp" data-id="sk-pluss" style="margin-left:auto">+</span></div>${[['Word (docx)', true], ['Excel (xlsx)', true], ['PowerPoint (pptx)', true], ['PDF', true]].concat(ny ? [['middagsplan', true]] : []).map(([n, on]) => `<div class="rad" style="padding:7px 12px">${n}<span class="tg${on ? ' on' : ''}"></span></div>`).join('')}`);
  R['12-skills'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      liste: (ui) => skillListe(ui, false),
      meny: (ui) => skillListe(ui, false) + ui.meny(470, 100, [{ id: 'create', t: '+ Create skill' }]),
      meny2: (ui) => skillListe(ui, false) + ui.meny(470, 100, [{ t: 'Write with Claude' }, { id: 'upload', t: 'Upload a skill' }]),
      fil: (ui) => skillListe(ui, false) + filvelger(ui, 'middagsplan.zip', true),
      ferdig: (ui) => skillListe(ui, true),
    },
    steg: [
      { skjerm: 'a', pek: 'customize', tekst: 'Trykk <b>Customize</b> og velg <b>Skills</b>' },
      { skjerm: 'liste', pek: 'sk-pluss', tekst: 'Trykk <b>+</b>' },
      { skjerm: 'meny', pek: 'create', tekst: 'Velg <b>Create skill</b>' },
      { skjerm: 'meny2', pek: 'upload', tekst: 'Velg <b>Upload a skill</b>' },
      { skjerm: 'fil', pek: 'open', tekst: 'Velg ZIP-filen og trykk <b>Open</b>' },
      { skjerm: 'ferdig', tekst: 'Skillen ligger i lista og er slått på', utenNummer: true, hold: 2.6 },
    ],
  };

  const coworkComp = (ui, o = {}) => hjem(ui, Object.assign({ chips: [['chat', 'Chat', !o.cowork], ['cowork', 'Cowork', !!o.cowork]].concat(o.cowork ? [['godkjenn', o.godkjenn || 'Manually approve']] : []) }, o.comp || {}));
  R['13-cowork'] = {
    skjermer: {
      a: (ui) => coworkComp(ui),
      cw: (ui) => coworkComp(ui, { cowork: true }),
      meny: (ui) => coworkComp(ui, { cowork: true }) + ui.meny(250, 100, [{ id: 'man', t: 'Manually approve', h: true }, { t: 'Automatically approve' }, { t: 'Skip all approvals' }]),
      ferdig: (ui) => coworkComp(ui, { cowork: true, comp: { tekst: '<span style="color:#1B2733">Lag et regneark av kvitteringene i mappa …</span>' } }),
    },
    steg: [
      { skjerm: 'a', pek: 'cowork', tekst: 'Velg <b>Cowork</b> nede i meldingsfeltet' },
      { skjerm: 'cw', skriv: 'input', verdi: 'Lag et regneark av kvitteringene i mappa …', tekst: 'Beskriv resultatet du vil ha' },
      { skjerm: 'cw', pek: 'godkjenn', tekst: 'Velg hvor mye Claude skal spørre deg' },
      { skjerm: 'meny', pek: 'man', tekst: '<b>Manually approve</b> er tryggest i starten' },
      { skjerm: 'ferdig', tekst: 'Send, og les planen før Claude begynner', utenNummer: true, hold: 2.4 },
    ],
  };

  const sched = (ui, rader, extra = '') => H(ui, `<h2 class="t">Scheduled <span class="knapp" data-id="nytask" style="float:right;font-family:Inter;font-size:13px">New task</span></h2>${rader}`, 'scheduled', { scheduled: true }) + extra;
  const modal = `<div style="position:absolute;inset:0;background:rgba(27,39,51,.35)"></div><div class="kort" style="position:absolute;left:210px;top:30px;width:500px;font-size:13px"><b style="font-size:16px">Create scheduled task</b><div class="lbl">Name</div><div class="felt" data-id="navn" style="min-height:34px;padding:6px 10px"></div><div class="lbl">Prompt</div><div class="felt" data-id="prompt" style="height:58px;padding:6px 10px"></div><div class="lbl">Frequency</div><div style="display:flex;gap:6px">${['Hourly', 'Daily', 'Weekly', 'Weekdays'].map((f) => `<span class="chip${f === 'Weekly' ? ' on' : ''}" ${f === 'Weekly' ? 'data-id="weekly"' : ''}>${f}</span>`).join('')}</div><div style="text-align:right;margin-top:10px"><span class="knapp" data-id="lagre">Save</span></div></div>`;
  R['14-scheduled'] = {
    skjermer: {
      a: (ui) => hjem(ui, {}, { scheduled: true }),
      liste: (ui) => sched(ui, '<div style="font-size:13px;color:#7A8591">Ingen planlagte oppgaver ennå</div>'),
      meny: (ui) => sched(ui, '', ui.meny(520, 70, [{ t: 'Create with Claude' }, { id: 'manuelt', t: 'Set up manually' }])),
      modal: (ui) => sched(ui, '', modal),
      ferdig: (ui) => sched(ui, `<div class="rad">${ui.I.klokke}<b>Ukeoversikt</b><span style="margin-left:auto;font-size:12.5px;color:#4A5764">Weekly · mandag 07:00</span></div>`),
    },
    steg: [
      { skjerm: 'a', pek: 'scheduled', tekst: 'Trykk <b>Scheduled</b> i sidemenyen' },
      { skjerm: 'liste', pek: 'nytask', tekst: 'Trykk <b>New task</b>' },
      { skjerm: 'meny', pek: 'manuelt', tekst: 'Velg <b>Set up manually</b> (eller <b>Create with Claude</b>)' },
      { skjerm: 'modal', skriv: 'navn', verdi: 'Ukeoversikt', tekst: 'Gi oppgaven et navn' },
      { skjerm: 'modal', skriv: 'prompt', verdi: 'Se i kalenderen og lag en kort oversikt over uka.', tekst: 'Skriv hva Claude skal gjøre' },
      { skjerm: 'modal', pek: 'weekly', tekst: 'Velg hvor ofte' },
      { skjerm: 'modal', pek: 'lagre', tekst: 'Trykk <b>Save</b>' },
      { skjerm: 'ferdig', tekst: 'Oppgaven går av seg selv. Her kan du endre eller sette den på pause', utenNummer: true, hold: 2.6 },
    ],
  };

  const codeSide = (ui, innhold) => H(ui, innhold, 'code', { code: true });
  R['15-code'] = {
    skjermer: {
      a: (ui) => hjem(ui, {}, { code: true }),
      code: (ui) => codeSide(ui, `<h2 class="t">Code <span class="knapp" data-id="nyokt" style="float:right;font-family:Inter;font-size:13px">New session</span></h2><div style="font-size:13px;color:#7A8591">Ingen økter ennå</div>`),
      mappe: (ui) => codeSide(ui, `<h2 class="t">New session</h2><div class="lbl">Velg mappe Claude skal jobbe i</div>${['Dokumenter', 'hytta', 'Bilder'].map((m) => `<div class="rad" ${m === 'hytta' ? 'data-id="hytta"' : ''}>${ui.I.mappe}${m}${m === 'hytta' ? '<span style="margin-left:auto;font-size:12px;color:#7A8591">tom mappe</span>' : ''}</div>`).join('')}`),
      okt: (ui) => codeSide(ui, `<h2 class="t">hytta</h2>${ui.composer({ stil: 'top:60px;bottom:auto' })}`),
      ferdig: (ui) => codeSide(ui, `<h2 class="t">hytta</h2><div class="kort" style="font-size:13px"><b>Lage index.html?</b><div style="font-family:monospace;font-size:12px;color:#2F8A5F;background:#E3EEE7;border-radius:6px;padding:6px;margin:6px 0">+ &lt;h1&gt;Hytta på Fjellstølen&lt;/h1&gt;</div><span class="knapp" data-id="yes">Yes</span> <span class="knapp lys">No</span></div>`),
    },
    steg: [
      { skjerm: 'a', pek: 'code', tekst: 'Velg <b>Code</b> i PC-appen' },
      { skjerm: 'code', pek: 'nyokt', tekst: 'Trykk <b>New session</b>' },
      { skjerm: 'mappe', pek: 'hytta', tekst: 'Velg en tom mappe, for eksempel «hytta»' },
      { skjerm: 'okt', skriv: 'input', verdi: 'Lag en enkel nettside for hytta vår …', tekst: 'Beskriv hva du vil ha, og send' },
      { skjerm: 'ferdig', pek: 'yes', tekst: 'Les endringen, og trykk <b>Yes</b> hvis den ser riktig ut' },
      { skjerm: 'ferdig', tekst: 'Claude spør på nytt før hver endring', utenNummer: true, hold: 2.2 },
    ],
  };

  const verktoy = (ui, innhold, meny) => H(ui, `<div style="display:flex;align-items:center;gap:6px;margin-bottom:12px"><b style="font-size:16px">Gloseøving</b><span class="knapp lys" data-id="tittelmeny" style="padding:2px 9px">⌄</span><span class="knapp" style="margin-left:auto">Share</span></div><div class="kort" style="height:270px;text-align:center">${innhold}</div>${meny || ''}`, 'artifacts');
  const glose = '<div style="font-size:12px;color:#7A8591;margin-top:20px">Poeng: 3</div><div style="font-family:\'Bricolage Grotesque\',Inter;font-weight:800;font-size:34px;margin:18px 0">katt</div><div class="felt" style="width:200px;margin:0 auto;min-height:34px"></div><div style="margin-top:12px"><span class="knapp">Sjekk</span></div>';
  const feil = '<div style="margin-top:60px;color:#E36B4B;font-weight:700">⚠ Noe gikk galt</div><div style="font-family:monospace;font-size:12px;color:#4A5764;margin:8px 0 16px">poeng is not defined</div><span class="knapp" data-id="fiks">Try fixing with Claude</span>';
  R['04-sma-verktoy'] = {
    skjermer: {
      feil: (ui) => verktoy(ui, feil),
      fikset: (ui) => verktoy(ui, glose),
      meny: (ui) => verktoy(ui, glose, ui.meny(330, 46, [{ id: 'installer', t: 'Install as app' }])),
      ferdig: (ui) => verktoy(ui, glose) + '<div class="kort" style="position:absolute;right:20px;bottom:16px;font-size:13px;font-weight:700;border-color:#2F8A5F;color:#2F8A5F">✓ Gloseøving er lagt til som app</div>',
    },
    steg: [
      { skjerm: 'feil', pek: 'fiks', tekst: 'Feilmelding? Trykk <b>Try fixing with Claude</b>' },
      { skjerm: 'fikset', tekst: 'Claude retter feilen, og verktøyet virker igjen', utenNummer: true, hold: 2 },
      { skjerm: 'fikset', pek: 'tittelmeny', tekst: 'Bonus på PC og Mac: åpne menyen ved tittelen' },
      { skjerm: 'meny', pek: 'installer', tekst: 'Velg <b>Install as app</b> (beta)' },
      { skjerm: 'ferdig', tekst: 'Nå har verktøyet eget ikon på maskinen din', utenNummer: true, hold: 2.6 },
    ],
  };

  // ---------- Workshopen «Ditt eget designsystem» ----------
  R['ds-output-design'] = {
    skjermer: {
      hjem: (ui) => hjem(ui, { chips: [['output', 'Output']] }),
      meny: (ui) => hjem(ui, { chips: [['output', 'Output']] }) + ui.meny(130, 130, [{ id: 'docs', t: 'Docs', ikon: ui.I.art }, { id: 'slides', t: 'Slides', ikon: ui.I.art }, { id: 'design', t: 'Design', ikon: ui.I.art }]),
      design: (ui) => hjem(ui, { chips: [['output', 'Design', true]] }),
      pluss: (ui) => hjem(ui, { chips: [['output', 'Design', true]] }) + plussMeny(ui),
      fil: (ui) => hjem(ui, { chips: [['output', 'Design', true]], tekst: '<span style="display:inline-block;border:2px solid #1B2733;border-radius:8px;padding:2px 8px;color:#1B2733;font-weight:700;font-size:12.5px">🖼 logo.png</span>' }),
      skriv: (ui) => hjem(ui, { chips: [['output', 'Design', true]], tekst: '<span data-id="felt"></span>' }),
    },
    steg: [
      { skjerm: 'hjem', pek: 'output', tekst: 'Trykk <b>Output</b> i meldingsfeltet' },
      { skjerm: 'meny', pek: 'design', tekst: 'Velg <b>Design</b>' },
      { skjerm: 'design', pek: 'pluss', tekst: 'Trykk <b>+</b> for å legge ved logoen' },
      { skjerm: 'pluss', pek: 'filer', tekst: 'Velg <b>Add files or photos</b> og finn logoen' },
      { skjerm: 'fil', tekst: 'Logoen er lagt ved', utenNummer: true, hold: 1.6 },
      { skjerm: 'skriv', skriv: 'felt', verdi: 'Lag et designsystem ut fra nettsiden vår …', tekst: 'Lim inn bestillingen og send' },
    ],
  };

  R['ds-higgsfield'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      liste: (ui) => customize(ui, 'Connectors', `<div class="rad"><b>Dine koblinger</b><span class="knapp" data-id="leggtil" style="margin-left:auto">+</span></div><div style="font-size:13px;color:#7A8591;padding:6px 4px">Google Calendar</div>`),
      sok: (ui) => customize(ui, 'Connectors', `<div class="felt" data-id="sokefelt" style="margin-bottom:12px">Søk i katalogen …</div><div class="grid">${['Gmail', 'Notion', 'Canva'].map((k) => `<div class="kort" style="text-align:center;font-weight:700;font-size:13.5px;padding:16px 6px">${k}</div>`).join('')}</div>`),
      treff: (ui) => customize(ui, 'Connectors', `<div class="felt f" style="margin-bottom:12px">Higgsfield</div><div class="grid"><div class="kort" data-id="k-hf" style="text-align:center;font-weight:700;font-size:13.5px;padding:16px 6px">Higgsfield</div></div>`),
      detalj: (ui) => customize(ui, 'Connectors', `<div class="kort"><b style="font-size:17px">Higgsfield</b><div style="font-size:13px;color:#4A5764;margin:6px 0 14px">Bilde-, video- og lydmodeller. Krever konto hos Higgsfield. Bildene koster kreditter.</div><span class="knapp" data-id="connect">Connect</span></div>`),
      ferdig: (ui) => customize(ui, 'Connectors', `<div class="rad"><b>Higgsfield</b><span style="margin-left:auto;color:#2F8A5F;font-weight:800">✓ Connected</span></div>`),
    },
    steg: [
      { skjerm: 'a', pek: 'customize', tekst: 'Trykk <b>Customize</b> i sidemenyen' },
      { skjerm: 'liste', pek: 'leggtil', tekst: 'Velg <b>Connectors</b> og trykk <b>+</b>' },
      { skjerm: 'sok', skriv: 'sokefelt', verdi: 'Higgsfield', tekst: 'Søk etter <b>Higgsfield</b>' },
      { skjerm: 'treff', pek: 'k-hf', tekst: 'Velg Higgsfield' },
      { skjerm: 'detalj', pek: 'connect', tekst: 'Trykk <b>Connect</b> og logg inn hos Higgsfield' },
      { skjerm: 'ferdig', tekst: 'Koblet til! Spør Claude hva et bilde koster før du sier ja', utenNummer: true, hold: 2.8 },
    ],
  };

  const dsRad = (knapp) => `<div class="rad"><span style="width:36px;height:36px;border-radius:9px;border:2px solid #1B2733;display:grid;grid-template-columns:1fr 1fr;overflow:hidden"><i style="background:#1E4E79"></i><i style="background:#F2C14E"></i><i style="background:#2F8A5F"></i><i style="background:#DCE7F1"></i></span><div><b>Bakeriet</b><div style="font-size:12px;color:#7A8591">Farger, fonter, logo, 9 komponenter</div></div>${knapp || ''}</div>`;
  R['ds-innstillinger'] = {
    skjermer: {
      a: (ui) => hjem(ui),
      meg: (ui) => hjem(ui) + ui.meny(14, 236, [{ id: 'settings', t: 'Settings', ikon: ui.I.tilpass }, { t: 'Help' }, { t: 'Log out' }]),
      gen: (ui) => settings(ui, 'General', `<div class="lbl">Navn</div><div class="felt">Kari</div>`),
      cap: (ui) => settings(ui, 'Capabilities', `<div class="rad">Artifacts<span class="tg on"></span></div><div class="rad"><b>Design systems</b><span class="knapp lys" data-id="manage" style="margin-left:auto">Manage</span></div><div class="rad">Code execution<span class="tg on"></span></div>`),
      liste: (ui) => settings(ui, 'Capabilities', `<div style="font-weight:800;margin-bottom:10px">Design systems</div>${dsRad()}<div class="rad" style="color:#7A8591">Korpset (utkast)</div>`),
    },
    steg: [
      { skjerm: 'a', pek: 'me', tekst: 'Trykk navnet ditt nede til venstre' },
      { skjerm: 'meg', pek: 'settings', tekst: 'Velg <b>Settings</b>' },
      { skjerm: 'gen', pek: 's-Capabilities', tekst: 'Gå til <b>Capabilities</b>' },
      { skjerm: 'cap', pek: 'manage', tekst: 'Trykk <b>Manage</b> ved <b>Design systems</b>' },
      { skjerm: 'liste', tekst: 'Her ligger designsystemene dine. Du kan ha flere', utenNummer: true, hold: 3 },
    ],
  };

  R['ns-eksport'] = {
    skjermer: {
      a: (ui) => artifact(ui, 'Landingsside: Bakeriet', 'Design', '<div style="font-family:Georgia,serif;font-size:24px;font-weight:800">Kaken er klar på lørdag</div><div style="font-size:12px;color:#4A5764;margin:6px 0 10px">Bestill innen onsdag. Fra 450 kr.</div><span class="knapp" style="background:#E8873A;color:#1B2733;border:2px solid #1B2733">Bestill kake</span>'),
      meny: (ui) => artifact(ui, 'Landingsside: Bakeriet', 'Design', '', ui.meny(300, 60, [{ t: 'Download as .zip' }, { t: 'Export as PDF' }, { id: 'html', t: 'Export as standalone HTML' }, { id: 'sendto', t: 'Send to', pil: true }])),
      send: (ui) => artifact(ui, 'Landingsside: Bakeriet', 'Design', '', ui.meny(300, 60, [{ t: 'Download as .zip' }, { t: 'Export as PDF' }, { id: 'html', t: 'Export as standalone HTML' }, { id: 'sendto', t: 'Send to', pil: true }]) + ui.meny(530, 190, [{ t: 'Netlify' }, { t: 'Vercel' }, { id: 'wix', t: 'Wix' }, { t: 'Canva' }], 'min-width:150px')),
      ferdig: (ui) => artifact(ui, 'Landingsside: Bakeriet', 'Design', '<div style="font-family:Georgia,serif;font-size:24px;font-weight:800">Kaken er klar på lørdag</div>') + '<div class="kort" style="position:absolute;right:20px;bottom:16px;font-size:13px;font-weight:700;border-color:#2F8A5F;color:#2F8A5F">✓ bakeriet.html er lastet ned</div>',
    },
    steg: [
      { skjerm: 'a', pek: 'export', tekst: 'Trykk <b>Export</b> oppe til høyre' },
      { skjerm: 'meny', pek: 'sendto', tekst: '<b>Send to</b> sender siden til en tjeneste, f.eks. Wix' },
      { skjerm: 'send', pek: 'html', tekst: 'Eller velg <b>Export as standalone HTML</b>' },
      { skjerm: 'ferdig', tekst: 'Gi filen til den som drifter nettsiden, eller last den opp selv', utenNummer: true, hold: 2.8 },
    ],
  };

  window.CFG = R[window.OPPSKRIFT];
})();
