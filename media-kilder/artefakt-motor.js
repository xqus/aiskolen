// Motor for «Kopier og prøv»-animasjoner med Artifacts (fra leksjon 5).
// Samtalen står til venstre, og artifacten åpner seg i et panel til høyre.
// CFG = { bildetekst, type, tittel, runder: [{ bruker, modus: 'lim'|'skriv', svar: ['html'], art: ['html', ...] }] }
// Hver runde erstatter innholdet i panelet. Blokker med class="ny" får gul markering når de kommer.
(function () {
  const css = `@import url(stil.css);*{box-sizing:border-box;margin:0}body{width:800px;height:500px;background:#F7F3EC;font-family:Inter,sans-serif;color:#1B2733;overflow:hidden}
.win{position:absolute;left:24px;top:18px;width:752px;height:440px;background:#FFFDF8;border:3px solid #1B2733;border-radius:22px;overflow:hidden}
.bar{height:40px;border-bottom:3px solid #1B2733;display:flex;align-items:center;gap:8px;padding:0 16px}
.dot{width:12px;height:12px;border-radius:50%}.lbl{margin-left:auto;font-size:13px;color:#4A5764}
.chat{position:absolute;top:43px;bottom:0;left:0;width:var(--cw);transition:none}
.body{position:absolute;top:0;bottom:70px;left:0;right:0;padding:14px 16px;overflow:hidden}
.user{margin-left:auto;max-width:92%;width:fit-content;background:#DCE7F1;border-radius:14px 14px 4px 14px;padding:9px 12px;font-size:13px;line-height:1.4;margin-top:12px;white-space:pre-line}
.user:first-child{margin-top:0}
.ai{display:flex;gap:9px;margin-top:12px;font-size:13px;line-height:1.45}.ai p{margin-bottom:4px}
.av{flex:none;width:28px;height:28px;margin-top:-3px}
.chip{display:flex;align-items:center;gap:8px;margin-top:6px;border:2px solid #1B2733;border-radius:10px;padding:6px 9px;background:#fff;font-size:12.5px;font-weight:700}
.chip i{font-style:normal;font-weight:400;color:#4A5764}
.typing span{display:inline-block;width:7px;height:7px;border-radius:50%;background:#B9BFCC;margin-right:4px}
.input{position:absolute;left:12px;right:12px;bottom:12px;height:46px;border:2px solid #D5D9E1;border-radius:12px;display:flex;align-items:center;padding:0 52px 0 12px;font-size:13px;color:#9AA1B0}
.input.f{border-color:#1E4E79;color:#1B2733}
#it{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.send{position:absolute;right:6px;top:5px;width:32px;height:32px;border-radius:9px;background:#D5D9E1;display:grid;place-items:center}.send.on{background:#1E4E79}
.panel{position:absolute;top:43px;bottom:0;right:0;width:452px;border-left:3px solid #1B2733;background:#fff}
.ph{height:44px;border-bottom:2px solid #E3E1DA;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:13.5px;font-weight:700}
.ph .t{background:#DCE7F1;color:#1E4E79;border-radius:999px;padding:3px 10px;font-size:11.5px}
.ph .del{margin-left:auto;background:#1E4E79;color:#fff;border-radius:9px;padding:6px 12px;font-size:12px}
.pc{position:absolute;top:46px;left:0;right:0;bottom:0;padding:16px 20px;overflow:hidden;font-size:13px;line-height:1.45}
.pc h1{font-family:'Bricolage Grotesque',Inter,sans-serif;font-size:21px;font-weight:800;margin-bottom:8px}
.pc h2{font-size:14px;font-weight:800;margin:10px 0 4px}
.pc ul{padding-left:18px}.pc li{margin-bottom:2px}
.pc table{border-collapse:collapse;width:100%;font-size:12.5px}.pc td,.pc th{border:1px solid #D5D9E1;padding:4px 7px;text-align:left}.pc th{background:#F7F3EC}
.blk{transition:none}
.badge{position:absolute;padding:7px 13px;border-radius:10px;background:#1B2733;color:#fff;font-weight:700;font-size:14px}
.cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-size:13px;color:#4A5764}`;
  const C = window.CFG;
  document.head.insertAdjacentHTML('beforeend', '<meta charset="utf-8"><style>' + css + (C.css || '') + '</style>');
  document.body.innerHTML = `<div class="win"><div class="bar"><div class="dot" style="background:#E36B4B"></div><div class="dot" style="background:#F2C14E"></div><div class="dot" style="background:#2F8A5F"></div><div class="lbl">Illustrasjon av en samtale med Claude</div></div>
<div class="chat" id="chat"><div class="body" id="body"></div><div class="input" id="in"><span id="it"></span><div class="send" id="send"><svg width="16" height="16" viewBox="0 0 18 18"><path d="M9 15V3M3.5 8.5L9 3l5.5 5.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div>
<div class="panel" id="panel"><div class="ph"><span id="ptit"></span><span class="t">${C.type}</span><span class="del">Share</span></div><div class="pc" id="pc"></div></div></div><div id="extra"></div>`;
  const boble = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#F2C14E" stroke="#1B2733" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="#1B2733"/><circle cx="25" cy="18" r="2.4" fill="#1B2733"/><path d="M15 23.5q5 4 10 0" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  const ikon = '<svg width="18" height="18" viewBox="0 0 18 18"><rect x="2" y="1.5" width="14" height="15" rx="3" fill="#DCE7F1" stroke="#1B2733" stroke-width="1.8"/><path d="M5.5 6h7M5.5 9h7M5.5 12h4" stroke="#1B2733" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const cur = '<svg width="24" height="24" viewBox="0 0 26 26"><path d="M4 2l16 12-7 1 4 8-3 1-4-8-5 5z" fill="#1B2733" stroke="#fff" stroke-width="1.5"/></svg>';
  const CW0 = 752, CW1 = 300; // chat-bredde før og etter at panelet åpner
  let t0 = 0.3; const R = [];
  for (const r of C.runder) {
    const x = { start: t0 };
    x.klikk = t0 + 0.9; x.innStart = x.klikk + 0.4;
    x.innSlutt = r.modus === 'skriv' ? x.innStart + r.bruker.length / 30 : x.innStart + 0.1;
    x.tilSend = x.innSlutt + (r.modus === 'skriv' ? 0.3 : 0.9); x.send = x.tilSend + 0.5;
    x.svarStart = x.send + 0.9; x.artStart = x.svarStart + r.svar.length * 0.5 + 0.2;
    x.artSlutt = x.artStart + r.art.length * (C.blokkTid || 0.45);
    t0 = x.artSlutt + (C.pause || 2.2); R.push(x);
  }
  window.DUR = t0 + 0.8;
  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  const lerp = (a, b, k) => a + (b - a) * ease(k);
  const fade = (t, s) => { const k = Math.max(0, Math.min(1, (t - s) / 0.35)); return `opacity:${k};transform:translateY(${6 * (1 - k)}px)`; };
  window.render = function (t) {
    const $ = (id) => document.getElementById(id);
    let html = '', inputTxt = 'Skriv til Claude …', fokus = false, sendOn = false, cx = 500, cy = 200, trykk = false, badge = '', art = '';
    const åpne = R[0].artStart - 0.6, k = ease((t - åpne) / 0.6);
    const cw = t < åpne ? CW0 : lerp(CW0, CW1, (t - åpne) / 0.6);
    $('chat').style.width = cw + 'px';
    $('panel').style.transform = `translateX(${(1 - k) * 460}px)`;
    $('ptit').textContent = C.tittel;
    const inX = 24 + cw - 12 - 20, inY = 18 + 440 - 12 - 23;
    R.forEach((x, i) => {
      const r = C.runder[i];
      if (t < x.start) return;
      if (t >= x.send) {
        html += `<div class="user">${r.bruker}</div>`;
        if (t < x.svarStart) html += `<div class="ai"><div class="av">${boble(28)}</div><div class="typing" style="padding-top:8px">${[0, 1, 2].map((j) => `<span style="opacity:${0.35 + 0.65 * Math.abs(Math.sin(t * 3 + j * 0.8))}"></span>`).join('')}</div></div>`;
        else {
          const items = r.svar.map((s, j) => (t >= x.svarStart + j * 0.5 ? `<p style="${fade(t, x.svarStart + j * 0.5)}">${s}</p>` : '')).join('');
          const chip = t >= x.artStart - 0.3 ? `<div class="chip" style="${fade(t, x.artStart - 0.3)}">${ikon}<span>${C.tittel}<br><i>${t < x.artSlutt ? 'Lager …' : (i ? 'Oppdatert' : 'Ferdig')}</i></span></div>` : '';
          html += `<div class="ai"><div class="av">${boble(28)}</div><div>${items}${chip}</div></div>`;
        }
        if (t >= x.artStart && (i === R.length - 1 || t < R[i + 1].artStart)) {
          art = r.art.map((b, j) => {
            const s = x.artStart + j * (C.blokkTid || 0.45);
            if (t < s) return '';
            const ny = /^<div class="ny"/.test(b) && i > 0;
            const g = ny ? Math.max(0, 1 - (t - s - 1.2) / 1.2) : 0;
            return `<div class="blk" style="${i > 0 && !ny ? '' : fade(t, s)};${ny ? `background:rgba(252,239,208,${g});border-radius:6px;box-shadow:0 0 0 4px rgba(252,239,208,${g})` : ''}">${b}</div>`;
          }).join('');
        } else if (i > 0 && t >= x.send && t < x.artStart) {
          // behold forrige rundes innhold
        }
      } else {
        const fra = i === 0 ? [500, 200] : [600, 260];
        if (t < x.klikk) { cx = lerp(fra[0], 24 + 60, (t - x.start) / 0.9); cy = lerp(fra[1], inY, (t - x.start) / 0.9); }
        else if (t < x.tilSend) { cx = 24 + 60; cy = inY; }
        else { cx = lerp(24 + 60, inX, (t - x.tilSend) / 0.5); cy = inY; }
        trykk = (t > x.klikk - 0.1 && t < x.klikk + 0.15) || (t > x.send - 0.15 && t < x.send);
        if (t >= x.klikk) fokus = true;
        if (t >= x.innStart) {
          const n = r.modus === 'skriv' ? Math.floor((t - x.innStart) * 30) : 1e9;
          inputTxt = r.bruker.replace(/\n/g, ' ').slice(0, n); sendOn = true;
          if (r.modus !== 'skriv' && t < x.innStart + 1.0) badge = `<div class="badge" style="left:${i ? 60 : 250}px;top:${380 - ease((t - x.innStart) / 0.3) * 12}px;opacity:${Math.min(1, (x.innStart + 1.0 - t) / 0.3)}">Ctrl + V (Mac: ⌘ + V) · Lim inn</div>`;
        }
      }
    });
    // Mellom rundene: vis forrige rundes ferdige innhold
    if (!art) { for (let i = R.length - 1; i >= 0; i--) if (t >= R[i].artSlutt) { art = C.runder[i].art.map((b) => `<div class="blk">${b}</div>`).join(''); break; } }
    $('body').innerHTML = html; $('body').scrollTop = $('body').scrollHeight;
    $('pc').innerHTML = art; $('pc').scrollTop = R.length > 1 && t >= R[1].artStart ? $('pc').scrollHeight : 0;
    // Markér endrede deler inni en blokk (class="ny" lenger inne) en kort stund
    R.forEach((x, i) => {
      if (i === 0 || t < x.artStart || t > x.artStart + 3) return;
      const g = Math.min(1, (t - x.artStart) / 0.3) * Math.max(0, Math.min(1, 1 - (t - x.artStart - 1.6) / 1.2));
      document.querySelectorAll('#pc .blk .ny').forEach((e) => { if (e.parentElement.classList.contains('blk')) return; e.style.outline = `5px solid rgba(242,193,78,${g})`; e.style.borderRadius = '6px'; });
    });
    $('it').textContent = inputTxt; $('in').className = 'input' + (fokus ? ' f' : ''); $('send').className = 'send' + (sendOn ? ' on' : '');
    const vis = R.some((x) => t >= x.start && t < x.send + 0.3);
    $('extra').innerHTML = badge + (vis ? `<div style="position:absolute;left:${cx}px;top:${cy}px;transform:scale(${trykk ? 0.85 : 1})">${cur}</div>` : '') + `<div class="cap">${C.bildetekst || ''}</div>`;
  };
  window.render(0);
})();
