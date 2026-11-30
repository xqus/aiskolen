#!/usr/bin/env python3
"""Illustrasjoner til Om-siden (kilappen.no/om/). Designsystem v1: flate former, 4 px blekkstrek, harde kanter.
Figurene (Boble, folk, stempel, L-skilt) hentes fra video/figurer/svg/ og ghost/tema/assets/bilder/, så de er de samme overalt.
Kjør fra repo-roten:  python3 media-kilder/om-illustrasjoner.py
Skriver ghost/tema/assets/bilder/om/*.svg. Samme tegninger ligger som artboards i Claude Design:
https://claude.ai/artifact/4UnpdH4aUxMQ8JTEWLku96
"""
import os, re

ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UT = os.path.join(ROT, 'ghost', 'tema', 'assets', 'bilder', 'om')

PAPIR, FLATE, FLATE2, BLEKK, DEMP = '#F7F3EC', '#FFFDF8', '#EFE9DF', '#1B2733', '#4A5764'
FJORD, FJORD_LYS, SOL, SOL_LYS = '#1E4E79', '#DCE7F1', '#F2C14E', '#FBEBC0'
MOSE, MOSE_LYS, ROGN, ROGN_LYS = '#2F8A5F', '#E3EEE7', '#E36B4B', '#F9E0D8'
S = f'stroke="{BLEKK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'
B, H = 1200, 600


def figur(navn, x, y, str=200, speil=False):
    """Henter en 200×200-figur og plasserer den med øvre venstre hjørne i (x, y), str px bred."""
    for mappe in ('video/figurer/svg', 'ghost/tema/assets/bilder'):
        f = os.path.join(ROT, mappe, navn + '.svg')
        if os.path.exists(f):
            t = open(f, encoding='utf8').read()
            break
    else:
        raise SystemExit(f'Fant ikke figuren {navn}')
    inni = re.sub(r'^.*?<svg[^>]*>|</svg>\s*$', '', t, flags=re.S)
    inni = re.sub(r'<title>.*?</title>|<desc>.*?</desc>', '', inni, flags=re.S)
    k = str / 200
    tr = f'translate({x + str} {y}) scale({-k} {k})' if speil else f'translate({x} {y}) scale({k})'
    return f'<g transform="{tr}">{inni}</g>'


def rydd(svg):
    """{S} etterfulgt av f.eks. stroke-width="8" gir doble attributter: behold det siste."""
    def tag(m):
        attr = re.findall(r'([\w:-]+)="([^"]*)"', m.group(2))
        siste = dict(attr)
        sett, ut = set(), []
        for k, _ in attr:
            if k not in sett:
                sett.add(k); ut.append(f'{k}="{siste[k]}"')
        return f'<{m.group(1)} ' + ' '.join(ut) + m.group(3) + '>'
    return re.sub(r'<([\w:]+)\s([^<>]*?)(/?)>', tag, svg)


def ramme(bakgrunn, innhold, tittel, beskrivelse):
    """Rundet «klistremerke» med hard kant under, som kortene på siden."""
    return rydd(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B} {H}" role="img" aria-labelledby="t d">
<title id="t">{tittel}</title><desc id="d">{beskrivelse}</desc>
<defs><clipPath id="r"><rect x="6" y="6" width="{B-12}" height="{H-22}" rx="32"/></clipPath></defs>
<rect x="6" y="14" width="{B-12}" height="{H-22}" rx="32" fill="{BLEKK}"/>
<rect x="6" y="6" width="{B-12}" height="{H-22}" rx="32" fill="{bakgrunn}"/>
<g clip-path="url(#r)">{innhold}</g>
<rect x="6" y="6" width="{B-12}" height="{H-22}" rx="32" fill="none" stroke="{BLEKK}" stroke-width="4"/>
</svg>
''')


def sol(cx, cy, r=46):
    straaler = ''.join(f'<path transform="rotate({v} {cx} {cy})" d="M{cx} {cy-r-12}v-16" {S}/>' for v in range(0, 360, 45))
    return f'{straaler}<circle cx="{cx}" cy="{cy}" r="{r}" fill="{SOL}" {S}/>'


def sky(x, y, k=1):
    return (f'<path transform="translate({x} {y}) scale({k})" d="M0 40a26 26 0 0 1 30-30a34 34 0 0 1 62 4a24 24 0 0 1 22 26z" '
            f'fill="{FLATE}" {S}/>')


def fjell():
    return (f'<path d="M-20 400L170 170l70 80 110-150 190 300z" fill="{FJORD}" {S}/>'
            f'<path d="M300 158l50-58 52 82-30-16-24 22-24-24z" fill="{FLATE}" {S}/>'
            f'<path d="M170 170l38 44-22-6-16 18-16-16-20 8z" fill="{FLATE}" {S}/>'
            f'<path d="M760 420l200-250 120 130 140-90v210z" fill="{FJORD}" {S}/>'
            f'<path d="M960 170l46 56-26-10-20 20-22-18-20 10z" fill="{FLATE}" {S}/>')


# ---------- 1. Veien til lappen (Hvorfor KI-lappen?) ----------
def veien():
    vei = (f'<path d="M180 640C300 520 560 520 640 450S820 360 980 330" fill="none" stroke="{BLEKK}" stroke-width="128" stroke-linecap="round"/>'
           f'<path d="M180 640C300 520 560 520 640 450S820 360 980 330" fill="none" stroke="{DEMP}" stroke-width="120" stroke-linecap="round"/>'
           f'<path d="M180 640C300 520 560 520 640 450S820 360 980 330" fill="none" stroke="{FLATE}" stroke-width="7" stroke-dasharray="30 26" stroke-linecap="round"/>')
    bakke = (f'<path d="M-20 380Q300 330 600 370T1220 330V620H-20z" fill="{MOSE_LYS}" {S}/>')
    skilt = (f'<path d="M150 470V300" {S} stroke-width="8"/>' + figur('l-skilt', 82, 196, 136))
    maal = (f'<path d="M1010 330V170" {S} stroke-width="8"/>'
            f'<path d="M1010 176h96l-18 24 18 24h-96z" fill="{MOSE}" {S}/>'
            + figur('stempel-jubler', 1040, 200, 150))
    sti = ''.join(f'<circle cx="{x}" cy="{y}" r="9" fill="{FLATE}" {S}/>' for x, y in ((430, 520), (700, 420), (860, 370)))
    innhold = (sol(1060, 92) + sky(520, 70) + sky(760, 120, .8) + fjell() + bakke + vei + sti + skilt
               + figur('boble-gange-a', 470, 300, 200) + maal)
    return ramme(FJORD_LYS, innhold, 'Veien til lappen',
                 'Boble går langs en vei med stiplet midtstripe, fra et L-skilt mot et flagg og et Bestått-stempel som jubler. Fjell og sol i bakgrunnen.')


# ---------- 2. Tre ting du finner her (Kurs, Workshops, KI-posten) ----------
def kort(x, y, farge, innhold, vipp):
    return (f'<g transform="rotate({vipp} {x+150} {y+170})">'
            f'<rect x="{x}" y="{y+8}" width="300" height="340" rx="22" fill="{BLEKK}"/>'
            f'<rect x="{x}" y="{y}" width="300" height="340" rx="22" fill="{FLATE}" {S}/>'
            f'<rect x="{x+20}" y="{y+20}" width="260" height="190" rx="14" fill="{farge}" {S}/>'
            f'{innhold}</g>')


def tre_ting():
    # Kurs: leksjonskort med sjekkliste
    kurs = (f'<rect x="200" y="150" width="140" height="160" rx="10" fill="{FLATE}" {S}/>'
            + ''.join(f'<rect x="218" y="{y}" width="22" height="22" rx="5" fill="{MOSE if i < 2 else FLATE}" {S}/>'
                      f'<path d="M252 {y+11}h70" {S} stroke-width="6"/>' for i, y in enumerate((172, 212, 252)))
            + ''.join(f'<path d="M222 {y+11}l5 5 9-10" fill="none" stroke="{FLATE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' for y in (172, 212))
            + f'<path d="M150 400h150M150 430h110" {S} stroke-width="8" stroke="{DEMP}"/>')
    # Workshop: verktøykasse med skiftenøkkel
    ws = (f'<rect x="490" y="200" width="200" height="110" rx="12" fill="{ROGN}" {S}/>'
          f'<path d="M550 200v-26a10 10 0 0 1 10-10h60a10 10 0 0 1 10 10v26" fill="none" {S} stroke-width="8"/>'
          f'<path d="M490 240h200" {S}/><rect x="574" y="230" width="32" height="20" rx="4" fill="{SOL}" {S}/>'
          f'<g transform="rotate(-35 640 160)"><path d="M630 110v80" {S} stroke-width="16"/><path d="M630 110v80" stroke="{DEMP}" stroke-width="8" stroke-linecap="round"/>'
          f'<path d="M612 96a22 22 0 1 0 36 0l-8 12h-20z" fill="{FLATE2}" {S}/></g>'
          f'<path d="M550 400h150M550 430h90" {S} stroke-width="8" stroke="{DEMP}"/>')
    # KI-posten: avis med sol
    post = (f'<g transform="rotate(4 1000 230)"><rect x="910" y="148" width="180" height="150" rx="8" fill="{FLATE}" {S}/>'
            f'<rect x="926" y="164" width="148" height="22" rx="4" fill="{BLEKK}"/>'
            f'<rect x="926" y="198" width="62" height="56" rx="6" fill="{SOL}" {S}/>'
            + ''.join(f'<path d="M1002 {y}h72" {S} stroke-width="5"/>' for y in (204, 222, 240))
            + f'<path d="M926 274h148" {S} stroke-width="5"/></g>'
            f'<path d="M950 400h150M950 430h120" {S} stroke-width="8" stroke="{DEMP}"/>')
    innhold = (kort(120, 110, FJORD_LYS, kurs, -3) + kort(450, 90, ROGN_LYS, ws, 1.5) + kort(860, 110, SOL_LYS, post, -1.5)
               + figur('boble-hei', 20, 400, 150) + figur('boble-peker', 1040, 412, 140, speil=True))
    return ramme(PAPIR, innhold, 'Kurs, workshops og KI-posten',
                 'Tre kort: et leksjonskort med sjekkliste, en verktøykasse for workshopene og en avis for KI-posten. Boble vinker og peker.')


# ---------- 3. For alle (Hvem er det for?) ----------
def for_alle():
    bakke = f'<path d="M-20 470Q600 420 1220 470V620H-20z" fill="{MOSE_LYS}" {S}/>'
    blomst = lambda x, y, f: (f'<path d="M{x} {y}v-34" stroke="{MOSE}" stroke-width="6" stroke-linecap="round"/>'
                              f'<circle cx="{x}" cy="{y-40}" r="11" fill="{f}" {S}/>')
    benk = ''.join(blomst(x, y, f) for x, y, f in ((90, 520, SOL), (120, 540, ROGN), (1090, 520, ROGN), (1130, 545, SOL), (620, 560, FLATE)))
    folk = (figur('folk-randi-vinker', 140, 220, 260) + figur('folk-jonas-mobil', 380, 230, 250)
            + figur('boble-jubler', 600, 210, 250) + figur('folk-amira-vinker', 830, 220, 260, speil=True))
    innhold = sol(110, 100, 40) + sky(820, 60) + sky(420, 90, .7) + bakke + benk + folk
    return ramme(FJORD_LYS, innhold, 'For alle som vil komme i gang',
                 'En pensjonist med briller, en mann med mobilen, Boble og en ungdom vinker sammen ved en benk. Ingen forkunnskaper trengs.')


# ---------- 4. Sjekket mot kildene (Slik lager jeg innholdet) ----------
def sjekket():
    side = (f'<rect x="380" y="90" width="380" height="440" rx="18" fill="{BLEKK}"/>'
            f'<rect x="380" y="82" width="380" height="440" rx="18" fill="{FLATE}" {S}/>'
            f'<rect x="410" y="112" width="140" height="26" rx="13" fill="{SOL_LYS}" {S}/>'
            f'<path d="M410 176h240" {S} stroke-width="12"/>'
            + ''.join(f'<path d="M410 {y}h{w}" stroke="{DEMP}" stroke-width="7" stroke-linecap="round"/>'
                      for y, w in ((222, 310), (250, 280), (278, 300), (306, 220), (350, 300), (378, 260), (406, 290)))
            + f'<rect x="410" y="440" width="200" height="48" rx="12" fill="{MOSE_LYS}" {S}/>'
            f'<path d="M428 464l10 10 18-20" fill="none" stroke="{MOSE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M474 464h116" stroke="{DEMP}" stroke-width="6" stroke-linecap="round"/>')
    lupe = (f'<path d="M700 330l70 70" {S} stroke-width="20"/><path d="M700 330l70 70" stroke="{FJORD}" stroke-width="12" stroke-linecap="round"/>'
            f'<circle cx="650" cy="280" r="76" fill="{FJORD_LYS}" fill-opacity=".75" {S} stroke-width="8"/>'
            f'<path d="M610 250q16-22 40-24" fill="none" stroke="{FLATE}" stroke-width="7" stroke-linecap="round"/>')
    kal = (f'<rect x="880" y="120" width="190" height="180" rx="16" fill="{FLATE}" {S}/>'
           f'<path d="M880 136a16 16 0 0 1 16-16h158a16 16 0 0 1 16 16v34H880z" fill="{ROGN}" {S}/>'
           f'<path d="M920 106v30M1030 106v30" {S} stroke-width="8"/>'
           + ''.join(f'<rect x="{900+c*42}" y="{186+r*36}" width="26" height="22" rx="4" fill="{FLATE2}"/>' for r in range(3) for c in range(4))
           + f'<circle cx="997" cy="233" r="22" fill="none" stroke="{MOSE}" stroke-width="6"/>')
    lenke = (f'<rect x="120" y="120" width="210" height="130" rx="16" fill="{FLATE}" {S}/>'
             f'<path d="M120 136a16 16 0 0 1 16-16h178a16 16 0 0 1 16 16v14H120z" fill="{FLATE2}" {S}/>'
             f'<circle cx="140" cy="136" r="5" fill="{BLEKK}"/><circle cx="158" cy="136" r="5" fill="{BLEKK}"/>'
             f'<path d="M146 184h150M146 212h110" stroke="{FJORD}" stroke-width="7" stroke-linecap="round"/>'
             f'<path d="M330 200C370 210 370 260 380 270" fill="none" {S} stroke-dasharray="2 14"/>')
    innhold = (lenke + side + kal + lupe + figur('boble-tenker', 120, 300, 230)
               + figur('stempel-tommel', 880, 330, 210))
    return ramme(SOL_LYS, innhold, 'Sjekket mot kildene',
                 'Boble ser på en leksjonsside gjennom et forstørrelsesglass. Ved siden av står en hjelpeside, en kalender med dato for siste sjekk og et Bestått-stempel som gir tommel opp.')


# ---------- 5. Personvern ----------
def personvern():
    vindu = (f'<rect x="300" y="110" width="600" height="400" rx="22" fill="{BLEKK}" transform="translate(0 8)"/>'
             f'<rect x="300" y="110" width="600" height="400" rx="22" fill="{FLATE}" {S}/>'
             f'<path d="M300 132a22 22 0 0 1 22-22h556a22 22 0 0 1 22 22v30H300z" fill="{FLATE2}" {S}/>'
             + ''.join(f'<circle cx="{x}" cy="136" r="7" fill="{BLEKK}"/>' for x in (330, 354, 378))
             + f'<rect x="420" y="124" width="300" height="24" rx="12" fill="{FLATE}" {S} stroke-width="3"/>'
             f'<path d="M438 136h4" {S}/>'
             # «Fremdriften din» som blir i nettleseren
             f'<rect x="340" y="200" width="300" height="270" rx="16" fill="{MOSE_LYS}" {S}/>'
             f'<path d="M364 236h150" {S} stroke-width="10"/>'
             + ''.join(f'<rect x="364" y="{y}" width="28" height="28" rx="6" fill="{MOSE if i < 3 else FLATE}" {S}/>'
                       + (f'<path d="M370 {y+14}l6 7 11-13" fill="none" stroke="{FLATE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' if i < 3 else '')
                       + f'<path d="M408 {y+14}h{190 - i*20}" stroke="{DEMP}" stroke-width="7" stroke-linecap="round"/>'
                       for i, y in enumerate((268, 314, 360, 406))))
    # Lås
    laas = (f'<path d="M720 300v-40a50 50 0 0 1 100 0v40" fill="none" {S} stroke-width="18"/>'
            f'<path d="M720 300v-40a50 50 0 0 1 100 0v40" fill="none" stroke="{DEMP}" stroke-width="10" stroke-linecap="round"/>'
            f'<rect x="690" y="296" width="160" height="130" rx="18" fill="{FJORD}" {S}/>'
            f'<circle cx="770" cy="346" r="14" fill="{FLATE}"/><path d="M770 350v34" stroke="{FLATE}" stroke-width="12" stroke-linecap="round"/>')
    # Ingen sporing: øye med strek over
    oye = (f'<circle cx="1050" cy="150" r="70" fill="{ROGN_LYS}" {S}/>'
           f'<path d="M1000 150q50-46 100 0q-50 46-100 0z" fill="{FLATE}" {S}/>'
           f'<circle cx="1050" cy="150" r="16" fill="{BLEKK}"/>'
           f'<path d="M1006 106l88 88" stroke="{ROGN}" stroke-width="10" stroke-linecap="round"/>')
    innhold = (sky(60, 70) + sky(980, 420, .9) + vindu + laas + oye
               + figur('boble-viser', 40, 300, 250))
    return ramme(FJORD_LYS, innhold, 'Personvern',
                 'Et nettleservindu der fremdriften din ligger trygt bak en lås. Et overstreket øye betyr ingen sporing. Boble viser fram.')


if __name__ == '__main__':
    os.makedirs(UT, exist_ok=True)
    for navn, lag in (('veien', veien), ('tre-ting', tre_ting), ('for-alle', for_alle), ('sjekket', sjekket), ('personvern', personvern)):
        with open(os.path.join(UT, f'om-{navn}.svg'), 'w', encoding='utf8') as f:
            f.write(lag())
        print('✓', f'ghost/tema/assets/bilder/om/om-{navn}.svg')
