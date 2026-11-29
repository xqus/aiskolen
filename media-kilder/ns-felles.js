// Felles byggeklosser for «Kopier og prøv»-animasjonene i workshopen «Nettside med inspirasjon».
// Lastes før artefakt-motor.js. NS.side(o) lager en liten landingsside for Bakeriet i designsystemet fra workshop 24.
window.NS = {
  css: `.lp{border:2px solid #1B2733;border-radius:10px;overflow:hidden;background:#FFF8EC;font-size:11px}
.lp .nav{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:2px solid #1B2733;font-weight:800;color:#1E4E79;font-size:10.5px}
.lp .hero{display:flex;gap:10px;padding:12px 10px;align-items:center}
.lp h3{font-family:Georgia,serif;font-size:21px;line-height:1.05;margin-bottom:6px;color:#1B2733}
.lp .b{display:inline-block;background:#E8873A;color:#1B2733;border:2px solid #1B2733;border-radius:8px;padding:4px 10px;font-weight:800;font-size:10.5px;box-shadow:0 2px 0 #1B2733}
.lp .img{flex:none;width:130px;height:92px;border-radius:10px;border:2px solid #1B2733;background:#D5D9E1;display:grid;place-items:center;color:#7A8591;font-size:10px}
.lp .img.foto{background:radial-gradient(circle at 50% 62%,#F6E3C4 0 34%,#C8553D 35% 41%,#FCEFD0 42%)}
.lp .kk{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:0 10px 10px}
.lp .k{border:2px solid #1B2733;border-radius:8px;background:#fff;padding:5px;font-size:10px}
.lp .k .p{height:34px;border-radius:6px;background:#D5D9E1;margin-bottom:4px}.lp .k .p.foto{background:radial-gradient(circle at 50% 60%,#F6E3C4 0 30%,#E8873A 31% 40%,#FFF 41%)}
.lp .gf{margin:0 10px 10px;padding:6px 8px;border-radius:8px;background:#E3EEE7;font-size:10px}
.funn{font-size:11.5px;margin:3px 0}.funn b{color:#B24A2E}`,
  side(o = {}) {
    const t = o.tittel || 'Kaken til den store dagen';
    const img = o.foto ? '<div class="img foto"></div>' : '<div class="img">Bilde</div>';
    const p = o.foto ? '<div class="p foto"></div>' : '<div class="p"></div>';
    const kaker = (o.kaker || [['Bursdag', '450 kr'], ['Dåp', '590 kr'], ['Konfirmasjon', '690 kr']]).map(([n, pr]) => `<div class="k">${p}<b>${n}</b><br>fra ${pr}</div>`).join('');
    return `<div class="lp" style="${o.stil || ''}"><div class="nav"><span>BAKERIET</span><span style="color:#4A5764;font-weight:400">Kaker · Åpent · Kontakt</span></div>
<div class="hero">${o.bildeVenstre ? img : ''}<div style="flex:1"><h3 class="${o.nyTittel ? 'ny' : ''}">${t}</h3><div style="color:#4A5764;margin-bottom:8px">${o.ingress || 'Bestill innen onsdag, så er kaken klar på lørdag.'}</div><span class="b" style="${o.storKnapp ? 'padding:7px 16px;font-size:12px' : ''}">Bestill kake</span></div>${o.bildeVenstre || o.utenBilde ? '' : img}</div>
${o.utenKaker ? '' : `<div class="kk">${kaker}</div>`}${o.gf ? '<div class="gf"><b>Glutenfritt?</b> Ja, alle kakene kan lages uten gluten.</div>' : ''}</div>`;
  },
};
