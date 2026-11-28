// Claude Skolen: fremdrift i localStorage, kopier-knapp. Ingen sporing.
(function () {
  var NOKKEL = 'claude-skolen:v1';
  function les() { try { return JSON.parse(localStorage.getItem(NOKKEL)) || {}; } catch (e) { return {}; } }
  function lagre(d) { try { localStorage.setItem(NOKKEL, JSON.stringify(d)); } catch (e) { /* privat modus o.l. */ } }
  var data = les();
  data.fullfort = data.fullfort || {};
  data.sjekk = data.sjekk || {};

  // Kopier-knapper
  document.querySelectorAll('.kopier-knapp').forEach(function (k) {
    k.addEventListener('click', function () {
      var tekst = k.parentNode.querySelector('code').innerText;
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
    var id = leksjon.getAttribute('data-leksjon');
    var bokser = leksjon.querySelectorAll('[data-sjekk]');
    var knapp = leksjon.querySelector('[data-fullfor]');
    var tekst = leksjon.querySelector('.fullfort-tekst');
    var lagret = data.sjekk[id] || [];
    function visFullfort() {
      var f = !!data.fullfort[id];
      knapp.textContent = f ? 'Marker som ikke fullført' : 'Merk leksjonen som fullført';
      knapp.classList.toggle('knapp-sekundar', f);
      tekst.hidden = !f;
    }
    bokser.forEach(function (b, i) {
      if (lagret[i]) b.checked = true;
      b.addEventListener('change', function () {
        data.sjekk[id] = Array.prototype.map.call(bokser, function (x) { return x.checked; });
        var alle = Array.prototype.every.call(bokser, function (x) { return x.checked; });
        if (alle) data.fullfort[id] = new Date().toISOString().slice(0, 10);
        lagre(data); visFullfort();
      });
    });
    knapp.addEventListener('click', function () {
      if (data.fullfort[id]) delete data.fullfort[id]; else data.fullfort[id] = new Date().toISOString().slice(0, 10);
      lagre(data); visFullfort();
    });
    visFullfort();
  }

  // Forside
  var liste = document.getElementById('leksjoner');
  if (liste) {
    var ider = (liste.getAttribute('data-ider') || '').split(',').filter(Boolean);
    var planlagt = +liste.getAttribute('data-planlagt') || ider.length;
    var ferdige = 0;
    document.querySelectorAll('[data-kort]').forEach(function (k) {
      var lid = k.getAttribute('data-kort');
      var s = k.querySelector('[data-status]');
      if (data.fullfort[lid]) { ferdige++; s.textContent = '✓ Fullført'; k.classList.add('fullfort'); }
      else if ((data.sjekk[lid] || []).some(Boolean)) s.textContent = 'Påbegynt';
    });
    var boks = document.querySelector('[data-fremdrift]');
    if (boks && (ferdige || Object.keys(data.sjekk).length)) {
      boks.hidden = false;
      boks.querySelector('span').style.width = Math.round(100 * ferdige / planlagt) + '%';
      var ftekst = document.querySelector('[data-fremdrift-tekst]');
      if (ftekst) ftekst.textContent = 'Du har fullført ' + ferdige + ' av ' + planlagt + ' leksjoner. Fortsett der du slapp.';
      var neste = ider.filter(function (x) { return !data.fullfort[x]; })[0];
      var nesteKort = neste && document.querySelector('[data-kort="' + neste + '"]');
      if (nesteKort && !nesteKort.querySelector('[data-status]').textContent) nesteKort.querySelector('[data-status]').textContent = 'Neste for deg →';
      if (nesteKort) nesteKort.classList.add('neste');
      var fortsett = document.querySelector('[data-fortsett]');
      var fEtikett = fortsett && (fortsett.querySelector('span') || fortsett);
      if (fortsett && neste) { fortsett.href = '/' + neste + '/'; fEtikett.textContent = 'Fortsett kurset'; }
      else if (fortsett) { fEtikett.textContent = 'Se leksjonene'; fortsett.href = '#leksjoner'; }
    }
  }

  // Nullstill
  var nullstill = document.querySelector('[data-nullstill]');
  if (nullstill) nullstill.addEventListener('click', function () {
    try { localStorage.removeItem(NOKKEL); } catch (e) {}
    nullstill.textContent = 'Fremdriften er slettet';
  });
})();
