# Illustrasjoner til bloggen (samme stil som kursene: flate former, 4 px mørk strek, runde hjørner, Boble).
#
# Toppbildet til /blogg/:
#   python3 media-kilder/blogg-illustrasjoner.py --hero
# Illustrasjon til ett innlegg (1–3 motiver, det første blir størst):
#   python3 media-kilder/blogg-illustrasjoner.py 2026-11-29-ki-nytt lover sikkerhet modeller
#   → innhold/media/blogg/2026-11-29-ki-nytt/illustrasjon.svg
# Motiver: funksjoner, modeller, lover, sikkerhet, svindel, norge, forskning, bilde, jobb, skole
# Velg motivene som passer sakene i innlegget, i samme rekkefølge som sakene.
import os
import sys

ROT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
INK, FJORD, IS, SOL, SOLL, MOSE, LYNG, ROGN, ROGNL, HVIT, PAPIR, GRA, SAND = '#1B2733', '#1E4E79', '#DCE7F1', '#F2C14E', '#FCEFD0', '#2F8A5F', '#E3EEE7', '#E36B4B', '#F6DDD3', '#FFFDF8', '#F7F3EC', '#C9D1D9', '#EAE3D6'
F = 'font-family="Inter, Arial, sans-serif"'
S = f'stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'


def boble(x, y, s=1.0, farge=SOL, munn='smil'):
    m = {'smil': f'<path d="M15 23.5q5 4 10 0" fill="none" stroke="{INK}" stroke-width="2.5" stroke-linecap="round"/>',
         'aapen': f'<ellipse cx="20" cy="24.5" rx="3" ry="2.6" fill="{INK}"/>'}[munn]
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" '
            f'fill="{farge}" stroke="{INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="{INK}"/><circle cx="25" cy="18" r="2.4" fill="{INK}"/>{m}</g>')


def gnist(x, y, s=1, farge=SOL):
    return f'<path transform="translate({x} {y}) scale({s})" d="M0-20C3-6 6-3 20 0 6 3 3 6 0 20-3 6-6 3-20 0-6-3-3-6 0-20z" fill="{farge}"/>'


def linjer(x, y, bredder, dy=20, farge=GRA, h=10):
    return ''.join(f'<rect x="{x}" y="{y + i * dy}" width="{w}" height="{h}" rx="{h / 2}" fill="{farge}"/>' for i, w in enumerate(bredder))


# ---------- Motiver. Hvert motiv tegnes i en boks på 260×260 med origo øverst til venstre. ----------
def m_funksjoner():  # nytt vindu med en knapp som gnistrer: nye funksjoner i appen
    return (f'<rect x="30" y="50" width="200" height="160" rx="20" fill="{HVIT}" {S}/><path d="M30 92h200" {S}/>'
            f'<circle cx="56" cy="71" r="7" fill="{ROGN}"/><circle cx="78" cy="71" r="7" fill="{SOL}"/><circle cx="100" cy="71" r="7" fill="{MOSE}"/>'
            f'{linjer(54, 112, [110, 80])}<rect x="54" y="158" width="96" height="34" rx="17" fill="{FJORD}" {S}/>'
            f'<text x="102" y="181" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">Nytt!</text>'
            f'{gnist(206, 52, 1.3)}{gnist(178, 176, .8)}')


def m_modeller():  # en «brikke» med en hjerne-aktig boble: ny KI-modell
    pinner = ''.join(f'<path d="M{x} 46v-18M{x} 214v18" {S}/>' for x in (88, 130, 172)) + ''.join(f'<path d="M46 {y}h-18M214 {y}h18" {S}/>' for y in (88, 130, 172))
    return (f'{pinner}<rect x="46" y="46" width="168" height="168" rx="26" fill="{IS}" {S}/>'
            f'<rect x="78" y="78" width="104" height="104" rx="18" fill="{HVIT}" {S}/>{boble(90, 92, 2.0)}'
            f'<rect x="150" y="16" width="86" height="34" rx="17" fill="{SOL}" {S}/><text x="193" y="39" font-size="16" font-weight="700" fill="{INK}" text-anchor="middle">v2.0</text>')


def m_lover():  # paragraf på et dokument med segl: lover og regler
    return (f'<rect x="52" y="30" width="156" height="200" rx="16" fill="{HVIT}" {S}/>'
            f'<text x="130" y="122" font-size="84" font-weight="800" fill="{FJORD}" text-anchor="middle">§</text>'
            f'{linjer(80, 150, [100, 76, 92])}<circle cx="196" cy="198" r="34" fill="{SOL}" {S}/>'
            f'<path d="M180 198l11 11 20-22" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<rect x="20" y="196" width="66" height="34" rx="17" fill="{LYNG}" {S}/><text x="53" y="219" font-size="16" font-weight="700" fill="{INK}" text-anchor="middle">EU</text>')


def m_sikkerhet():  # skjold med lås: sikkerhet og personvern
    return (f'<path d="M130 26l86 34v58c0 54-36 90-86 112-50-22-86-58-86-112V60z" fill="{LYNG}" {S}/>'
            f'<rect x="92" y="112" width="76" height="62" rx="12" fill="{MOSE}" {S}/><path d="M106 112v-16a24 24 0 0 1 48 0v16" fill="none" {S}/>'
            f'<circle cx="130" cy="138" r="8" fill="#fff"/><path d="M130 142v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')


def m_svindel():  # fiskekrok som drar i en melding: svindel og phishing
    return (f'<rect x="24" y="118" width="178" height="96" rx="20" fill="{ROGNL}" {S}/><path d="M60 214l-10 26 32-26" fill="{ROGNL}" {S}/>'
            f'{linjer(48, 144, [120, 90], 22, "#E8B9A8")}<path d="M206 14v110a30 30 0 0 1-60 0v-12" fill="none" {S}/>'
            f'<path d="M146 112l-12 12M146 112l12 10" {S}/><circle cx="206" cy="14" r="6" fill="{INK}"/>'
            f'<path d="M206 166l18 30h-36z" fill="{SOL}" {S}/><path d="M206 176v8" stroke="{INK}" stroke-width="4" stroke-linecap="round"/><circle cx="206" cy="191" r="2.5" fill="{INK}"/>')


def m_norge():  # fjell og fjord med en kartnål: nytt fra Norge
    return (f'<rect x="20" y="60" width="220" height="160" rx="22" fill="{IS}" {S}/>'
            f'<path d="M22 196l60-80 34 40 40-62 82 102" fill="{LYNG}" {S}/><path d="M64 140l18-24 14 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M24 196q50-16 100 0t114 0v8a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14z" fill="{FJORD}" stroke="{INK}" stroke-width="4"/>'
            f'<path d="M190 16a30 30 0 0 1 30 30c0 26-30 54-30 54s-30-28-30-54a30 30 0 0 1 30-30z" fill="{ROGN}" {S}/><circle cx="190" cy="46" r="11" fill="#fff" {S}/>')


def m_forskning():  # lupe over et diagram: forskning og studier
    return (f'<rect x="20" y="40" width="170" height="150" rx="18" fill="{HVIT}" {S}/>'
            f'<rect x="48" y="130" width="24" height="40" rx="6" fill="{IS}" {S}/><rect x="86" y="100" width="24" height="70" rx="6" fill="{FJORD}" {S}/><rect x="124" y="74" width="24" height="96" rx="6" fill="{SOL}" {S}/>'
            f'<circle cx="170" cy="150" r="48" fill="{SOLL}" fill-opacity=".85" {S}/><path d="M204 184l34 34" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>{gnist(170, 150, .9, FJORD)}')


def m_bilde():  # bilderamme med pensel: KI som lager bilder og video
    return (f'<rect x="22" y="44" width="190" height="150" rx="18" fill="{HVIT}" {S}/><rect x="42" y="64" width="150" height="110" rx="10" fill="{IS}" {S}/>'
            f'<path d="M44 172l46-54 30 34 24-22 46 42z" fill="{MOSE}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="160" cy="92" r="14" fill="{SOL}" {S}/>'
            f'<path d="M232 30l-70 96" stroke="{INK}" stroke-width="14" stroke-linecap="round"/><path d="M232 30l-70 96" stroke="{ROGN}" stroke-width="7" stroke-linecap="round"/>{gnist(66, 222, .9)}')


def m_jobb():  # koffert med snakkeboble: KI på jobben
    return (f'<path d="M100 84v-22a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v22" fill="none" {S}/>'
            f'<rect x="30" y="84" width="200" height="130" rx="20" fill="{FJORD}" {S}/><path d="M30 140h200" {S}/><rect x="114" y="126" width="32" height="28" rx="6" fill="{SOL}" {S}/>'
            f'{boble(176, 6, 1.9)}')


def m_skole():  # bok med blyant: KI i skolen
    return (f'<path d="M130 70c-30-18-70-22-104-14v150c34-8 74-4 104 14 30-18 70-22 104-14V56c-34-8-74-4-104 14z" fill="{HVIT}" {S}/><path d="M130 70v150" {S}/>'
            f'{linjer(48, 96, [62, 50, 58, 40])}{linjer(150, 96, [62, 50, 58])}'
            f'<g transform="rotate(35 196 160)"><rect x="184" y="70" width="26" height="130" rx="4" fill="{SOL}" {S}/><path d="M184 200l13 26 13-26z" fill="{SOLL}" {S}/></g>')


MOTIVER = {'funksjoner': m_funksjoner, 'modeller': m_modeller, 'lover': m_lover, 'sikkerhet': m_sikkerhet, 'svindel': m_svindel,
           'norge': m_norge, 'forskning': m_forskning, 'bilde': m_bilde, 'jobb': m_jobb, 'skole': m_skole}
NAVN = {'funksjoner': 'et appvindu med en ny knapp', 'modeller': 'en KI-brikke', 'lover': 'et lovdokument med paragraftegn',
        'sikkerhet': 'et skjold med lås', 'svindel': 'en fiskekrok som drar i en melding', 'norge': 'fjell og fjord med en kartnål',
        'forskning': 'en lupe over et diagram', 'bilde': 'en bilderamme og en pensel', 'jobb': 'en arbeidsveske', 'skole': 'en bok og en blyant'}
KORT = {'funksjoner': SOLL, 'modeller': LYNG, 'lover': IS, 'sikkerhet': SOLL, 'svindel': IS, 'norge': SOLL, 'forskning': LYNG, 'bilde': SOLL, 'jobb': LYNG, 'skole': IS}


def ramme(innhold, tittel, desc, h=520):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 {h}" role="img" aria-labelledby="t d">\n<title id="t">{tittel}</title><desc id="d">{desc}</desc>\n'
            f'<rect width="1200" height="{h}" rx="32" fill="{PAPIR}"/>\n<g {F}><circle cx="1080" cy="80" r="150" fill="{LYNG}" opacity=".9"/><circle cx="110" cy="{h}" r="170" fill="{SAND}" opacity=".7"/>'
            f'{innhold}</g></svg>\n')


def plasser(navn, x, y, s, rot=0, bak=None):
    bak = bak or KORT[navn]
    return (f'<g transform="translate({x} {y}) rotate({rot} {130 * s} {130 * s}) scale({s})">'
            f'<rect x="-14" y="-14" width="288" height="288" rx="36" fill="{bak}" stroke="{INK}" stroke-width="4"/>'
            f'{MOTIVER[navn]()}</g>')


def avis(x, y):  # Boble leser KI-avisen
    return (f'<g transform="translate({x} {y})"><path d="M0 22h300v250a18 18 0 0 1-18 18H18A18 18 0 0 1 0 272z" fill="{INK}"/>'
            f'<rect x="0" y="10" width="300" height="270" rx="18" fill="{HVIT}" {S}/>'
            f'<text x="26" y="62" font-size="34" font-weight="800" fill="{INK}">KI-nytt</text><rect x="26" y="78" width="248" height="6" rx="3" fill="{SOL}"/>'
            f'<rect x="26" y="104" width="112" height="84" rx="10" fill="{IS}" {S}/>{gnist(82, 146, 1.2, FJORD)}'
            f'{linjer(156, 108, [118, 96, 110, 70], 22)}{linjer(26, 212, [248, 220, 236], 22)}</g>')


def hero():
    innhold = (avis(450, 110) + boble(640, 30, 4.2) +
               plasser('lover', 120, 70, .62, -8) + plasser('sikkerhet', 150, 300, .52, 6) +
               plasser('modeller', 860, 230, .62, 7) + plasser('svindel', 980, 40, .5, -6) +
               gnist(400, 90, 1.2) + gnist(830, 470, 1) + gnist(1130, 300, .8, FJORD))
    return ramme(innhold, 'KI-lappen-bloggen',
                 'Maskoten Boble titter fram bak en avis med overskriften KI-nytt. Rundt avisen svever små kort med et lovdokument, et skjold med lås, en KI-brikke og en fiskekrok som drar i en melding.')


def innlegg(motiver, tittel):
    motiver = [m for m in motiver if m in MOTIVER][:3] or ['funksjoner']
    oppsett = {1: ([(400, 70, 1.3, -4)], (800, 300, 4.2)),
               2: ([(150, 70, 1.15, -5), (650, 120, 1.05, 5)], (470, 340, 3.6)),
               3: ([(90, 80, 1.15, -5), (500, 40, .95, 4), (850, 170, .95, -4)], (440, 360, 3.4))}[len(motiver)]
    deler = []
    for m, (x, y, s, r) in zip(motiver, oppsett[0]):
        deler.append(plasser(m, x, y, s, r))
    deler.append(boble(*oppsett[1]))
    deler += [gnist(60, 60, 1.1), gnist(1140, 470, .9, FJORD), gnist(780, 470, .8)]
    desc = 'Maskoten Boble ved siden av ' + ', '.join(NAVN[m] for m in motiver[:-1]) + (' og ' if len(motiver) > 1 else '') + NAVN[motiver[-1]] + '.'
    return ramme(''.join(deler), tittel, desc), desc


def skriv(rel, svg):
    fil = os.path.join(ROT, 'innhold', 'media', rel)
    os.makedirs(os.path.dirname(fil), exist_ok=True)
    open(fil, 'w').write(svg)
    print('Skrev innhold/media/' + rel)


if __name__ == '__main__':
    args = sys.argv[1:]
    if not args or args[0] in ('-h', '--help'):
        print(__doc__ or open(__file__).read().split('\nimport')[0]); sys.exit(0)
    if args[0] == '--hero':
        skriv('blogg/hero.svg', hero())
    elif args[0] == '--alle':  # prøveark med alle motivene
        for i in range(0, len(MOTIVER), 3):
            svg, _ = innlegg(list(MOTIVER)[i:i + 3], 'Prøve')
            skriv(f'blogg/_prove/{i // 3}.svg', svg)
    else:
        ukjente = [m for m in args[1:] if m not in MOTIVER]
        if ukjente:
            sys.exit(f'Ukjent motiv: {", ".join(ukjente)}. Velg blant: {", ".join(MOTIVER)}')
        svg, desc = innlegg(args[1:], 'Illustrasjon til innlegget')
        skriv(f'blogg/{args[0]}/illustrasjon.svg', svg)
        print('Forslag til alt-tekst:', desc)
