// Felles byggeklosser for «Kopier og prøv»-animasjonene i workshopen «Video og animasjon». Lastes før artefakt-motor.js.
window.VA = {
  css: `.scr{border:2px solid #1B2733;border-radius:8px;background:#1E4E79;color:#fff;font-family:Georgia,serif;font-weight:800;display:grid;place-items:center;position:relative;overflow:hidden}
.tl{height:12px;border-radius:6px;border:2px solid #1B2733;background:#EAE3D6;position:relative;margin-top:6px}.tl i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:#1E4E79}
.tl b{position:absolute;top:-4px;width:4px;height:16px;border-radius:2px;background:#E36B4B}
.sb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.sbr{font-size:10px}.sbr .f{height:48px;border:2px solid #1B2733;border-radius:6px;display:grid;place-items:center;font-weight:800;font-size:10px;margin-bottom:2px}
.spor{display:flex;align-items:center;gap:6px;font-size:10.5px;margin-top:5px}.spor .w{flex:1;height:18px;border:2px solid #1B2733;border-radius:6px;background:repeating-linear-gradient(90deg,var(--c) 0 3px,transparent 3px 7px);background-size:auto 60%;background-position:center;background-repeat:repeat-x}
.ord{display:inline-block;margin:2px 3px;font-size:11.5px;line-height:1.1}.ord small{display:block;font-size:8.5px;color:#7A8591}.ord.x{color:#B24A2E;text-decoration:line-through}
.mono{font-family:'Courier New',monospace;font-size:11px;background:#1B2733;color:#E3EEE7;border-radius:8px;padding:8px}`,
  tl: (fylt, merker = []) => `<div class="tl"><i style="width:${fylt}%"></i>${merker.map((m) => `<b style="left:${m}%"></b>`).join('')}</div>`,
};
