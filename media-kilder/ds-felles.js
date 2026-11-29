// Felles byggeklosser for «Kopier og prøv»-animasjonene i workshopen «Ditt eget designsystem».
// Lastes før artefakt-motor.js. Lager små designsystem-ark som HTML-blokker.
window.DS = {
  css: `.sw{display:inline-block;width:46px;height:46px;border-radius:10px;border:2px solid #1B2733;margin-right:6px;vertical-align:top}
.swl{display:inline-block;width:52px;margin-right:6px;font-size:10px;text-align:center;color:#4A5764}
.fnt{display:flex;align-items:baseline;gap:14px;margin:6px 0}.fnt b{font-size:30px}.fnt span{font-size:12px;color:#4A5764}
.btn{display:inline-block;padding:7px 14px;border-radius:10px;border:2px solid #1B2733;font-weight:800;font-size:12px;margin-right:8px}
.tag{display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:800;background:#E3EEE7;color:#2F8A5F}.tag.m{background:#F6DDD3;color:#B24A2E}
.cell{border:2px solid #1B2733;border-radius:10px;padding:8px;font-size:11px;background:#fff}
.lg{height:44px;display:grid;place-items:center}.n{font-size:10px;color:#7A8591;font-weight:800}
.row{display:grid;grid-template-columns:100px 1fr 1fr;gap:8px;padding:6px 0;border-bottom:1px solid #E3E1DA;font-size:12px}.row.h{font-weight:800;color:#4A5764;font-size:11px}`,
  farger: (liste) => '<div>' + liste.map(([c, n]) => `<span class="swl"><span class="sw" style="background:${c}"></span><br>${n}</span>`).join('') + '</div>',
  rad: (a, b, c) => `<div class="row"><b>${a}</b><span>${b}</span><span>${c}</span></div>`,
};
