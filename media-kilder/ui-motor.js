// Motor for «Slik gjør du det»-animasjoner som viser HVOR man trykker i Claude.
// Grensesnittet er forenklet og tegnet i KI-lappen-stil, ikke en kopi av Claude-appen.
//
// Sett window.CFG før denne lastes:
// CFG = {
//   skjermer: { navn: (ui) => 'html', ... },   // elementer man skal peke på har data-id="..."
//   steg: [
//     { skjerm: 'hjem', pek: 'projects', tekst: 'Trykk Projects' },        // flytt markøren dit og klikk
//     { skjerm: 'nytt', skriv: 'navn', verdi: 'Regnskap', tekst: '…' },     // skriv i et felt
//     { skjerm: 'ferdig', tekst: 'Ferdig!', hold: 2.5 },                    // bare vis
//   ] }
// Et steg varer: flytt 0.9 s + klikk 0.5 s + 0.6 s pause (skriv: 0.6 s + tegn/18 s + 0.6 s).
// Teksten (tekst) vises i en stor merkelapp nederst, nummerert.
(function () {
  const css = `@import url(stil.css);*{box-sizing:border-box;margin:0}body{width:800px;height:500px;background:#F7F3EC;font-family:Inter,sans-serif;color:#1B2733;overflow:hidden}
.win{position:absolute;left:24px;top:16px;width:752px;height:400px;background:#FFFDF8;border:3px solid #1B2733;border-radius:20px;overflow:hidden}
.side{position:absolute;left:0;top:0;bottom:0;width:178px;background:#F1ECE2;border-right:2px solid #E0D9CC;padding:14px 10px;font-size:13.5px}
.logo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;margin:0 4px 14px}
.nav{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:9px;margin-bottom:2px;color:#2C3A47}
.nav.on{background:#FFFDF8;font-weight:700}
.nav svg{flex:none}
.sub{font-size:11px;color:#7A8591;margin:12px 9px 4px;font-weight:700;letter-spacing:.05em}
.rec{padding:4px 9px;color:#4A5764;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.me{position:absolute;left:10px;right:10px;bottom:12px;display:flex;align-items:center;gap:9px;padding:6px 8px;border-radius:10px;font-size:13px}
.av{width:28px;height:28px;border-radius:50%;background:#1E4E79;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
.main{position:absolute;left:178px;right:0;top:0;bottom:0;padding:22px 30px}
.hei{font-family:'Bricolage Grotesque',Inter,sans-serif;font-weight:800;font-size:28px;text-align:center;margin-top:60px}
.comp{position:absolute;left:40px;right:40px;bottom:70px;border:2px solid #C9D1D9;border-radius:16px;background:#fff;height:92px;padding:12px 14px;font-size:14px;color:#9AA1B0}
.comp .bar{position:absolute;left:10px;right:10px;bottom:8px;display:flex;align-items:center;gap:8px}
.ib{width:32px;height:32px;border-radius:9px;border:2px solid #D5D9E1;display:grid;place-items:center;font-size:20px;color:#1B2733;font-weight:600;background:#fff}
.chip{padding:5px 11px;border-radius:999px;border:2px solid #D5D9E1;font-size:12.5px;font-weight:700;color:#1B2733;background:#fff}
.chip.on{border-color:#1E4E79;background:#DCE7F1;color:#1E4E79}
.send{margin-left:auto;width:32px;height:32px;border-radius:9px;background:#D5D9E1}
.meny{position:absolute;background:#fff;border:2px solid #1B2733;border-radius:14px;padding:6px;font-size:13.5px;min-width:220px;box-shadow:0 6px 0 rgba(27,39,51,.08)}
.mi{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px}
.mi .h{margin-left:auto;color:#2F8A5F;font-weight:800}
.tg{margin-left:auto;width:34px;height:20px;border-radius:999px;background:#D5D9E1;position:relative}.tg::after{content:'';position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:#fff}
.tg.on{background:#2F8A5F}.tg.on::after{left:17px}
h2.t{font-family:'Bricolage Grotesque',Inter,sans-serif;font-weight:800;font-size:22px;margin-bottom:14px}
.knapp{display:inline-block;padding:8px 14px;border-radius:10px;background:#1E4E79;color:#fff;font-weight:700;font-size:13.5px}
.knapp.lys{background:#fff;color:#1B2733;border:2px solid #1B2733}
.felt{border:2px solid #C9D1D9;border-radius:10px;padding:9px 12px;font-size:14px;min-height:40px;background:#fff}
.felt.f{border-color:#1E4E79}
.lbl{font-size:12.5px;font-weight:700;margin:12px 0 6px;color:#4A5764}
.kort{border:2px solid #1B2733;border-radius:12px;padding:12px 14px;background:#fff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.rad{display:flex;align-items:center;gap:10px;padding:10px 12px;border:2px solid #E3E1DA;border-radius:12px;margin-bottom:8px;background:#fff;font-size:13.5px}
.ring{position:absolute;border:4px solid #F2C14E;border-radius:12px;pointer-events:none}
.cap{position:absolute;left:24px;right:24px;bottom:14px;height:58px;display:flex;align-items:center;gap:12px;font-size:17px;font-weight:700;color:#1B2733}
.nr{flex:none;width:34px;height:34px;border-radius:50%;background:#1E4E79;color:#fff;display:grid;place-items:center;font-weight:800}`;
  const C = window.CFG;
  document.head.insertAdjacentHTML('beforeend', '<meta charset="utf-8"><style>' + css + (C.css || '') + '</style>');
  document.body.innerHTML = '<div class="win" id="win"></div><div id="ring"></div><div id="cur" style="position:absolute;z-index:9"></div><div class="cap" id="cap"></div>';
  const I = {
    ny: '<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#1E4E79"/><path d="M8 4.5v7M4.5 8h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    chat: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 13 11H7l-3 3v-3H3a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 3 3z" fill="none" stroke="#1B2733" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    mappe: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1.5 4.5v-1a1 1 0 0 1 1-1h3.5l1.5 2h6a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" fill="none" stroke="#1B2733" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    art: '<svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2.5" fill="none" stroke="#1B2733" stroke-width="1.6"/><path d="M5 6h6M5 9h6M5 12h3" stroke="#1B2733" stroke-width="1.6" stroke-linecap="round"/></svg>',
    tilpass: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 4h10M3 8h10M3 12h10" stroke="#1B2733" stroke-width="1.6" stroke-linecap="round"/><circle cx="6" cy="4" r="1.8" fill="#FFFDF8" stroke="#1B2733" stroke-width="1.5"/><circle cx="10" cy="8" r="1.8" fill="#FFFDF8" stroke="#1B2733" stroke-width="1.5"/><circle cx="5" cy="12" r="1.8" fill="#FFFDF8" stroke="#1B2733" stroke-width="1.5"/></svg>',
    klokke: '<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.3" fill="none" stroke="#1B2733" stroke-width="1.6"/><path d="M8 4.5V8l2.5 1.5" stroke="#1B2733" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>',
    kode: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" stroke="#1B2733" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    boble: '<svg width="24" height="24" viewBox="0 0 40 40"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#F2C14E" stroke="#1B2733" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="#1B2733"/><circle cx="25" cy="18" r="2.4" fill="#1B2733"/><path d="M15 23.5q5 4 10 0" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round"/></svg>',
    fil: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M10.5 7.5l-4 4a2 2 0 0 1-3-3l5-5a1.4 1.4 0 0 1 2 2l-5 5" stroke="#1B2733" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    sok: '<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.3" fill="none" stroke="#1B2733" stroke-width="1.5"/><path d="M1.7 8h12.6M8 1.7c-3 3.5-3 9 0 12.6M8 1.7c3 3.5 3 9 0 12.6" stroke="#1B2733" stroke-width="1.3" fill="none"/></svg>',
    lupe: '<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="#1B2733" stroke-width="1.6"/><path d="M10.5 10.5l3.5 3.5" stroke="#1B2733" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plugg: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M6 2v3M10 2v3M4 5h8v3a4 4 0 0 1-8 0zM8 12v2.5" stroke="#1B2733" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    minne: '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 2.5a4.5 4.5 0 0 0-2.5 8.2V13h5v-2.3A4.5 4.5 0 0 0 8 2.5z" fill="none" stroke="#1B2733" stroke-width="1.5" stroke-linejoin="round"/><path d="M6 14.5h4" stroke="#1B2733" stroke-width="1.5" stroke-linecap="round"/></svg>',
  };
  // Hjelpere som skjermene kan bruke
  const ui = {
    I,
    side(aktiv, ekstra = {}) {
      const nav = [['ny', 'New chat', I.ny], ['chats', 'Chats', I.chat], ['projects', 'Projects', I.mappe], ['artifacts', 'Artifacts', I.art]]
        .concat(ekstra.scheduled ? [['scheduled', 'Scheduled', I.klokke]] : []).concat(ekstra.code ? [['code', 'Code', I.kode]] : []).concat([['customize', 'Customize', I.tilpass]]);
      return `<div class="side"><div class="logo">${I.boble}Claude</div>${nav.map(([id, t, ik]) => `<div class="nav${aktiv === id ? ' on' : ''}" data-id="${id}">${ik}${t}</div>`).join('')}
<div class="sub">RECENTS</div><div class="rec">Middag i helgen</div><div class="rec">Brev til kommunen</div><div class="rec">Ferie i juni</div>
<div class="me" data-id="me"><div class="av">K</div>Kari</div></div>`;
    },
    composer(o = {}) {
      return `<div class="comp" style="${o.stil || ''}" data-id="composer"><span data-id="input">${o.tekst || 'Skriv til Claude …'}</span><div class="bar"><div class="ib" data-id="pluss">+</div>${(o.chips || []).map(([id, t, on]) => `<div class="chip${on ? ' on' : ''}" data-id="${id}">${t}</div>`).join('')}<div class="send"></div></div></div>`;
    },
    meny(x, y, rader, extra = '') {
      return `<div class="meny" style="left:${x}px;top:${y}px;${extra}">${rader.map((r) => `<div class="mi" data-id="${r.id || ''}">${r.ikon || ''}${r.t}${r.h ? '<span class="h">✓</span>' : ''}${r.tg !== undefined ? `<span class="tg${r.tg ? ' on' : ''}"></span>` : ''}${r.pil ? '<span style="margin-left:auto;color:#7A8591">›</span>' : ''}</div>`).join('')}</div>`;
    },
  };
  // Tidslinje
  let t0 = 0.6; const S = [];
  for (const s of C.steg) {
    const x = { start: t0, s };
    if (s.pek) { x.flytt = t0 + 0.9; x.klikk = x.flytt + 0.5; x.slutt = x.klikk + 0.6; }
    else if (s.skriv) { x.flytt = t0 + 0.8; x.skrivSlutt = x.flytt + 0.3 + s.verdi.length / 18; x.slutt = x.skrivSlutt + 0.7; }
    else x.slutt = t0 + (s.hold || 2.5);
    t0 = x.slutt; S.push(x);
  }
  window.DUR = t0 + 0.2;
  const ease = (v) => (v < 0 ? 0 : v > 1 ? 1 : v * v * (3 - 2 * v));
  const cur = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2l16 12-7 1 4 8-3 1-4-8-5 5z" fill="#1B2733" stroke="#fff" stroke-width="1.5"/></svg>';
  const senter = (id) => {
    const e = document.querySelector(`#win [data-id="${id}"]`); if (!e) return null;
    const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r };
  };
  let forrige = { x: 560, y: 330 };
  window.render = function (t) {
    let i = S.findIndex((x) => t < x.slutt); if (i < 0) i = S.length - 1;
    const x = S[i], s = x.s;
    const verdier = {};
    for (let j = 0; j < i; j++) if (S[j].s.skriv) verdier[S[j].s.skriv] = S[j].s.verdi;
    let skriveTekst = null;
    if (s.skriv && t >= x.flytt) skriveTekst = s.verdi.slice(0, Math.max(0, Math.floor((t - x.flytt - 0.3) * 18)));
    document.getElementById('win').innerHTML = C.skjermer[s.skjerm](ui);
    for (const [id, v] of Object.entries(verdier)) { const e = document.querySelector(`#win [data-id="${id}"]`); if (e) e.textContent = v; }
    // markørens startpunkt: forrige stegs mål
    let fra = { x: 560, y: 330 };
    for (let j = i - 1; j >= 0; j--) if (S[j].s.pek || S[j].s.skriv) { const sk = S[j].s; document.getElementById('win').innerHTML = C.skjermer[sk.skjerm](ui); const p = senter(sk.pek || sk.skriv); if (p) fra = p; break; }
    document.getElementById('win').innerHTML = C.skjermer[s.skjerm](ui);
    for (const [id, v] of Object.entries(verdier)) { const e = document.querySelector(`#win [data-id="${id}"]`); if (e) { e.textContent = v; } }
    let ring = '', mål = null, trykk = false;
    if (s.pek || s.skriv) {
      mål = senter(s.pek || s.skriv);
      if (s.skriv) { const e = document.querySelector(`#win [data-id="${s.skriv}"]`); if (e && skriveTekst !== null) { e.textContent = skriveTekst + (Math.floor(t * 2.5) % 2 ? '|' : ''); e.classList.add('f'); } }
      if (mål) {
        const k = ease((t - x.start) / 0.9);
        forrige = { x: fra.x + (mål.x - fra.x) * k, y: fra.y + (mål.y - fra.y) * k };
        const g = Math.min(1, Math.max(0, (t - x.start - 0.4) / 0.4));
        const p = 6 + (s.pek && t > x.klikk - 0.15 && t < x.klikk + 0.25 ? 3 : 0);
        ring = `<div class="ring" style="left:${mål.r.left - p}px;top:${mål.r.top - p}px;width:${mål.r.width + 2 * p}px;height:${mål.r.height + 2 * p}px;opacity:${g}"></div>`;
        trykk = s.pek && t > x.klikk - 0.12 && t < x.klikk + 0.12;
      }
    } else {
      forrige = fra;
    }
    document.getElementById('ring').innerHTML = ring;
    const c = document.getElementById('cur');
    c.innerHTML = cur; c.style.left = (forrige.x - 4) + 'px'; c.style.top = (forrige.y - 2) + 'px'; c.style.transform = `scale(${trykk ? 0.82 : 1})`;
    const nr = C.steg.slice(0, i + 1).filter((z) => z.tekst && !z.utenNummer).length;
    document.getElementById('cap').innerHTML = s.tekst ? `${s.utenNummer ? '<div class="nr" style="background:#2F8A5F">✓</div>' : `<div class="nr">${nr}</div>`}<div>${s.tekst}</div>` : '';
  };
  window.render(0);
})();
