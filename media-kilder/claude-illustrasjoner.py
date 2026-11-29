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

# ================= Nivå 2: Smartere samtaler =================
def mappe(x, y, w, h, navn, farge=SOL):
    return (f'<path d="M{x} {y + 30}v-12a12 12 0 0 1 12-12h{w * 0.3}l18 22h{w * 0.7 - 30}a12 12 0 0 1 12 12v{h - 40}a12 12 0 0 1-12 12H{x + 12}a12 12 0 0 1-12-12z" fill="{farge}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
            + (tekst(x + w / 2, y + h * 0.62, navn, 24, 800, INK, 'middle') if navn else ''))
def boblemelding(x, y, w, t, fyll=IS, size=16):
    return f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="14" fill="{fyll}"/>' + tekst(x + 14, y + 26, t, size, 600)

# ---------- 06 Prosjekter ----------
s = (minidok(330, 70, 190, 200, 'Budsjett', -10, (0.6, 0.45, 0.55, 0.4)) + minidok(520, 60, 190, 200, 'Tegning', 8, (0.5, 0.6))
     + f'<g transform="rotate(-2 780 160)">{kort(700, 90, 210, 150, IS, INK, 4, 16)}{boble(716, 104, 0.8)}{linjer(760, 112, [120, 90])}<rect x="760" y="160" width="130" height="30" rx="10" fill="#fff"/></g>'
     + mappe(280, 220, 640, 250, 'Oppussing av bad') + boble(860, 160, 2.2) + gnist(140, 120) + gnist(1100, 380, 0.8) + gnist(220, 430, 0.6))
skriv('06-prosjekter', 'hero.svg', hero('Prosjekter i Claude', 'En gul mappe merket «Oppussing av bad». Ut av mappa stikker et budsjett, en tegning og en samtale, og Boble sitter på kanten av mappa.', s))
v = (kort(70, 18, 300, 240, '#fff', INK, 3, 14) + ''.join((boblemelding(160, 28 + i * 44, 196, '', IS) if i % 2 == 0 else linjer(90, 42 + i * 44, [230, 180], 14, GRA, 8)) for i in range(5))
     + f'<path d="M110 240h220" stroke="{GRA}" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round"/>' + tekst(220, 285, '… og 300 meldinger til', 17, 600, ROGN, 'middle'))
h = (mappe(40, 120, 360, 160, '', SOL) + minidok(70, 30, 110, 120, None, -6, (0.6, 0.5, 0.6)) + tekst(125, 175, 'Filer', 17, 800, INK, 'middle')
     + kort(195, 40, 110, 100, '#fff', INK, 3, 12) + linjer(210, 62, [80, 60, 75], 18, FJORD, 8) + tekst(250, 175, 'Instruks', 17, 800, INK, 'middle')
     + ''.join(boblemelding(80 + i * 105, 200, 95, '', '#fff') for i in range(3)) + tekst(220, 270, 'Korte samtaler', 17, 800, INK, 'middle'))
skriv('06-prosjekter', 'vanlig-feil.svg', feil('Bruk et prosjekt i stedet for én lang samtale', 'Til venstre en samtale som er så lang at den går ut av skjermen, «og 300 meldinger til», merket med rødt kryss. Til høyre en mappe med filer, instruksjoner og flere korte samtaler, merket med grønn hake.', v, h))

# ---------- 07 Minne ----------
def lapp(x, y, t, fyll=SOLL, rot=0, strek=False):
    out = f'<g transform="rotate({rot} {x + 130} {y + 25})">{kort(x, y, 260, 50, fyll, INK, 3, 10)}{tekst(x + 18, y + 32, t, 18, 600)}'
    if strek: out += f'<path d="M{x + 10} {y + 25}h240" stroke="{ROGN}" stroke-width="5" stroke-linecap="round"/>'
    return out + '</g>'
s = (kort(300, 70, 360, 400, HVIT, INK, 4, 20) + f'<path d="M300 130h360" stroke="{INK}" stroke-width="4"/>' + tekst(480, 110, 'Dette husker Claude', 22, 800, INK, 'middle')
     + ''.join(f'<circle cx="{340 + i * 45}" cy="70" r="10" fill="{PAPIR}" stroke="{INK}" stroke-width="4"/>' for i in range(7))
     + lapp(350, 160, 'Har to barn', SOLL, -2) + lapp(350, 230, 'Vegetarianer', LYNG, 1, True) + lapp(350, 300, 'Liker korte svar', IS, -1) + lapp(350, 370, 'Skriver nynorsk', SOLL, 2)
     + boble(720, 250, 3.4, IS) + gnist(180, 120) + gnist(1080, 400, 0.8) + gnist(250, 420, 0.6))
skriv('07-minne', 'hero.svg', hero('Minne i Claude', 'En notatblokk med overskriften «Dette husker Claude» og fire lapper: «Har to barn», «Vegetarianer» (krysset ut), «Liker korte svar» og «Skriver nynorsk». Boble står ved siden av og tenker.', s))
v = lapp(60, 30, 'Kollega Per er sykmeldt', ROGNL) + lapp(80, 100, 'Krangel med svigermor', ROGNL, 2) + lapp(60, 170, 'Liker korte svar', IS, -1) + lapp(90, 240, 'Gjeld på kredittkort', ROGNL, 1)
h = lapp(90, 50, 'Liker korte svar', IS) + lapp(90, 120, 'Bor i Bergen', LYNG) + lapp(90, 190, 'Har to barn', SOLL) + tekst(220, 280, 'Rydd i Settings → Your Claude', 16, 600, '#4A5764', 'middle')
skriv('07-minne', 'vanlig-feil.svg', feil('Se over og rydd i minnet', 'Til venstre en minneliste med ting brukeren ikke vil at Claude skal huske, som «Kollega Per er sykmeldt» og «Krangel med svigermor», merket med rødt kryss. Til høyre en kort og ryddig liste med «Liker korte svar», «Bor i Bergen» og «Har to barn», merket med grønn hake.', v, h))

# ---------- 08 Filer og bilder ----------
s = (kort(150, 100, 300, 360, '#fff', INK, 5, 20) + f'<path d="M150 230h300" stroke="{INK}" stroke-width="5"/><rect x="170" y="120" width="260" height="96" fill="{IS}"/><rect x="170" y="244" width="260" height="200" fill="{IS}"/>'
     + f'<ellipse cx="220" cy="190" rx="22" ry="28" fill="#fff" stroke="{INK}" stroke-width="4"/><ellipse cx="262" cy="190" rx="22" ry="28" fill="#fff" stroke="{INK}" stroke-width="4"/>'
     + f'<path d="M300 300q20-40 50 0q-25 50-50 0z" fill="{ROGN}" stroke="{INK}" stroke-width="4"/><path d="M325 285v-14" stroke="{MOSE}" stroke-width="5" stroke-linecap="round"/>'
     + f'<path d="M200 380l70-30 50 30z" fill="{SOL}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="240" cy="370" r="5" fill="{SOLL}"/>'
     + f'<g transform="rotate(12 470 300)">{kort(400, 160, 150, 270, INK, INK, 4, 24)}<rect x="412" y="185" width="126" height="210" rx="10" fill="{IS}"/><circle cx="475" cy="290" r="40" fill="none" stroke="#fff" stroke-width="5"/><circle cx="475" cy="412" r="9" fill="#fff"/></g>'
     + minidok(640, 90, 170, 210, 'PDF', -6) + f'<g transform="rotate(5 820 380)">{kort(700, 320, 230, 140, HVIT, INK, 4, 14)}<rect x="720" y="345" width="190" height="34" rx="6" fill="{ROGNL}"/>{tekst(732, 368, "Feilkode 0x80", 16, 700, ROGN)}{linjer(722, 400, [150, 110], 20)}</g>'
     + boble(930, 150, 2.6) + gnist(100, 110) + gnist(1100, 420, 0.8))
skriv('08-filer-og-bilder', 'hero.svg', hero('Filer og bilder', 'En mobil som tar bilde av et åpent kjøleskap med egg, paprika og ost. Ved siden av ligger en PDF og et skjermbilde med en feilkode, og Boble kikker på dem.', s))
def kvittering(x, y, rot, uskarp=False):
    f = ' filter="url(#blur)"' if uskarp else ''
    rader = [('Melk', '24,90'), ('Brød', '39,00'), ('Egg', '54,50')]
    out = f'<g transform="rotate({rot} {x + 100} {y + 130})"{f}>{kort(x, y, 200, 260, "#fff", INK, 3, 6)}{tekst(x + 100, y + 36, "KVITTERING", 16, 800, INK, "middle")}'
    out += ''.join(tekst(x + 20, y + 76 + i * 34, a, 16) + tekst(x + 180, y + 76 + i * 34, b, 16, 400, INK, 'end') for i, (a, b) in enumerate(rader))
    out += f'<path d="M{x + 20} {y + 186}h160" stroke="{INK}" stroke-width="2"/>' + tekst(x + 20, y + 214, 'Sum', 17, 800) + tekst(x + 180, y + 214, '118,40', 17, 800, INK, 'end') + '</g>'
    return out
v = f'<defs><filter id="blur"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect x="20" y="20" width="400" height="260" rx="14" fill="#3A4652" opacity=".55"/>' + kvittering(120, 25, -18, True)
h = kvittering(120, 20, 0)
skriv('08-filer-og-bilder', 'vanlig-feil.svg', feil('Ta skarpe bilder rett ovenfra', 'Til venstre et skjevt og uskarpt bilde av en kvittering i dårlig lys, merket med rødt kryss. Til høyre et rett og skarpt bilde av den samme kvitteringen, tatt rett ovenfra, merket med grønn hake.', v, h))

# ---------- 09 Nettsøk ----------
def nr(x, y, n): return f'<circle cx="{x}" cy="{y}" r="14" fill="{FJORD}"/>' + tekst(x, y + 5, str(n), 14, 800, '#fff', 'middle')
s = (kort(140, 80, 560, 370) + f'<path d="M140 140h560" stroke="{INK}" stroke-width="4"/><rect x="230" y="98" width="380" height="26" rx="13" fill="{IS}"/>'
     + boble(170, 170, 1.1) + linjer(230, 180, [380, 300], 26, GRA, 12) + nr(560, 237, 1) + linjer(230, 260, [340, 260], 26, GRA, 12) + nr(520, 291, 2) + linjer(230, 330, [360, 200], 26, GRA, 12) + nr(460, 361, 3)
     + ''.join(f'<path d="M{574 if i == 0 else (534 if i == 1 else 474)} {237 + i * 62}C700 {237 + i * 62} 720 {130 + i * 120} 790 {130 + i * 120}" fill="none" stroke="{FJORD}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>'
               + kort(790, 95 + i * 120, 190, 80, HVIT, INK, 4, 14) + nr(818, 135 + i * 120, i + 1) + linjer(844, 118 + i * 120, [110, 80], 22, GRA, 10) for i in range(3))
     + f'<circle cx="1050" cy="400" r="48" fill="#fff" stroke="{FJORD}" stroke-width="12"/><path d="M1084 434l40 40" stroke="{FJORD}" stroke-width="14" stroke-linecap="round"/>' + boble(1000, 210, 2.0) + gnist(100, 110) + gnist(740, 480, 0.7))
skriv('09-nettsok', 'hero.svg', hero('Nettsøk i Claude', 'Et nettleservindu med et svar fra Claude. Tre nummererte kilder i svaret har lenker til tre nettsider. Boble står ved siden av, og et forstørrelsesglass ligger nede i hjørnet.', s))
v = boble(40, 40, 1.1) + linjer(100, 50, [280, 220], 26) + f'<rect x="96" y="110" width="200" height="40" rx="8" fill="{SOLL}"/>' + tekst(110, 138, 'Åpent til kl. 20', 20, 800) + linjer(100, 175, [260, 180, 230], 26) + tekst(220, 290, 'Ingen kilder å sjekke', 16, 600, ROGN, 'middle')
h = (boble(30, 30, 1.0) + f'<rect x="86" y="34" width="190" height="36" rx="8" fill="{SOLL}"/>' + tekst(98, 60, 'Åpent til kl. 18', 19, 800) + nr(296, 52, 1)
     + f'<path d="M296 66v40" stroke="{FJORD}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>'
     + kort(150, 110, 270, 170, HVIT, INK, 3, 12) + f'<path d="M150 140h270" stroke="{INK}" stroke-width="3"/><rect x="170" y="120" width="140" height="12" rx="6" fill="{IS}"/>'
     + tekst(170, 180, 'Åpningstider', 17, 800) + tekst(170, 214, 'Lørdag: 10–18', 17, 600) + linjer(170, 236, [180, 120], 20, GRA, 8)
     + f'<path d="M290 92l16 12-7 1 4 8-3 1-4-8-5 5z" transform="translate(-60 -50) scale(1.4)" fill="{INK}" stroke="#fff" stroke-width="1.5"/>')
skriv('09-nettsok', 'vanlig-feil.svg', feil('Klikk på kilden', 'Til venstre et svar med «Åpent til kl. 20» i fet skrift og ingen kilder, merket med rødt kryss. Til høyre et svar med kilde nummer 1, og nettsiden som åpner seg viser «Lørdag: 10–18», merket med grønn hake.', v, h))

# ---------- 10 Research ----------
s = (''.join(f'<g transform="rotate({r} {x + 70} {y + 50})">{kort(x, y, 140, 100, HVIT, INK, 4, 12)}{linjer(x + 16, y + 24, [100, 80, 90], 20, GRA, 8)}</g>' for x, y, r in [(120, 330, -8), (250, 360, 6), (380, 340, -4), (180, 250, 10), (320, 260, -10), (450, 270, 5)])
     + boble(340, 160, 2.6) + f'<rect x="372" y="150" width="40" height="18" rx="6" fill="{INK}"/><circle cx="392" cy="159" r="7" fill="{SOL}"/><path d="M392 168l-40 90M392 168l40 90" stroke="{SOL}" stroke-width="3" opacity=".7"/>'
     + kort(700, 70, 320, 400, HVIT, INK, 4, 18) + tekst(730, 120, 'Rapport', 28, 800) + tekst(730, 165, 'Fordeler', 17, 800, FJORD) + linjer(730, 178, [240, 200], 22, GRA, 10)
     + tekst(730, 250, 'Ulemper', 17, 800, FJORD) + linjer(730, 263, [220, 180], 22, GRA, 10) + tekst(730, 335, 'Kilder', 17, 800, FJORD)
     + ''.join(nr(745 + i * 40, 368, i + 1) for i in range(5)) + gnist(130, 110) + gnist(1100, 120, 0.8) + gnist(620, 470, 0.6))
skriv('10-research', 'hero.svg', hero('Research i Claude', 'Boble med hodelykt over en haug med nettsider. Ved siden av ligger en ferdig rapport med overskriftene Fordeler, Ulemper og Kilder, og fem nummererte kilder.', s))
v = (boblemelding(40, 30, 220, 'Når stenger Rema?', IS, 17) + f'<path d="M330 40h50l-50 70h50z" fill="{SOLL}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
     + kort(60, 110, 300, 190, HVIT, INK, 3, 12) + tekst(80, 145, 'Rapport, 12 sider', 18, 800) + linjer(80, 165, [250, 220, 240, 200, 230], 22, GRA, 9))
h = boblemelding(40, 40, 220, 'Når stenger Rema?', IS, 17) + boble(40, 120, 1.1) + f'<rect x="100" y="124" width="200" height="40" rx="8" fill="{SOLL}"/>' + tekst(114, 151, 'I dag kl. 23', 19, 800) + nr(320, 144, 1) + tekst(220, 250, 'Vanlig nettsøk holder', 17, 700, MOSE, 'middle')
skriv('10-research', 'vanlig-feil.svg', feil('Spar Research til store spørsmål', 'Til venstre det enkle spørsmålet «Når stenger Rema?» med et timeglass og en rapport på tolv sider, merket med rødt kryss. Til høyre det samme spørsmålet med vanlig nettsøk og et kort svar med én kilde, merket med grønn hake.', v, h))
print('nivå 2 ferdig')

# ================= Nivå 3: Koble Claude til mer =================
def konvolutt(cx, cy, s=1):
    return f'<g transform="translate({cx} {cy}) scale({s})">{kort(-60, -40, 120, 80, "#fff", INK, 4, 10)}<path d="M-56-34L0 8l56-42" fill="none" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/></g>'
def kalender(cx, cy, s=1):
    return (f'<g transform="translate({cx} {cy}) scale({s})">{kort(-55, -50, 110, 100, "#fff", INK, 4, 10)}<path d="M-55-22h110" stroke="{INK}" stroke-width="4"/><rect x="-53" y="-48" width="106" height="24" rx="8" fill="{ROGN}"/>'
            + ''.join(f'<rect x="{-40 + (i % 4) * 22}" y="{-10 + (i // 4) * 20}" width="14" height="12" rx="3" fill="{SOL if i == 5 else IS}"/>' for i in range(8)) + f'<path d="M-30-60v20M30-60v20" stroke="{INK}" stroke-width="5" stroke-linecap="round"/></g>')
def driv(cx, cy, s=1):
    return f'<g transform="translate({cx} {cy}) scale({s})"><path d="M-60-30v-10a8 8 0 0 1 8-8h34l10 12h60a8 8 0 0 1 8 8v58a8 8 0 0 1-8 8h-104a8 8 0 0 1-8-8z" fill="{SOL}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/></g>'
def laas(x, y):
    return f'<rect x="{x - 12}" y="{y - 4}" width="24" height="20" rx="4" fill="{MOSE}" stroke="{INK}" stroke-width="3"/><path d="M{x - 7} {y - 4}v-6a7 7 0 0 1 14 0v6" fill="none" stroke="{INK}" stroke-width="3"/>'

# ---------- 11 Koblinger ----------
s = ''
for (tx, ty, f), (lx, ly) in zip([(220, 130, konvolutt), (230, 380, kalender), (960, 260, driv)], [(380, 180), (390, 350), (800, 270)]):
    s += f'<path d="M600 270C{(600 + tx) / 2} 270 {(600 + tx) / 2} {ty} {tx} {ty}" fill="none" stroke="{FJORD}" stroke-width="6" stroke-linecap="round"/>' + f(tx, ty, 1.1) + laas(lx, ly)
s += boble(520, 190, 4) + tekst(220, 205, 'Gmail', 18, 800, INK, 'middle') + tekst(230, 465, 'Kalender', 18, 800, INK, 'middle') + tekst(960, 340, 'Drive', 18, 800, INK, 'middle') + gnist(1100, 100, 0.8) + gnist(700, 470, 0.6)
skriv('11-koblinger', 'hero.svg', hero('Koblinger i Claude', 'Boble i midten med kabler ut til tre apper: Gmail (en konvolutt), Kalender og Drive (en mappe). På hver kabel sitter en liten grønn lås.', s))
v = boble(40, 120, 1.5) + ''.join(konvolutt(200 + i * 70, 90 + i * 60, 0.6) + f'<path d="M{110 + i * 70} {150 + i * 30}l{40} {-20 + i * 20}" stroke="{ROGN}" stroke-width="4" stroke-linecap="round"/>' for i in range(3)) + tekst(220, 290, 'Sendt, sendt, sendt …', 17, 700, ROGN, 'middle')
h = (kort(60, 25, 320, 180, '#fff', INK, 3, 12) + tekst(80, 58, 'Utkast til e-post', 17, 800) + linjer(80, 78, [260, 220, 240, 160], 22)
     + f'<rect x="80" y="225" width="120" height="44" rx="12" fill="{FJORD}" stroke="{INK}" stroke-width="3"/>' + tekst(140, 254, 'Tillat', 18, 800, '#fff', 'middle')
     + f'<rect x="220" y="225" width="120" height="44" rx="12" fill="#fff" stroke="{INK}" stroke-width="3"/>' + tekst(280, 254, 'Avvis', 18, 800, INK, 'middle')
     + f'<circle cx="390" cy="120" r="30" fill="#fff" stroke="{FJORD}" stroke-width="7"/><path d="M411 141l20 20" stroke="{FJORD}" stroke-width="9" stroke-linecap="round"/>')
skriv('11-koblinger', 'vanlig-feil.svg', feil('Se over før Claude sender', 'Til venstre Claude som sender tre e-poster på rad uten at noen ser over, «Sendt, sendt, sendt», merket med rødt kryss. Til høyre et utkast til e-post med knappene «Tillat» og «Avvis» og en lupe som leser gjennom, merket med grønn hake.', v, h))

# ---------- 12 Skills ----------
kortene = [('Word', IS), ('Excel', LYNG), ('PowerPoint', ROGNL), ('PDF', SOLL), ('Middagsplan', SOL)]
s = f'<rect x="120" y="190" width="620" height="16" rx="6" fill="{INK}"/><rect x="120" y="380" width="620" height="16" rx="6" fill="{INK}"/>'
for i, (t, f) in enumerate(kortene):
    x, y = (150 + i * 190, 70) if i < 3 else (150 + (i - 3) * 260, 260)
    w = 170 if i < 3 else 230
    s += f'<g transform="rotate({(-1) ** i * 3} {x + w / 2} {y + 60})">{kort(x, y, w, 120, f, INK, 4, 14)}{tekst(x + w / 2, y + 45, t, 22, 800, INK, "middle")}{linjer(x + 22, y + 66, [w - 60, w - 90], 20, "#fff", 9)}</g>'
s += (boble(850, 240, 3.4) + f'<g transform="translate(-42 28)"><path d="M895 238c-20-40 10-70 40-55 10-30 60-30 70 0 30-15 60 15 40 55z" fill="#fff" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/></g>'
      + gnist(1110, 110, 0.8) + gnist(90, 440, 0.6))
skriv('12-skills', 'hero.svg', hero('Skills i Claude', 'Boble med kokkelue ved siden av en hylle med oppskriftskort merket Word, Excel, PowerPoint, PDF og Middagsplan.', s))
v = (kort(60, 30, 320, 120, '#fff', INK, 3, 12) + f'<rect x="60" y="30" width="320" height="36" rx="12" fill="{ROGNL}"/>' + tekst(80, 55, 'gratis-skills.example', 15, 700, ROGN)
     + tekst(80, 100, '100 smarte skills!', 20, 800) + linjer(80, 115, [200], 20)
     + f'<path d="M160 180h60l12 14h50v80h-122z" fill="{SOLL}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>' + tekst(220, 245, 'ZIP', 20, 800, INK, 'middle')
     + f'<path d="M330 170l40 70h-80z" fill="{SOL}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>' + tekst(330, 230, '!', 30, 800, INK, 'middle'))
h = (kort(60, 30, 280, 250, '#fff', INK, 3, 12) + tekst(80, 64, 'SKILL.md', 18, 800) + tekst(80, 100, 'name: middagsplan', 15, 600, FJORD)
     + linjer(80, 120, [220, 180, 200, 150, 190], 24)
     + f'<circle cx="330" cy="190" r="44" fill="#fff" fill-opacity=".6" stroke="{FJORD}" stroke-width="9"/><path d="M362 222l34 34" stroke="{FJORD}" stroke-width="12" stroke-linecap="round"/>')
skriv('12-skills', 'vanlig-feil.svg', feil('Bruk skills du stoler på', 'Til venstre en ZIP-fil fra en ukjent nettside som lover «100 smarte skills», med et varseltrekant, merket med rødt kryss. Til høyre en SKILL.md brukeren har laget selv, med en lupe som leser teksten, merket med grønn hake.', v, h))
print('nivå 3 ferdig')

# ================= Nivå 4: For nysgjerrige =================
def sjekkpunkt(x, y, t, ferdig):
    m = hake(x + 14, y + 14, 14) if ferdig else f'<circle cx="{x + 14}" cy="{y + 14}" r="12" fill="#fff" stroke="{INK}" stroke-width="3"/>'
    return m + tekst(x + 40, y + 21, t, 19, 600, INK if ferdig else '#4A5764')

# ---------- 13 Cowork ----------
s = (f'<rect x="90" y="400" width="760" height="22" rx="8" fill="{INK}"/><path d="M150 422v70M790 422v70" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
     + kort(130, 90, 360, 290, HVIT, INK, 4, 18) + tekst(160, 135, 'Plan', 24, 800)
     + sjekkpunkt(160, 160, 'Finn kvitteringene', True) + sjekkpunkt(160, 210, 'Les beløpene', True) + sjekkpunkt(160, 260, 'Lag regnearket', True) + sjekkpunkt(160, 310, 'Sorter bildene', False)
     + minidok(540, 170, 170, 220, 'Rapport', -5) + mappe(720, 290, 170, 110, '', SOL) + ''.join(f'<rect x="{745 + i * 40}" y="{270 - i * 6}" width="34" height="34" rx="5" fill="{[IS, LYNG, ROGNL][i]}" stroke="{INK}" stroke-width="3"/>' for i in range(3))
     + boble(930, 230, 2.8) + gnist(90, 100) + gnist(1100, 100, 0.8))
skriv('13-cowork', 'hero.svg', hero('Cowork i Claude', 'Boble ved et skrivebord med en plan der tre av fire punkter er krysset av. På bordet ligger en ferdig rapport og en mappe med sorterte bilder.', s))
v = (kort(40, 30, 360, 250, '#fff', INK, 3, 14) + tekst(60, 62, 'Hele harddisken', 18, 800)
     + ''.join(mappe(60 + (i % 3) * 110, 85 + (i // 3) * 95, 95, 70, '', [SOL, ROGNL, IS][i % 3]) + tekst(108 + (i % 3) * 110, 135 + (i // 3) * 95, t, 14, 700, INK, 'middle') for i, t in enumerate(['Økonomi', 'Helse', 'Bilder', 'Jobb', 'Skatt', 'Diverse'])))
h = mappe(110, 70, 220, 150, '', SOL) + tekst(220, 165, 'Til Claude', 22, 800, INK, 'middle') + minidok(150, 20, 70, 80, None, -8, (0.6, 0.5)) + minidok(230, 20, 70, 80, None, 6, (0.6, 0.5)) + tekst(220, 270, 'Bare det oppgaven trenger', 16, 600, '#4A5764', 'middle')
skriv('13-cowork', 'vanlig-feil.svg', feil('Gi Claude en egen arbeidsmappe', 'Til venstre hele harddisken med mappene Økonomi, Helse, Bilder, Jobb, Skatt og Diverse, alle tilgjengelige for Claude, merket med rødt kryss. Til høyre én mappe som heter «Til Claude» med bare to filer, merket med grønn hake.', v, h))

# ---------- 14 Planlagte oppgaver ----------
s = (f'<circle cx="420" cy="270" r="190" fill="#fff" stroke="{INK}" stroke-width="6"/>' + ''.join(f'<path d="M{420 + 160 * __import__("math").sin(i * 0.5236):.1f} {270 - 160 * __import__("math").cos(i * 0.5236):.1f}L{420 + 175 * __import__("math").sin(i * 0.5236):.1f} {270 - 175 * __import__("math").cos(i * 0.5236):.1f}" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>' for i in range(12))
     + f'<path d="M420 270V150M420 270l80 50" stroke="{FJORD}" stroke-width="10" stroke-linecap="round"/>' + boble(370, 230, 2.5)
     + ''.join(f'<g transform="rotate({r} {x + 140} {y + 30})">{kort(x, y, 290, 64, f, INK, 4, 14)}{tekst(x + 18, y + 40, t, 18, 700)}</g>' for x, y, f, t, r in [(680, 90, SOLL, 'Mandag 07.00: ukeplan', -3), (720, 210, IS, 'Hver dag: kalender', 2), (690, 330, LYNG, 'Fredag: handleliste', -2)])
     + gnist(130, 110) + gnist(1110, 450, 0.8))
skriv('14-planlagte-oppgaver', 'hero.svg', hero('Planlagte oppgaver i Claude', 'En stor klokke med Boble i midten. Ved siden av ligger tre kort: «Mandag 07.00: ukeplan», «Hver dag: kalender» og «Fredag: handleliste».', s))
v = (''.join(f'{kort(40, 25 + i * 42, 280, 34, "#fff", INK, 2, 8)}{tekst(52, 48 + i * 42, t, 14, 600)}' for i, t in enumerate(['Nyheter om elbil (fra mars)', 'E-post fra gammel jobb', 'Daglig værmelding', 'Ukeplan', 'Tilbud på tursko', 'Strømpris hver time']))
     + kort(340, 90, 70, 120, '#fff', INK, 4, 10) + f'<rect x="360" y="78" width="30" height="14" rx="4" fill="{INK}"/><rect x="350" y="185" width="50" height="16" rx="4" fill="{ROGN}"/>')
h = (kort(60, 40, 300, 50, '#fff', INK, 3, 10) + tekst(76, 72, 'Ukeplan', 17, 700) + f'<rect x="250" y="52" width="96" height="26" rx="13" fill="{LYNG}"/>' + tekst(298, 70, 'Aktiv', 14, 700, MOSE, 'middle')
     + kort(60, 105, 300, 50, '#fff', INK, 3, 10) + tekst(76, 137, 'Tilbud på tursko', 17, 700) + f'<rect x="250" y="117" width="96" height="26" rx="13" fill="{SOLL}"/>' + tekst(298, 135, 'Pause', 14, 700, INK, 'middle')
     + kalender(220, 215, 0.6) + tekst(220, 275, 'Rydd 1. hver måned', 15, 600, '#4A5764', 'middle'))
skriv('14-planlagte-oppgaver', 'vanlig-feil.svg', feil('Rydd i planlagte oppgaver', 'Til venstre en lang liste med gamle planlagte oppgaver, som «E-post fra gammel jobb», og et nesten tomt batteri for bruksgrensen, merket med rødt kryss. Til høyre to oppgaver, én aktiv og én på pause, og en kalender med påminnelsen «Rydd 1. hver måned», merket med grønn hake.', v, h))

# ---------- 15 Claude Code ----------
s = (mappe(130, 160, 360, 260, 'hytta') + kort(560, 80, 400, 360, HVIT, INK, 4, 18) + f'<path d="M560 130h400" stroke="{INK}" stroke-width="4"/>'
     + ''.join(f'<circle cx="{590 + i * 24}" cy="105" r="7" fill="{c}"/>' for i, c in enumerate([ROGN, SOL, MOSE]))
     + f'<rect x="580" y="148" width="360" height="110" rx="10" fill="{MOSE}"/><path d="M700 240l50-50 50 50z" fill="{ROGN}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><rect x="715" y="240" width="70" height="2" fill="{INK}"/><rect x="712" y="238" width="76" height="18" fill="{SOLL}" stroke="{INK}" stroke-width="3"/>'
     + tekst(600, 182, 'Hytta på Fjellstølen', 20, 800, '#fff') + linjer(590, 285, [240, 200, 260, 180], 30, GRA, 12)
     + f'<path d="M490 280C520 280 530 260 560 260" stroke="{FJORD}" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/>'
     + boble(980, 290, 2.6) + tekst(220, 120, '&lt;/&gt;', 48, 800, FJORD, 'middle') + gnist(100, 120) + gnist(1110, 110, 0.8))
skriv('15-claude-code', 'hero.svg', hero('Claude Code', 'En gul mappe som heter «hytta» og et vindu med en enkel nettside med overskriften «Hytta på Fjellstølen» og en tegning av en hytte. Boble står ved siden av.', s))
v = (mappe(40, 40, 170, 110, '', SOL) + tekst(125, 120, 'Skatt 2025', 16, 800, INK, 'middle') + mappe(230, 40, 170, 110, '', ROGNL) + tekst(315, 120, 'Bryllupsbilder', 16, 800, INK, 'middle')
     + f'<rect x="60" y="190" width="320" height="52" rx="12" fill="{ROGN}" stroke="{INK}" stroke-width="3"/>' + tekst(220, 223, 'Yes, and don&#39;t ask again', 18, 800, '#fff', 'middle')
     + f'<path d="M0 0l16 12-7 1 4 8-3 1-4-8-5 5z" transform="translate(300 225) scale(1.4)" fill="{INK}" stroke="#fff" stroke-width="1.5"/>')
h = (mappe(40, 40, 140, 100, '', SOL) + tekst(110, 108, 'hytta', 18, 800, INK, 'middle') + tekst(110, 165, '(tom mappe)', 14, 600, '#4A5764', 'middle')
     + kort(200, 30, 210, 170, '#fff', INK, 3, 10) + tekst(214, 58, 'Lage index.html?', 15, 800) + f'<rect x="214" y="70" width="182" height="60" rx="6" fill="{LYNG}"/>' + linjer(224, 84, [150, 120], 22, MOSE, 8)
     + f'<rect x="214" y="146" width="70" height="36" rx="9" fill="{FJORD}"/>' + tekst(249, 170, 'Yes', 16, 800, '#fff', 'middle') + f'<rect x="294" y="146" width="70" height="36" rx="9" fill="#fff" stroke="{INK}" stroke-width="2"/>' + tekst(329, 170, 'No', 16, 800, INK, 'middle')
     + tekst(220, 260, 'Les endringen først', 17, 700, MOSE, 'middle'))
skriv('15-claude-code', 'vanlig-feil.svg', feil('Les endringene, og bruk en tom mappe', 'Til venstre mappene «Skatt 2025» og «Bryllupsbilder», og en hånd som trykker «Yes, and don&#39;t ask again», merket med rødt kryss. Til høyre en tom mappe som heter «hytta» og en endring til index.html som vises før den godkjennes med Yes eller No, merket med grønn hake.', v, h))
print('nivå 4 ferdig')
