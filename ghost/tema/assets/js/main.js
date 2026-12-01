// KI-lappen: fremdrift i localStorage (én nøkkel per kurs), kopier-knapp. Ingen sporing.
(function () {
  document.documentElement.classList.add('js');
  // Ghost Portal (påmelding, innlogging, Min side) er ca. 0,5 MB. Den hentes først når noen rører siden (trykk, tast,
  // rulling), eller med en gang hvis adressen er en Portal-lenke (#/portal/…, innloggingslenke, avmelding).
  // Skript-taggen lages av Ghost i <template id="sen-portal"> nederst i default.hbs, så adresse og nøkler alltid stemmer.
  var senPortal = document.getElementById('sen-portal');
  if (senPortal && senPortal.content) {
    var portalHendelser = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'focusin'];
    var lastPortal = function () {
      portalHendelser.forEach(function (h) { window.removeEventListener(h, lastPortal, true); });
      if (!senPortal) return;
      Array.prototype.forEach.call(senPortal.content.querySelectorAll('script[data-ghost][src]'), function (mal) {
        var s = document.createElement('script');
        Array.prototype.forEach.call(mal.attributes, function (a) { s.setAttribute(a.name, a.value); });
        document.head.appendChild(s);
      });
      senPortal = null;
    };
    if (/^#\/portal/.test(location.hash) || /[?&](action|uuid|token|stripe)=/.test(location.search)) lastPortal();
    else portalHendelser.forEach(function (h) { window.addEventListener(h, lastPortal, { capture: true, passive: true }); });
  }
  // Mobilmeny: knappen åpner og lukker hovedmenyen
  var menyKnapp = document.querySelector('[data-meny-knapp]');
  var topp = document.querySelector('.topp');
  if (menyKnapp && topp) {
    var settMeny = function (apen) { topp.classList.toggle('meny-apen', apen); menyKnapp.setAttribute('aria-expanded', String(apen)); };
    menyKnapp.addEventListener('click', function () { settMeny(!topp.classList.contains('meny-apen')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && topp.classList.contains('meny-apen')) { settMeny(false); menyKnapp.focus(); } });
    topp.querySelectorAll('#hovedmeny a').forEach(function (a) { a.addEventListener('click', function () { settMeny(false); }); });
  }
  var PREFIKS = 'ki-lappen:';
  var nokkel = function (kurs) { return PREFIKS + kurs + ':v1'; };
  function les(kurs) { try { return JSON.parse(localStorage.getItem(nokkel(kurs))) || {}; } catch (e) { return {}; } }
  function lagre(kurs, d) { try { localStorage.setItem(nokkel(kurs), JSON.stringify(d)); } catch (e) { /* privat modus o.l. */ } }
  function hent(kurs) { var d = les(kurs); d.fullfort = d.fullfort || {}; d.sjekk = d.sjekk || {}; return d; }

  // Flytt fremdrift fra før kursene ble delt opp (leksjon 1–4 ligger nå i grunnkurset).
  try {
    var GAMMEL = 'claude-skolen:v1';
    var gammel = JSON.parse(localStorage.getItem(GAMMEL));
    if (gammel && !localStorage.getItem(nokkel('grunnkurs'))) {
      var nyId = { '01-hva-er-claude': '01-hva-er-ki', '02-din-forste-samtale': '02-din-forste-samtale', '03-hverdagsbruk': '03-hverdagsbruk', '04-trygg-bruk': '04-trygg-bruk' };
      var ny = { fullfort: {}, sjekk: {} };
      Object.keys(nyId).forEach(function (g) {
        if (gammel.fullfort && gammel.fullfort[g]) ny.fullfort[nyId[g]] = gammel.fullfort[g];
        if (gammel.sjekk && gammel.sjekk[g]) ny.sjekk[nyId[g]] = gammel.sjekk[g];
      });
      lagre('grunnkurs', ny);
    }
    if (gammel) localStorage.removeItem(GAMMEL);
  } catch (e) {}


  // ---------- Ghost: gjør vanlig innhold fra editoren om til leksjonsoppsettet ----------
  // Innholdet lagres som vanlige avsnitt, lister og kodeblokker i Ghost, så det er lett å redigere.
  // Her får det samme utseende og funksjoner som på den statiske siden.
  function tekstAv(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function h2Med(rot, re) { return Array.prototype.filter.call(rot.querySelectorAll(':scope > h2'), function (h) { return re.test(tekstAv(h)); })[0]; }
  function seksjonEtter(h) { var deler = [h]; var n = h.nextElementSibling; while (n && n.tagName !== 'H2' && n.tagName !== 'HR') { deler.push(n); n = n.nextElementSibling; } return deler; }
  function pakkInn(deler, el) { deler[0].parentNode.insertBefore(el, deler[0]); deler.forEach(function (d) { el.appendChild(d); }); return el; }
  var artikkel = document.querySelector('[data-leksjon]') || document.querySelector('.innlegg');
  var innhold = artikkel && artikkel.querySelector('.gh-content');
  if (innhold) {
    // «I denne leksjonen lærer du» blir ingress
    var bq = innhold.querySelector(':scope > blockquote');
    if (bq && /^I (denne leksjonen|dette steget) lærer du/.test(tekstAv(bq))) bq.classList.add('intro');
    Array.prototype.forEach.call(innhold.querySelectorAll(':scope > p'), function (p) {
      var t = tekstAv(p);
      if (/^Gjelder:/.test(t) && p.firstElementChild && p.firstElementChild.tagName === 'STRONG') p.classList.add('gjelder');
      else if (/^(Tommelfingerregel|Tips|Husk):?/.test(t) && p.firstElementChild && p.firstElementChild.tagName === 'STRONG') { var d = document.createElement('div'); d.className = 'tips'; pakkInn([p], d); }
    });
    // «Neste leksjon: …» nederst i teksten trengs ikke lenger: det store «Neste»-kortet under gjør samme jobb
    if (artikkel.hasAttribute('data-leksjon')) Array.prototype.forEach.call(innhold.querySelectorAll(':scope > p'), function (p) {
      if (!/^Neste (leksjon|steg):/.test(tekstAv(p)) || p.nextElementSibling && p.nextElementSibling.tagName !== 'H2') return;
      var f = p.previousElementSibling; p.hidden = true; if (f && f.tagName === 'HR') f.hidden = true;
    });
    // Tabeller kan rulles sidelengs på mobil
    Array.prototype.forEach.call(innhold.querySelectorAll('table'), function (t) { if (!t.parentNode.classList.contains('tabell')) { var d = document.createElement('div'); d.className = 'tabell'; pakkInn([t], d); } });
    // Kodeblokker blir «Kopier og prøv»-bokser
    var kopierTekst = (artikkel.getAttribute('data-kopier') || 'Kopier og lim inn i Claude');
    Array.prototype.forEach.call(innhold.querySelectorAll('pre'), function (pre) {
      if (pre.closest('.kopier-boks')) return;
      var boks = document.createElement('div'); boks.className = 'kopier-boks';
      var topp = document.createElement('div'); topp.className = 'kopier-topp';
      var etikett = document.createElement('span'); etikett.textContent = kopierTekst;
      var knapp = document.createElement('button'); knapp.type = 'button'; knapp.className = 'kopier-knapp';
      knapp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span>Kopier</span>';
      topp.appendChild(etikett); topp.appendChild(knapp);
      pre.parentNode.insertBefore(boks, pre); boks.appendChild(topp); boks.appendChild(pre);
    });
    // «Vanlig feil» får egen boks
    var feil = h2Med(innhold, /^Vanlig feil/);
    if (feil) { var s = document.createElement('section'); s.className = 'boks boks-feil'; pakkInn(seksjonEtter(feil), s); }
    // «Sjekkliste»: punktene blir avkrysningsbokser som huskes i nettleseren
    var sh = h2Med(innhold, /^Sjekkliste/);
    var ul = sh && sh.nextElementSibling;
    if (ul && ul.tagName === 'UL') {
      ul.classList.add('sjekkliste');
      Array.prototype.forEach.call(ul.children, function (li, i) {
        li.classList.add('sjekk');
        var boks = document.createElement('input'); boks.type = 'checkbox'; boks.id = 'sjekk-' + i; boks.setAttribute('data-sjekk', i);
        var lab = document.createElement('label'); lab.htmlFor = boks.id;
        while (li.firstChild) lab.appendChild(li.firstChild);
        lab.innerHTML = lab.innerHTML.replace(/^\s*\[[ x]\]\s*/, '');
        li.appendChild(boks); li.appendChild(lab);
      });
    }
    // «Kilder»: i leksjoner en sammenleggbar boks nederst, i blogginnlegg en blå boks
    var kh = h2Med(innhold, /^Kilder/);
    if (kh) {
      var deler = seksjonEtter(kh);
      if (artikkel.hasAttribute('data-leksjon')) {
        var det = document.createElement('details'); det.className = 'kilder';
        var sum = document.createElement('summary'); sum.textContent = 'Kilder og sist sjekket';
        pakkInn(deler, det); det.removeChild(kh); det.insertBefore(sum, det.firstChild);
        artikkel.appendChild(det);
      } else {
        var ks = document.createElement('section'); ks.className = 'boks innlegg-kilder'; pakkInn(deler, ks);
      }
    }
  }

  // Workshop: faktaboksen blir «lappen» (et førerkort) med Boble, og «Du bruker» blir små merkelapper
  var bildeMappe = ((document.currentScript && document.currentScript.src) || '').replace(/js\/main\.js.*$/, 'bilder/');
  document.querySelectorAll('dl.ws-fakta').forEach(function (dl) {
    var kort = document.createElement('div'); kort.className = 'ws-fakta har-boble';
    kort.innerHTML = '<div class="lappen-hode"><b><span class="l-skilt" aria-hidden="true">L</span>KI-lappen</b><span>Workshop</span></div>';
    dl.parentNode.insertBefore(kort, dl);
    dl.className = 'lappen-felt';
    kort.appendChild(dl);
    if (bildeMappe) { var img = document.createElement('img'); img.className = 'lappen-boble'; img.alt = ''; img.width = 92; img.height = 92; img.src = bildeMappe + 'boble-lappen.svg'; kort.appendChild(img); }
    Array.prototype.forEach.call(dl.querySelectorAll('dt'), function (dt) {
      if (tekstAv(dt) !== 'Du bruker') return;
      var dd = dt.nextElementSibling; if (!dd) return;
      var deler = tekstAv(dd).split(/,\s*|\s+og\s+/).filter(Boolean);
      dd.textContent = ''; dd.className = 'verktoy';
      deler.forEach(function (d) { var sp = document.createElement('span'); sp.textContent = d; dd.appendChild(sp); });
    });
  });

  // Kopier-knapper
  document.querySelectorAll('.kopier-knapp').forEach(function (k) {
    k.addEventListener('click', function () {
      var kode = k.parentNode.parentNode.querySelector('code');
      var tekst = kode.getAttribute('data-tekst') || kode.innerText;
      var etikett = k.querySelector('span') || k;
      var ferdig = function () { etikett.textContent = 'Kopiert!'; setTimeout(function () { etikett.textContent = 'Kopier'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(ferdig, function () { etikett.textContent = 'Merk og kopier selv'; });
      else etikett.textContent = 'Merk og kopier selv';
    });
  });

  // Respekter «redusert bevegelse»: stopp autoplay-video
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
  }

  // Lesestripe øverst på leksjonssider
  var stripe = document.querySelector('[data-lesestripe]');
  if (stripe) {
    var oppdater = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      stripe.style.width = (h > 0 ? Math.min(100, Math.round(100 * scrollY / h)) : 100) + '%';
    };
    addEventListener('scroll', oppdater, { passive: true }); oppdater();
  }

  // Leksjonsside
  var leksjon = document.querySelector('[data-leksjon]');
  var nrTekst = leksjon && leksjon.querySelector('[data-nr-tekst]');
  if (nrTekst) {
    var alleIder = (nrTekst.getAttribute('data-ider') || '').split(',').filter(Boolean);
    var plass = alleIder.indexOf(leksjon.getAttribute('data-leksjon'));
    if (plass >= 0) {
      nrTekst.textContent = (leksjon.getAttribute('data-enhet') === 'steg' ? 'Steg ' : 'Leksjon ') + (plass + 1) + ' av ' + alleIder.length;
      nrTekst.hidden = false;
      var tittelF = leksjon.querySelector('.fullfor-tittel');
      if (tittelF) tittelF.textContent = tittelF.textContent.replace(/(steget|leksjonen)\?$/, function (m) { return m.replace('?', '') + ' ' + (plass + 1) + '?'; }).replace(/^Ferdig med (steget|leksjonen) /, function (_m, o) { return 'Ferdig med ' + (o === 'steget' ? 'steg' : 'leksjon') + ' '; });
    }
  }
  if (leksjon) {
    var kurs = leksjon.getAttribute('data-kurs');
    var data = hent(kurs);
    var id = leksjon.getAttribute('data-leksjon');
    var bokser = leksjon.querySelectorAll('[data-sjekk]');
    var knapp = leksjon.querySelector('[data-fullfor]');
    var tekst = leksjon.querySelector('.fullfort-tekst');
    var lagret = data.sjekk[id] || [];
    var visFullfort = function () {
      var f = !!data.fullfort[id];
      var ord = knapp.getAttribute('data-enhet') === 'steg' ? 'steget' : 'leksjonen';
      knapp.textContent = f ? 'Marker som ikke fullført' : 'Merk ' + ord + ' som fullført';
      knapp.classList.toggle('knapp-sekundar', f);
      tekst.hidden = !f;
    };
    bokser.forEach(function (b, i) {
      if (lagret[i]) b.checked = true;
      b.addEventListener('change', function () {
        data.sjekk[id] = Array.prototype.map.call(bokser, function (x) { return x.checked; });
        var alle = Array.prototype.every.call(bokser, function (x) { return x.checked; });
        if (alle) data.fullfort[id] = new Date().toISOString().slice(0, 10);
        lagre(kurs, data); visFullfort();
      });
    });
    knapp.addEventListener('click', function () {
      if (data.fullfort[id]) delete data.fullfort[id]; else data.fullfort[id] = new Date().toISOString().slice(0, 10);
      lagre(kurs, data); visFullfort();
    });
    visFullfort();
  }

  // Regn ut fremdrift for ett kurs
  function iderFor(el) { var k = el.hasAttribute('data-ider') ? el : el.querySelector('[data-ider]'); return ((k && k.getAttribute('data-ider')) || '').split(',').filter(Boolean); }
  function status(el) {
    var d = hent(el.getAttribute('data-kurs') || el.getAttribute('data-kurskort'));
    var ider = iderFor(el);
    var planlagt = ider.length || 1;
    var ferdige = ider.filter(function (x) { return d.fullfort[x]; }).length;
    var startet = ferdige > 0 || ider.some(function (x) { return (d.sjekk[x] || []).some(Boolean); });
    var neste = ider.filter(function (x) { return !d.fullfort[x]; })[0];
    return { d: d, ferdige: ferdige, planlagt: planlagt, startet: startet, neste: neste };
  }
  function visLinje(boks, s) {
    if (!boks || !s.startet) return;
    boks.hidden = false;
    boks.querySelector('span').style.width = Math.round(100 * s.ferdige / s.planlagt) + '%';
  }

  // Kursside: nummer på kortene (Leksjon 1, 2, …) ut fra rekkefølgen
  var kurslisteEl = document.querySelector('#leksjoner [data-kurs]');
  if (kurslisteEl) {
    var rekke = iderFor(kurslisteEl);
    document.querySelectorAll('[data-kort]').forEach(function (k) { var nr = k.querySelector('[data-nr]'); var i = rekke.indexOf(k.getAttribute('data-kort')); if (nr && i >= 0) nr.textContent += ' ' + (i + 1); });
  }

  // Kursside
  var liste = document.querySelector('#leksjoner [data-kurs]');
  if (liste) {
    var s = status(liste);
    var kursId = liste.getAttribute('data-kurs');
    document.querySelectorAll('[data-kort]').forEach(function (k) {
      var lid = k.getAttribute('data-kort');
      var st = k.querySelector('[data-status]');
      if (s.d.fullfort[lid]) { st.textContent = '✓ Fullført'; k.classList.add('fullfort'); }
      else if ((s.d.sjekk[lid] || []).some(Boolean)) st.textContent = 'Påbegynt';
    });
    if (s.startet) {
      visLinje(document.querySelector('[data-fremdrift]'), s);
      var ftekst = document.querySelector('[data-fremdrift-tekst]');
      var enhet = liste.getAttribute('data-enhet') === 'steg' ? 'steg' : 'leksjoner';
      if (ftekst) ftekst.textContent = 'Du har fullført ' + s.ferdige + ' av ' + s.planlagt + ' ' + enhet + '. Fortsett der du slapp.';
      var nesteKort = s.neste && document.querySelector('[data-kort="' + s.neste + '"]');
      if (nesteKort && !nesteKort.querySelector('[data-status]').textContent) nesteKort.querySelector('[data-status]').textContent = 'Neste for deg →';
      if (nesteKort) nesteKort.classList.add('neste');
      var fortsett = document.querySelector('[data-fortsett]');
      var fEtikett = fortsett && (fortsett.querySelector('span') || fortsett);
      if (fortsett && s.neste) { fortsett.href = '/' + kursId + '/' + s.neste + '/'; fEtikett.textContent = 'Fortsett kurset'; }
      else if (fortsett) { fEtikett.textContent = enhet === 'steg' ? 'Se stegene' : 'Se leksjonene'; fortsett.href = '#leksjoner'; }
    }
  }

  // Forside: fremdrift på hvert kurskort
  document.querySelectorAll('[data-kurskort]').forEach(function (k) {
    var s = status(k);
    if (!s.startet) return;
    visLinje(k.querySelector('[data-fremdrift]'), s);
    var t = k.querySelector('[data-fremdrift-tekst]');
    var steg = k.getAttribute('data-enhet') === 'steg';
    if (t) t.textContent = s.ferdige + ' av ' + s.planlagt + (steg ? ' steg' : ' leksjoner') + ' fullført';
    var b = k.querySelector('[data-kurs-knapp]');
    var etikett = b && b.querySelector('span');
    if (b && s.neste) { b.href = '/' + k.getAttribute('data-kurskort') + '/' + s.neste + '/'; etikett.textContent = steg ? 'Fortsett workshopen' : 'Fortsett kurset'; }
  });

  // Forsiden: veien til lappen. Boble står fast i vinduet mens veien ruller forbi. Hvert stopp Boble har nådd,
  // haker av ett punkt på lappen, og på det siste stoppet (målet) kommer «Bestått»-stempelet.
  var fs = document.querySelector('[data-fs-side]');
  var fsBoble = fs && fs.querySelector('[data-fs-boble]');
  var fsBb = fs && fs.querySelector('[data-fs-bb]');
  if (fsBoble && fsBb) {
    var rolig = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var alle = function (v) { return Array.prototype.slice.call(fs.querySelectorAll(v)); };
    var stopp = alle('[data-fs-stopp]'), innfly = alle('[data-fs-inn]'), punkter = alle('[data-fs-punkt]');
    var kjort = fs.querySelector('[data-fs-kjort]'), statusEl = fs.querySelector('[data-fs-status]');
    var sistRull = 0, garT = 0, raf = 0;
    if (!rolig) fs.classList.add('fs-anim');
    // Emnene i kursstoppene er leksjonstitler. Vis bare ordene foran kolon («Artifacts: når Claude …» blir «Artifacts»).
    alle('[data-fs-emne]').forEach(function (a) { var t = tekstAv(a); var i = t.indexOf(':'); if (i > 0) { a.title = t; a.textContent = t.slice(0, i); } });
    // «Kopier og prøv»-teksten skrives inn når Boble kommer fram. Hele teksten ligger i data-tekst, så Kopier alltid virker.
    var skriv = fs.querySelector('[data-fs-skriv]'), skrivInt = 0;
    var skrivEier = skriv && skriv.closest('[data-fs-stopp]');
    if (skriv && rolig) { skrivEier.classList.add('er-skrevet'); skriv = null; }
    if (skriv) {
      var heleTeksten = skriv.textContent;
      skriv.setAttribute('data-tekst', heleTeksten);
      // Usynlig kopi av hele teksten holder høyden på boksen mens teksten skrives (uten å måle, som tvinger fram layout).
      var mal = document.createElement('code'); mal.className = 'fs-skriv-mal'; mal.setAttribute('aria-hidden', 'true'); mal.textContent = heleTeksten;
      skriv.parentNode.classList.add('fs-skriv-boks'); skriv.parentNode.appendChild(mal);
      skriv.textContent = '';
    }
    var skrivInn = function () {
      var el = skriv, i = 0; skriv = null;
      skrivInt = setInterval(function () {
        i += 2; el.textContent = heleTeksten.slice(0, i);
        if (i >= heleTeksten.length) { clearInterval(skrivInt); skrivEier.classList.add('er-skrevet'); }
      }, 28);
    };
    var oppdater = function () {
      raf = 0;
      var vh = window.innerHeight || 800;
      var br = fsBoble.getBoundingClientRect();
      var fot = br.top + br.height * 0.85;
      var ferdige = 0, pose = 'hei', maal = false;
      stopp.forEach(function (s) {
        var nr = s.querySelector('[data-fs-node]').getBoundingClientRect();
        var nadd = nr.top + nr.height / 2 <= fot;
        s.classList.toggle('er-nadd', nadd);
        if (s.getBoundingClientRect().top < vh * 0.86) s.classList.add('er-synlig');
        if (!nadd) return;
        pose = s.getAttribute('data-pose') || pose;
        if (s.hasAttribute('data-fs-punkt-nr')) ferdige++;
        if (s.hasAttribute('data-fs-maal')) maal = true;
      });
      innfly.forEach(function (el) { if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('er-synlig'); });
      punkter.forEach(function (p, i) { p.checked = i < ferdige; });
      var tekst = ferdige + ' av ' + punkter.length;
      alle('[data-fs-antall]').forEach(function (el) { if (el.textContent !== tekst) el.textContent = tekst; });
      alle('[data-fs-linje]').forEach(function (el) { el.style.width = (punkter.length ? Math.round(100 * ferdige / punkter.length) : 0) + '%'; });
      fs.classList.toggle('er-bestatt', maal);
      var st = maal ? 'Bestått' : 'Øvelseskjøring';
      if (statusEl && statusEl.textContent !== st) statusEl.textContent = st;
      if (kjort) { var vr = kjort.parentNode.getBoundingClientRect(); kjort.style.height = Math.max(0, Math.min(vr.height, fot - vr.top)) + 'px'; }
      if (fsBb.getAttribute('data-pose') !== pose) fsBb.setAttribute('data-pose', pose);
      fsBb.classList.toggle('er-gar', !rolig && Date.now() - sistRull < 200);
      if (skriv && skrivEier.classList.contains('er-nadd')) skrivInn();
    };
    var tikk = function () { if (!raf) raf = requestAnimationFrame(oppdater); };
    window.addEventListener('scroll', function () { sistRull = Date.now(); tikk(); clearTimeout(garT); garT = setTimeout(tikk, 220); }, { passive: true });
    window.addEventListener('resize', tikk);
    window.addEventListener('load', tikk);
    tikk();
  }

  // Nullstill alle kursene
  var nullstill = document.querySelector('[data-nullstill]');
  if (nullstill) nullstill.addEventListener('click', function () {
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var n = localStorage.key(i);
        if (n && (n.indexOf(PREFIKS) === 0 || n === 'claude-skolen:v1')) localStorage.removeItem(n);
      }
    } catch (e) {}
    nullstill.textContent = 'Fremdriften er slettet';
  });
})();
