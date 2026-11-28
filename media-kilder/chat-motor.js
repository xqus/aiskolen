// Felles motor for «samtale»-animasjoner. Sett window.CFG før denne lastes.
// CFG = { tittel, bildetekst, svarSomListe, runder: [{ bruker, modus: 'lim'|'skriv', svar: ['html', ...] }] }
(function () {
  const css = `*{box-sizing:border-box;margin:0}body{width:800px;height:500px;background:#FBF3E6;font-family:Inter,sans-serif;color:#1F2A44;overflow:hidden}
.win{position:absolute;left:40px;top:24px;width:720px;height:440px;background:#fff;border:3px solid #1F2A44;border-radius:22px;overflow:hidden}
.bar{height:44px;border-bottom:3px solid #1F2A44;display:flex;align-items:center;gap:8px;padding:0 16px}
.dot{width:12px;height:12px;border-radius:50%}.lbl{margin-left:auto;font-size:13px;color:#8A90A0}
.body{position:absolute;top:47px;bottom:78px;left:0;right:0;padding:18px 24px;overflow:hidden}
.user{margin-left:auto;max-width:480px;width:fit-content;background:#F6C9AE;border-radius:16px 16px 4px 16px;padding:11px 15px;font-size:14.5px;line-height:1.45;margin-top:14px;white-space:pre-line}
.user:first-child{margin-top:0}
.ai{display:flex;gap:12px;margin-top:14px;font-size:14.5px;line-height:1.5}
.av{flex:none;width:30px;height:30px;border-radius:50%;background:#D97757;display:grid;place-items:center}
.ai ol,.ai ul{padding-left:20px}.ai li{margin-bottom:3px}.ai p{margin-bottom:4px}
mark{background:#FBE2A8;border-radius:4px;padding:0 3px;color:inherit}
.typing span{display:inline-block;width:8px;height:8px;border-radius:50%;background:#B9BFCC;margin-right:5px}
.input{position:absolute;left:20px;right:20px;bottom:16px;height:50px;border:2px solid #D5D9E1;border-radius:14px;display:flex;align-items:center;padding:0 60px 0 16px;font-size:14.5px;color:#9AA1B0}
.input.f{border-color:#D97757;color:#1F2A44}
#it{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.send{position:absolute;right:8px;top:5px;width:36px;height:36px;border-radius:10px;background:#D5D9E1;display:grid;place-items:center}.send.on{background:#D97757}
.badge{position:absolute;padding:8px 14px;border-radius:10px;background:#1F2A44;color:#fff;font-weight:700;font-size:15px}
.cap{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:13px;color:#8A6B55}`;
  const C = window.CFG;
  document.head.insertAdjacentHTML('beforeend', '<meta charset="utf-8"><style>' + css + '</style>');
  document.body.innerHTML = `<div class="win"><div class="bar"><div class="dot" style="background:#D97757"></div><div class="dot" style="background:#E8B04B"></div><div class="dot" style="background:#8FB39A"></div><div class="lbl">${C.tittel || 'Illustrasjon av en samtale'}</div></div>
<div class="body" id="body"></div><div class="input" id="in"><span id="it"></span><div class="send" id="send"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 15V3M3.5 8.5L9 3l5.5 5.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div><div id="extra"></div>`;
  const star = '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 1l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFF6EC"/></svg>';
  const cur = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2l16 12-7 1 4 8-3 1-4-8-5 5z" fill="#1F2A44" stroke="#fff" stroke-width="1.5"/></svg>';
  // tidslinje
  let t0 = 0.3; const R = [];
  for (const r of C.runder) {
    const x = { start: t0 };
    x.klikk = t0 + 1.0;
    x.innStart = x.klikk + 0.4;
    x.innSlutt = r.modus === 'skriv' ? x.innStart + r.bruker.length / 28 : x.innStart + 0.1;
    x.tilSend = x.innSlutt + 0.4;
    x.send = x.tilSend + 0.6;
    x.svarStart = x.send + 1.0;
    x.svarSlutt = x.svarStart + r.svar.length * 0.6;
    t0 = x.svarSlutt + (C.pause || 1.6);
    R.push(x);
  }
  window.DUR = t0 + 1.2;
  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  const lerp = (a, b, k) => a + (b - a) * ease(k);
  const fade = (t, s) => { const k = Math.max(0, Math.min(1, (t - s) / 0.35)); return `opacity:${k};transform:translateY(${8 * (1 - k)}px)`; };
  window.render = function (t) {
    const body = document.getElementById('body'), inp = document.getElementById('in'), it = document.getElementById('it'), send = document.getElementById('send'), ex = document.getElementById('extra');
    let html = '', inputTxt = 'Skriv til Claude …', fokus = false, sendOn = false, cx = 600, cy = 220, trykk = false, badge = '';
    R.forEach((x, i) => {
      const r = C.runder[i];
      if (t < x.start) return;
      if (t >= x.send) {
        html += `<div class="user">${r.bruker}</div>`;
        if (t < x.svarStart) html += `<div class="ai"><div class="av">${star}</div><div class="typing" style="padding-top:10px">${[0, 1, 2].map((j) => `<span style="opacity:${0.35 + 0.65 * Math.abs(Math.sin(t * 3 + j * 0.8))}"></span>`).join('')}</div></div>`;
        else {
          const items = r.svar.map((s, j) => (t >= x.svarStart + j * 0.6 ? `<${C.svarSomListe ? 'li' : 'p'} style="${fade(t, x.svarStart + j * 0.6)}">${s}</${C.svarSomListe ? 'li' : 'p'}>` : '')).join('');
          html += `<div class="ai"><div class="av">${star}</div><div>${C.svarSomListe ? '<ol>' + items + '</ol>' : items}</div></div>`;
        }
      } else {
        // markør
        const fra = i === 0 ? [600, 220] : [700, 300];
        if (t < x.klikk) { cx = lerp(fra[0], 240, (t - x.start) / 1.0); cy = lerp(fra[1], 432, (t - x.start) / 1.0); }
        else if (t < x.tilSend) { cx = 240; cy = 432; }
        else { cx = lerp(240, 722, (t - x.tilSend) / 0.6); cy = 432; }
        trykk = (t > x.klikk - 0.1 && t < x.klikk + 0.15) || (t > x.send - 0.15 && t < x.send);
        if (t >= x.klikk) fokus = true;
        if (t >= x.innStart) {
          const n = r.modus === 'skriv' ? Math.floor((t - x.innStart) * 28) : 1e9;
          inputTxt = r.bruker.replace(/\n/g, ' ').slice(0, n); sendOn = true;
          if (r.modus !== 'skriv' && t < x.innStart + 1.0) badge = `<div class="badge" style="left:270px;top:${372 - ease((t - x.innStart) / 0.3) * 14}px;opacity:${Math.min(1, (x.innStart + 1.0 - t) / 0.3)}">Ctrl + V (Mac: ⌘ + V) &nbsp;·&nbsp; Lim inn</div>`;
        }
      }
    });
    body.innerHTML = html; body.scrollTop = body.scrollHeight;
    it.textContent = inputTxt; inp.className = 'input' + (fokus ? ' f' : ''); send.className = 'send' + (sendOn ? ' on' : '');
    const visMarkor = R.some((x) => t >= x.start && t < x.send + 0.3);
    ex.innerHTML = badge + (visMarkor ? `<div style="position:absolute;left:${cx}px;top:${cy}px;transform:scale(${trykk ? 0.85 : 1})">${cur}</div>` : '') + `<div class="cap">${C.bildetekst || ''}</div>`;
  };
  window.render(0);
})();
