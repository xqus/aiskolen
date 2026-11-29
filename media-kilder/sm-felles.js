// Felles byggeklosser for «Kopier og prøv»-animasjonene i workshopen «Bilder til sosiale medier».
// SM.post(o) lager et lite innlegg i Bakeriets designsystem. Lastes før artefakt-motor.js.
window.SM = {
  css: `.po{border:2px solid #1B2733;border-radius:8px;overflow:hidden;position:relative;font-family:Georgia,serif;font-weight:800;color:#1B2733;display:flex;flex-direction:column;justify-content:center;padding:6px;line-height:1.05}
.po small{font-family:Inter,sans-serif;font-weight:700;font-size:8px;color:#1E4E79;letter-spacing:.06em}
.po .nr{position:absolute;left:4px;top:3px;font-family:Inter;font-size:9px;color:#7A8591}
.gal{display:grid;gap:6px}.foto{border:2px solid #1B2733;border-radius:8px;height:66px;position:relative}
.foto i{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);width:54px;height:30px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#C8553D 0 30%,#E6C79A 32%);border:2px solid #1B2733}
.foto b{position:absolute;left:4px;top:2px;font-size:9px;color:#1B2733;background:#fff;border-radius:4px;padding:0 3px}`,
  post(o) {
    const bg = o.bg || '#FFF8EC', st = o.stil || '';
    return `<div class="po" style="background:${bg};width:${o.w || 86}px;height:${o.h || 108}px;font-size:${o.fs || 13}px;${st}">${o.nr ? `<span class="nr">${o.nr}</span>` : ''}${o.html}</div>`;
  },
};
