# Lager illustrasjonene til workshopene: ett bilde per workshop (kort og toppbilde),
# toppbildet til /workshops/ og forsidebildene til stegene i de workshopene som er skrevet.
# Kjør: python3 media-kilder/workshop-illustrasjoner.py   (skriver til innhold/media/workshops/ og innhold/media/<workshop>/)
# Stilen er den samme som i kursene: flate former, 4 px strek, Boble, papirbakgrunn (se README).
import os
ROT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'innhold', 'media')
INK, FJORD, IS, SOL, SOLL, MOSE, LYNG, ROGN, ROGNL, HVIT, PAPIR, GRA, SAND = '#1B2733', '#1E4E79', '#DCE7F1', '#F2C14E', '#FCEFD0', '#2F8A5F', '#E3EEE7', '#E36B4B', '#F6DDD3', '#FFFDF8', '#F7F3EC', '#C9D1D9', '#EAE3D6'
F = 'font-family="Inter, Arial, sans-serif"'
S = f'stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'


def boble(x, y, s=1.0, farge=SOL, munn='smil'):
    m = {'smil': f'<path d="M15 23.5q5 4 10 0" fill="none" stroke="{INK}" stroke-width="2.5" stroke-linecap="round"/>',
         'aapen': f'<ellipse cx="20" cy="24.5" rx="3" ry="2.6" fill="{INK}"/>'}[munn]
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" '
            f'fill="{farge}" stroke="{INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="{INK}"/><circle cx="25" cy="18" r="2.4" fill="{INK}"/>{m}</g>')


def linjer(x, y, bredder, dy=22, farge=GRA, h=10):
    return ''.join(f'<rect x="{x}" y="{y + i * dy}" width="{w}" height="{h}" rx="{h / 2}" fill="{farge}"/>' for i, w in enumerate(bredder))


def kort(x, y, w, h, fyll=HVIT, rx=22, sw=4):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fyll}" stroke="{INK}" stroke-width="{sw}"/>'


def tekst(x, y, t, size=20, vekt=400, farge=INK, anchor='start'):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{vekt}" fill="{farge}" text-anchor="{anchor}">{t}</text>'


def gnist(x, y, s=1):
    return f'<path transform="translate({x} {y}) scale({s})" d="M0-20C3-6 6-3 20 0 6 3 3 6 0 20-3 6-6 3-20 0-6-3-3-6 0-20z" fill="{SOL}"/>'


def hake(x, y, r=22):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{MOSE}"/><path d="M{x - 10} {y}l7 7 13-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'


def mappe(x, y, w, h, fyll=SOL, navn=None):
    return (f'<path d="M{x} {y + 20}a14 14 0 0 1 14-14h{w * 0.3}l18 20h{w * 0.7 - 46}a14 14 0 0 1 14 14v{h - 40}a14 14 0 0 1-14 14H{x + 14}a14 14 0 0 1-14-14z" fill="{fyll}" {S}/>'
            + (tekst(x + w / 2, y + h / 2 + 18, navn, 22, 800, INK, 'middle') if navn else ''))


def bilde(navn, tittel, desc, innhold, bg=LYNG):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-labelledby="t d">\n<title id="t">{tittel}</title><desc id="d">{desc}</desc>\n'
            f'<rect width="1200" height="520" rx="32" fill="{PAPIR}"/>\n<g {F}><circle cx="1050" cy="100" r="160" fill="{bg}" opacity=".9"/><circle cx="130" cy="520" r="180" fill="{SAND}" opacity=".7"/>'
            f'<path d="M0 450h1200" stroke="{SAND}" stroke-width="6"/>{innhold}</g></svg>\n')


def skriv(rel, svg):
    fil = os.path.join(ROT, rel)
    os.makedirs(os.path.dirname(fil), exist_ok=True)
    open(fil, 'w').write(svg)


def boble_med(x, y, s=2.6, farge=SOL, munn='smil'):
    return boble(x, y, s, farge, munn)


# ---------- Motiver ----------
def regnskap():
    return (kort(170, 110, 360, 320, HVIT) + tekst(205, 160, 'November', 26, 800)
            + ''.join(f'{linjer(205, 190 + i * 44, [150], 0, GRA, 12)}' + tekst(495, 202 + i * 44, b, 19, 700, INK, 'end') for i, b in enumerate(['9 000', '1 800', '2 400', '650']))
            + f'<path d="M205 370h290" {S}/>' + tekst(205, 405, 'Igjen', 20, 800) + f'<rect x="385" y="380" width="120" height="36" rx="10" fill="{LYNG}"/>' + tekst(495, 405, '4 150', 20, 800, '#24573F', 'end')
            + kort(590, 180, 260, 230, HVIT) + ''.join(f'<rect x="{625 + i * 55}" y="{385 - h}" width="38" height="{h}" rx="6" fill="{c}" {S}/>' for i, (h, c) in enumerate(zip([150, 60, 110, 40], [FJORD, SOL, MOSE, ROGN])))
            + f'<path d="M615 388h210" {S}/>'
            + f'<g transform="rotate(-8 950 150)"><path d="M890 70h120v150l-15-10-15 10-15-10-15 10-15-10-15 10-15-10-15 10z" fill="{HVIT}" {S}/>{linjer(905, 95, [80, 60, 85, 50], 24)}</g>'
            + ''.join(f'<ellipse cx="{960}" cy="{440 - i * 16}" rx="44" ry="14" fill="{SOL}" {S}/>' for i in range(4))
            + boble(1020, 300, 2.6) + gnist(120, 120) + gnist(560, 90, 0.7))


def styre():
    hus = ''.join(f'<path d="M{x} 430v-{h}l{w / 2} -50 {w / 2} 50v{h}z" fill="{c}" {S}/>' + ''.join(f'<rect x="{x + 18 + (j % 2) * (w / 2 - 6)}" y="{430 - h + 22 + (j // 2) * 46}" width="{w / 2 - 30}" height="26" rx="4" fill="{HVIT}" {S}/>' for j in range(int(h // 46) * 2))
                for x, w, h, c in [(820, 130, 200, IS), (960, 150, 250, SOLL)])
    return (kort(160, 90, 420, 340, HVIT, 18) + f'<rect x="300" y="72" width="140" height="40" rx="10" fill="{GRA}" {S}/>'
            + tekst(370, 160, 'Styremøte', 30, 800, INK, 'middle') + tekst(370, 192, 'Tirsdag kl. 19.00', 18, 400, '#4A5764', 'middle')
            + ''.join(f'<rect x="200" y="{222 + i * 48}" width="28" height="28" rx="6" fill="{MOSE if i < 2 else HVIT}" {S}/>' + linjer(248, 231 + i * 48, [[260, 220, 280, 200][i]], 0, GRA, 12) for i in range(4))
            + ''.join(f'<path d="M{206} {236 + i * 48}l6 6 11-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' for i in range(2))
            + hus + boble(640, 300, 2.6) + gnist(110, 120) + gnist(760, 90, 0.8))


def hus():
    return (f'<path d="M230 430V250l170-130 170 130v180z" fill="{SOLL}" {S}/><path d="M200 270L400 110l200 160" fill="none" stroke="{ROGN}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M200 270L400 110l200 160" fill="none" {S}/>'
            f'<rect x="270" y="300" width="80" height="70" rx="6" fill="{IS}" {S}/><path d="M310 300v70M270 335h80" {S}/><rect x="410" y="320" width="80" height="110" rx="6" fill="{FJORD}" {S}/><circle cx="475" cy="378" r="5" fill="{SOL}"/>'
            f'<rect x="490" y="140" width="36" height="70" fill="{ROGN}" {S}/>'
            + kort(660, 140, 260, 280, HVIT, 18) + tekst(690, 185, 'Vedlikehold', 22, 800)
            + ''.join(f'<rect x="690" y="{210 + i * 50}" width="26" height="26" rx="6" fill="{MOSE if i < 2 else HVIT}" {S}/>' + tekst(730, 230 + i * 50, t, 17, 400) for i, t in enumerate(['Rens takrenner', 'Sjekk sluk', 'Mal vinduer', 'Bytt filter']))
            + f'<g transform="rotate(-30 1000 360)"><rect x="990" y="270" width="20" height="160" rx="8" fill="{SOL}" {S}/><rect x="950" y="250" width="100" height="40" rx="10" fill="{GRA}" {S}/></g>'
            + boble(1000, 120, 2.2) + gnist(120, 130) + gnist(640, 100, 0.7))


def hjul(cx, cy, r=78):
    eiker = ''.join(f'<path d="M{cx} {cy}l{r * c:.1f} {r * s:.1f}" stroke="{INK}" stroke-width="2.5"/>' for c, s in [(1, 0), (0.5, 0.866), (-0.5, 0.866), (-1, 0), (-0.5, -0.866), (0.5, -0.866)])
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="12"/>{eiker}<circle cx="{cx}" cy="{cy}" r="10" fill="{INK}"/>'


def bil():
    return (f'<path d="M160 380v-60q0-22 22-26l70-12 60-70q12-14 32-14h200q20 0 32 14l60 70 70 10q24 4 24 28v60z" fill="{FJORD}" {S}/>'
            f'<path d="M330 284l46-54h90v54zM490 230h90q8 0 14 6l44 48H490z" fill="{IS}" {S}/>'
            f'<circle cx="270" cy="390" r="48" fill="{INK}"/><circle cx="270" cy="390" r="20" fill="{GRA}"/><circle cx="620" cy="390" r="48" fill="{INK}"/><circle cx="620" cy="390" r="20" fill="{GRA}"/>'
            f'<rect x="700" y="306" width="28" height="18" rx="5" fill="{SOL}" {S}/><rect x="160" y="316" width="22" height="18" rx="4" fill="{ROGN}" {S}/>'
            + kort(820, 150, 220, 250, HVIT, 18) + tekst(850, 195, 'Service', 22, 800)
            + ''.join(tekst(850, 235 + i * 40, d, 16, 600, '#4A5764') + linjer(930, 225 + i * 40, [80], 0, GRA, 12) for i, d in enumerate(['2024', '2025', '2026', '2027']))
            + hake(1010, 150) + boble(980, 380, 1.8) + gnist(120, 130) + gnist(740, 110, 0.8))


def sykkel():
    return (hjul(300, 360) + hjul(620, 360)
            + f'<path d="M300 360l110-140h170l40 140M410 220l60 140h150M470 360l110-140" fill="none" stroke="{ROGN}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M380 190h70M580 220l-14-60h40" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><circle cx="470" cy="360" r="20" fill="{GRA}" {S}/>'
            f'<g transform="rotate(25 860 220)"><rect x="845" y="160" width="30" height="180" rx="12" fill="{GRA}" {S}/><path d="M838 160a22 22 0 1 1 44 0h-12v-14h-20v14z" fill="{GRA}" {S}/></g>'
            + boble(940, 270, 2.6) + gnist(150, 120) + gnist(720, 130, 0.8) + gnist(1100, 420, 0.6))


def hytte():
    return (f'<path d="M60 450l220-260 130 150 120-140 230 250z" fill="{IS}" {S}/><path d="M220 260l60-70 60 70-30-10-30 20-30-20z" fill="#fff" {S}/>'
            f'<path d="M560 450V320l140-100 140 100v130z" fill="{ROGN}" {S}/><path d="M530 340l170-130 170 130" fill="none" stroke="{INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<rect x="600" y="350" width="60" height="50" rx="4" fill="{SOL}" {S}/><rect x="720" y="360" width="56" height="90" rx="4" fill="{SOLL}" {S}/><rect x="770" y="220" width="30" height="60" fill="{GRA}" {S}/>'
            f'<path d="M785 210q-10-20 6-34q-12-18 6-30" fill="none" stroke="{GRA}" stroke-width="6" stroke-linecap="round"/>'
            + ''.join(f'<path d="M{x} 450l30-90 30 90z" fill="{MOSE}" {S}/><path d="M{x + 30} 450v18" {S}/>' for x in (880, 940))
            + boble(1030, 300, 2.4) + gnist(470, 130, 0.8) + gnist(1100, 90, 0.7))


def baat():
    bolger = ''.join(f'<path d="M{x} {y}q30-18 60 0t60 0t60 0" fill="none" stroke="{FJORD}" stroke-width="5" stroke-linecap="round"/>' for x, y in [(120, 470), (420, 480), (760, 470)])
    return (f'<path d="M0 420q300-30 600 0t600 0V520H0z" fill="{IS}"/>'
            f'<path d="M240 380h460l-60 70H300z" fill="{HVIT}" {S}/><path d="M240 380h460" stroke="{ROGN}" stroke-width="10"/><path d="M240 380h460l-60 70H300z" fill="none" {S}/>'
            f'<path d="M470 380V90" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M480 100l170 260H480z" fill="{SOLL}" {S}/><path d="M460 120L320 360h140z" fill="{HVIT}" {S}/>'
            f'<path d="M470 90l40 14-40 14" fill="{ROGN}" {S}/>'
            f'<circle cx="860" cy="250" r="70" fill="{ROGN}" {S}/><circle cx="860" cy="250" r="36" fill="{PAPIR}" {S}/>' + ''.join(f'<path d="M{860 + 36 * c:.0f} {250 + 36 * s:.0f}L{860 + 70 * c:.0f} {250 + 70 * s:.0f}" stroke="#fff" stroke-width="14"/>' for c, s in [(0.707, 0.707), (-0.707, 0.707), (0.707, -0.707), (-0.707, -0.707)])
            + f'<circle cx="860" cy="250" r="70" fill="none" {S}/><circle cx="860" cy="250" r="36" fill="none" {S}/>'
            + bolger + boble(990, 290, 2.4) + gnist(160, 130) + gnist(700, 90, 0.7))


def lekser():
    return (f'<path d="M190 420V160q90-30 180 0 90-30 180 0v260q-90-30-180 0-90-30-180 0z" fill="{HVIT}" {S}/><path d="M370 160v260" {S}/>'
            + linjer(220, 200, [120, 100, 130, 90, 110], 32) + tekst(400, 230, '7 × 8 =', 30, 800) + f'<rect x="400" y="250" width="90" height="46" rx="10" fill="{SOLL}" {S}/>' + tekst(445, 284, '?', 30, 800, INK, 'middle')
            + linjer(400, 320, [120, 90], 30)
            + f'<g transform="rotate(35 640 260)"><rect x="625" y="130" width="30" height="220" rx="4" fill="{SOL}" {S}/><path d="M625 350l15 40 15-40z" fill="{SAND}" {S}/><rect x="625" y="110" width="30" height="26" rx="6" fill="{ROGN}" {S}/></g>'
            + kort(760, 120, 220, 150, MOSE, 14) + tekst(870, 185, 'ABC', 44, 800, '#fff', 'middle') + linjer(800, 215, [140], 0, '#fff', 8)
            + boble(860, 300, 2.6) + gnist(130, 130) + gnist(700, 450, 0.6) + gnist(1100, 90, 0.8))


def spill():
    terning = lambda x, y, r, n: (f'<g transform="rotate({r} {x + 50} {y + 50})">{kort(x, y, 100, 100, HVIT, 18)}'
                                  + ''.join(f'<circle cx="{x + 50 + dx}" cy="{y + 50 + dy}" r="9" fill="{INK}"/>' for dx, dy in n) + '</g>')
    return (f'<path d="M230 220q0-50 50-50h300q50 0 50 50l40 160q10 50-40 50-30 0-50-40l-20-40H320l-20 40q-20 40-50 40-50 0-40-50z" fill="{FJORD}" {S}/>'
            f'<path d="M300 260h70M335 225v70" stroke="#fff" stroke-width="14" stroke-linecap="round"/>'
            f'<circle cx="510" cy="240" r="16" fill="{SOL}" {S}/><circle cx="555" cy="280" r="16" fill="{ROGN}" {S}/><circle cx="465" cy="280" r="16" fill="{MOSE}" {S}/><circle cx="510" cy="320" r="16" fill="{IS}" {S}/>'
            + terning(700, 160, -12, [(-25, -25), (25, 25), (0, 0)]) + terning(800, 290, 10, [(-25, -25), (25, -25), (-25, 25), (25, 25)])
            + f'<path d="M680 410l20-60h40l20 60z" fill="{ROGN}" {S}/><circle cx="720" cy="330" r="22" fill="{ROGN}" {S}/>'
            + boble(970, 280, 2.6) + gnist(150, 130) + gnist(660, 110, 0.8) + gnist(1100, 440, 0.6))


def hage():
    blomst = lambda x, y, c: (f'<path d="M{x} {y}v120" stroke="{MOSE}" stroke-width="8" stroke-linecap="round"/><path d="M{x} {y + 70}q-40-10-40-40 30 0 40 30" fill="{MOSE}" {S}/>'
                              + ''.join(f'<circle cx="{x + 22 * cc:.0f}" cy="{y + 22 * ss:.0f}" r="18" fill="{c}" {S}/>' for cc, ss in [(1, 0), (-1, 0), (0, 1), (0, -1)]) + f'<circle cx="{x}" cy="{y}" r="14" fill="{SOL}" {S}/>')
    return (f'<rect x="170" y="370" width="520" height="80" rx="10" fill="#B7834F" {S}/><path d="M170 400h520" {S}/>'
            + blomst(260, 230, ROGNL) + blomst(430, 200, IS) + blomst(600, 240, SOLL)
            + f'<path d="M760 330h150l-20 120H780z" fill="{FJORD}" {S}/><path d="M910 350l70-50" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><path d="M760 345q-50 0-50 40" fill="none" {S}/>'
            + ''.join(f'<path d="M{990 + i * 14} {300 + i * 10}l20 18" stroke="{FJORD}" stroke-width="4" stroke-linecap="round"/>' for i in range(3))
            + boble(960, 130, 2.4) + gnist(130, 140) + gnist(720, 120, 0.8))


def mat():
    return (f'<ellipse cx="400" cy="330" rx="210" ry="110" fill="{HVIT}" {S}/><ellipse cx="400" cy="320" rx="150" ry="74" fill="{PAPIR}" {S}/>'
            f'<ellipse cx="350" cy="310" rx="60" ry="30" fill="{ROGN}" {S}/><circle cx="450" cy="300" r="24" fill="{MOSE}" {S}/><circle cx="470" cy="335" r="18" fill="{MOSE}" {S}/><ellipse cx="410" cy="345" rx="40" ry="16" fill="{SOL}" {S}/>'
            f'<path d="M160 230v170M150 230v50q10 10 20 0v-50" fill="none" {S}/><path d="M650 230v170" {S}/><path d="M650 230q30 20 0 80" fill="{GRA}" {S}/>'
            + kort(740, 110, 240, 300, HVIT, 18) + tekst(770, 155, 'Uke 48', 22, 800)
            + ''.join(tekst(770, 200 + i * 44, d, 17, 700, FJORD) + linjer(830, 190 + i * 44, [110], 0, GRA, 12) for i, d in enumerate(['Man', 'Tir', 'Ons', 'Tor', 'Fre']))
            + boble(990, 360, 2) + gnist(130, 120) + gnist(700, 450, 0.6))


def reise():
    return (f'<rect x="200" y="200" width="300" height="230" rx="26" fill="{ROGN}" {S}/><path d="M290 200v-40q0-16 16-16h88q16 0 16 16v40" fill="none" {S}/>'
            f'<path d="M260 200v230M440 200v230" stroke="{INK}" stroke-width="4"/><circle cx="350" cy="300" r="34" fill="{SOL}" {S}/><circle cx="260" cy="440" r="14" fill="{INK}"/><circle cx="440" cy="440" r="14" fill="{INK}"/>'
            f'<path d="M560 180l130-40 130 40 130-40v260l-130 40-130-40-130 40z" fill="{IS}" {S}/><path d="M690 140v260M820 180v260" {S}/>'
            f'<path d="M600 330q60-90 140-40t150-70" fill="none" stroke="{FJORD}" stroke-width="5" stroke-dasharray="12 12" stroke-linecap="round"/>'
            f'<path d="M890 230a34 34 0 1 0-68 0c0 30 34 60 34 60s34-30 34-60z" fill="{ROGN}" {S}/><circle cx="856" cy="228" r="12" fill="#fff" {S}/>'
            + boble(990, 330, 2.2) + gnist(130, 130) + gnist(560, 110, 0.8))


def slekt():
    p = lambda x, y, c: f'<circle cx="{x}" cy="{y}" r="34" fill="{c}" {S}/><circle cx="{x - 10}" cy="{y - 4}" r="3.5" fill="{INK}"/><circle cx="{x + 10}" cy="{y - 4}" r="3.5" fill="{INK}"/><path d="M{x - 9} {y + 10}q9 6 18 0" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    return (f'<path d="M450 430V290" stroke="#8A5A33" stroke-width="30" stroke-linecap="round"/>'
            f'<path d="M450 300L300 230M450 300l150-70M300 230l-70-80M300 230l70-80M600 230l-70-80M600 230l70-80" stroke="#8A5A33" stroke-width="12" stroke-linecap="round"/>'
            + p(450, 300, SOLL) + p(300, 230, IS) + p(600, 230, ROGNL) + p(230, 140, LYNG) + p(370, 140, SOLL) + p(530, 140, IS) + p(670, 140, LYNG)
            + f'<g transform="rotate(6 880 260)">{kort(770, 150, 220, 260, SOLL, 10)}<path d="M800 200q20-14 40 0t40 0t40 0t40 0M800 250q20-14 40 0t40 0t40 0M800 300q20-14 40 0t40 0t40 0t40 0M800 350q20-14 40 0t40 0" fill="none" stroke="#8A5A33" stroke-width="3" stroke-linecap="round"/></g>'
            + boble(1010, 360, 2) + gnist(130, 120) + gnist(720, 450, 0.6))


def strikk():
    return (f'<circle cx="360" cy="320" r="120" fill="{ROGN}" {S}/>'
            + ''.join(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="3.5" stroke-linecap="round"/>' for d in ['M260 260q100 40 200-20', 'M250 320q110 40 220-10', 'M270 380q90 30 180-10', 'M320 205q-30 110 20 230', 'M400 205q40 110-10 230'])
            + f'<path d="M480 340q80 40 140-30t140 0" fill="none" stroke="{ROGN}" stroke-width="5" stroke-linecap="round"/>'
            f'<path d="M560 120l200 300M800 120L600 420" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><circle cx="560" cy="120" r="14" fill="{SOL}" {S}/><circle cx="800" cy="120" r="14" fill="{SOL}" {S}/>'
            f'<path d="M620 300h120v60q-60 30-120 0z" fill="{IS}" {S}/>' + ''.join(f'<path d="M{636 + i * 20} 310l8 12 8-12" fill="none" stroke="{FJORD}" stroke-width="3"/>' for i in range(5))
            + boble(960, 300, 2.4) + gnist(140, 130) + gnist(700, 450, 0.6) + gnist(1100, 90, 0.8))


def samling():
    ikoner = [('Regnskap', SOLL), ('Styret', IS), ('Huset', LYNG), ('Bilen', ROGNL), ('Hytta', IS), ('Spill', SOLL)]
    s = ''
    for i, (navn, c) in enumerate(ikoner):
        x, y = 120 + (i % 3) * 230, 90 + (i // 3) * 190
        s += f'<g transform="rotate({[-4, 3, -2, 4, -3, 2][i]} {x + 100} {y + 80})">{kort(x, y, 200, 160, c, 20)}{tekst(x + 100, y + 140, navn, 22, 800, INK, "middle")}'
        s += {0: f'<rect x="{x + 60}" y="{y + 30}" width="80" height="70" rx="8" fill="{HVIT}" {S}/>' + ''.join(f'<rect x="{x + 72 + j * 20}" y="{y + 90 - h}" width="14" height="{h}" fill="{FJORD}"/>' for j, h in enumerate([30, 50, 20])),
              1: f'<rect x="{x + 60}" y="{y + 26}" width="80" height="80" rx="8" fill="{HVIT}" {S}/>' + linjer(x + 74, y + 44, [52, 40, 52], 18),
              2: f'<path d="M{x + 55} {y + 105}v-45l45-35 45 35v45z" fill="{SOL}" {S}/>',
              3: f'<path d="M{x + 40} {y + 95}v-20q0-10 10-12l20-4 20-24h40l24 26 18 4q8 2 8 10v20z" fill="{FJORD}" {S}/><circle cx="{x + 70}" cy="{y + 98}" r="12" fill="{INK}"/><circle cx="{x + 135}" cy="{y + 98}" r="12" fill="{INK}"/>',
              4: f'<path d="M{x + 60} {y + 105}v-40l40-30 40 30v40z" fill="{ROGN}" {S}/><rect x="{x + 88}" y="{y + 75}" width="24" height="30" fill="{SOL}" {S}/>',
              5: f'<rect x="{x + 65}" y="{y + 30}" width="70" height="70" rx="12" fill="{HVIT}" {S}/>' + ''.join(f'<circle cx="{x + 100 + dx}" cy="{y + 65 + dy}" r="7" fill="{INK}"/>' for dx, dy in [(-18, -18), (18, 18), (0, 0)])}[i]
        s += '</g>'
    return s + boble(900, 300, 3) + gnist(1100, 110, 0.9) + gnist(830, 120, 0.7)


WORKSHOPS = {
    'husholdningsregnskap': (regnskap, 'Husholdningsregnskap med Claude', 'Et regnskapsark for november med utgifter og «Igjen: 4 150» markert i grønt, et søylediagram, en kvittering og en stabel med mynter. Boble smiler til høyre.', SOLL),
    'styrearbeid': (styre, 'Styrearbeid i borettslaget eller foreningen', 'En utklippstavle med sakslisten til et styremøte tirsdag kl. 19, der to saker er krysset av, og to boligblokker ved siden av. Boble står mellom dem.', IS),
    'hus-og-hjem': (hus, 'Hus og hjem: vedlikehold og oppussing', 'Et hus med rødt tak ved siden av en vedlikeholdsliste med punktene rens takrenner, sjekk sluk, mal vinduer og bytt filter. En hammer og Boble ved siden av.', LYNG),
    'bilen': (bil, 'Bilen: fra bruktbilkjøp til service', 'En blå bil og et kort med servicelogg for årene 2024 til 2027, med en grønn hake. Boble nederst til høyre.', ROGNL),
    'sykkelen': (sykkel, 'Sykkelen: vedlikehold og turplanlegging', 'En rød sykkel og en skiftenøkkel som svever ved siden av. Boble smiler til høyre.', IS),
    'hytta': (hytte, 'Hytta: felles oversikt for hele familien', 'En rød hytte med røyk fra pipa foran et snødekt fjell og to grantrær. Boble står ved siden av.', IS),
    'baten': (baat, 'Båten: sesongen fra vårpuss til opplag', 'En seilbåt på blå bølger og en rød og hvit livbøye. Boble smiler til høyre.', IS),
    'leksehjelp': (lekser, 'Leksehjelp: Claude som tålmodig lærer', 'En åpen bok med oppgaven «7 × 8 = ?», en blyant og en grønn tavle med ABC. Boble smiler foran tavla.', SOLL),
    'lag-et-spill': (spill, 'Spill: lag ditt eget spill med Claude', 'En blå spillkontroll, to terninger og en spillbrikke. Boble smiler til høyre.', LYNG),
    'hagen': (hage, 'Hagen: hageplan og såkalender', 'En pallekarm med tre blomster og en blå vannkanne som vanner. Boble svever over.', LYNG),
    'ukemeny': (mat, 'Middag: ukemeny og handleliste', 'En tallerken med fisk, brokkoli og poteter, kniv og gaffel, og et kort med ukemeny for mandag til fredag. Boble nederst til høyre.', SOLL),
    'ferieplanlegging': (reise, 'Ferien: planlegg turen sammen med Claude', 'En rød koffert og et sammenbrettet kart med en stiplet rute til en kartnål. Boble til høyre.', IS),
    'slektsforskning': (slekt, 'Slektsforskning: finn røttene dine', 'Et slektstre med sju smilende ansikter i tre generasjoner, og et gammelt brev med håndskrift. Boble nederst til høyre.', SOLL),
    'strikking': (strikk, 'Strikking og håndarbeid', 'Et rødt garnnøste, to strikkepinner med et lite strikketøy i blått og Boble til høyre.', ROGNL),
}

for wid, (fn, t, d, bg) in WORKSHOPS.items():
    skriv(f'workshops/{wid}.svg', bilde(wid, t, d, fn(), bg))
skriv('workshops/workshops.svg', bilde('workshops', 'Workshops i KI-lappen', 'Seks kort med tegninger: regnskap, styret, huset, bilen, hytta og spill. Boble smiler ved siden av.', samling(), SOLL))
print('Skrev', len(WORKSHOPS) + 1, 'workshop-bilder')


# ---------- Stegene i «Før husholdningsregnskap med Claude» ----------
def steg_hero(nr, tittel, desc, innhold, bg=SOLL):
    skriv(f'husholdningsregnskap/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


steg_hero('01-lag-regnskapsprosjektet', 'Lag regnskapsprosjektet', 'En gul mappe merket «Regnskap» med en lapp med instruksjoner: kategorier, kroner, kort svar. Boble sitter på kanten av mappa.',
          mappe(250, 140, 420, 290, SOL, 'Regnskap')
          + f'<g transform="rotate(5 830 250)">{kort(720, 120, 240, 270, HVIT, 16)}{tekst(745, 165, "Instruksjoner", 20, 800)}'
          + ''.join(f'<circle cx="752" cy="{200 + i * 44}" r="7" fill="{FJORD}"/>' + tekst(770, 207 + i * 44, s, 17) for i, s in enumerate(['Norske kroner', 'Faste kategorier', 'Korte svar', 'Spør hvis usikker'])) + '</g>'
          + boble(560, 92, 1.8) + gnist(150, 130) + gnist(1060, 430, 0.7))

steg_hero('02-hent-tallene-fra-banken', 'Hent tallene fra banken', 'En nettbank på en skjerm med knappen «Eksporter», og en pil til en fil merket «november.csv» der kolonnen med kontonummer er strøket over. Boble ser på.',
          kort(150, 110, 420, 300, HVIT, 18) + f'<path d="M150 160h420" {S}/>' + tekst(180, 145, 'Nettbanken', 18, 800)
          + ''.join(linjer(180, 190 + i * 40, [140], 0, GRA, 12) + linjer(420, 190 + i * 40, [100], 0, GRA, 12) for i in range(4))
          + f'<rect x="380" y="350" width="160" height="42" rx="12" fill="{FJORD}"/>' + tekst(460, 378, 'Eksporter', 18, 700, '#fff', 'middle')
          + f'<path d="M600 260h90M670 240l22 20-22 20" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
          + kort(720, 130, 260, 280, HVIT, 16) + tekst(745, 170, 'november.csv', 19, 800)
          + ''.join(f'<path d="M745 {200 + i * 36}h210" stroke="#D5D9E1" stroke-width="2"/>' for i in range(6))
          + f'<rect x="745" y="190" width="70" height="200" fill="{ROGNL}" opacity=".8"/><path d="M745 200l70 180" stroke="{ROGN}" stroke-width="5" stroke-linecap="round"/>'
          + linjer(830, 210, [110, 90, 100, 80, 110], 36)
          + boble(990, 370, 1.8) + gnist(110, 120))

kat = [('Mat', SOL), ('Bolig', IS), ('Transport', LYNG), ('Moro', ROGNL)]
steg_hero('03-sorter-utgiftene', 'Sorter utgiftene i kategorier', 'Fire kurver merket Mat, Bolig, Transport og Moro, med kvitteringer som faller ned i dem. En kvittering med spørsmålstegn er markert i gult. Boble sorterer.',
          ''.join(f'<path d="M{150 + i * 200} 300h160l-20 130H{170 + i * 200}z" fill="{c}" {S}/>' + tekst(230 + i * 200, 380, n, 20, 800, INK, 'middle') for i, (n, c) in enumerate(kat))
          + ''.join(f'<g transform="rotate({r} {x + 30} {y + 40})"><path d="M{x} {y}h60v80l-10-6-10 6-10-6-10 6-10-6-10 6z" fill="{HVIT}" {S}/>{linjer(x + 10, y + 16, [40, 30, 36], 16, GRA, 7)}</g>' for x, y, r in [(200, 160, -10), (400, 120, 8), (600, 170, -5)])
          + f'<g transform="rotate(12 830 160)"><path d="M800 110h60v80l-10-6-10 6-10-6-10 6-10-6-10 6z" fill="{SOLL}" {S}/>{tekst(830, 165, "?", 34, 800, INK, "middle")}</g>'
          + boble(990, 250, 2.4) + gnist(120, 130) + gnist(1100, 450, 0.6))

steg_hero('04-lag-manedsoversikten', 'Lag månedsoversikten', 'Et regneark med kategoriene mat, bolig, transport og moro, summer og en rad «Igjen» markert i grønt, og et kakediagram ved siden av. Boble peker på summen.',
          kort(150, 100, 480, 330, HVIT, 16)
          + ''.join(f'<rect x="180" y="{130 + i * 44}" width="420" height="44" fill="{[PAPIR, HVIT, HVIT, HVIT, HVIT, LYNG][i]}" stroke="#D5D9E1" stroke-width="2"/>' + tekst(196, 160 + i * 44, a, 18, 800 if i in (0, 5) else 400) + tekst(584, 160 + i * 44, b, 18, 800 if i in (0, 5) else 400, INK, 'end')
                    for i, (a, b) in enumerate([('Kategori', 'Kr'), ('Bolig', '14 500'), ('Mat', '8 740'), ('Transport', '2 400'), ('Moro', '1 980'), ('Igjen', '4 150')]))
          + f'<rect x="180" y="130" width="420" height="264" fill="none" stroke="{INK}" stroke-width="3"/>'
          + f'<circle cx="820" cy="270" r="120" fill="{IS}" {S}/><path d="M820 270V150a120 120 0 0 1 108 170z" fill="{SOL}" {S}/><path d="M820 270l108 50a120 120 0 0 1-60 56z" fill="{MOSE}" {S}/><path d="M820 270l48 106a120 120 0 0 1-50 13z" fill="{ROGN}" {S}/>'
          + boble(990, 360, 2) + gnist(120, 120) + gnist(700, 90, 0.7))

steg_hero('05-finn-sparetipsene', 'Finn sparetipsene', 'En sparegris med mynter som faller ned i den, og en liste med tre abonnementer der ett er strøket over. Boble smiler ved siden av.',
          f'<ellipse cx="380" cy="320" rx="170" ry="120" fill="{ROGNL}" {S}/><circle cx="520" cy="300" r="40" fill="{ROGNL}" {S}/><ellipse cx="545" cy="300" rx="18" ry="14" fill="{ROGN}" {S}/>'
          + f'<path d="M280 210l20-50 40 40z" fill="{ROGNL}" {S}/><circle cx="470" cy="270" r="6" fill="{INK}"/><path d="M290 430v20M460 430v20" stroke="{INK}" stroke-width="16" stroke-linecap="round"/><rect x="340" y="196" width="80" height="12" rx="6" fill="{INK}"/>'
          + ''.join(f'<ellipse cx="380" cy="{110 - i * 50}" rx="28" ry="10" fill="{SOL}" {S}/>' for i in range(2))
          + kort(680, 140, 290, 250, HVIT, 16) + tekst(705, 185, 'Abonnementer', 20, 800)
          + ''.join(tekst(705, 235 + i * 48, a, 18) + tekst(945, 235 + i * 48, b, 18, 700, INK, 'end') for i, (a, b) in enumerate([('Strømming', '139'), ('Treningssenter', '549'), ('Avis', '299')]))
          + f'<path d="M700 278h250" stroke="{ROGN}" stroke-width="5" stroke-linecap="round"/>'
          + boble(1000, 330, 1.9) + gnist(130, 130) + gnist(600, 100, 0.7))

steg_hero('06-fast-manedsrutine', 'Fast månedsrutine', 'En kalender med den første dagen i hver måned ringet rundt, en klokke som viser ti minutter, og Boble som holder en kopp kaffe.',
          kort(170, 100, 420, 330, HVIT, 18) + f'<rect x="170" y="100" width="420" height="70" rx="18" fill="{FJORD}" {S}/>' + tekst(380, 147, 'Desember', 28, 800, '#fff', 'middle')
          + ''.join(f'<rect x="{200 + (i % 7) * 54}" y="{190 + (i // 7) * 46}" width="40" height="34" rx="6" fill="{PAPIR}"/>' for i in range(35))
          + f'<circle cx="220" cy="207" r="28" fill="none" stroke="{ROGN}" stroke-width="5"/>' + tekst(220, 214, '1', 20, 800, INK, 'middle')
          + f'<circle cx="780" cy="260" r="110" fill="{HVIT}" {S}/><path d="M780 260V180" stroke="{INK}" stroke-width="6" stroke-linecap="round"/><path d="M780 260l50 20" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
          + f'<path d="M780 150a110 110 0 0 1 95 55L780 260z" fill="{SOL}" opacity=".6"/><circle cx="780" cy="260" r="8" fill="{INK}"/>' + tekst(780, 410, '10 minutter', 22, 800, INK, 'middle')
          + boble(960, 330, 2.2) + f'<path d="M1060 400h40v30q0 16-16 16h-8q-16 0-16-16z" fill="{HVIT}" {S}/><path d="M1100 408q14 0 14 10t-14 10" fill="none" {S}/>'
          + gnist(110, 120) + gnist(660, 450, 0.6))
print('Skrev 6 steg-bilder til husholdningsregnskap')


# ---------- Stegene i «Styrearbeid i borettslaget eller foreningen» ----------
def styre_hero(nr, tittel, desc, innhold, bg=IS):
    skriv(f'styrearbeid/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def dok(x, y, w, h, tittel, rader, rot=0, fyll=HVIT):
    return (f'<g transform="rotate({rot} {x + w / 2} {y + h / 2})">{kort(x, y, w, h, fyll, 16)}{tekst(x + 24, y + 44, tittel, 20, 800)}'
            + linjer(x + 24, y + 70, rader, 28, GRA, 12) + '</g>')


blokker = (''.join(f'<path d="M{x} 450v-{h}h{w}v{h}z" fill="{c}" {S}/>' + ''.join(f'<rect x="{x + 14 + (j % 3) * (w / 3 - 4)}" y="{450 - h + 18 + (j // 3) * 40}" width="{w / 3 - 18}" height="22" rx="4" fill="{HVIT}" {S}/>' for j in range(int((h - 30) // 40) * 3))
                   for x, w, h, c in [(860, 130, 210, SOLL), (1000, 120, 160, IS)]))

styre_hero('01-lag-styreprosjektet', 'Lag styreprosjektet', 'En blå mappe merket «Styret» med vedtektene og husordensreglene stikkende opp, og to boligblokker ved siden av. Boble sitter på mappa.',
           dok(300, 90, 220, 260, 'Vedtekter', [150, 120, 160, 100, 140], -8) + dok(470, 110, 220, 250, 'Husorden', [140, 160, 110, 150], 7)
           + mappe(250, 220, 480, 230, FJORD) + tekst(490, 360, 'Styret', 34, 800, '#fff', 'middle')
           + blokker + boble(640, 160, 1.8) + gnist(150, 120) + gnist(780, 90, 0.7))

styre_hero('02-skriv-innkallingen', 'Skriv innkallingen til styremøtet', 'En innkalling til styremøte med fire nummererte saker, og en konvolutt og en kalender ved siden av. Boble smiler.',
           kort(170, 80, 400, 360, HVIT, 18) + tekst(200, 130, 'Innkalling', 28, 800) + tekst(200, 162, 'Tirsdag 8. desember kl. 19', 17, 600, '#4A5764')
           + ''.join(f'<rect x="200" y="{190 + i * 52}" width="64" height="32" rx="8" fill="{IS}"/>' + tekst(232, 212 + i * 52, f'Sak {i + 1}', 14, 700, FJORD, 'middle') + linjer(280, 201 + i * 52, [[220, 180, 240, 120][i]], 0, GRA, 12) for i in range(4))
           + f'<rect x="640" y="230" width="230" height="150" rx="12" fill="{SOLL}" {S}/><path d="M640 242l115 80 115-80" fill="none" {S}/>'
           + kort(680, 80, 150, 120, HVIT, 14) + f'<rect x="680" y="80" width="150" height="36" rx="14" fill="{ROGN}" {S}/>' + tekst(755, 172, '8', 44, 800, INK, 'middle')
           + boble(940, 300, 2.2) + gnist(120, 120) + gnist(900, 90, 0.8))

styre_hero('03-fra-stikkord-til-referat', 'Fra stikkord til ferdig referat', 'En gul lapp med stikkord og en pil til et ferdig referat med tre vedtak markert med grønne haker. Boble i midten.',
           f'<g transform="rotate(-6 300 260)"><rect x="180" y="140" width="240" height="240" fill="{SOL}" {S}/>'
           + ''.join(f'<path d="M205 {195 + i * 40}q40-12 80 0t80 0" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>' for i in range(4)) + '</g>'
           + f'<path d="M470 270h110M560 250l22 20-22 20" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
           + kort(630, 90, 330, 350, HVIT, 18) + tekst(660, 140, 'Referat', 26, 800)
           + ''.join(hake(678, 190 + i * 70, 16) + tekst(706, 186 + i * 70, 'Vedtak', 16, 800) + linjer(706, 198 + i * 70, [[200, 170, 220][i]], 0, GRA, 10) for i in range(3))
           + boble(480, 120, 1.8) + gnist(120, 120) + gnist(1060, 430, 0.7))

styre_hero('04-svar-pa-e-post', 'Svar på e-post fra beboere og medlemmer', 'En innboks med tre e-poster fra beboere, og et svarutkast med knappen «Send» som du trykker selv. Boble smiler.',
           kort(160, 100, 360, 320, HVIT, 18) + tekst(190, 145, 'Innboks', 24, 800)
           + ''.join(f'<rect x="185" y="{170 + i * 72}" width="310" height="58" rx="12" fill="{[SOLL, PAPIR, PAPIR][i]}" stroke="#D5D9E1" stroke-width="2"/><circle cx="212" cy="{199 + i * 72}" r="14" fill="{[ROGN, FJORD, MOSE][i]}"/>' + linjer(236, 186 + i * 72, [[180, 150, 200][i], [120, 160, 100][i]], 18, GRA, 9) for i in range(3))
           + kort(590, 130, 330, 290, HVIT, 18) + tekst(620, 175, 'Svar', 22, 800) + linjer(620, 200, [260, 230, 250, 180, 220], 28, GRA, 11)
           + f'<rect x="780" y="360" width="110" height="40" rx="12" fill="{FJORD}"/>' + tekst(835, 387, 'Send', 17, 700, '#fff', 'middle')
           + boble(960, 300, 2.2) + gnist(120, 120) + gnist(560, 90, 0.7))

mnd = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
import math
hjulsvg = ''
for i, m in enumerate(mnd):
    a0, a1 = math.radians(i * 30 - 90), math.radians((i + 1) * 30 - 90)
    x0, y0, x1, y1 = 480 + 190 * math.cos(a0), 270 + 190 * math.sin(a0), 480 + 190 * math.cos(a1), 270 + 190 * math.sin(a1)
    c = [SOLL, IS, LYNG, ROGNL][i % 4] if i in (2, 3, 4, 9) else HVIT
    hjulsvg += f'<path d="M480 270L{x0:.0f} {y0:.0f}A190 190 0 0 1 {x1:.0f} {y1:.0f}z" fill="{c}" {S}/>'
    am = math.radians(i * 30 - 75)
    hjulsvg += tekst(480 + 150 * math.cos(am), 277 + 150 * math.sin(am), m, 20, 800, INK, 'middle')
styre_hero('05-lag-arshjulet', 'Lag årshjulet for styret', 'Et årshjul delt i tolv måneder der mars, april, mai og oktober er farget, og Boble som peker på april.',
           hjulsvg + f'<circle cx="480" cy="270" r="70" fill="{FJORD}" {S}/>' + tekst(480, 280, 'Året', 26, 800, '#fff', 'middle')
           + kort(760, 150, 230, 200, HVIT, 16) + tekst(785, 192, 'April', 22, 800) + tekst(785, 225, 'Generalforsamling', 16, 600, FJORD) + linjer(785, 245, [160, 120], 26)
           + boble(960, 360, 2) + gnist(140, 120) + gnist(1080, 110, 0.8))

styre_hero('06-skriv-arsberetningen', 'Skriv årsberetningen', 'En stabel med referater fra året og en ferdig årsberetning med et gult merke der det står «Sjekk». Boble smiler.',
           ''.join(dok(180 + i * 18, 160 - i * 18, 220, 260, 'Referat', [150, 120, 160, 100], [-6, -2, 3][i]) for i in range(3))
           + f'<path d="M500 270h100M580 250l22 20-22 20" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
           + kort(640, 80, 300, 370, HVIT, 18) + tekst(668, 130, 'Årsberetning', 24, 800) + linjer(668, 155, [230, 200, 240, 180], 28)
           + f'<rect x="668" y="285" width="200" height="40" rx="10" fill="{SOLL}" stroke="{SOL}" stroke-width="3"/>' + tekst(768, 312, '[SJEKK] Økonomi', 16, 800, INK, 'middle') + linjer(668, 350, [220, 160], 28)
           + boble(980, 360, 2) + gnist(130, 110) + gnist(1080, 110, 0.8))
print('Skrev 6 steg-bilder til styrearbeid')


# ---------- Avanserte workshops fra videoen om design med Claude (nr. 24–27) ----------
def ds_ark(x, y, s=1.0, aksent=SOL):
    """Et designsystem-ark: fargeprøver, «Aa», logo og knapper."""
    g = f'<g transform="translate({x} {y}) scale({s})">' + kort(0, 0, 300, 330, HVIT, 22)
    g += tekst(24, 44, 'Designsystem', 24, 800)
    for i, c in enumerate([FJORD, aksent, MOSE, IS]):
        g += f'<rect x="{24 + i * 64}" y="66" width="52" height="52" rx="12" fill="{c}" {S}/>'
    g += tekst(24, 182, 'Aa', 52, 800) + tekst(120, 182, 'Aa', 40, 400, FJORD)
    g += f'<circle cx="250" cy="166" r="26" fill="{SOL}" {S}/><path d="M238 170q12 10 24 0" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
    g += f'<rect x="24" y="222" width="120" height="44" rx="12" fill="{FJORD}" {S}/>{tekst(84, 251, "Knapp", 18, 800, HVIT, "middle")}'
    g += f'<rect x="158" y="222" width="118" height="44" rx="12" fill="{HVIT}" {S}/>{tekst(217, 251, "Knapp", 18, 800, INK, "middle")}'
    g += linjer(24, 290, [240, 180], 18)
    return g + '</g>'


def plakat(x, y, w, h, fyll=HVIT, topp=FJORD, rot=0, grå=False):
    t = f'<g transform="rotate({rot} {x + w / 2} {y + h / 2})">' + kort(x, y, w, h, fyll, 16)
    t += f'<rect x="{x + 16}" y="{y + 16}" width="{w - 32}" height="{h * 0.38}" rx="10" fill="{GRA if grå else topp}"/>'
    return t + linjer(x + 16, y + h * 0.38 + 34, [w - 50, w - 80, w - 64], 20) + '</g>'


def designsystem_motiv():
    return ds_ark(380, 70, 1.0) + gnist(330, 120, 0.8) + gnist(760, 360, 0.6) + boble(760, 180, 3)


def nettside_motiv():
    s = kort(300, 70, 540, 330, HVIT, 22) + f'<path d="M300 116h540" {S}/>' + ''.join(f'<circle cx="{330 + i * 26}" cy="93" r="8" fill="{c}"/>' for i, c in enumerate([ROGN, SOL, MOSE]))
    s += f'<rect x="330" y="140" width="260" height="30" rx="8" fill="{INK}"/>' + linjer(330, 190, [240, 200], 20) + f'<rect x="330" y="250" width="140" height="44" rx="12" fill="{FJORD}" {S}/>'
    s += f'<rect x="620" y="140" width="190" height="150" rx="16" fill="{SOLL}" {S}/><circle cx="715" cy="215" r="40" fill="{SOL}" {S}/>'
    s += ''.join(f'<rect x="{330 + i * 166}" y="320" width="150" height="56" rx="12" fill="{IS}" {S}/>' for i in range(3))
    return s + boble(880, 260, 2.6)


def sosiale_motiv():
    s = ''
    for i, (c, r) in enumerate([(SOLL, -6), (IS, 0), (ROGNL, 6)]):
        x = 300 + i * 170
        s += f'<g transform="rotate({r} {x + 90} 240)">' + kort(x, 110, 180, 260, HVIT, 26) + f'<rect x="{x + 16}" y="140" width="148" height="148" rx="14" fill="{c}" {S}/>' + linjer(x + 16, 306, [120, 90], 20) + '</g>'
    s += f'<g transform="translate(600 120)"><path d="M0 -14c-8-14-30-10-30 6 0 16 30 30 30 30s30-14 30-30c0-16-22-20-30-6z" fill="{ROGN}" {S}/></g>' + hake(470, 110)
    return s + boble(880, 270, 2.6)


def video_motiv():
    s = kort(300, 90, 440, 280, INK, 22) + f'<path d="M490 190v80l70-40z" fill="{SOL}" {S}/>'
    s += f'<rect x="300" y="390" width="440" height="20" rx="10" fill="{SAND}" {S}/><rect x="300" y="390" width="180" height="20" rx="10" fill="{FJORD}" {S}/>'
    s += ''.join(f'<rect x="{770}" y="{100 + i * 92}" width="110" height="74" rx="12" fill="{c}" {S}/>' for i, c in enumerate([IS, SOLL, LYNG]))
    return s + boble(900, 300, 2.4)


AVANSERT = {
    'designsystem': (designsystem_motiv, 'Ditt eget designsystem', 'Et designsystem-ark med fargeprøver, to «Aa» i ulike fonter, en logo og to knapper. Boble smiler til høyre.', SOLL),
    'nettside-med-inspirasjon': (nettside_motiv, 'Nettside med inspirasjon', 'En nettleser med en landingsside: overskrift, tekst, en blå knapp, et bilde med en sol og tre kort. Boble til høyre.', IS),
    'sosiale-medier-bilder': (sosiale_motiv, 'Bilder til sosiale medier', 'Tre innlegg i vifte med ulike farger, et hjerte og en grønn hake på det beste. Boble til høyre.', ROGNL),
    'video-og-animasjon': (video_motiv, 'Video og animasjon', 'En videoskjerm med en gul avspillingsknapp, en tidslinje og tre storyboard-ruter ved siden av. Boble til høyre.', LYNG),
}
for wid, (fn, t, d, bg) in AVANSERT.items():
    skriv(f'workshops/{wid}.svg', bilde(wid, t, d, fn(), bg))


def ds_hero(nr, tittel, desc, innhold, bg=SOLL):
    skriv(f'designsystem/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


ds_hero('01-hva-er-et-designsystem', 'Hva et designsystem er', 'Et ark merket «Designsystem» med fire fargeprøver, to bokstaver «Aa» i ulike fonter, en logo og to knapper. Ved siden av står tre grå, like plakater, og Boble peker på arket.',
        plakat(90, 150, 150, 210, HVIT, GRA, -5, True) + plakat(170, 170, 150, 210, HVIT, GRA, 3, True) + plakat(250, 150, 150, 210, HVIT, GRA, -2, True)
        + tekst(245, 420, 'Ser ut som alle andre', 20, 700, '#7A8591', 'middle') + ds_ark(470, 80, 1.05) + boble(830, 220, 2.8))
ds_hero('02-start-fra-nettsiden', 'Start fra nettsiden og logoen du har', 'En nettleser med en enkel nettside for et bakeri, og en pil til et designsystem-ark med fargeprøver og fonter hentet fra siden. Boble holder en lupe.',
        kort(80, 100, 360, 280, HVIT, 22) + f'<path d="M80 144h360" {S}/>' + tekst(110, 130, 'dinnettside.no', 16, 700, '#7A8591')
        + f'<circle cx="150" cy="210" r="40" fill="{SOL}" {S}/><path d="M130 212q20 14 40 0" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>' + tekst(210, 205, 'Bakeriet', 30, 800, FJORD) + linjer(210, 225, [160, 120], 20)
        + f'<rect x="110" y="290" width="130" height="44" rx="12" fill="{FJORD}" {S}/>' + f'<path d="M460 240h80" {S} fill="none"/><path d="M530 226l16 14-16 14" {S} fill="none"/>'
        + ds_ark(570, 85, 0.95) + f'<g transform="translate(950 250)"><circle r="40" fill="{HVIT}" {S}/><path d="M28 28l40 40" stroke="{INK}" stroke-width="10" stroke-linecap="round"/></g>' + boble(880, 330, 2.0))
ds_hero('03-finn-stilen-med-referanser', 'Finn stilen med referanser du liker', 'Tre små stilkort med ulike farger og fonter, og piler fra fargene på det ene og fonten på det andre ned til et nytt, blandet kort. Boble smiler, og en pensel står ved siden av.',
        ''.join(kort(110 + i * 230, 60, 200, 150, c, 20) + tekst(150 + i * 230, 120, 'Aa', 40 if i != 1 else 48, 800 if i != 1 else 400, INK) + ''.join(f'<rect x="{150 + i * 230 + j * 40}" y="150" width="30" height="30" rx="8" fill="{f}" {S}/>' for j, f in enumerate(p))
                for i, (c, p) in enumerate([(IS, [FJORD, MOSE, HVIT]), (SOLL, [ROGN, SOL, INK]), (LYNG, [MOSE, SOL, FJORD])]))
        + f'<path d="M210 220q40 60 140 80M440 220q0 40-40 80M670 220q-40 60-140 80" fill="none" stroke="{INK}" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>'
        + kort(320, 300, 280, 120, HVIT, 20) + tekst(350, 370, 'Aa', 48, 400) + ''.join(f'<rect x="{430 + j * 40}" y="340" width="30" height="30" rx="8" fill="{f}" {S}/>' for j, f in enumerate([FJORD, MOSE, HVIT])) + f'<rect x="440" y="385" width="100" height="22" rx="8" fill="{ROGN}" {S}/>'
        + boble(880, 250, 2.8) + f'<path d="M980 220l60-90" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M1032 140l22-30 10 8-18 32z" fill="{ROGN}" {S}/>')
ds_hero('04-velg-fonter', 'Velg fonter som har æ, ø og å', 'Tre fontprøver med «Æ Ø Å» i ulike skrifter. To har grønn hake, og én mangler Ø og har rødt kryss. Boble holder en lupe over prøvene.',
        ''.join(kort(100 + i * 250, 130, 220, 200, HVIT, 22) + tekst(210 + i * 250, 250, t, 56, w, INK, 'middle') for i, (t, w) in enumerate([('Æ Ø Å', 800), ('Æ ▯ Å', 400), ('Æ Ø Å', 400)]))
        + hake(300, 140) + f'<circle cx="550" cy="140" r="22" fill="{ROGN}"/><path d="M541 131l18 18M559 131l-18 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' + hake(800, 140)
        + tekst(460, 390, 'Blåbærsyltetøy på Ærøy', 26, 700, FJORD, 'middle') + boble(900, 230, 2.6))
ds_hero('05-logo-og-maskot', 'Lag logo og maskot', 'Et rutenett med seks små logoskisser for et bakeri, der én med en bolle og en sol er ringet inn i gult. Ved siden av står en liten maskot formet som en bolle som vinker. Boble applauderer.',
        ''.join(kort(100 + (i % 3) * 150, 80 + (i // 3) * 160, 130, 130, HVIT, 18) + tekst(112 + (i % 3) * 150, 104 + (i // 3) * 160, str(i + 1), 16, 800, '#7A8591') for i in range(6))
        + f'<circle cx="165" cy="150" r="28" fill="{IS}" {S}/>' + f'<rect x="290" y="125" width="50" height="50" rx="10" fill="{FJORD}" {S}/>' + f'<path d="M440 175l25-50 25 50z" fill="{MOSE}" {S}/>'
        + f'<ellipse cx="165" cy="320" rx="38" ry="24" fill="{SAND}" {S}/>' + f'<circle cx="315" cy="300" r="20" fill="{SOL}" {S}/><ellipse cx="315" cy="330" rx="38" ry="20" fill="{SAND}" {S}/>' + f'<path d="M440 330q25-60 50 0z" fill="{ROGN}" {S}/>'
        + f'<rect x="242" y="232" width="146" height="146" rx="22" fill="none" stroke="{SOL}" stroke-width="8"/>'
        + f'<g transform="translate(640 200)"><ellipse cx="80" cy="110" rx="90" ry="62" fill="{SAND}" {S}/><circle cx="55" cy="100" r="7" fill="{INK}"/><circle cx="105" cy="100" r="7" fill="{INK}"/><path d="M62 125q18 14 36 0" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/><path d="M165 90l30-40" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="20" r="28" fill="{SOL}" {S}/></g>'
        + boble(940, 300, 2.2) + gnist(1000, 230, 0.7))
ds_hero('06-lagre-og-gjenbruk', 'Lagre designsystemet og bruk det igjen', 'Et designsystem-ark i midten med piler ut til en plakat, en nettside og et innlegg på mobil, som alle har de samme fargene og logoen. Boble holder en nøkkel.',
        ds_ark(450, 90, 0.9) + f'<path d="M440 230h-90M730 160h90M730 320h90" {S} fill="none" stroke-dasharray="10 10"/>'
        + plakat(170, 120, 160, 230, HVIT, FJORD, -4) + f'<circle cx="250" cy="175" r="22" fill="{SOL}" {S}/>'
        + kort(840, 90, 220, 140, HVIT, 16) + f'<rect x="860" y="112" width="120" height="18" rx="6" fill="{FJORD}"/>' + linjer(860, 145, [170, 140], 18) + f'<rect x="860" y="190" width="70" height="26" rx="8" fill="{SOL}" {S}/>'
        + kort(860, 260, 110, 180, HVIT, 20) + f'<rect x="874" y="280" width="82" height="80" rx="10" fill="{FJORD}" {S}/><circle cx="915" cy="320" r="16" fill="{SOL}" {S}/>' + linjer(874, 378, [80, 60], 18)
        + boble(1010, 330, 2.0) + f'<g transform="translate(1070 430)"><circle r="16" fill="{SOL}" {S}/><path d="M16 0h40M44 0v14M54 0v10" {S} fill="none"/></g>')
print('Skrev bildene til de avanserte workshopene')


# ---------- Stegene i «Nettside med inspirasjon» ----------
def ns_hero(nr, tittel, desc, innhold, bg=IS):
    skriv(f'nettside-med-inspirasjon/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def side(x, y, w=200, h=150, topp=FJORD, bilde_farge=SOLL, rot=0):
    """En liten nettside: topplinje, overskrift, bilde og knapp."""
    return (f'<g transform="rotate({rot} {x + w / 2} {y + h / 2})">' + kort(x, y, w, h, HVIT, 14, 4) + f'<path d="M{x} {y + 24}h{w}" {S}/>'
            + f'<rect x="{x + 14}" y="{y + 38}" width="{w * 0.45}" height="14" rx="5" fill="{INK}"/>' + linjer(x + 14, y + 62, [w * 0.4, w * 0.3], 16, GRA, 8)
            + f'<rect x="{x + 14}" y="{y + h - 36}" width="{w * 0.3}" height="22" rx="7" fill="{topp}"/>'
            + f'<rect x="{x + w * 0.56}" y="{y + 36}" width="{w * 0.36}" height="{h - 54}" rx="10" fill="{bilde_farge}" {S}/></g>')


def stift(x, y, c=ROGN):
    return f'<circle cx="{x}" cy="{y}" r="10" fill="{c}" {S}/>'


ns_hero('01-samle-sider-du-liker', 'Samle sider du liker', 'Tre skjermbilder av nettsider festet på en oppslagstavle med tegnestifter, og en lapp der det står «Helt øverst, så bilder, så bestill». Boble peker på tavla.',
        f'<rect x="80" y="50" width="760" height="380" rx="20" fill="{SAND}" {S}/>' + side(120, 90, 200, 150, FJORD, SOLL, -3) + stift(220, 92) + side(350, 80, 200, 150, MOSE, IS, 2) + stift(450, 82, SOL)
        + side(580, 100, 200, 150, ROGN, LYNG, -2) + stift(680, 102, MOSE)
        + f'<g transform="rotate(-3 300 340)"><rect x="200" y="280" width="320" height="120" rx="10" fill="{SOLL}" {S}/>{tekst(220, 320, "Helt øverst,", 22, 700)}{tekst(220, 350, "så bilder,", 22, 700)}{tekst(220, 380, "så bestill", 22, 700)}</g>'
        + boble(900, 260, 2.6))
ns_hero('02-forklar-malet', 'Forklar målet og hvem siden er for', 'En blink med en pil midt i, merket «Bestill kake», og tre små personer under: en bestemor, en ung far og en kollega. Boble holder pilen.',
        ''.join(f'<circle cx="420" cy="190" r="{r}" fill="{c}" {S}/>' for r, c in [(140, HVIT), (100, ROGNL), (60, HVIT), (24, ROGN)])
        + f'<path d="M420 190l220-120" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M625 60l30-10-8 30" fill="{SOL}" {S}/>'
        + f'<rect x="330" y="350" width="180" height="40" rx="12" fill="{FJORD}" {S}/>' + tekst(420, 377, 'Bestill kake', 18, 800, HVIT, 'middle')
        + ''.join(f'<g transform="translate({x} 330)"><circle cx="0" cy="0" r="22" fill="{hud}" {S}/><path d="M-30 70q0-40 30-40t30 40z" fill="{c}" {S}/><circle cx="-7" cy="-2" r="3" fill="{INK}"/><circle cx="7" cy="-2" r="3" fill="{INK}"/></g>' for x, hud, c in [(620, '#F1C7A3', ROGN), (720, '#8D5A3B', MOSE), (820, '#E0AC8A', FJORD)])
        + boble(940, 150, 2.4))
ns_hero('03-tekst-som-ikke-hores-ki-skrevet-ut', 'Få tekst som ikke høres KI-skrevet ut', 'To overskrifter side om side. Til venstre «Lås opp en sømløs kakeopplevelse» med rødt kryss. Til høyre «Kaken er klar på lørdag» med grønn hake. Boble holder en rød penn.',
        kort(80, 120, 380, 220, HVIT, 20) + tekst(110, 190, 'Lås opp en sømløs', 28, 800, '#7A8591') + tekst(110, 228, 'kakeopplevelse', 28, 800, '#7A8591') + linjer(110, 260, [300, 240], 22)
        + f'<path d="M100 200q130 30 340-10" stroke="{ROGN}" stroke-width="6" fill="none" stroke-linecap="round"/>'
        + f'<circle cx="455" cy="125" r="22" fill="{ROGN}"/><path d="M446 116l18 18M464 116l-18 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'
        + kort(520, 120, 380, 220, HVIT, 20) + tekst(550, 190, 'Kaken er klar', 32, 800, FJORD) + tekst(550, 230, 'på lørdag', 32, 800, FJORD) + linjer(550, 262, [300, 240], 22) + hake(895, 125)
        + boble(950, 260, 2.2) + f'<path d="M1040 330l60-70" stroke="{ROGN}" stroke-width="10" stroke-linecap="round"/>')
ns_hero('04-varianter-og-finpuss', 'Be om varianter og finpuss på lerretet', 'Tre små versjoner av samme nettside side om side, merket A, B og C. Versjon B har en gul ring rundt seg og en grønn hake. Boble peker på B.',
        ''.join(side(90 + i * 260, 140, 220, 170, FJORD, c) + tekst(200 + i * 260, 360, l, 30, 800, INK, 'middle') for i, (l, c) in enumerate([('A', SOLL), ('B', IS), ('C', LYNG)]))
        + f'<rect x="336" y="126" width="248" height="198" rx="20" fill="none" stroke="{SOL}" stroke-width="8"/>' + hake(580, 130) + boble(900, 260, 2.6))
ns_hero('05-legg-til-ekte-bilder', 'Legg til ekte bilder', 'En nettside der bildefeltet øverst er en grå boks med et kryss. En pil fra et kamera og en pil fra et lite bildemodell-ikon peker inn i boksen. Boble holder kameraet.',
        kort(360, 70, 420, 330, HVIT, 20) + f'<path d="M360 110h420" {S}/>' + f'<rect x="390" y="130" width="360" height="160" rx="12" fill="{GRA}" {S}/><path d="M390 130l360 160M750 130L390 290" stroke="{HVIT}" stroke-width="4"/>'
        + linjer(390, 312, [260, 200], 20) + f'<rect x="390" y="352" width="110" height="30" rx="8" fill="{FJORD}"/>'
        + f'<g transform="translate(130 160)"><rect x="0" y="20" width="150" height="100" rx="18" fill="{FJORD}" {S}/><rect x="45" y="0" width="60" height="28" rx="8" fill="{FJORD}" {S}/><circle cx="75" cy="70" r="30" fill="{IS}" {S}/><circle cx="75" cy="70" r="12" fill="{INK}"/></g>'
        + f'<path d="M290 220h80" {S} fill="none"/><path d="M360 206l16 14-16 14" {S} fill="none"/>'
        + f'<g transform="translate(860 120)"><rect width="120" height="90" rx="14" fill="{SOLL}" {S}/><path d="M14 76l30-34 22 22 16-14 24 26z" fill="{MOSE}" {S}/><circle cx="90" cy="26" r="10" fill="{SOL}" {S}/></g>'
        + f'<path d="M850 190l-60 20" {S} fill="none"/><path d="M800 196l-14 16 20 4" {S} fill="none"/>' + boble(900, 300, 2.2))
ns_hero('06-sjekk-og-publiser', 'Sjekk siden og publiser den', 'En nettside på PC og den samme på mobil, med en sjekkliste ved siden av med fire grønne haker: lesbar, kontrast, mobil, fakta. En rakett letter i hjørnet. Boble holder en sjekkliste.',
        side(90, 110, 360, 250, FJORD, SOLL) + kort(480, 160, 130, 230, HVIT, 22) + f'<rect x="496" y="190" width="98" height="80" rx="10" fill="{SOLL}" {S}/>' + linjer(496, 286, [90, 70], 18) + f'<rect x="496" y="340" width="98" height="30" rx="8" fill="{FJORD}"/>'
        + kort(660, 100, 260, 280, HVIT, 20) + ''.join(hake(700, 150 + i * 60, 18) + tekst(735, 158 + i * 60, t, 22, 700) for i, t in enumerate(['Lesbar', 'Kontrast', 'Mobil', 'Fakta']))
        + f'<g transform="translate(1010 100) rotate(35)"><path d="M0-50q30 30 20 80h-40q-10-50 20-80z" fill="{HVIT}" {S}/><circle cx="0" cy="-10" r="10" fill="{IS}" {S}/><path d="M-20 30l-16 20h20M20 30l16 20h-20" fill="{ROGN}" {S}/></g>'
        + boble(960, 280, 2.2))
print('Skrev bildene til «Nettside med inspirasjon»')


# ---------- Stegene i «Bilder til sosiale medier» ----------
def sm_hero(nr, tittel, desc, innhold, bg=ROGNL):
    skriv(f'sosiale-medier-bilder/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def innlegg(x, y, w=120, h=120, fyll=SOLL, tekstlinjer=True, rot=0):
    return (f'<g transform="rotate({rot} {x + w / 2} {y + h / 2})">' + kort(x, y, w, h, HVIT, 14) + f'<rect x="{x + 10}" y="{y + 10}" width="{w - 20}" height="{h * 0.55}" rx="8" fill="{fyll}"/>'
            + (linjer(x + 10, y + h * 0.55 + 22, [w - 30, w - 50], 14, GRA, 7) if tekstlinjer else '') + '</g>')


def hjerte(x, y, s=1, c=ROGN):
    return f'<path transform="translate({x} {y}) scale({s})" d="M0-6c-6-12-24-8-24 4 0 12 24 24 24 24s24-12 24-24c0-12-18-16-24-4z" fill="{c}" {S}/>'


sm_hero('01-hva-claude-kan-tegne', 'Hva Claude kan tegne, og hva det ikke kan', 'To kolonner. Til venstre, med grønn hake: et innlegg med stor tekst, en karusell med tre ruter og en infografikk med søyler. Til høyre, med en liten kamera-merkelapp: et foto av en kake og et portrett. Boble står i midten.',
        kort(70, 60, 420, 380, HVIT, 22) + hake(470, 70) + kort(100, 90, 160, 160, SOLL, 14) + tekst(180, 160, 'TIPS', 34, 800, FJORD, 'middle') + tekst(180, 200, 'nr. 1', 24, 700, INK, 'middle')
        + ''.join(kort(290 + i * 22, 100 + i * 14, 140, 140, c, 12) for i, c in enumerate([IS, LYNG, SOLL]))
        + kort(100, 280, 360, 130, HVIT, 14) + ''.join(f'<rect x="{130 + i * 70}" y="{390 - h}" width="40" height="{h}" fill="{c}" {S}/>' for i, (h, c) in enumerate([(40, FJORD), (70, MOSE), (90, SOL), (60, ROGN), (100, FJORD)]))
        + boble(530, 230, 2.2)
        + kort(690, 60, 420, 380, HVIT, 22)
        + f'<rect x="720" y="90" width="180" height="180" rx="14" fill="{SOLL}" {S}/><ellipse cx="810" cy="210" rx="60" ry="26" fill="#EAD7B7" {S}/><path d="M760 200q50-80 100 0" fill="{HVIT}" {S}/><circle cx="810" cy="140" r="10" fill="{ROGN}" {S}/>'
        + f'<rect x="920" y="90" width="160" height="180" rx="14" fill="{IS}" {S}/><circle cx="1000" cy="160" r="34" fill="#C68B67" {S}/><path d="M940 270q0-60 60-60t60 60z" fill="{FJORD}" {S}/>'
        + f'<g transform="translate(830 320)"><rect width="140" height="80" rx="16" fill="{INK}"/><circle cx="70" cy="40" r="22" fill="{IS}" stroke="{HVIT}" stroke-width="4"/>{tekst(70, 110, "trenger kamera", 18, 700, INK, "middle")}</g>')
sm_hero('02-referanser-og-budskap', 'Gi referanser og skriv ned budskapet', 'Tre innlegg med hjerter og tall under, der det beste har flest hjerter og en gul stjerne. Ved siden av en gul lapp full av stikkord. Boble leser lappen.',
        ''.join(innlegg(90 + i * 160, 120, 140, 160, c) + hjerte(130 + i * 160, 320, 0.7) + tekst(160 + i * 160, 330, n, 22, 800) for i, (c, n) in enumerate([(IS, '48'), (SOLL, '212'), (LYNG, '61')]))
        + gnist(400, 110, 0.9)
        + f'<g transform="rotate(4 720 240)"><rect x="590" y="100" width="280" height="290" rx="10" fill="{SOLL}" {S}/>' + ''.join(tekst(615, 150 + i * 40, t, 22, 700) for i, t in enumerate(['julekaker!!', 'bestill før 15.', '7 slag', 'glutenfritt også', 'Kari 30 år'])) + '</g>'
        + boble(930, 230, 2.6))
sm_hero('03-mange-varianter', 'Be om mange varianter og velg favorittene', 'Et stort rutenett med tolv små innlegg med nummer. To av dem har gul ring og hjerte. Boble holder et forstørrelsesglass.',
        ''.join(innlegg(90 + (i % 6) * 130, 90 + (i // 6) * 160, 110, 130, [SOLL, IS, LYNG, ROGNL][i % 4], True) + tekst(100 + (i % 6) * 130, 112 + (i // 6) * 160, str(i + 1), 14, 800, INK) for i in range(12))
        + ''.join(f'<rect x="{82 + (i % 6) * 130}" y="{82 + (i // 6) * 160}" width="126" height="146" rx="18" fill="none" stroke="{SOL}" stroke-width="7"/>' + hjerte(180 + (i % 6) * 130, 94 + (i // 6) * 160, 0.6) for i in [3, 8])
        + boble(930, 250, 2.4) + f'<g transform="translate(1060 200)"><circle r="34" fill="{HVIT}" {S}/><path d="M24 24l34 34" stroke="{INK}" stroke-width="9" stroke-linecap="round"/></g>')
sm_hero('04-nar-du-trenger-en-bildemodell', 'Når du trenger en bildemodell', 'Boble sitter ved et bord med en kobling formet som en støpsel, som går til en boks med et lite fjell og en sol, og ut kommer tre fotorealistiske bilder av kaker i en vifte. En liten mynt med «kreditter» ligger ved siden av.',
        boble(90, 200, 2.4) + f'<path d="M210 290q60 0 80-40" stroke="{INK}" stroke-width="5" fill="none"/><g transform="translate(290 220)"><rect x="-6" y="-20" width="40" height="40" rx="8" fill="{SOL}" {S}/><path d="M34-10h14M34 10h14" {S}/></g>'
        + f'<rect x="350" y="150" width="200" height="160" rx="22" fill="{FJORD}" {S}/><path d="M380 280l50-60 35 35 25-20 40 45z" fill="{LYNG}" {S}/><circle cx="500" cy="190" r="16" fill="{SOL}" {S}/>'
        + f'<path d="M560 230h60" {S}/><path d="M612 218l14 12-14 12" {S} fill="none"/>'
        + ''.join(f'<g transform="rotate({r} {720 + i * 130} 230)">' + kort(660 + i * 130, 140, 130, 170, HVIT, 12) + f'<rect x="{670 + i * 130}" y="150" width="110" height="120" rx="8" fill="{c}"/><ellipse cx="{725 + i * 130}" cy="240" rx="40" ry="16" fill="#E6C79A" {S}/><path d="M{695 + i * 130} 232q30-40 60 0" fill="#C8553D" {S}/></g>' for i, (r, c) in enumerate([(-8, SOLL), (0, ROGNL), (8, IS)]))
        + f'<g transform="translate(450 390)"><circle r="30" fill="{SOL}" {S}/>{tekst(0, 8, "kr", 20, 800, INK, "middle")}{tekst(50, 8, "kreditter", 20, 700)}</g>')
sm_hero('05-lag-en-skill', 'Gjør det til en skill du kan bruke igjen', 'Et oppskriftskort merket «Ukens innlegg» med fire punkter, og en pil til en stabel med ferdige innlegg. Boble med kokkelue holder kortet.',
        f'<g transform="rotate(-4 340 250)">' + kort(170, 90, 340, 300, SOLL, 18) + tekst(200, 140, 'Ukens innlegg', 30, 800, FJORD) + ''.join(hake(215, 185 + i * 50, 14) + linjer(245, 180 + i * 50, [200], 22, INK, 8) for i in range(4)) + '</g>'
        + f'<path d="M540 250h90" {S}/><path d="M620 236l16 14-16 14" {S} fill="none"/>'
        + ''.join(innlegg(680 + i * 18, 110 + i * 22, 180, 180, c) for i, c in enumerate([IS, LYNG, ROGNL, SOLL]))
        + boble(950, 290, 2.4) + f'<g transform="translate(985 300)"><path d="M-10 0q-20-30 10-40 10-20 30-5 25-10 30 15 20 10 0 30z" fill="{HVIT}" {S}/><rect x="-6" y="-6" width="56" height="14" rx="4" fill="{HVIT}" {S}/></g>')
print('Skrev bildene til «Bilder til sosiale medier»')


# ---------- Stegene i «Video og animasjon» ----------
def va_hero(nr, tittel, desc, innhold, bg=LYNG):
    skriv(f'video-og-animasjon/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def tidslinje(x, y, w, fylt=0.4):
    return f'<rect x="{x}" y="{y}" width="{w}" height="18" rx="9" fill="{SAND}" {S}/><rect x="{x}" y="{y}" width="{w * fylt}" height="18" rx="9" fill="{FJORD}" {S}/>'


def klapper(x, y):
    return (f'<g transform="translate({x} {y})"><rect x="0" y="24" width="110" height="76" rx="8" fill="{INK}"/><g transform="rotate(-14 0 24)"><rect x="0" y="0" width="110" height="24" rx="4" fill="{HVIT}" {S}/>'
            + ''.join(f'<path d="M{10 + i * 26} 2l14 20" stroke="{INK}" stroke-width="8"/>' for i in range(4)) + '</g></g>')


va_hero('01-designsystem-for-video', 'Lag et designsystem for video', 'Et designsystem-ark for video med en tittelplakat, en undertekst-stripe, en pil som beveger seg og en tidslinje. Boble holder en klapper.',
        kort(120, 70, 620, 350, HVIT, 22) + tekst(150, 115, 'Designsystem: video', 26, 800)
        + f'<rect x="150" y="140" width="260" height="150" rx="12" fill="{FJORD}" {S}/>' + tekst(280, 215, 'Tittel', 34, 800, HVIT, 'middle') + f'<rect x="190" y="235" width="180" height="16" rx="8" fill="{SOL}"/>'
        + f'<rect x="440" y="140" width="270" height="40" rx="10" fill="{INK}"/>' + linjer(458, 155, [200], 20, HVIT, 10)
        + f'<rect x="440" y="200" width="200" height="40" rx="10" fill="{SOL}" {S}/>' + tekst(456, 227, 'Kari, baker', 18, 800)
        + f'<path d="M450 270h180" stroke="{INK}" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/><path d="M650 270h40" {S}/><path d="M680 258l14 12-14 12" {S} fill="none"/>'
        + tidslinje(150, 330, 560, 0.35) + ''.join(f'<rect x="{150 + p * 560 - 3}" y="322" width="6" height="34" rx="3" fill="{ROGN}"/>' for p in [0.2, 0.55, 0.8])
        + boble(860, 230, 2.6) + klapper(960, 140))
va_hero('02-storyboard-forst', 'Storyboard først', 'Seks ruter i to rader, som en tegneserie, med en setning under hver. Én rute har en gul kommentarlapp. Boble peker på kommentaren.',
        ''.join(kort(90 + (i % 3) * 230, 60 + (i // 3) * 190, 200, 120, [IS, SOLL, LYNG, ROGNL, IS, SOLL][i], 14) + tekst(102 + (i % 3) * 230, 84 + (i // 3) * 190, str(i + 1), 16, 800) + linjer(90 + (i % 3) * 230, 196 + (i // 3) * 190, [180, 130], 18, GRA, 8) for i in range(6))
        + f'<g transform="rotate(6 640 300)"><rect x="560" y="230" width="160" height="90" rx="8" fill="{SOL}" {S}/>{tekst(576, 266, "Vis prisene", 20, 800)}{tekst(576, 296, "her!", 20, 800)}</g>'
        + boble(870, 220, 2.6))
va_hero('03-animer-filmen', 'Animer filmen', 'En nettleser som spiller av en film, med en tidslinje og en pil videre til en filmrull merket MP4. Boble holder en fjernkontroll.',
        kort(80, 70, 520, 340, HVIT, 22) + f'<path d="M80 114h520" {S}/>' + ''.join(f'<circle cx="{110 + i * 26}" cy="92" r="8" fill="{c}"/>' for i, c in enumerate([ROGN, SOL, MOSE]))
        + f'<rect x="110" y="134" width="460" height="200" rx="12" fill="{FJORD}" {S}/>' + tekst(340, 225, 'Kaken er klar', 34, 800, HVIT, 'middle') + f'<path d="M320 260v40l34-20z" fill="{SOL}" {S}/>'
        + tidslinje(110, 360, 460, 0.45) + f'<path d="M630 240h90" {S}/><path d="M710 226l16 14-16 14" {S} fill="none"/>'
        + f'<g transform="translate(820 240)"><circle r="80" fill="{INK}"/>' + ''.join(f'<circle cx="{40 * __import__("math").cos(a)}" cy="{40 * __import__("math").sin(a)}" r="16" fill="{HVIT}"/>' for a in [0, 1.256, 2.513, 3.77, 5.026]) + f'<circle r="10" fill="{SOL}"/></g>' + tekst(820, 360, 'MP4', 28, 800, INK, 'middle')
        + boble(960, 300, 2.2))
va_hero('04-tale-musikk-og-lyd', 'Legg på tale, musikk og lyd', 'Tre lydspor under en filmstripe: en mikrofon med bølger, en note og en liten bjelle. Boble har på seg hodetelefoner.',
        f'<rect x="80" y="70" width="700" height="80" rx="10" fill="{INK}"/>' + ''.join(f'<rect x="{100 + i * 112}" y="84" width="96" height="52" rx="6" fill="{c}"/>' for i, c in enumerate([IS, SOLL, LYNG, ROGNL, IS, SOLL]))
        + ''.join(f'<rect x="160" y="{180 + j * 80}" width="620" height="56" rx="12" fill="{HVIT}" {S}/>' + ''.join(f'<rect x="{180 + k * 14}" y="{208 + j * 80 - h / 2}" width="8" height="{h}" rx="4" fill="{c}"/>' for k, h in enumerate([abs(((k * (7 + j * 3)) % 13) - 6) * 5 + 6 for k in range(40)])) for j, c in enumerate([FJORD, MOSE, ROGN]))
        + f'<g transform="translate(110 208)"><rect x="-12" y="-24" width="24" height="36" rx="12" fill="{FJORD}" {S}/><path d="M-20 4q0 20 20 20t20-20M0 24v10" fill="none" {S}/></g>'
        + f'<g transform="translate(110 288)"><circle cx="-6" cy="14" r="10" fill="{MOSE}" {S}/><path d="M4 14v-38l18 8" fill="none" {S}/></g>'
        + f'<g transform="translate(110 368)"><path d="M-18 12q0-30 18-30t18 30z" fill="{SOL}" {S}/><path d="M-22 12h44" {S}/><circle cx="0" cy="20" r="5" fill="{INK}"/></g>'
        + boble(880, 220, 2.6) + f'<path d="M878 250q42-60 104 0" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><rect x="866" y="244" width="22" height="40" rx="8" fill="{ROGN}" {S}/><rect x="972" y="244" width="22" height="40" rx="8" fill="{ROGN}" {S}/>')
va_hero('05-rediger-opptak', 'Rediger opptak med tekst og tidsstempler', 'En filmstripe der to biter er klippet ut med en saks, og under den en tekst der hvert ord har et lite tidspunkt. Boble holder saksen.',
        ''.join(f'<rect x="{80 + i * 110}" y="{80 if i not in (2, 5) else 60}" width="100" height="80" rx="8" fill="{INK if i not in (2, 5) else ROGNL}" {S}/>' for i in range(7))
        + ''.join(f'<rect x="{92 + i * 110}" y="96" width="76" height="48" rx="6" fill="{IS}"/>' for i in range(7) if i not in (2, 5))
        + tekst(350, 108, 'eh …', 22, 800, ROGN, 'middle') + tekst(680, 108, 'pause', 20, 800, ROGN, 'middle')
        + kort(80, 220, 760, 180, HVIT, 18) + ''.join(tekst(110 + (i % 5) * 148, 270 + (i // 5) * 70, w, 24, 700, ROGN if w in ('eh', '…') else INK) + tekst(110 + (i % 5) * 148, 292 + (i // 5) * 70, t, 14, 400, '#7A8591')
                                                     for i, (w, t) in enumerate([('Hei,', '0:00.4'), ('jeg', '0:00.9'), ('eh', '0:01.3'), ('heter', '0:02.8'), ('Kari', '0:03.1'), ('og', '0:03.6'), ('jeg', '0:03.8'), ('baker', '0:04.1'), ('…', '0:04.9'), ('kaker', '0:06.7')]))
        + boble(920, 250, 2.4) + f'<g transform="translate(1040 200) rotate(30)"><circle cx="-14" cy="30" r="14" fill="none" {S}/><circle cx="14" cy="30" r="14" fill="none" {S}/><path d="M-6 18l30-60M6 18l-30-60" {S}/></g>')
va_hero('06-gjor-det-til-en-skill', 'Gjør det til en skill', 'Et oppskriftskort merket «Ukens film» med fem små ikoner i rekke: palett, storyboard, avspiller, note og saks. En pil går til en stabel med filmer. Boble med kokkelue.',
        f'<g transform="rotate(-3 380 250)">' + kort(140, 100, 480, 280, SOLL, 18) + tekst(170, 155, 'Ukens film', 34, 800, FJORD)
        + f'<circle cx="200" cy="250" r="34" fill="{HVIT}" {S}/>' + ''.join(f'<circle cx="{190 + dx}" cy="{240 + dy}" r="7" fill="{c}"/>' for dx, dy, c in [(0, 0, ROGN), (18, -4, SOL), (10, 16, MOSE)])
        + f'<rect x="260" y="220" width="70" height="60" rx="8" fill="{HVIT}" {S}/><path d="M295 220v60M260 250h70" {S}/>'
        + f'<rect x="350" y="220" width="70" height="60" rx="8" fill="{FJORD}" {S}/><path d="M378 236v28l22-14z" fill="{SOL}"/>'
        + f'<circle cx="452" cy="268" r="10" fill="{MOSE}" {S}/><path d="M462 268v-46l18 8" fill="none" {S}/>'
        + f'<g transform="translate(550 250)"><circle cx="-10" cy="14" r="10" fill="none" {S}/><circle cx="10" cy="14" r="10" fill="none" {S}/><path d="M-4 6l20-36M4 6l-20-36" {S}/></g>'
        + linjer(170, 320, [380, 300], 22) + '</g>'
        + f'<path d="M650 250h70" {S}/><path d="M712 236l16 14-16 14" {S} fill="none"/>'
        + ''.join(kort(760 + i * 16, 140 + i * 20, 160, 110, INK, 12) + f'<path d="M{830 + i * 16} {180 + i * 20}v30l26-15z" fill="{SOL}"/>' for i in range(3))
        + boble(980, 310, 2.0) + f'<g transform="translate(1010 318)"><path d="M-10 0q-20-30 10-40 10-20 30-5 25-10 30 15 20 10 0 30z" fill="{HVIT}" {S}/><rect x="-6" y="-6" width="56" height="14" rx="4" fill="{HVIT}" {S}/></g>')
print('Skrev bildene til «Video og animasjon»')


# ---------- Stegene i «Middag: ukemeny og handleliste» ----------
def um_hero(nr, tittel, desc, innhold, bg=SOLL):
    skriv(f'ukemeny/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def sleiv(x, y, rot=0):
    return f'<g transform="rotate({rot} {x} {y})"><ellipse cx="{x}" cy="{y}" rx="22" ry="30" fill="#D9A76A" {S}/><path d="M{x} {y + 30}v110" stroke="#8A5A33" stroke-width="12" stroke-linecap="round"/></g>'


def boks(x, y, c, merket=False):
    return (f'<rect x="{x}" y="{y}" width="24" height="24" rx="6" fill="{MOSE if merket else HVIT}" stroke="{INK}" stroke-width="3"/>'
            + (f'<path d="M{x + 5} {y + 12}l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' if merket else ''))


um_hero('01-lag-matprosjektet', 'Lag matprosjektet: smak, allergier og budsjett', 'En gul mappe merket «Middag» med en lapp der det står hvem som spiser, at én er allergisk mot nøtter, og budsjettet. Boble sitter på mappa med en tresleiv.',
        mappe(220, 160, 440, 280, SOL, 'Middag')
        + f'<g transform="rotate(5 830 260)">{kort(710, 100, 270, 300, HVIT, 16)}{tekst(735, 145, "Instruksjoner", 20, 800)}'
        + ''.join(f'<circle cx="742" cy="{185 + i * 48}" r="7" fill="{c}"/>' + tekst(760, 192 + i * 48, s, 17, 700 if c == ROGN else 400) for i, (s, c) in enumerate([('2 voksne, 2 barn', FJORD), ('Nøtteallergi!', ROGN), ('30 min på hverdager', FJORD), ('1 200 kr i uka', FJORD), ('Fisk to ganger', FJORD)])) + '</g>'
        + boble(520, 110, 1.8) + sleiv(640, 90, 30) + gnist(140, 120) + gnist(1080, 450, 0.7))

dager = [('Man', 'Fiskegrateng'), ('Tir', 'Tacosuppe'), ('Ons', 'Laks og poteter'), ('Tor', 'Grønnsakspasta'), ('Fre', 'Pizza'), ('Lør', 'Lammegryte'), ('Søn', 'Rester')]
um_hero('02-ukemeny-pa-fem-minutter', 'Ukemeny på fem minutter', 'Et kort med ukemenyen fra mandag til søndag, der torsdag er markert i gult og byttet ut. En klokke viser fem minutter. Boble smiler.',
        kort(170, 60, 400, 400, HVIT, 18) + tekst(200, 108, 'Ukemeny uke 49', 26, 800)
        + ''.join((f'<rect x="190" y="{124 + i * 44}" width="360" height="38" rx="8" fill="{SOLL}" stroke="{SOL}" stroke-width="3"/>' if d == 'Tor' else '') + tekst(205, 150 + i * 44, d, 17, 800, FJORD) + tekst(265, 150 + i * 44, r, 17) for i, (d, r) in enumerate(dager))
        + f'<circle cx="780" cy="250" r="110" fill="{HVIT}" {S}/><path d="M780 250V170" stroke="{INK}" stroke-width="6" stroke-linecap="round"/><path d="M780 250l30-52" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        + f'<path d="M780 140a110 110 0 0 1 55 15L780 250z" fill="{SOL}" opacity=".7"/><circle cx="780" cy="250" r="8" fill="{INK}"/>' + tekst(780, 400, '5 minutter', 22, 800, INK, 'middle')
        + boble(960, 330, 2.2) + gnist(120, 120) + gnist(660, 90, 0.7))

avd = [('Frukt og grønt', [('Gulrøtter', True), ('Løk', True), ('Paprika', False)]), ('Kjøtt og fisk', [('Laks', False), ('Kyllingfilet', False)]), ('Meieri', [('Melk', False)])]
liste = ''
yy = 150
for navn, varer in avd:
    liste += tekst(560, yy, navn, 15, 800, FJORD)
    yy += 12
    for v, m in varer:
        liste += boks(560, yy, MOSE, m) + tekst(596, yy + 19, v, 16, 400, '#7A8591' if m else INK)
        if m:
            liste += f'<path d="M594 {yy + 13}h{len(v) * 9}" stroke="#7A8591" stroke-width="2"/>'
        yy += 34
    yy += 14
um_hero('03-handleliste-sortert-etter-butikken', 'Handleliste sortert etter butikken', 'En handlevogn ved siden av en mobil med en handleliste delt i frukt og grønt, kjøtt og fisk og meieri. To varer er krysset av. Boble sitter i vogna.',
        f'<path d="M120 170h50l40 190h250l40-150H190" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
        + f'<path d="M195 220h290l-30 110H220z" fill="{IS}" {S}/>' + ''.join(f'<path d="M{250 + i * 50} 222v106" stroke="{INK}" stroke-width="3"/>' for i in range(4))
        + f'<circle cx="230" cy="410" r="20" fill="{INK}"/><circle cx="430" cy="410" r="20" fill="{INK}"/>'
        + boble(270, 120, 2.0)
        + f'<rect x="530" y="70" width="290" height="390" rx="34" fill="{HVIT}" {S}/><rect x="625" y="86" width="100" height="10" rx="5" fill="{GRA}"/>' + liste
        + gnist(950, 150) + gnist(1050, 380, 0.8) + f'<path d="M880 260q60-40 120 0" fill="none" stroke="{MOSE}" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>' + hake(1040, 250, 26))

um_hero('04-bruk-opp-restene', 'Ta bilde av kjøleskapet og bruk opp restene', 'Et åpent kjøleskap med en halv paprika, en boks med ris og noen egg, og en mobil som tar bilde av det. Boble foreslår en omelett.',
        f'<rect x="160" y="60" width="320" height="390" rx="20" fill="{HVIT}" {S}/><path d="M160 180h320" {S}/><path d="M180 290h280M180 370h280" stroke="{INK}" stroke-width="3"/>'
        + f'<path d="M190 120v30" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        + f'<path d="M210 290q0-50 40-50t40 50z" fill="{ROGN}" {S}/><rect x="320" y="240" width="110" height="50" rx="10" fill="{SOLL}" {S}/>' + ''.join(f'<circle cx="{333 + i * 28}" cy="263" r="5" fill="{HVIT}"/>' for i in range(4))
        + ''.join(f'<ellipse cx="{215 + i * 40}" cy="350" rx="16" ry="20" fill="{HVIT}" {S}/>' for i in range(3)) + f'<rect x="350" y="320" width="90" height="50" rx="10" fill="{IS}" {S}/>'
        + f'<rect x="560" y="140" width="170" height="290" rx="24" fill="{INK}"/><rect x="574" y="160" width="142" height="230" rx="12" fill="{IS}"/><circle cx="645" cy="410" r="9" fill="{HVIT}"/>'
        + f'<path d="M600 300q0-40 30-40t30 40z" fill="{ROGN}" stroke="{INK}" stroke-width="3"/><circle cx="680" cy="230" r="14" fill="{HVIT}" stroke="{INK}" stroke-width="3"/>'
        + f'<path d="M500 250l40 0" stroke="{SOL}" stroke-width="6" stroke-linecap="round"/><path d="M505 210l30 20M505 290l30-20" stroke="{SOL}" stroke-width="6" stroke-linecap="round"/>'
        + kort(790, 120, 240, 130, HVIT, 18) + tekst(815, 165, 'Forslag', 20, 800) + tekst(815, 200, 'Omelett med', 18, 600, FJORD) + tekst(815, 226, 'paprika og ris', 18, 600, FJORD)
        + boble(880, 300, 2.4) + gnist(1100, 120, 0.7) + gnist(120, 470, 0.6))

um_hero('05-samle-favorittene', 'Samle favorittene i en oppskriftsbok', 'En åpen oppskriftsbok med «Familiens favoritter» på forsiden, et hjerte og en tresleiv. En pil går fra boka til mappa «Middag». Boble smiler.',
        f'<path d="M150 130q120-30 220 10v300q-100-40-220-10z" fill="{ROGNL}" {S}/><path d="M590 130q-120-30-220 10v300q100-40 220-10z" fill="{HVIT}" {S}/>'
        + tekst(260, 200, 'Familiens', 24, 800, INK, 'middle') + tekst(260, 232, 'favoritter', 24, 800, INK, 'middle')
        + f'<path d="M260 330c-30-20-50-40-30-60 12-12 26-6 30 6 4-12 18-18 30-6 20 20 0 40-30 60z" fill="{ROGN}" {S}/>'
        + tekst(400, 200, 'Fiskegrateng', 17, 800, FJORD) + linjer(400, 215, [150, 120, 160], 24, GRA, 10) + tekst(400, 320, 'Lapskaus', 17, 800, FJORD) + linjer(400, 335, [140, 160], 24, GRA, 10)
        + sleiv(640, 120, -20)
        + f'<path d="M660 340h120M760 320l22 20-22 20" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        + mappe(810, 240, 250, 180, SOL, 'Middag')
        + boble(900, 90, 2.0) + gnist(120, 100) + gnist(1100, 470, 0.6))
print('Skrev 5 steg-bilder til ukemeny')


# ---------- Stegene i «Hus og hjem: vedlikehold og oppussing» ----------
def hh_hero(nr, tittel, desc, innhold, bg=LYNG):
    skriv(f'hus-og-hjem/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def lite_hus(x, y, s=1.0, tak=ROGN, vegg=SOLL):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 70L90 0l90 70" fill="none" {S}/><path d="M15 60v110h150V60L90 4z" fill="{vegg}" {S}/>'
            f'<path d="M-6 74L90 -2l96 76" fill="none" stroke="{tak}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<rect x="70" y="110" width="40" height="60" fill="{FJORD}" {S}/><rect x="30" y="90" width="30" height="30" fill="{IS}" {S}/><rect x="120" y="90" width="30" height="30" fill="{IS}" {S}/></g>')


hh_hero('01-lag-boligprosjektet', 'Lag boligprosjektet', 'En grønn mappe merket «Huset» med tilstandsrapporten og en plantegning stikkende opp, og et lite hus med rødt tak ved siden av. Boble sitter på mappa.',
        dok(290, 90, 220, 260, 'Tilstand', [150, 120, 160, 100, 140], -8)
        + f'<g transform="rotate(7 580 230)">{kort(470, 110, 220, 250, IS, 16)}<path d="M500 150h160v170H500zM500 230h90v90M590 150v60" fill="none" stroke="{FJORD}" stroke-width="4"/></g>'
        + mappe(250, 220, 480, 230, MOSE) + tekst(490, 360, 'Huset', 34, 800, '#fff', 'middle')
        + lite_hus(820, 270, 1.0) + boble(640, 160, 1.8) + gnist(150, 120) + gnist(1080, 110, 0.8))

tider = [('Vår', SOLL, ['Rens takrenner', 'Sjekk taket']), ('Sommer', LYNG, ['Beis veggen', 'Vask vinduer']), ('Høst', SOL, ['Sjekk sluk', 'Feie pipa']), ('Vinter', IS, ['Bytt filter', 'Sjekk fukt'])]
hh_hero('02-vedlikeholdsplan-gjennom-aret', 'Vedlikeholdsplan gjennom året', 'Fire kort for vår, sommer, høst og vinter med små oppgaver: rens takrenner, beis veggen, sjekk sluk og bytt filter. Høsten er markert i gult. Boble smiler, og en pensel står ved siden av.',
        ''.join(f'<g transform="rotate({[-3, 2, -2, 3][i]} {170 + i * 190} 260)">{kort(90 + i * 190, 140, 170, 230, HVIT if i != 2 else SOLL, 18)}<rect x="{90 + i * 190}" y="140" width="170" height="50" rx="18" fill="{c}" {S}/>'
                + tekst(175 + i * 190, 174, n, 20, 800, INK, 'middle') + ''.join(hake(115 + i * 190, 225 + j * 60, 12) + tekst(135 + i * 190, 231 + j * 60, o, 15, 600) for j, o in enumerate(ops)) + '</g>'
                for i, (n, c, ops) in enumerate(tider))
        + boble(900, 300, 2.4) + f'<g transform="rotate(-30 1040 280)"><rect x="1020" y="200" width="40" height="60" rx="6" fill="{ROGN}" {S}/><rect x="1032" y="260" width="16" height="90" rx="6" fill="#8A5A33" {S}/></g>'
        + gnist(1100, 100, 0.8) + gnist(840, 120, 0.6))

hh_hero('03-fikse-selv-eller-ringe-fagfolk', 'Ta bilde av problemet: fikse selv eller ringe fagfolk?', 'En mobil tar bilde av en brun flekk i taket. Ved siden av står to skilt: «Fikse selv» med en skrutrekker og «Ring fagfolk» med en telefon. Boble ser bekymret ut.',
        f'<path d="M90 70h460" {S}/><path d="M200 70q60 50 140 20t130 10q-20 40-110 40t-160-70z" fill="#C9A27A" stroke="#8A5A33" stroke-width="3"/>'
        + f'<rect x="260" y="190" width="150" height="250" rx="22" fill="{INK}"/><rect x="272" y="206" width="126" height="196" rx="10" fill="{IS}"/><path d="M290 250q40 40 90 10v40q-50 30-90-10z" fill="#C9A27A"/><circle cx="335" cy="420" r="8" fill="{HVIT}"/>'
        + f'<path d="M680 450V170M900 450V170" stroke="#8A5A33" stroke-width="10" stroke-linecap="round"/>'
        + kort(600, 140, 170, 80, LYNG, 14) + tekst(685, 188, 'Fikse selv', 18, 800, INK, 'middle')
        + kort(810, 140, 180, 80, ROGNL, 14) + tekst(900, 188, 'Ring fagfolk', 18, 800, INK, 'middle')
        + f'<path d="M640 260l60 60" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><path d="M630 250l20 20" stroke="{SOL}" stroke-width="16" stroke-linecap="round"/>'
        + f'<path d="M870 260q-10 30 20 60t60 20l14-20-26-18-14 12q-20-10-30-30l12-14-18-26z" fill="{FJORD}" {S}/>'
        + boble(1010, 330, 2.0, ROGNL, 'aapen') + gnist(120, 150, 0.8))

def tilbud(x, y, firma, pris, rot, merke=False):
    return (f'<g transform="rotate({rot} {x + 100} {y + 140})">{kort(x, y, 200, 280, HVIT, 16)}{tekst(x + 20, y + 40, firma, 17, 800)}'
            + linjer(x + 20, y + 62, [150, 120, 140], 26, GRA, 10)
            + (f'<rect x="{x + 14}" y="{y + 140}" width="172" height="34" rx="8" fill="{SOLL}" stroke="{SOL}" stroke-width="3"/>' + tekst(x + 26, y + 163, 'Rivning ?', 15, 800) if merke else linjer(x + 20, y + 150, [130], 0, GRA, 10))
            + f'<path d="M{x + 20} {y + 210}h160" stroke="{INK}" stroke-width="3"/>' + tekst(x + 180, y + 248, pris, 22, 800, FJORD, 'end') + '</g>')


hh_hero('04-sammenlign-tilbud', 'Sammenlign tilbud fra håndverkere', 'Tre tilbud ved siden av hverandre med ulike priser. Det ene har et gult merke med spørsmålstegn ved «Rivning». En vekt vipper mellom to av dem. Boble smiler.',
        tilbud(110, 110, 'Bad og Rør', '214 000', -4) + tilbud(340, 90, 'Flis og Fuge', '168 000', 2, True) + tilbud(570, 110, 'Våtromspro', '199 000', 5)
        + f'<path d="M880 440V200" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M800 190l160 30" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        + f'<path d="M780 190l-20 60h80l-20-60M940 220l-20 60h80l-20-60" fill="none" {S}/><path d="M760 250h80M920 280h80" stroke="{INK}" stroke-width="6" stroke-linecap="round"/><path d="M840 440h80" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        + boble(1020, 330, 1.9) + gnist(1100, 110, 0.8) + gnist(90, 460, 0.6))

hh_hero('05-budsjett-for-oppussingen', 'Budsjett for oppussingen', 'Et regneark med postene håndverker, materialer, leie av container og buffer, der bufferen er markert i gult. En malerull og en sparebøsse står ved siden av. Boble smiler.',
        kort(150, 90, 480, 340, HVIT, 16)
        + ''.join(f'<rect x="180" y="{120 + i * 46}" width="420" height="46" fill="{[PAPIR, HVIT, HVIT, HVIT, SOLL, LYNG][i]}" stroke="#D5D9E1" stroke-width="2"/>' + tekst(196, 151 + i * 46, a, 18, 800 if i in (0, 4, 5) else 400) + tekst(584, 151 + i * 46, b, 18, 800 if i in (0, 4, 5) else 400, INK, 'end')
                  for i, (a, b) in enumerate([('Post', 'Kr'), ('Håndverker', '185 000'), ('Flis og innredning', '45 000'), ('Container', '6 500'), ('Buffer 15 %', '35 500'), ('Sum', '272 000')]))
        + f'<rect x="180" y="120" width="420" height="276" fill="none" stroke="{INK}" stroke-width="3"/>'
        + f'<rect x="700" y="150" width="170" height="70" rx="20" fill="{IS}" {S}/><path d="M870 185h30v70h-115v40" fill="none" {S}/><rect x="770" y="295" width="30" height="120" rx="8" fill="#8A5A33" {S}/>'
        + boble(930, 320, 2.0) + gnist(120, 120) + gnist(1080, 110, 0.8))

hh_hero('06-logg-over-hva-som-er-gjort', 'Før logg over hva som er gjort', 'En loggbok med datoer, arbeid og firma, der den nyeste linjen er markert med en grønn hake. Kvitteringer stikker ut av boka, og et lite hus står ved siden av. Boble smiler.',
        ''.join(f'<g transform="rotate({r} {x + 30} {y + 40})"><path d="M{x} {y}h60v80l-10-6-10 6-10-6-10 6-10-6-10 6z" fill="{HVIT}" {S}/>{linjer(x + 10, y + 16, [40, 30, 36], 16, GRA, 7)}</g>' for x, y, r in [(170, 70, -14), (540, 70, 12)])
        + kort(150, 120, 480, 320, SOLL, 18) + tekst(180, 168, 'Vedlikeholdslogg', 24, 800)
        + ''.join((hake(196, 205 + i * 58, 14) if i == 0 else f'<circle cx="196" cy="{205 + i * 58}" r="8" fill="{GRA}"/>') + tekst(222, 211 + i * 58, d, 16, 800, FJORD) + linjer(330, 201 + i * 58, [[220, 180, 240, 160][i]], 0, GRA, 11) for i, d in enumerate(['Nov 2026', 'Sep 2026', 'Jun 2025', 'Mar 2024']))
        + lite_hus(720, 260, 0.9, ROGN, IS) + boble(950, 300, 2.0) + gnist(1080, 110, 0.8) + gnist(700, 120, 0.6))
print('Skrev 6 steg-bilder til hus-og-hjem')


# ---------- Stegene i «Ferien: planlegg turen sammen med Claude» ----------
def fe_hero(nr, tittel, desc, innhold, bg=IS):
    skriv(f'ferieplanlegging/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def nal(x, y, c=ROGN, s=1.0):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0a30 30 0 1 0-60 0c0 26 30 52 30 52s30-26 30-52z" transform="translate(30 0)" fill="{c}" {S}/><circle cx="0" cy="0" r="10" fill="#fff" {S}/></g>'


def taleboble(x, y, w, t, c):
    return f'<path d="M{x} {y}h{w}a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14H{x + 40}l-16 16v-16H{x}a14 14 0 0 1-14-14V{y + 14}a14 14 0 0 1 14-14z" fill="{c}" {S}/>' + tekst(x + w / 2, y + 36, t, 19, 800, INK, 'middle')


def sol(x, y, r=40):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{SOL}" {S}/>' + ''.join(f'<path d="M{x + (r + 12) * math.cos(math.radians(a)):.0f} {y + (r + 12) * math.sin(math.radians(a)):.0f}l{14 * math.cos(math.radians(a)):.0f} {14 * math.sin(math.radians(a)):.0f}" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>' for a in range(0, 360, 45))


fe_hero('01-finn-reisemal-som-passer-alle', 'Finn reisemål som passer alle', 'Tre snakkebobler med ønsker: «Bading», «Fotball» og «Gamle byer». Pilene møtes i et kart med tre kartnåler. Boble står i midten og smiler.',
        taleboble(110, 90, 150, 'Bading', IS) + taleboble(110, 210, 150, 'Fotball', LYNG) + taleboble(110, 330, 170, 'Gamle byer', SOLL)
        + ''.join(f'<path d="M{300 + (20 if i == 2 else 0)} {125 + i * 120}Q480 {125 + i * 120} 560 260" fill="none" stroke="{FJORD}" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>' for i in range(3))
        + f'<path d="M600 160l130-40 130 40 130-40v260l-130 40-130-40-130 40z" fill="{HVIT}" {S}/><path d="M730 120v260M860 160v260" {S}/>'
        + nal(680, 240, ROGN, 0.8) + nal(800, 300, SOL, 0.8) + nal(930, 220, MOSE, 0.8)
        + boble(470, 330, 1.8) + gnist(1100, 100, 0.8) + gnist(560, 110, 0.6))

fe_hero('02-sjekk-fakta', 'Sjekk fakta: priser, åpningstider og regler', 'En stor lupe over et kort med åpningstider, en billett og et pass. Tre små kildemerker henger under. Boble smiler ved siden av.',
        kort(150, 100, 320, 260, HVIT, 18) + tekst(180, 145, 'Åpningstider', 22, 800) + ''.join(tekst(180, 190 + i * 40, d, 17, 700, FJORD) + tekst(440, 190 + i * 40, k, 17, 400, INK, 'end') for i, (d, k) in enumerate([('Man–fre', '10–19'), ('Lørdag', '10–15'), ('Søndag', 'Stengt')]))
        + f'<g transform="rotate(-8 600 200)"><rect x="520" y="150" width="200" height="90" rx="12" fill="{SOLL}" {S}/><path d="M670 150v90" stroke="{INK}" stroke-width="4" stroke-dasharray="8 8"/>{tekst(590, 205, "Billett", 20, 800, INK, "middle")}</g>'
        + f'<rect x="760" y="120" width="130" height="180" rx="12" fill="{FJORD}" {S}/><circle cx="825" cy="190" r="30" fill="none" stroke="{SOL}" stroke-width="4"/>' + tekst(825, 265, 'PASS', 18, 800, SOL, 'middle')
        + ''.join(f'<rect x="{180 + i * 120}" y="390" width="100" height="36" rx="18" fill="{IS}" {S}/>' + tekst(230 + i * 120, 414, f'Kilde {i + 1}', 14, 700, FJORD, 'middle') for i in range(3))
        + f'<circle cx="560" cy="300" r="90" fill="{HVIT}" fill-opacity=".35" stroke="{INK}" stroke-width="10"/><path d="M625 365l80 80" stroke="{INK}" stroke-width="22" stroke-linecap="round"/>'
        + boble(940, 330, 2.0) + gnist(1100, 100, 0.8) + gnist(110, 460, 0.6))

dagsplan = [('Dag 1', 'Ankomst og strand', SOLL), ('Dag 2', 'Stadion', LYNG), ('Dag 3', 'Rolig dag', IS), ('Dag 4', 'Gamlebyen', SOLL), ('Dag 5', 'Badeland', LYNG)]
fe_hero('03-reiseplan-dag-for-dag', 'Reiseplan dag for dag', 'En reiseplan med dag 1 til 5, en sol, en bølge og et stadion som små ikoner. Dag 3 er markert som «Rolig dag». Boble har solbriller.',
        kort(160, 60, 470, 400, HVIT, 18) + tekst(190, 108, 'Reiseplan: Barcelona', 26, 800)
        + ''.join(f'<rect x="185" y="{130 + i * 62}" width="420" height="50" rx="12" fill="{c}" stroke="{SOL if n == "Rolig dag" else "#D5D9E1"}" stroke-width="{4 if n == "Rolig dag" else 2}"/>' + tekst(205, 162 + i * 62, d, 17, 800, FJORD) + tekst(290, 162 + i * 62, n, 18) for i, (d, n, c) in enumerate(dagsplan))
        + sol(780, 150, 44)
        + f'<path d="M690 330q30-30 60 0t60 0t60 0t60 0" fill="none" stroke="{FJORD}" stroke-width="6" stroke-linecap="round"/><path d="M690 370q30-30 60 0t60 0t60 0t60 0" fill="none" stroke="{FJORD}" stroke-width="6" stroke-linecap="round"/>'
        + boble(930, 160, 2.2) + f'<rect x="951" y="191" width="24" height="15" rx="6" fill="{INK}"/><rect x="973" y="191" width="24" height="15" rx="6" fill="{INK}"/><path d="M945 195h8M995 195h8" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
        + gnist(1100, 420, 0.7) + gnist(110, 110, 0.7))

fe_hero('04-feriebudsjett', 'Feriebudsjett', 'Et regneark med fly, leilighet, mat og aktiviteter, og en rad «Igjen» i grønt. En lommebok med euro-sedler står ved siden av. Boble smiler.',
        kort(150, 90, 480, 340, HVIT, 16)
        + ''.join(f'<rect x="180" y="{120 + i * 46}" width="420" height="46" fill="{[PAPIR, HVIT, HVIT, HVIT, HVIT, LYNG][i]}" stroke="#D5D9E1" stroke-width="2"/>' + tekst(196, 151 + i * 46, a, 18, 800 if i in (0, 5) else 400) + tekst(584, 151 + i * 46, b, 18, 800 if i in (0, 5) else 400, INK, 'end')
                  for i, (a, b) in enumerate([('Post', 'Kr'), ('Fly', '14 800'), ('Leilighet', '16 900'), ('Mat', '9 500'), ('Aktiviteter', '4 200'), ('Igjen', '4 600')]))
        + f'<rect x="180" y="120" width="420" height="276" fill="none" stroke="{INK}" stroke-width="3"/>'
        + f'<rect x="700" y="210" width="200" height="140" rx="20" fill="#8A5A33" {S}/><rect x="720" y="170" width="150" height="60" rx="6" fill="{LYNG}" {S}/><rect x="740" y="150" width="150" height="60" rx="6" fill="{LYNG}" {S}/>' + tekst(815, 190, '€ 50', 22, 800, MOSE, 'middle')
        + f'<path d="M820 260h80v50h-80a25 25 0 0 1 0-50z" fill="{SOL}" {S}/>'
        + boble(950, 320, 2.0) + gnist(1100, 110, 0.8) + gnist(670, 450, 0.6))

fe_hero('05-pakkeliste-dere-kan-dele', 'Pakkeliste dere kan dele', 'En åpen koffert med badetøy, solkrem og et pass. Ved siden av en pakkeliste med navn ved hver ting, og en lenke som går til tre mobiler. Boble smiler.',
        f'<path d="M130 300h340v130H130z" fill="{ROGN}" {S}/><path d="M130 300l40-130h260l40 130" fill="{ROGNL}" {S}/>'
        + f'<path d="M180 300q20-40 60-40t60 40z" fill="{IS}" {S}/><rect x="320" y="240" width="40" height="70" rx="10" fill="{SOL}" {S}/><rect x="380" y="260" width="50" height="60" rx="6" fill="{FJORD}" {S}/>'
        + kort(520, 90, 280, 340, HVIT, 18) + tekst(545, 135, 'Pakkeliste', 22, 800)
        + ''.join(boks(545, 160 + i * 52, MOSE, i < 2) + tekst(580, 179 + i * 52, t, 16) + f'<rect x="{700}" y="{162 + i * 52}" width="80" height="24" rx="12" fill="{c}"/>' + tekst(740, 179 + i * 52, n, 13, 700, INK, 'middle')
                  for i, (t, n, c) in enumerate([('Pass', 'Mamma', IS), ('Solkrem', 'Pappa', LYNG), ('Ladere', 'Ida', SOLL), ('Badetøy', 'Alle', ROGNL), ('Snorkel', 'Ola', IS)]))
        + f'<path d="M820 260q40-60 90-80M820 260h100M820 260q40 60 90 80" fill="none" stroke="{FJORD}" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>'
        + ''.join(f'<rect x="{920}" y="{y}" width="44" height="74" rx="10" fill="{INK}"/><rect x="926" y="{y + 8}" width="32" height="52" rx="4" fill="{IS}"/>' for y in (130, 222, 314))
        + boble(1000, 380, 1.6) + gnist(1100, 100, 0.8) + gnist(90, 120, 0.6))
print('Skrev 5 steg-bilder til ferieplanlegging')


# ---------- Stegene i «Bilen: fra bruktbilkjøp til service» ----------
def bi_hero(nr, tittel, desc, innhold, bg=ROGNL):
    skriv(f'bilen/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def liten_bil(x, y, s=1.0, c=FJORD):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 120v-40q0-14 14-17l46-8 40-46q8-9 21-9h130q13 0 21 9l40 46 46 7q16 3 16 18v40z" fill="{c}" {S}/>'
            f'<path d="M110 59l30-35h58v35zM214 24h58q5 0 9 4l29 31H214z" fill="{IS}" {S}/>'
            f'<circle cx="75" cy="126" r="30" fill="{INK}"/><circle cx="75" cy="126" r="12" fill="{GRA}"/><circle cx="300" cy="126" r="30" fill="{INK}"/><circle cx="300" cy="126" r="12" fill="{GRA}"/></g>')


bi_hero('01-hvilken-bil-trenger-jeg', 'Hvilken bil trenger jeg egentlig?', 'Tre biler i ulike størrelser med et spørsmålstegn over seg, og en lapp med ønsker: 5 seter, tilhengerfeste og under 200 000 kr. Boble tenker.',
        liten_bil(90, 280, 0.6, SOL) + liten_bil(330, 260, 0.75, MOSE) + liten_bil(90, 120, 0.9, FJORD).replace('translate(90 120)', 'translate(600 240)')
        + tekst(150, 250, '?', 44, 800, FJORD, 'middle') + tekst(470, 230, '?', 52, 800, FJORD, 'middle') + tekst(770, 210, '?', 60, 800, FJORD, 'middle')
        + f'<g transform="rotate(4 960 160)">{kort(860, 60, 220, 190, SOLL, 14)}{tekst(880, 100, "Må ha", 20, 800)}'
        + ''.join(hake(892, 130 + i * 38, 11) + tekst(912, 136 + i * 38, t, 15, 600) for i, t in enumerate(['5 seter', 'Hengerfeste', 'Under 200 000'])) + '</g>'
        + boble(1000, 330, 1.9, IS) + gnist(110, 110) + gnist(560, 100, 0.7))

bi_hero('02-sjekk-annonsen', 'Sjekk annonsen og lag spørsmål til selgeren', 'En bilannonse på en mobil med pris og kilometerstand, der to linjer er markert i gult. Ved siden av en liste med spørsmål til selgeren. Boble smiler.',
        f'<rect x="170" y="60" width="270" height="400" rx="34" fill="{HVIT}" {S}/><rect x="190" y="90" width="230" height="130" rx="12" fill="{IS}"/>' + liten_bil(205, 120, 0.55)
        + tekst(195, 255, '149 000 kr', 24, 800) + f'<rect x="188" y="272" width="234" height="34" rx="8" fill="{SOLL}" stroke="{SOL}" stroke-width="3"/>' + tekst(198, 295, '212 000 km', 17, 700)
        + f'<rect x="188" y="314" width="234" height="34" rx="8" fill="{SOLL}" stroke="{SOL}" stroke-width="3"/>' + tekst(198, 337, 'Service: ?', 17, 700) + linjer(195, 370, [180, 140, 200], 24)
        + f'<path d="M470 260h80M532 242l20 18-20 18" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        + kort(590, 90, 330, 330, HVIT, 18) + tekst(615, 135, 'Spørsmål til selgeren', 20, 800)
        + ''.join(tekst(615, 180 + i * 50, f'{i + 1}.', 17, 800, FJORD) + linjer(645, 170 + i * 50, [[230, 200, 240, 180, 210][i]], 0, GRA, 12) for i in range(5))
        + boble(960, 330, 2.0) + gnist(110, 120) + gnist(1100, 110, 0.8))

bi_hero('03-sjekkliste-for-visning', 'Sjekkliste for visning og prøvekjøring', 'En mobil med en avkrysningsliste for visning: dekk, rust, lys og bremser. To punkter er krysset av. En bil og en lommelykt står ved siden av. Boble smiler.',
        f'<rect x="170" y="60" width="270" height="400" rx="34" fill="{HVIT}" {S}/><rect x="255" y="76" width="100" height="10" rx="5" fill="{GRA}"/>' + tekst(195, 130, 'Visning', 24, 800)
        + ''.join(boks(195, 160 + i * 56, MOSE, i < 2) + tekst(232, 179 + i * 56, t, 18) for i, t in enumerate(['Dekk', 'Rust', 'Lys', 'Bremser', 'Papirer']))
        + liten_bil(500, 270, 0.9, ROGN)
        + f'<g transform="rotate(-20 620 170)"><rect x="560" y="150" width="110" height="40" rx="10" fill="{INK}"/><path d="M670 145l40-20v90l-40-20z" fill="{GRA}" {S}/></g><path d="M720 120l90-40v130z" fill="{SOL}" opacity=".5"/>'
        + boble(960, 160, 2.0) + gnist(1100, 420, 0.8) + gnist(110, 110, 0.6))

bi_hero('04-hva-koster-bilen-i-aret', 'Hva koster bilen i året?', 'Et regneark med forsikring, strøm, bompenger, service, dekk og verditap, og en sum per måned markert i grønt. Et bildekk og en bensinpumpe står ved siden av. Boble smiler.',
        kort(150, 70, 480, 380, HVIT, 16)
        + ''.join(f'<rect x="180" y="{95 + i * 44}" width="420" height="44" fill="{[PAPIR, HVIT, HVIT, HVIT, HVIT, HVIT, HVIT, LYNG][i]}" stroke="#D5D9E1" stroke-width="2"/>' + tekst(196, 124 + i * 44, a, 17, 800 if i in (0, 7) else 400) + tekst(584, 124 + i * 44, b, 17, 800 if i in (0, 7) else 400, INK, 'end')
                  for i, (a, b) in enumerate([('Post', 'Kr/år'), ('Forsikring', '9 800'), ('Strøm', '4 500'), ('Bompenger', '7 200'), ('Service', '3 000'), ('Dekk', '2 500'), ('Verditap', '18 000'), ('Per måned', '3 750')]))
        + f'<rect x="180" y="95" width="420" height="352" fill="none" stroke="{INK}" stroke-width="3"/>'
        + f'<circle cx="760" cy="330" r="80" fill="{INK}"/><circle cx="760" cy="330" r="38" fill="{GRA}" {S}/>' + ''.join(f'<path d="M{760 + 58 * math.cos(math.radians(a)):.0f} {330 + 58 * math.sin(math.radians(a)):.0f}l{10 * math.cos(math.radians(a)):.0f} {10 * math.sin(math.radians(a)):.0f}" stroke="{GRA}" stroke-width="5"/>' for a in range(0, 360, 30))
        + f'<rect x="870" y="160" width="100" height="250" rx="12" fill="{ROGN}" {S}/><rect x="888" y="185" width="64" height="50" rx="6" fill="{HVIT}" {S}/><path d="M970 220h30v120q0 20 20 20" fill="none" {S}/>'
        + boble(1030, 120, 1.8) + gnist(110, 110) + gnist(700, 120, 0.7))

bi_hero('05-bilprosjekt-med-servicelogg', 'Bilprosjekt med servicelogg', 'En blå mappe merket «Bilen» med instruksjonsboka og en servicelogg stikkende opp, og en bil ved siden av. Loggen har tre linjer med grønne haker. Boble sitter på mappa.',
        dok(290, 90, 220, 260, 'Instruksjoner', [150, 120, 160, 100, 140], -8)
        + f'<g transform="rotate(7 580 230)">{kort(470, 100, 230, 260, HVIT, 16)}{tekst(490, 140, "Servicelogg", 19, 800)}' + ''.join(hake(500, 180 + i * 46, 12) + linjer(522, 174 + i * 46, [150], 0, GRA, 11) for i in range(3)) + '</g>'
        + mappe(250, 220, 480, 230, FJORD) + tekst(490, 360, 'Bilen', 34, 800, '#fff', 'middle')
        + liten_bil(770, 290, 0.95, SOL) + boble(640, 150, 1.8) + gnist(150, 120) + gnist(1080, 110, 0.8))

bi_hero('06-varsellampe-pa-dashbordet', 'Varsellampe på dashbordet: hva betyr den?', 'Et dashbord med en gul varsellampe som lyser, og en mobil som tar bilde av den. Ved siden av to skilt: gult betyr «sjekk snart», rødt betyr «stopp trygt». Boble ser alvorlig ut.',
        f'<path d="M100 400q0-260 300-260t300 260z" fill="{INK}"/><path d="M180 380a170 170 0 0 1 220-170" fill="none" stroke="{GRA}" stroke-width="10" stroke-linecap="round"/><path d="M400 380l-90-110" stroke="{ROGN}" stroke-width="8" stroke-linecap="round"/>'
        + f'<circle cx="530" cy="300" r="44" fill="{SOL}"/><path d="M505 315q0-40 25-40t25 40M512 320h36" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><circle cx="530" cy="300" r="62" fill="none" stroke="{SOL}" stroke-width="4" stroke-dasharray="6 10"/>'
        + f'<rect x="640" y="190" width="120" height="210" rx="20" fill="{FJORD}" {S}/><rect x="652" y="206" width="96" height="160" rx="8" fill="{IS}"/><circle cx="700" cy="286" r="20" fill="{SOL}"/>'
        + kort(800, 110, 260, 80, SOLL, 14) + f'<circle cx="840" cy="150" r="18" fill="{SOL}" {S}/>' + tekst(872, 157, 'Sjekk snart', 19, 800)
        + kort(800, 220, 260, 80, ROGNL, 14) + f'<circle cx="840" cy="260" r="18" fill="{ROGN}" {S}/>' + tekst(872, 267, 'Stopp trygt', 19, 800)
        + boble(900, 340, 1.9, ROGNL, 'aapen') + gnist(110, 110, 0.7))
print('Skrev 6 steg-bilder til bilen')


# ---------- Stegene i «Hytta: felles oversikt for hele familien» ----------
def hy_hero(nr, tittel, desc, innhold, bg=IS):
    skriv(f'hytta/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def liten_hytte(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M10 200V90l120-80 120 80v110z" fill="{ROGN}" {S}/><path d="M-14 104L130 0l144 104" fill="none" stroke="{HVIT}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M-14 104L130 0l144 104" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<rect x="40" y="120" width="56" height="44" rx="4" fill="{SOL}" {S}/><rect x="150" y="120" width="50" height="80" rx="4" fill="{SOLL}" {S}/></g>')


def ved(x, y, n=3):
    return ''.join(f'<circle cx="{x + (i % n) * 36 + (18 if (i // n) % 2 else 0)}" cy="{y - (i // n) * 32}" r="17" fill="#D9A76A" {S}/><circle cx="{x + (i % n) * 36 + (18 if (i // n) % 2 else 0)}" cy="{y - (i // n) * 32}" r="6" fill="none" stroke="#8A5A33" stroke-width="2.5"/>' for i in range(n * 2 - 1))


hy_hero('01-lag-hytteprosjektet', 'Lag hytteprosjektet', 'En rød mappe merket «Hytta» med en lapp med hytteregler og en veibeskrivelse stikkende opp, og en liten rød hytte med snø på taket ved siden av. Boble sitter på mappa.',
        dok(290, 90, 220, 260, 'Hytteregler', [150, 120, 160, 100, 140], -8)
        + f'<g transform="rotate(7 580 230)">{kort(470, 110, 220, 250, LYNG, 16)}<path d="M500 320q40-60 80-30t80-100" fill="none" stroke="{FJORD}" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/><circle cx="660" cy="190" r="12" fill="{ROGN}" {S}/></g>'
        + mappe(250, 220, 480, 230, ROGN) + tekst(490, 360, 'Hytta', 34, 800, '#fff', 'middle')
        + liten_hytte(800, 250, 0.9) + boble(640, 160, 1.8) + gnist(150, 120) + gnist(1100, 110, 0.8))

hy_hero('02-sjekkliste-for-ankomst-og-avreise', 'Sjekkliste for ankomst og avreise', 'To lapper på en hyttevegg: «Når vi kommer» og «Før vi drar», med avkrysningsbokser. En nøkkel henger på en spiker, og en vedkurv står under. Boble smiler.',
        f'<rect x="100" y="40" width="760" height="410" fill="#D9A76A"/>' + ''.join(f'<path d="M100 {80 + i * 60}h760" stroke="#B98550" stroke-width="3"/>' for i in range(7))
        + ''.join(f'<g transform="rotate({r} {x + 130} 220)">{kort(x, 80, 260, 280, HVIT, 10)}<circle cx="{x + 130}" cy="96" r="8" fill="{ROGN}" {S}/>{tekst(x + 22, 140, t, 20, 800)}'
                  + ''.join(boks(x + 22, 166 + j * 44, MOSE, False) + linjer(x + 58, 172 + j * 44, [[150, 120, 160, 130][j]], 0, GRA, 11) for j in range(4)) + '</g>'
                  for x, t, r in [(150, 'Når vi kommer', -3), (470, 'Før vi drar', 3)])
        + f'<circle cx="790" cy="120" r="6" fill="{INK}"/><circle cx="790" cy="150" r="18" fill="none" stroke="{SOL}" stroke-width="8"/><path d="M790 168v50h14M790 200h12" stroke="{SOL}" stroke-width="8" stroke-linecap="round" fill="none"/>'
        + f'<path d="M720 450l20-80h110l20 80z" fill="#8A5A33" {S}/>' + ved(745, 360, 3)
        + boble(960, 300, 2.2) + gnist(1100, 110, 0.8))

farger = [SOLL, IS, LYNG]
kal = ''
for i in range(24):
    x, y = 190 + (i % 6) * 72, 150 + (i // 6) * 64
    kal += f'<rect x="{x}" y="{y}" width="60" height="50" rx="8" fill="{farger[i % 3]}" stroke="#D5D9E1" stroke-width="2"/>' + tekst(x + 30, y + 31, str(i + 10), 15, 700, INK, 'middle')
    if i in (4, 18, 19):
        kal += gnist(x + 54, y + 6, 0.5)
hy_hero('03-fordel-hytteukene-rettferdig', 'Fordel hytteukene rettferdig', 'En kalender med ukene i tre farger, én for hver familie. Påske og fellesferie er markert med stjerner. En vekt i balanse står ved siden av. Boble smiler.',
        kort(160, 70, 500, 380, HVIT, 18) + tekst(190, 120, 'Hytteuker 2027', 24, 800) + kal
        + f'<path d="M820 440V200" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M720 200h200" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        + f'<path d="M740 200l-30 70h80l-30-70M900 200l-30 70h80l-30-70" fill="none" {S}/><path d="M710 270h80M870 270h80" stroke="{INK}" stroke-width="6" stroke-linecap="round"/><path d="M780 440h80" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        + boble(990, 330, 2.0) + gnist(1100, 110, 0.8) + gnist(110, 450, 0.6))

hy_hero('04-planlegg-dugnad-og-vedlikehold', 'Planlegg dugnad og vedlikehold', 'En dugnadsliste med oppgaver og navn: male vinduer, kappe ved og rense takrenner. En sag, en malerspann og en stabel ved står ved siden av. Boble smiler.',
        kort(150, 70, 440, 370, HVIT, 18) + tekst(180, 120, 'Dugnad 15. mai', 24, 800)
        + ''.join(tekst(180, 175 + i * 60, o, 18) + f'<rect x="430" y="{153 + i * 60}" width="130" height="30" rx="15" fill="{c}"/>' + tekst(495, 174 + i * 60, n, 14, 700, INK, 'middle')
                  for i, (o, n, c) in enumerate([('Male vinduer', 'Per, Lise', SOLL), ('Kappe ved', 'Kari, Ola', LYNG), ('Rense takrenner', 'Jonas', IS), ('Rydde boden', 'Barna', ROGNL)]))
        + f'<path d="M640 230l170-40 10 40-170 40z" fill="{GRA}" {S}/><path d="M650 255l160-37" stroke="{INK}" stroke-width="3" stroke-dasharray="4 6"/><rect x="800" y="170" width="60" height="40" rx="10" fill="#8A5A33" {S}/>'
        + f'<path d="M660 330h80v90q0 16-16 16h-48q-16 0-16-16z" fill="{SOL}" {S}/><path d="M670 330q30-40 60 0" fill="none" {S}/>'
        + ved(800, 430, 3) + boble(980, 300, 2.0) + gnist(1100, 110, 0.8) + gnist(620, 100, 0.6))

hy_hero('05-lag-en-hytteside', 'Lag en hytteside dere kan dele', 'En mobil med en hytteside: et bilde av hytta, veibeskrivelse, sjekklister og kontaktinfo. En lenke går til tre andre mobiler. Boble smiler.',
        f'<rect x="200" y="50" width="290" height="420" rx="34" fill="{HVIT}" {S}/><rect x="222" y="80" width="246" height="120" rx="12" fill="{IS}"/>' + liten_hytte(290, 100, 0.42)
        + ''.join(f'<rect x="222" y="{215 + i * 58}" width="246" height="46" rx="12" fill="{c}" {S}/>' + tekst(345, 245 + i * 58, t, 17, 800, INK, 'middle') for i, (t, c) in enumerate([('Veien dit', SOLL), ('Sjekklister', LYNG), ('Hytteuker', IS), ('Ring hvis', ROGNL)]))
        + f'<path d="M520 260q60-80 140-90M520 260h150M520 260q60 80 140 90" fill="none" stroke="{FJORD}" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>'
        + ''.join(f'<rect x="680" y="{y}" width="56" height="94" rx="12" fill="{INK}"/><rect x="687" y="{y + 10}" width="42" height="66" rx="5" fill="{IS}"/>' for y in (110, 215, 320))
        + boble(880, 260, 2.4) + gnist(1100, 110, 0.8) + gnist(120, 120, 0.6))
print('Skrev 5 steg-bilder til hytta')


# ---------- Stegene i «Leksehjelp: Claude som tålmodig lærer» ----------
def lh_hero(nr, tittel, desc, innhold, bg=SOLL):
    skriv(f'leksehjelp/{nr}/hero.svg', bilde(nr, tittel, desc, innhold, bg))


def person(x, y, s=1.0, hud='#C68B59', har=INK, klaer=FJORD):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-50 160q0-80 50-80t50 80z" fill="{klaer}" {S}/><circle cx="0" cy="40" r="38" fill="{hud}" {S}/>'
            f'<path d="M-38 34q4-40 38-40t38 40q-20-18-38-16t-38 16z" fill="{har}"/><circle cx="-12" cy="42" r="4" fill="{INK}"/><circle cx="12" cy="42" r="4" fill="{INK}"/><path d="M-10 56q10 7 20 0" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"/></g>')


def lyspaere(x, y):
    return f'<circle cx="{x}" cy="{y}" r="30" fill="{SOL}" {S}/><rect x="{x - 14}" y="{y + 26}" width="28" height="22" rx="4" fill="{GRA}" {S}/>' + ''.join(f'<path d="M{x + 44 * math.cos(math.radians(a)):.0f} {y + 44 * math.sin(math.radians(a)):.0f}l{10 * math.cos(math.radians(a)):.0f} {10 * math.sin(math.radians(a)):.0f}" stroke="{SOL}" stroke-width="5" stroke-linecap="round"/>' for a in (-150, -110, -70, -30))


lh_hero('01-sett-reglene', 'Sett reglene: forklar, ikke gjør', 'En gul mappe merket «Leksehjelp» med en lapp med regler: forklar, gi hint, ikke gi svaret. En voksen og et barn sitter sammen foran en skjerm. Boble smiler.',
        mappe(130, 200, 380, 240, SOL, 'Leksehjelp')
        + f'<g transform="rotate(-5 320 160)">{kort(200, 60, 240, 190, HVIT, 14)}{tekst(222, 98, "Regler", 20, 800)}'
        + ''.join((hake(234, 130 + i * 38, 11) if i < 2 else f'<circle cx="234" cy="{130 + i * 38}" r="11" fill="{ROGN}"/><path d="M228 {124 + i * 38}l12 12M240 {124 + i * 38}l-12 12" stroke="#fff" stroke-width="3"/>') + tekst(254, 136 + i * 38, t, 16, 600) for i, t in enumerate(['Forklar', 'Gi hint', 'Ikke gi svaret'])) + '</g>'
        + kort(600, 150, 260, 180, HVIT, 16) + f'<path d="M700 330v40h60v-40" fill="none" {S}/><path d="M680 370h100" {S}/>' + boble(690, 200, 1.6)
        + person(600, 290, 0.9, '#8D5B3A', INK, MOSE) + person(880, 270, 1.05, '#F1C9A5', '#8A5A33', ROGN)
        + gnist(1100, 110, 0.8) + gnist(560, 100, 0.6))

lh_hero('02-forklar-pa-riktig-niva', 'Forklar på riktig nivå', 'En trapp med tre trinn merket «Enkelt», «Litt mer» og «Som i boka», og en pizza delt i åtte biter øverst. Boble går opp trappa.',
        ''.join(f'<rect x="{180 + i * 200}" y="{360 - i * 90}" width="{600 - i * 200}" height="{90 + i * 90}" fill="{[LYNG, IS, SOLL][i]}" {S}/>' + tekst(280 + i * 200, 410 - i * 90, t, 18, 800, INK, 'middle') for i, t in enumerate(['Enkelt', 'Litt mer', 'Som i boka']))
        + f'<circle cx="700" cy="110" r="80" fill="{SOL}" {S}/><circle cx="700" cy="110" r="62" fill="{ROGNL}"/>' + ''.join(f'<path d="M700 110l{80 * math.cos(math.radians(a)):.0f} {80 * math.sin(math.radians(a)):.0f}" stroke="{INK}" stroke-width="3"/>' for a in range(0, 360, 45))
        + ''.join(f'<circle cx="{700 + 40 * math.cos(math.radians(a)):.0f}" cy="{110 + 40 * math.sin(math.radians(a)):.0f}" r="9" fill="{ROGN}"/>' for a in range(22, 360, 90))
        + boble(420, 200, 1.8) + gnist(1000, 150, 0.9) + gnist(1100, 400, 0.7) + gnist(120, 120, 0.7))

lh_hero('03-ta-bilde-av-oppgaven', 'Ta bilde av oppgaven', 'En mobil tar bilde av en matteoppgave i en lærebok. Ved siden av en snakkeboble med et hint og en lyspære. Boble smiler.',
        f'<path d="M120 400q140-40 260 0V160q-120-40-260 0z" fill="{HVIT}" {S}/><path d="M380 400q120-40 250 0V160q-130-40-250 0z" fill="{HVIT}" {S}/>'
        + tekst(150, 210, '4b', 22, 800, FJORD) + tekst(150, 250, '12 km · 3/4', 20, 700) + linjer(150, 275, [180, 150, 190], 26, GRA, 10) + linjer(410, 200, [180, 150, 190, 160, 140], 30, GRA, 10)
        + f'<rect x="280" y="120" width="150" height="250" rx="22" fill="{INK}" opacity=".92"/><rect x="292" y="138" width="126" height="196" rx="10" fill="{IS}"/>' + tekst(355, 230, '4b', 26, 800, FJORD, 'middle') + tekst(355, 265, '3/4', 22, 700, INK, 'middle')
        + taleboble(700, 150, 240, 'Hvor mye er 1/4?', SOLL) + lyspaere(860, 330)
        + boble(980, 320, 2.0) + gnist(1100, 110, 0.8) + gnist(660, 450, 0.6))

lh_hero('04-lag-en-ovingsquiz', 'Lag en øvingsquiz', 'En mobil med et quizspørsmål om vikingtiden og fire svaralternativer, der ett er grønt. En poengtavle viser 7 av 10. Boble jubler.',
        f'<rect x="200" y="50" width="290" height="420" rx="34" fill="{HVIT}" {S}/>' + tekst(345, 110, 'Vikingtiden', 22, 800, FJORD, 'middle') + linjer(230, 130, [230, 180], 22, GRA, 10)
        + ''.join(f'<rect x="225" y="{190 + i * 62}" width="240" height="48" rx="14" fill="{MOSE if i == 1 else HVIT}" {S}/>' + (tekst(345, 222 + i * 62, 'Viking', 18, 800, '#fff', 'middle') if i == 1 else linjer(285, 209 + i * 62, [120], 0, GRA, 10)) for i in range(4))
        + kort(570, 140, 220, 160, IS, 18) + tekst(680, 200, 'Poeng', 20, 800, INK, 'middle') + tekst(680, 265, '7 / 10', 44, 800, FJORD, 'middle')
        + boble(850, 260, 2.4, SOL, 'aapen') + gnist(860, 140, 0.9) + gnist(1100, 120, 0.8) + gnist(560, 400, 0.7))

lh_hero('05-gloseprove', 'Gloseprøve du kan bruke igjen', 'Et glosekort med «hund» på norsk og «dog» på engelsk, og en bunke kort bak. En grønn hake og et rødt kryss viser riktig og feil. Boble smiler.',
        ''.join(f'<g transform="rotate({r} 400 260)">{kort(250, 140, 300, 200, c, 18)}</g>' for r, c in [(-8, IS), (-4, SOLL)])
        + kort(250, 140, 300, 200, HVIT, 18) + tekst(400, 215, 'hund', 34, 800, INK, 'middle') + f'<path d="M290 245h220" stroke="{GRA}" stroke-width="3"/>' + tekst(400, 300, 'dog', 30, 700, FJORD, 'middle')
        + hake(640, 180, 34) + f'<circle cx="640" cy="320" r="34" fill="{ROGN}"/><path d="M626 306l28 28M654 306l-28 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
        + tekst(700, 190, 'Riktig', 20, 800) + tekst(700, 328, 'Kommer igjen', 20, 800)
        + boble(960, 300, 2.2) + gnist(1100, 110, 0.8) + gnist(140, 120, 0.7))

lh_hero('06-tilbakemelding-pa-tekst', 'Tilbakemelding på en tekst uten å skrive den', 'Et ark med en elevtekst og tre lapper ved siden av: en grønn med «Bra!», en gul med «Hva skjedde så?» og en blå med «Sjekk stavingen». En blyant ligger ved siden av. Boble smiler.',
        kort(170, 60, 380, 400, HVIT, 12) + tekst(200, 108, 'En dag jeg aldri glemmer', 19, 800)
        + ''.join(f'<path d="M200 {140 + i * 30}q40-8 80 0t80 0t80 0t70 0" fill="none" stroke="{GRA}" stroke-width="3" stroke-linecap="round"/>' for i in range(10))
        + ''.join(f'<g transform="rotate({r} {x + 110} {y + 30})"><rect x="{x}" y="{y}" width="220" height="62" rx="8" fill="{c}" {S}/>{tekst(x + 110, y + 39, t, 18, 800, INK, "middle")}</g>' for x, y, t, c, r in [(600, 90, 'Bra!', LYNG, -3), (610, 200, 'Hva skjedde så?', SOLL, 2), (600, 310, 'Sjekk stavingen', IS, -2)])
        + f'<g transform="rotate(-35 900 400)"><rect x="860" y="380" width="160" height="24" rx="4" fill="{SOL}" {S}/><path d="M860 380l-30 12 30 12z" fill="#D9A76A" {S}/></g>'
        + boble(960, 170, 2.2) + gnist(1100, 330, 0.7) + gnist(120, 120, 0.6))
print('Skrev 6 steg-bilder til leksehjelp')
