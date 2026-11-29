// KI-lappen: fremdrift i localStorage (én nøkkel per kurs), kopier-knapp. Ingen sporing.
(function () {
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

  // Kopier-knapper
  document.querySelectorAll('.kopier-knapp').forEach(function (k) {
    k.addEventListener('click', function () {
      var tekst = k.parentNode.parentNode.querySelector('code').innerText;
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
  function status(el) {
    var d = hent(el.getAttribute('data-kurs') || el.getAttribute('data-kurskort'));
    var ider = (el.getAttribute('data-ider') || '').split(',').filter(Boolean);
    var planlagt = +el.getAttribute('data-planlagt') || ider.length;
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

  // Kursside
  var liste = document.querySelector('#leksjoner[data-kurs], #leksjoner [data-kurs]') || document.querySelector('.kursvei [data-kurs]');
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
