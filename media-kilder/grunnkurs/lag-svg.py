# Lager SVG-illustrasjonene til grunnkurset, leksjon 5–9 (trygg KI hjemme og på jobb).
# Kjør: python3 media-kilder/grunnkurs/lag-svg.py  (fra repo-roten)
import os
INK='#1B2733';FJ='#1E4E79';IS='#DCE7F1';SOL='#F2C14E';SOLL='#FCEFD0';MOSE='#2F8A5F';LYNG='#E3EEE7';ROGN='#E36B4B';ROGNL='#F6DDD3';PAP='#F7F3EC';HV='#FFFDF8';GR='#B7C3CE';DEM='#4A5764'
F='font-family="Inter, Arial, sans-serif"'
UT='innhold/media/grunnkurs'
def esc(s): return s.replace('&','&amp;').replace('<','&lt;')
def svg(w,h,title,desc,body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t d">\n<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>\n<rect width="{w}" height="{h}" rx="32" fill="{PAP}"/>\n<g {F} stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>\n'
def T(x,y,s,size=20,w=700,fill=INK,anchor='middle'): return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>'
def R(x,y,w,h,fill=HV,stroke=INK,sw=4,rx=22): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def lines(x,y,ws,gap=22,fill=GR,h=10): return ''.join(f'<rect x="{x}" y="{y+i*gap}" width="{w}" height="{h}" rx="5" fill="{fill}"/>' for i,w in enumerate(ws))
def boble(x,y,s=1,mood='glad'):
    fill={'glad':SOL,'tenker':IS,'varsler':ROGNL}[mood]
    mouth='<ellipse cx="20" cy="24.5" rx="3" ry="3.4" fill="#1B2733"/>' if mood=='varsler' else '<path d="M15 23.5q5 4 10 0" fill="none" stroke="#1B2733" stroke-width="2.5" stroke-linecap="round"/>'
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M8 6h24a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-8 6v-6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="{fill}" stroke="#1B2733" stroke-width="2.5" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="#1B2733"/><circle cx="25" cy="18" r="2.4" fill="#1B2733"/>{mouth}</g>'
def check(x,y,r=22,c=MOSE): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/><path d="M{x-10} {y+1}l7 7 14-15" stroke="#fff" stroke-width="5" fill="none"/>'
def cross(x,y,r=22,c=ROGN): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/><path d="M{x-8} {y-8}l16 16M{x+8} {y-8}l-16 16" stroke="#fff" stroke-width="5"/>'
def bang(x,y,r=22,c=SOL): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{INK}" stroke-width="3"/><path d="M{x} {y-11}v12" stroke="{INK}" stroke-width="5"/><circle cx="{x}" cy="{y+10}" r="3" fill="{INK}"/>'
def lock(x,y,s=1,c=INK,bg=HV):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-16 0v-14a16 16 0 0132 0v14" fill="none" stroke="{c}" stroke-width="7"/><rect x="-26" y="-2" width="52" height="42" rx="8" fill="{c}"/><circle cx="0" cy="16" r="6" fill="{bg}"/><rect x="-3" y="18" width="6" height="12" rx="2" fill="{bg}"/></g>'
def spark(x,y,s=1,c=SOL): return f'<path transform="translate({x} {y}) scale({s})" d="M0 -16l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="{c}"/>'
def arrow(x1,y1,x2,y2,c=INK,sw=5,dash=''):
    import math
    a=math.atan2(y2-y1,x2-x1);L=16
    p1=(x2-L*math.cos(a-0.5),y2-L*math.sin(a-0.5));p2=(x2-L*math.cos(a+0.5),y2-L*math.sin(a+0.5))
    d=f' stroke-dasharray="{dash}"' if dash else ''
    return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width="{sw}" fill="none"{d}/><path d="M{p1[0]:.1f} {p1[1]:.1f}L{x2} {y2}L{p2[0]:.1f} {p2[1]:.1f}" stroke="{c}" stroke-width="{sw}" fill="none"/>'
def person(x,y,s=1,skin='#C68B59',hair=INK,shirt=FJ):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-46 120q0-70 46-70t46 70z" fill="{shirt}" stroke="{INK}" stroke-width="4"/><circle cx="0" cy="10" r="34" fill="{skin}" stroke="{INK}" stroke-width="4"/><path d="M-34 4q4-34 34-34t34 30q-18-10-36-8t-32 12z" fill="{hair}"/><circle cx="-11" cy="14" r="3.2" fill="{INK}"/><circle cx="11" cy="14" r="3.2" fill="{INK}"/><path d="M-9 26q9 7 18 0" stroke="{INK}" stroke-width="3.5" fill="none"/></g>'
def phone(x,y,w=150,h=260,inner=''):
    return f'<g transform="translate({x} {y})">{R(0,0,w,h,HV,INK,5,26)}<rect x="{w/2-22}" y="14" width="44" height="8" rx="4" fill="{INK}"/>{inner}</g>'
def server(x,y):
    out=f'<g transform="translate({x} {y})">'
    for i in range(3):
        out+=R(0,i*58,160,48,HV,INK,4,12)+f'<circle cx="26" cy="{i*58+24}" r="7" fill="{MOSE if i!=1 else SOL}"/>'+lines(48,i*58+19,[90],fill=GR)
    return out+'</g>'
def chatbubble(x,y,w,h,fill=IS): return R(x,y,w,h,fill,INK,4,18)
def save(path,s):
    os.makedirs(os.path.dirname(path),exist_ok=True); open(path,'w').write(s)

# ---------- 05 ----------
d=f'{UT}/05-hva-skjer-med-dataene'
b=f'<circle cx="1080" cy="90" r="140" fill="{IS}" opacity=".8"/><circle cx="120" cy="520" r="160" fill="#EAE3D6" opacity=".7"/>'
b+=phone(90,120,170,290,chatbubble(22,50,126,46)+lines(40,68,[90],fill=FJ)+boble(18,120,1)+lines(68,128,[70,56],18))
b+=arrow(290,265,440,265,FJ,6,'2 14')
b+=server(460,175)
b+=T(540,155,'Selskapets maskiner',18,700,DEM)
# tre veier
b+=arrow(650,220,800,130,INK,5)+arrow(650,265,800,265,INK,5)+arrow(650,310,800,400,INK,5)
b+=R(820,90,300,80,HV)+T(970,138,'Historikken din',22)
b+=R(820,225,300,80,SOLL)+T(970,273,'Trening?',22)
b+=R(820,360,300,80,LYNG)+T(970,408,'Delt lenke',22)
b+=spark(380,140,1)+spark(1150,470,.8)
save(f'{d}/hero.svg',svg(1200,520,'Hva skjer med det du skriver?','En melding reiser fra en mobil til selskapets maskiner. Derfra går tre veier: til historikken, til trening og til en delt lenke.',b))
b=''
cols=[(60,'Historikken din',HV,'Til du sletter den','Hos Claude borte innen 30 dager etter sletting'),
      (440,'Trening av KI-en',SOLL,'Kan slås av hos de fleste','Hos Claude opptil 5 år hvis bryteren er på'),
      (820,'Delte samtaler',LYNG,'Alle med lenken kan lese','Du styrer ikke hvem den sendes til')]
for x,t,c,l1,l2 in cols:
    b+=R(x,90,320,270,c)+T(x+160,140,t,24,800)
    b+=T(x+160,200,l1,18,700,INK)+T(x+160,236,'',16)
    # wrap l2 into two lines
    words=l2.split();half=len(words)//2
    b+=T(x+160,250,' '.join(words[:half]),16,400,DEM)+T(x+160,274,' '.join(words[half:]),16,400,DEM)
b+=boble(200,300,1.6,'tenker')+lock(1000,310,.7,MOSE,LYNG)
b+=f'<circle cx="600" cy="320" r="22" fill="{SOL}" stroke="{INK}" stroke-width="3"/>'+T(600,328,'?',24,800)
b+=T(600,50,'Tre steder samtalen kan havne',24,800)
save(f'{d}/tre-veier.svg',svg(1200,410,'Tre steder samtalen kan havne','Tre kort. Historikken din: ligger der til du sletter den. Trening av KI-en: kan slås av hos de fleste. Delte samtaler: alle med lenken kan lese.',b))
b=T(300,50,'Det du ser',22,800)+T(900,50,'Det som kan finnes et stykke til',22,800)
b+=R(90,80,420,280,HV)+chatbubble(130,110,240,44)+lines(150,128,[180],fill=FJ)+lines(130,180,[300,260,200])
b+=f'<rect x="90" y="80" width="420" height="280" rx="22" fill="{PAP}" opacity=".55"/>'
b+=f'<g transform="translate(300 250)"><path d="M-36 -40h72" stroke="{INK}" stroke-width="6"/><path d="M-12 -52h24" stroke="{INK}" stroke-width="6"/><path d="M-30 -32l6 72h48l6-72z" fill="{ROGNL}" stroke="{INK}" stroke-width="5"/><path d="M-10 -18v44M10 -18v44" stroke="{INK}" stroke-width="4"/></g>'
b+=T(300,390,'Borte fra historikken nå',18,700,MOSE)
b+=R(690,80,200,200,HV)+f'<rect x="690" y="80" width="200" height="50" rx="22" fill="{ROGN}" stroke="{INK}" stroke-width="4"/>'+T(790,115,'Kalender',18,700,'#fff')+T(790,215,'30',64,800,INK)+T(790,252,'dager',18,400,DEM)
b+=R(930,110,190,130,SOLL)+f'<path d="M985 175a22 22 0 0122-22h24M1065 175a22 22 0 01-22 22h-24" stroke="{INK}" stroke-width="6" fill="none"/><path d="M1000 175h50" stroke="{INK}" stroke-width="6"/>'+T(1025,225,'Delt lenke',16,700)
b+=T(900,330,'Kan finnes et stykke til',18,700,ROGN)
b+=arrow(540,220,650,220,INK,5)
save(f'{d}/vanlig-feil.svg',svg(1200,410,'Sletting er ikke alltid borte med en gang','Til venstre en samtale som slettes med en søppelbøtte, merket «Borte fra historikken nå». Til høyre en kalender med 30 dager og en delt lenke som fortsatt er åpen, merket «Kan finnes et stykke til».',b))

# ---------- 06 ----------
d=f'{UT}/06-personvern-og-gdpr'
b=f'<circle cx="600" cy="270" r="200" fill="{IS}" opacity=".8"/><circle cx="1120" cy="480" r="140" fill="#EAE3D6" opacity=".7"/>'
b+=f'<g transform="translate(470 170)"><path d="M0 30a14 14 0 0114-14h80l20 22h132a14 14 0 0114 14v170a14 14 0 01-14 14H14a14 14 0 01-14-14z" fill="{SOL}" stroke="{INK}" stroke-width="5"/>{R(14,58,232,150,HV,INK,4,14)}</g>'
b+=T(600,270,'Dine',26,800)+T(600,302,'opplysninger',26,800)
b+=boble(560,320,2,'glad')
signs=[(110,110,'Innsyn'),(110,330,'Retting'),(900,110,'Sletting'),(900,330,'Klage')]
for x,y,t in signs:
    b+=f'<path d="M{x+95} {y+70}v90" stroke="{INK}" stroke-width="6"/>'+R(x,y,190,72,HV,FJ,5,16)+T(x+95,y+46,t,26,800,FJ)
b+=spark(420,120)+spark(800,470,.8)
save(f'{d}/hero.svg',svg(1200,520,'Personvern og GDPR','Boble holder en mappe med teksten «Dine opplysninger». Rundt står fire skilt: Innsyn, Retting, Sletting og Klage.',b))
b=R(70,60,560,290,HV)+T(100,104,'Melding til KI-en',20,800,INK,'start')
b+=T(100,150,'Hei! Jeg trenger råd om',18,400,INK,'start')
b+=f'<rect x="100" y="166" width="140" height="32" rx="7" fill="{GR}"/><path d="M104 182h132" stroke="{INK}" stroke-width="4"/>'
b+=T(250,190,'(navn fjernet), som er',18,400,INK,'start')
b+=f'<rect x="100" y="210" width="196" height="34" rx="7" fill="{ROGNL}"/>'+T(108,234,'sjefen på regnskap',18,700,INK,'start')
b+=T(306,234,'hos oss i',18,400,INK,'start')+f'<rect x="392" y="210" width="70" height="34" rx="7" fill="{ROGNL}"/>'+T(400,234,'Bodø',18,700,INK,'start')
b+=T(100,280,'og nettopp har fått',18,400,INK,'start')+f'<rect x="270" y="256" width="70" height="34" rx="7" fill="{ROGNL}"/>'+T(278,280,'kreft',18,700,INK,'start')+T(348,280,'…',18,400,INK,'start')
b+=arrow(650,205,790,205,ROGN,5,'2 12')
b+=f'<g transform="translate(940 210)"><circle cx="0" cy="-60" r="44" fill="none" stroke="{ROGN}" stroke-width="5" stroke-dasharray="10 10"/><path d="M-80 90q0-90 80-90t80 90" fill="none" stroke="{ROGN}" stroke-width="5" stroke-dasharray="10 10"/></g>'
b+=bang(1040,110)+T(940,360,'Bitene peker på én person',20,800,ROGN)
save(f'{d}/vanlig-feil.svg',svg(1200,410,'Det er ikke nok å fjerne navnet','En melding der navnet er strøket ut, men der små biter som «sjefen på regnskap», «Bodø» og «kreft» er markert med rødt og kobles sammen til et omriss av en person.',b))

# ---------- 07 ----------
d=f'{UT}/07-privat-eller-jobbkonto'
b=f'<circle cx="1060" cy="100" r="150" fill="{IS}" opacity=".8"/><circle cx="140" cy="500" r="160" fill="#EAE3D6" opacity=".7"/>'
def kort(x,y,fill,label,rot,logo=False):
    inner=R(0,0,300,190,fill,INK,5,22)+f'<rect x="0" y="0" width="300" height="20" rx="10" fill="none"/>'
    inner+=f'<circle cx="70" cy="80" r="34" fill="{HV}" stroke="{INK}" stroke-width="4"/><circle cx="70" cy="74" r="12" fill="{INK}"/><path d="M48 104q22-26 44 0" fill="{INK}"/>'
    inner+=lines(126,62,[130,90],22,HV if logo else HV)
    inner+=T(150,160,label,28,800,'#fff' if logo else INK)
    if logo: inner+=f'<rect x="230" y="20" width="50" height="34" rx="8" fill="{HV}" stroke="{INK}" stroke-width="3"/><path d="M243 46v-14h8v14M255 46v-20h12v20" stroke="{FJ}" stroke-width="3" fill="none"/>'
    return f'<g transform="translate({x} {y}) rotate({rot})">{inner}</g>'
b+=kort(140,150,SOL,'Privat',-6)+kort(640,150,FJ,'Jobb',5,True)
b+=f'<g transform="translate(860 400)">{R(-70,0,140,90,HV,INK,4,12)}{lines(-50,22,[100,80,90],20)}</g>'
b+=arrow(860,395,840,370,INK,5)
b+=boble(500,380,2,'tenker')+spark(560,110)+spark(1130,440,.8)
save(f'{d}/hero.svg',svg(1200,520,'Privat konto eller jobbkonto?','To nøkkelkort side om side. Det ene er gult og merket «Privat», det andre er blått med firmalogo og merket «Jobb». En pil viser at jobbdokumenter hører til det blå kortet.',b))
b=f'<g transform="translate(60 40)">{R(0,0,380,330,LYNG,INK,4,22)}<path d="M40 330v-210l150-70 150 70v210" fill="{HV}" stroke="{INK}" stroke-width="5"/>'
for i in range(2):
    for j in range(3): b+=f'<rect x="{82+j*80}" y="{150+i*70}" width="46" height="40" rx="6" fill="{IS}" stroke="{INK}" stroke-width="3"/>'
b+=T(190,310,'Kontoret',20,800)+'</g>'
b+=person(560,170,1.1,'#8D5A3B',INK,MOSE)
b+=phone(650,150,130,220,f'<rect x="12" y="40" width="106" height="160" rx="12" fill="{SOLL}"/>'+boble(20,50,.9)+lines(26,110,[80,60,70],18))
b+=f'<g transform="translate(300 220)">{R(0,0,120,90,HV,INK,4,12)}{T(60,30,"Kunder",16,800)}{lines(18,46,[84,70],18)}</g>'
b+=f'<path d="M420 265C600 100 900 60 1040 160" stroke="{ROGN}" stroke-width="6" fill="none" stroke-dasharray="4 14"/>'
b+=f'<g transform="translate(1040 160)">{server(-80,0).replace("translate(-80 0)","translate(-80 0) scale(.9)")}</g>'
b+=cross(1080,120)+T(960,380,'Ingen avtale med selskapet',20,800,ROGN)
save(f'{d}/vanlig-feil.svg',svg(1200,410,'Privatkonto til jobb','En person limer inn en kundeliste i en gul privatkonto på mobilen. En rød strek viser at kundelisten forlater kontorbygget uten avtale.',b))

# ---------- 08 ----------
d=f'{UT}/08-ikke-lim-inn-pa-jobb'
b=f'<circle cx="600" cy="280" r="230" fill="{IS}" opacity=".7"/><circle cx="1110" cy="80" r="120" fill="#EAE3D6" opacity=".7"/>'
b+=f'<rect x="150" y="60" width="900" height="420" rx="30" fill="#C9A86A" stroke="{INK}" stroke-width="5"/><rect x="540" y="40" width="120" height="50" rx="14" fill="{GR}" stroke="{INK}" stroke-width="5"/>'
ark=[(200,LYNG,MOSE,'Offentlig','c'),(470,SOLL,SOL,'Intern','b'),(740,ROGNL,ROGN,'Taushetsplikt','l')]
for x,c,acc,t,ic in ark:
    b+=R(x,110,260,330,c,INK,5,18)+lines(x+30,240,[200,170,190,140],26,acc if ic!='b' else '#E0B04A')+T(x+130,410,t,24,800)
    b+= check(x+130,180,32) if ic=='c' else (bang(x+130,180,32) if ic=='b' else f'<circle cx="{x+130}" cy="180" r="32" fill="{ROGN}"/>'+lock(x+130,176,.6,'#fff',ROGN))
save(f'{d}/hero.svg',svg(1200,520,'Hva du ikke limer inn på jobb','En utklippstavle med tre ark. Ett grønt ark med en hake, merket «Offentlig». Ett gult med et utropstegn, merket «Intern». Ett rødt med en hengelås, merket «Taushetsplikt».',b))
b=f'<rect x="70" y="40" width="150" height="330" rx="40" fill="{INK}"/>'
for i,(c,on) in enumerate([(ROGN,1),(SOL,1),(MOSE,1)]): b+=f'<circle cx="145" cy="{100+i*105}" r="40" fill="{c}"/>'
rows=[('Rødt: aldri uten klar godkjenning','Kundedata, helse, taushetsplikt, passord, forretningshemmeligheter',ROGNL),
      ('Gult: bare på godkjent jobbkonto','Utkast, interne notater og rutiner uten personopplysninger',SOLL),
      ('Grønt: fritt frem','Offentlig tekst og generelle spørsmål',LYNG)]
for i,(h,s,c) in enumerate(rows):
    y=60+i*105
    b+=R(260,y,870,84,c,INK,4,18)+T(290,y+36,h,22,800,INK,'start')+T(290,y+66,s,17,400,DEM,'start')
save(f'{d}/trafikklys.svg',svg(1200,410,'Grønt, gult og rødt','Et trafikklys. Rødt: kundedata, helse, taushetsplikt, passord og forretningshemmeligheter, aldri uten klar godkjenning. Gult: utkast og interne notater, bare på godkjent jobbkonto. Grønt: offentlig tekst og generelle spørsmål, fritt frem.',b))
b=R(60,40,500,330,HV)+T(90,82,'Re: Re: Re: Tilbud til kunde',18,800,INK,'start')
items=[('Ola Hansen · Mobil 900 00 000',ROGNL),('Kunde: fødselsnr. 010190 12345',ROGNL),('> Tidligere svar fra tre kolleger',IS),('Vedlegg: Kontrakt_KONFIDENSIELT.pdf',ROGNL)]
for i,(t,c) in enumerate(items):
    y=104+i*62; b+=f'<rect x="90" y="{y}" width="440" height="44" rx="10" fill="{c}"/>'+T(104,y+29,t,16,700,INK,'start')
b+=arrow(590,205,700,205,INK,5)
b+=R(720,80,420,260,HV)+boble(745,105,1.1,'varsler')+lines(800,118,[260,220],22)
b+=f'<rect x="745" y="260" width="370" height="56" rx="14" fill="{HV}" stroke="{ROGN}" stroke-width="4"/>'+lines(765,283,[250],fill=ROGN)
b+=cross(1140,80)
save(f'{d}/vanlig-feil.svg',svg(1200,410,'En hel e-posttråd inneholder mer enn du tror','En lang e-posttråd limes inn i et chatvindu. Inni tråden vises signaturer med telefonnummer, en kundes fødselsnummer og et vedlegg merket «Konfidensielt», alle markert med rødt.',b))

# ---------- 09 ----------
d=f'{UT}/09-ki-svindel'
b=f'<circle cx="420" cy="260" r="210" fill="{ROGNL}" opacity=".6"/><circle cx="1100" cy="480" r="150" fill="#EAE3D6" opacity=".7"/>'
inner=T(85,80,'Innkommende',14,400,DEM)+T(85,118,'«Mamma»',26,800)+f'<circle cx="85" cy="190" r="40" fill="{IS}" stroke="{INK}" stroke-width="4"/><circle cx="85" cy="180" r="14" fill="{INK}"/><path d="M60 214q25-30 50 0" fill="{INK}"/>'
inner+=f'<circle cx="45" cy="280" r="22" fill="{ROGN}"/><circle cx="125" cy="280" r="22" fill="{MOSE}"/>'
b+=phone(250,110,170,320,inner)
# lydbølge
xs=range(470,760,22)
import math
for i,x in enumerate(xs):
    h=20+60*abs(math.sin(i*0.9))
    b+=f'<path d="M{x} {270-h}v{2*h}" stroke="{FJ}" stroke-width="10"/>'
b+=f'<g transform="translate(615 270)"><path d="M-90 -40q90-40 180 0q0 80-90 90q-90-10-90-90z" fill="{HV}" stroke="{INK}" stroke-width="5"/><ellipse cx="-38" cy="-8" rx="20" ry="12" fill="{INK}"/><ellipse cx="38" cy="-8" rx="20" ry="12" fill="{INK}"/></g>'
b+=boble(860,180,3,'varsler')+f'<g transform="translate(1040 140)"><path d="M0 -50l52 90h-104z" fill="{SOL}" stroke="{INK}" stroke-width="5"/><path d="M0 -14v26" stroke="{INK}" stroke-width="7"/><circle cx="0" cy="26" r="4.5" fill="{INK}"/></g>'
b+=spark(200,90)+spark(1000,420,.8)
save(f'{d}/hero.svg',svg(1200,520,'KI-svindel og falske stemmer','En mobil ringer med teksten «Mamma». Fra høyttaleren kommer en lydbølge med en maske foran. Ved siden av står Boble med et varselskilt.',b))
b=''
cards=[(60,'1','Legg på og','ring tilbake'),(440,'2','Kodeord','i familien'),(820,'3','To personer godkjenner','store betalinger')]
for x,n,a,c in cards:
    b+=R(x,60,320,290,HV)+f'<circle cx="{x+160}" cy="120" r="34" fill="{FJ}"/>'+T(x+160,132,n,32,800,'#fff')+T(x+160,290,a,22,800)+T(x+160,320,c,22,800)
b+=f'<g transform="translate(220 210)"><path d="M-40 -30q-10 30 10 60l14-10q-12-20-6-40z" fill="{INK}"/><path d="M10 -30a40 40 0 0130 40" stroke="{MOSE}" stroke-width="6" fill="none"/><path d="M14 -10a22 22 0 0116 22" stroke="{MOSE}" stroke-width="6" fill="none"/></g>'
b+=f'<g transform="translate(600 210)"><circle cx="-26" cy="0" r="24" fill="{SOL}" stroke="{INK}" stroke-width="5"/><path d="M-2 0h60M40 0v18M54 0v12" stroke="{INK}" stroke-width="7"/></g>'
b+=f'<g transform="translate(980 205)"><circle cx="-34" cy="-14" r="20" fill="{IS}" stroke="{INK}" stroke-width="4"/><path d="M-64 30q30-40 60 0" fill="{IS}" stroke="{INK}" stroke-width="4"/><circle cx="34" cy="-14" r="20" fill="{SOLL}" stroke="{INK}" stroke-width="4"/><path d="M4 30q30-40 60 0" fill="{SOLL}" stroke="{INK}" stroke-width="4"/></g>'+check(1080,170,18)
save(f'{d}/tre-vaner.svg',svg(1200,410,'Tre vaner mot KI-svindel','Tre kort. Kort 1: Legg på og ring tilbake. Kort 2: Kodeord i familien. Kort 3: To personer godkjenner store betalinger.',b))
b=''
for k,(x,lab) in enumerate([(120,'Ekte'),(720,'KI')]):
    b+=R(x,80,360,200,HV)
    for i in range(14):
        h=14+50*abs(math.sin(i*0.9+0.3))
        b+=f'<path d="M{x+40+i*22} {180-h}v{2*h}" stroke="{FJ}" stroke-width="10"/>'
    b+=T(x+180,320,lab,26,800)
b+=f'<circle cx="600" cy="180" r="50" fill="{SOL}" stroke="{INK}" stroke-width="5"/>'+T(600,200,'?',56,800)
b+=T(600,375,'Øret ditt kan ikke høre forskjell',22,800,ROGN)
save(f'{d}/vanlig-feil.svg',svg(1200,410,'En falsk stemme høres ekte ut','To like lydbølger side om side, én merket «Ekte» og én merket «KI», med et stort spørsmålstegn mellom. Under står: Øret ditt kan ikke høre forskjell.',b))
print('ok')
