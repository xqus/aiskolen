# Lager SVG-illustrasjonene til Artifacts-leksjonene i Claude-kurset (01–05).
# Kjør: python3 claude-illustrasjoner.py  (skriver til ../innhold/media/claude/NN-slug/)
import os
UT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'innhold', 'media', 'claude')
INK, FJORD, IS, SOL, SOLL, MOSE, LYNG, ROGN, ROGNL, HVIT, PAPIR, GRA = '#1B2733', '#1E4E79', '#DCE7F1', '#F2C14E', '#FCEFD0', '#2F8A5F', '#E3EEE7', '#E36B4B', '#F6DDD3', '#FFFDF8', '#F7F3EC', '#C9D1D9'
F = 'font-family="Inter, Arial, sans-serif"'

def boble(x, y, s=1.0, farge=SOL, munn='smil'):
    m = {'smil': '<path d="M15 23.5q5 4 10 0" fill="none" stroke="%s" stroke-width="2.5" stroke-linecap="round"/>' % INK,
         'aapen': '<ellipse cx="20" cy="24.5" rx="3" ry="2.6" fill="%s"/>' % INK}[munn]
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" '
            f'fill="{farge}" stroke="{INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="{INK}"/><circle cx="25" cy="18" r="2.4" fill="{INK}"/>{m}</g>')

def linjer(x, y, bredder, dy=22, farge=GRA, h=10):
    return ''.join(f'<rect x="{x}" y="{y + i * dy}" width="{w}" height="{h}" rx="{h / 2}" fill="{farge}"/>' for i, w in enumerate(bredder))

def kort(x, y, w, h, fyll=HVIT, strek=INK, sw=4, rx=22):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fyll}" stroke="{strek}" stroke-width="{sw}"/>'

def tekst(x, y, t, size=20, vekt=400, farge=INK, anchor='start'):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{vekt}" fill="{farge}" text-anchor="{anchor}">{t}</text>'

def hake(x, y, r=22):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{MOSE}"/><path d="M{x - 10} {y}l7 7 13-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'

def kryss(x, y, r=22):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{ROGN}"/><path d="M{x - 8} {y - 8}l16 16M{x + 8} {y - 8}l-16 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'

def gnist(x, y, s=1):
    return f'<path transform="translate({x} {y}) scale({s})" d="M0-20C3-6 6-3 20 0 6 3 3 6 0 20-3 6-6 3-20 0-6-3-3-6 0-20z" fill="{SOL}"/>'

def person(x, y, hud, har, kropp, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-38 90v-20a38 38 0 0 1 76 0v20z" fill="{kropp}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
            f'<circle cx="0" cy="0" r="30" fill="{hud}" stroke="{INK}" stroke-width="4"/><path d="M-30-4a30 30 0 0 1 60 0q-14-14-30-12t-30 12z" fill="{har}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
            f'<circle cx="-10" cy="4" r="3" fill="{INK}"/><circle cx="10" cy="4" r="3" fill="{INK}"/><path d="M-8 15q8 6 16 0" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"/></g>')

def hero(tittel, desc, innhold):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-labelledby="t d">\n<title id="t">{tittel}</title><desc id="d">{desc}</desc>\n'
            f'<rect width="1200" height="520" rx="32" fill="{PAPIR}"/>\n<g {F}><circle cx="1060" cy="110" r="150" fill="#E3EDE6" opacity=".9"/><circle cx="140" cy="520" r="170" fill="#EAE3D6" opacity=".7"/>'
            f'{innhold}</g></svg>\n')

def feil(tittel, desc, venstre, hoyre):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 470" role="img" aria-labelledby="t d">\n<title id="t">{tittel}</title><desc id="d">{desc}</desc>\n'
            f'<rect x="0" y="40" width="1200" height="410" rx="32" fill="{PAPIR}"/>\n<g {F}>'
            f'{tekst(310, 100, "Ikke slik", 22, 700, anchor="middle")}{tekst(890, 100, "Men slik", 22, 700, anchor="middle")}'
            f'{kort(90, 125, 440, 300, "#fff", ROGN, 5)}{kort(670, 125, 440, 300, "#fff", MOSE, 5)}'
            f'<g transform="translate(90 125)">{venstre}</g><g transform="translate(670 125)">{hoyre}</g>'
            f'{kryss(530, 125)}{hake(1110, 125)}<path d="M560 285h76M616 265l22 20-22 20" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>\n')

def skriv(slug, navn, svg):
    d = os.path.join(UT, slug); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, navn), 'w').write(svg)

def minidok(x, y, w, h, tittel=None, rot=0, bredder=(0.7, 0.55, 0.62, 0.4), fyll=HVIT):
    t = tekst(x + 22, y + 40, tittel, 17, 700) if tittel else ''
    return (f'<g transform="rotate({rot} {x + w / 2} {y + h / 2})">{kort(x, y, w, h, fyll, INK, 4, 16)}{t}'
            f'{linjer(x + 22, y + (58 if tittel else 28), [int(w * b) for b in bredder], 20)}</g>')

# ---------- 01 Artifacts ----------
s = (kort(150, 90, 720, 360) + f'<path d="M150 150h720" stroke="{INK}" stroke-width="4"/><circle cx="185" cy="120" r="8" fill="{ROGN}"/><circle cx="210" cy="120" r="8" fill="{SOL}"/><circle cx="235" cy="120" r="8" fill="{MOSE}"/>'
     f'<path d="M420 150v300" stroke="{INK}" stroke-width="4"/>'
     f'<rect x="250" y="180" width="150" height="40" rx="14" fill="{IS}"/>{boble(175, 236, 0.9)}{linjer(220, 244, [170, 130, 150])}'
     f'{tekst(450, 200, "Pakkeliste", 24, 800)}{linjer(450, 225, [300, 240, 280, 200, 260, 180], 30, GRA, 12)}'
     f'{minidok(870, 150, 170, 120, "Dokument", 6)}'
     f'<g transform="rotate(-5 960 340)">{kort(880, 290, 190, 120, IS, INK, 4, 16)}<rect x="905" y="315" width="110" height="14" rx="7" fill="{FJORD}"/>{linjer(905, 345, [140, 100], 20, "#fff")}</g>'
     f'{boble(1020, 380, 2.6)}{gnist(110, 110)}{gnist(1110, 70, 0.8)}{gnist(560, 490, 0.7)}')
skriv('01-artifacts', 'hero.svg', hero('Artifacts: når Claude lager noe du kan ta vare på',
      'Et vindu med en samtale til venstre og et åpent dokument med en pakkeliste til høyre. Utenfor vinduet svever et dokument og et lysbilde, og Boble smiler nederst til høyre.', s))

typer = [('Dokument', 'pakkeliste', IS), ('Presentasjon', 'foredrag', SOLL), ('Design', 'plakat', ROGNL), ('Regneark', 'budsjett', LYNG), ('Lite verktøy', 'gloseøving', IS)]
def ikon(i, cx, cy):
    if i == 0: return f'{kort(cx - 36, cy - 44, 72, 88, HVIT, INK, 4, 10)}{linjer(cx - 22, cy - 26, [44, 36, 44, 28], 16)}'
    if i == 1: return f'{kort(cx - 50, cy - 36, 100, 64, HVIT, INK, 4, 10)}<rect x="{cx - 34}" y="{cy - 22}" width="50" height="12" rx="6" fill="{SOL}"/>{linjer(cx - 34, cy + 2, [64, 48], 14, GRA, 8)}<path d="M{cx} {cy + 28}v18M{cx - 16} {cy + 46}h32" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
    if i == 2: return f'{kort(cx - 34, cy - 46, 68, 92, SOL, INK, 4, 8)}<circle cx="{cx}" cy="{cy - 10}" r="16" fill="{ROGN}" stroke="{INK}" stroke-width="4"/>{linjer(cx - 20, cy + 18, [40, 28], 14, "#fff", 8)}'
    if i == 3: return f'{kort(cx - 46, cy - 40, 92, 80, HVIT, INK, 4, 8)}<path d="M{cx - 46} {cy - 14}h92M{cx - 46} {cy + 12}h92M{cx - 14} {cy - 40}v80" stroke="{INK}" stroke-width="3"/><rect x="{cx - 11}" y="{cy + 15}" width="54" height="22" fill="{MOSE}" opacity=".35"/>'
    return f'{kort(cx - 40, cy - 44, 80, 88, HVIT, INK, 4, 14)}<rect x="{cx - 26}" y="{cy - 30}" width="52" height="24" rx="6" fill="{IS}"/><rect x="{cx - 26}" y="{cy + 6}" width="52" height="24" rx="10" fill="{SOL}" stroke="{INK}" stroke-width="3"/>'
s = ''
for i, (navn, eks, f) in enumerate(typer):
    x = 40 + i * 228
    s += kort(x, 30, 208, 280, f, INK, 4, 24) + ikon(i, x + 104, 130) + tekst(x + 104, 232, navn, 21, 800, anchor='middle') + tekst(x + 104, 266, f'f.eks. {eks}', 17, 400, '#4A5764', 'middle')
skriv('01-artifacts', 'typer.svg', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 340" role="img" aria-labelledby="t d">\n<title id="t">Typer artifacts</title><desc id="d">Fem kort i en rad: Dokument (for eksempel pakkeliste), Presentasjon (foredrag), Design (plakat), Regneark (budsjett) og Lite verktøy (gloseøving).</desc>\n<g {F}>{s}</g></svg>\n')

v = (minidok(30, 40, 170, 140, 'v1', -8) + minidok(200, 30, 170, 140, 'v2', 6) + minidok(110, 140, 170, 140, 'v3', -3, fyll='#fff'))
h = (f'{tekst(40, 55, "Pakkeliste", 24, 800)}{linjer(40, 80, [300, 240], 30, GRA, 12)}'
     f'<rect x="32" y="136" width="260" height="38" rx="10" fill="{SOLL}"/>{tekst(44, 163, "Akebrett i stedet for ski", 19, 700)}'
     f'{linjer(40, 196, [280, 200, 250], 30, GRA, 12)}')
skriv('01-artifacts', 'vanlig-feil.svg', feil('Endre i samme dokument', 'Til venstre tre nesten like pakkelister merket v1, v2 og v3, spredt rundt, merket med rødt kryss. Til høyre én pakkeliste der linjen «Akebrett i stedet for ski» er markert i gult, merket med grønn hake.', v, h))

# ---------- 02 Presentasjoner og design ----------
s = (f'<path d="M260 450l60-120M520 450l-60-120M390 330v120" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
     f'{kort(160, 80, 460, 270, HVIT)}<rect x="160" y="80" width="460" height="70" rx="22" fill="{FJORD}"/><rect x="160" y="128" width="460" height="22" fill="{FJORD}"/>'
     f'<path d="M160 150h460" stroke="{INK}" stroke-width="4"/>{tekst(390, 126, "Velkommen til dugnad", 30, 800, "#fff", "middle")}'
     f'{linjer(200, 190, [240, 200, 220], 34, GRA, 14)}<circle cx="530" cy="250" r="50" fill="{MOSE}" stroke="{INK}" stroke-width="4"/><path d="M530 300v-40M510 265q20-30 40 0" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
     f'<g transform="rotate(4 850 260)">{kort(720, 70, 260, 360, SOLL, INK, 4, 10)}{tekst(850, 115, "SOLBAKKEN", 15, 700, FJORD, "middle")}'
     f'{tekst(850, 175, "Loppe-", 46, 800, ROGN, "middle")}{tekst(850, 225, "marked", 46, 800, ROGN, "middle")}'
     f'<rect x="790" y="255" width="120" height="50" rx="6" fill="{SOL}" stroke="{INK}" stroke-width="4"/><path d="M790 255l14-22h92l14 22" fill="{ROGN}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
     f'{tekst(850, 345, "Lørdag 6. juni", 22, 800, INK, "middle")}<rect x="750" y="370" width="200" height="34" rx="8" fill="{MOSE}"/></g>'
     f'{boble(1000, 330, 3)}<path d="M1050 345l-50-30" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>{gnist(100, 130)}{gnist(680, 470, 0.7)}{gnist(1120, 90, 0.8)}')
skriv('02-presentasjoner-og-design', 'hero.svg', hero('Presentasjoner og design', 'Et lysbilde på et stativ med overskriften «Velkommen til dugnad», og ved siden av en gul plakat for loppemarked i Solbakken. Boble står til høyre og peker på plakaten.', s))
def slide(x, y, w, h, tittel, rik):
    out = kort(x, y, w, h, HVIT, INK, 4, 14) + tekst(x + w / 2, y + (40 if rik else h / 2 + 10), tittel, 24 if rik else 30, 800, INK, 'middle')
    if rik:
        out += f'<circle cx="{x + 70}" cy="{y + 110}" r="36" fill="{SOL}" stroke="{INK}" stroke-width="4"/><circle cx="{x + 70}" cy="{y + 110}" r="10" fill="{INK}"/>'
        out += ''.join(f'<circle cx="{x + 135}" cy="{y + 84 + i * 26}" r="5" fill="{FJORD}"/>' for i in range(3)) + linjer(x + 148, y + 79 + 0, [150, 120, 140], 26)
    return out
v = f'<rect x="30" y="30" width="300" height="44" rx="16" fill="{IS}"/>{tekst(46, 59, "Lag en presentasjon om hagen", 16, 600)}{slide(80, 110, 280, 160, "Hagen", False)}'
h = (f'<rect x="30" y="24" width="380" height="74" rx="16" fill="{IS}"/>{tekst(46, 52, "5 lysbilder til hagelaget, 10 min.", 16, 600)}{tekst(46, 80, "Budskap: flere bier. Lite tekst.", 16, 600)}'
     f'{slide(50, 120, 340, 160, "Flere bier i hagen", True)}')
skriv('02-presentasjoner-og-design', 'vanlig-feil.svg', feil('Gi en tydelig bestilling', 'Til venstre meldingen «Lag en presentasjon om hagen» og et kjedelig lysbilde med bare ordet «Hagen», merket med rødt kryss. Til høyre en melding med publikum, lengde og budskap, og et lysbilde med overskriften «Flere bier i hagen», en tegning og tre punkter, merket med grønn hake.', v, h))

# ---------- 03 Regneark og dashbord ----------
def ark(x, y, rader, cw=(150, 110), rh=34, merk=None):
    out = ''
    for i, r in enumerate(rader):
        yy = y + i * rh
        fyll = '#F7F3EC' if i == 0 else '#fff'
        if merk and i == merk[0]: fyll = merk[1]
        out += f'<rect x="{x}" y="{yy}" width="{sum(cw)}" height="{rh}" fill="{fyll}" stroke="#D5D9E1" stroke-width="2"/>'
        out += f'<path d="M{x + cw[0]} {yy}v{rh}" stroke="#D5D9E1" stroke-width="2"/>'
        out += tekst(x + 12, yy + 23, r[0], 16, 700 if i in (0, len(rader) - 1) else 400) + tekst(x + sum(cw) - 12, yy + 23, r[1], 16, 700 if i in (0, len(rader) - 1) else 400, INK, 'end')
    return out + f'<rect x="{x}" y="{y}" width="{sum(cw)}" height="{rh * len(rader)}" fill="none" stroke="{INK}" stroke-width="3" rx="4"/>'
rad = [('Post', 'Kr'), ('Husleie', '14 500'), ('Strøm', '1 800'), ('Mat', '9 000'), ('Transport', '2 400')]
s = (kort(110, 90, 520, 360) + ark(150, 130, rad + [('Forsikring', '1 100'), ('Barnehage', '3 300'), ('Sum', '32 100')], (250, 190), 36, (7, LYNG))
     + kort(680, 150, 300, 250) + ''.join(f'<rect x="{720 + i * 60}" y="{370 - hh}" width="40" height="{hh}" rx="6" fill="{c}" stroke="{INK}" stroke-width="3"/>' for i, (hh, c) in enumerate(zip([150, 40, 100, 60], [FJORD, SOL, MOSE, ROGN])))
     + f'<path d="M710 372h250" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
     + boble(880, 380, 2.4) + kort(1010, 410, 70, 90, HVIT, INK, 4, 10) + f'<rect x="1022" y="422" width="46" height="20" rx="4" fill="{IS}"/>' + ''.join(f'<circle cx="{1028 + (i % 3) * 17}" cy="{458 + (i // 3) * 17}" r="5" fill="{INK}"/>' for i in range(6))
     + gnist(90, 110) + gnist(1120, 90, 0.8))
skriv('03-regneark-og-dashbord', 'hero.svg', hero('Regneark og dashbord', 'Et regneark med husholdningsutgifter og en sum markert i grønt, og et søylediagram ved siden av. Boble står til høyre med en kalkulator.', s))
r6 = rad + [('Forsikring', '1 100')]
v = ark(40, 30, r6 + [('Sum', '28 800')], (220, 150), 30, (6, ROGNL)) + f'<rect x="40" y="235" width="370" height="30" fill="none" stroke="{ROGN}" stroke-width="3" stroke-dasharray="8 6"/>' + tekst(225, 258, '(barnehage mangler)', 15, 600, ROGN, 'middle')
h = (ark(40, 60, r6 + [('Barnehage', '3 300'), ('Sum', '32 100')], (220, 150), 26, (7, LYNG))
     + f'<rect x="150" y="14" width="240" height="34" rx="8" fill="{INK}"/>{tekst(270, 37, "= SUM(B2:B7)", 17, 700, "#fff", "middle")}'
     + f'<path d="M390 31h28v224h-16M410 247l-8 8 8 8" stroke="{FJORD}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
skriv('03-regneark-og-dashbord', 'vanlig-feil.svg', feil('Sjekk summen og formelen', 'Til venstre et regneark der summen 28 800 er markert i rødt fordi raden for barnehage mangler, merket med rødt kryss. Til høyre det samme regnearket med alle radene og summen 32 100, og formelen «= SUM(B2:B7)» vises over summen, merket med grønn hake.', v, h))

# ---------- 04 Små verktøy ----------
s = (f'<path d="M330 300h440l-30 160H360z" fill="{ROGN}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M480 300v-34h140v34" fill="none" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
     f'<rect x="330" y="300" width="440" height="40" fill="{ROGN}" stroke="{INK}" stroke-width="5"/>'
     f'<g transform="rotate(-10 380 190)">{kort(290, 110, 200, 140, IS, INK, 4, 18)}{tekst(390, 165, "katt", 34, 800, INK, "middle")}<rect x="320" y="185" width="140" height="36" rx="10" fill="#fff" stroke="{INK}" stroke-width="3"/>{tekst(390, 210, "cat", 19, 600, INK, "middle")}</g>'
     f'<g transform="rotate(6 590 170)">{kort(530, 70, 120, 170, HVIT, INK, 4, 16)}<rect x="548" y="90" width="84" height="36" rx="6" fill="{LYNG}"/>{tekst(622, 116, "42", 22, 800, INK, "end")}'
     + ''.join(f'<rect x="{548 + (i % 3) * 30}" y="{140 + (i // 3) * 30}" width="22" height="22" rx="5" fill="{SOL if i == 8 else IS}" stroke="{INK}" stroke-width="2"/>' for i in range(9)) + '</g>'
     f'<circle cx="760" cy="190" r="70" fill="#fff" stroke="{INK}" stroke-width="5"/><rect x="745" y="100" width="30" height="20" rx="5" fill="{INK}"/><path d="M760 190v-42M760 190l26 18" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M760 135a55 55 0 0 1 52 38" stroke="{SOL}" stroke-width="10" fill="none" stroke-linecap="round"/>'
     f'{boble(880, 300, 3)}{gnist(140, 120)}{gnist(250, 420, 0.7)}{gnist(1110, 90, 0.8)}')
skriv('04-sma-verktoy', 'hero.svg', hero('Små verktøy du lager selv', 'Boble står ved en rød verktøykasse. Opp av kassa kommer et gloseøvingskort med ordet «katt» og svaret «cat», en kalkulator og en stoppeklokke.', s))
v = (linjer(40, 30, [180, 140, 170, 120, 160, 150, 130, 175, 110, 150], 22, GRA, 10)
     + kort(240, 60, 170, 180, HVIT, INK, 4, 14) + f'<rect x="240" y="60" width="170" height="44" rx="14" fill="{ROGN}"/><rect x="240" y="90" width="170" height="14" fill="{ROGN}"/>'
     + tekst(325, 90, 'Feil!', 20, 800, '#fff', 'middle') + linjer(262, 130, [120, 90, 110], 26))
h = ''
for i in range(3):
    x, hh = 30 + i * 135, 90 + i * 50
    h += kort(x, 250 - hh, 115, hh, IS if i < 2 else LYNG, INK, 4, 12) + f'<circle cx="{x + 57}" cy="{270}" r="17" fill="{FJORD}"/>' + tekst(x + 57, 277, str(i + 1), 18, 800, '#fff', 'middle')
    h += linjer(x + 18, 250 - hh + 22, [70, 55][: 1 + min(i, 1)] + ([62] if i == 2 else []), 22, '#fff' if i < 2 else MOSE)
skriv('04-sma-verktoy', 'vanlig-feil.svg', feil('Bygg på én ting om gangen', 'Til venstre en lang ønskeliste og et verktøy med en rød feilmelding, merket med rødt kryss. Til høyre tre trinn, 1, 2 og 3, der verktøyet blir litt større for hvert trinn, merket med grønn hake.', v, h))

# ---------- 05 Dele ----------
folk = [('#8D5B3E', '#2B1B12', SOL), ('#F1C7A5', '#C2763A', IS), ('#C68B63', '#1B2733', LYNG)]
merker = [('Can view', IS), ('Commenter', SOLL), ('Can edit', LYNG)]
s = minidok(330, 140, 220, 260, 'Plakat', -4) + boble(240, 330, 2.4)
for i, ((hud, har, k), (m, mf)) in enumerate(zip(folk, merker)):
    y = 110 + i * 140
    s += f'<path d="M560 270C680 270 700 {y + 40} 800 {y + 40}" fill="none" stroke="{FJORD}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>'
    s += person(870, y + 10, hud, har, k, 0.9) + f'<rect x="940" y="{y + 10}" width="150" height="40" rx="20" fill="{mf}" stroke="{INK}" stroke-width="3"/>' + tekst(1015, y + 37, m, 17, 700, INK, 'middle')
s += f'<circle cx="640" cy="270" r="30" fill="#fff" stroke="{INK}" stroke-width="4"/><path d="M628 276l-4 4a8 8 0 0 1-11-11l8-8a8 8 0 0 1 11 0M652 264l4-4a8 8 0 0 0-11-11l-8 8a8 8 0 0 0 0 11" stroke="{FJORD}" stroke-width="4" fill="none" stroke-linecap="round"/>'
s += gnist(120, 110) + gnist(700, 480, 0.7)
skriv('05-dele-artifacts', 'hero.svg', hero('Del det du har laget', 'Boble står ved en plakat. Fra plakaten går en lenke til tre personer. Den første kan se (Can view), den andre kan kommentere (Commenter), og den tredje kan redigere (Can edit).', s))
v = ''
for i in range(5):
    hud, har, k = folk[i % 3]
    v += person(55 + i * 82, 120 + (i % 2) * 70, hud, har, k, 0.55)
    if i < 4: v += f'<path d="M{75 + i * 82} {125 + (i % 2) * 70}L{117 + i * 82} {125 + ((i + 1) % 2) * 70}" stroke="{FJORD}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>'
v += tekst(220, 280, '… og videre til hvem som helst', 17, 600, ROGN, 'middle')
h = (person(140, 70, *folk[0], 0.6) + person(300, 70, *folk[1], 0.6)
     + f'<path d="M220 160L150 125M220 160L290 125" stroke="{FJORD}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>'
     + f'<circle cx="220" cy="165" r="18" fill="#fff" stroke="{INK}" stroke-width="3"/>'
     + f'<rect x="90" y="205" width="260" height="58" rx="29" fill="{IS}" stroke="{INK}" stroke-width="3"/><circle cx="123" cy="234" r="20" fill="{FJORD}"/>' + tekst(240, 241, 'Only you', 20, 800, INK, 'middle')
     + tekst(220, 290, 'når delingen ikke trengs lenger', 15, 600, '#4A5764', 'middle'))
skriv('05-dele-artifacts', 'vanlig-feil.svg', feil('En lenke kan sendes videre', 'Til venstre en lenke som går fra person til person i en lang kjede, «og videre til hvem som helst», merket med rødt kryss. Til høyre en lenke som bare går til to personer, og en bryter satt til «Only you» når delingen ikke trengs lenger, merket med grønn hake.', v, h))
print('ferdig')
