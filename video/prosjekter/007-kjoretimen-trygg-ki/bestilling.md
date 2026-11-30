# Bestilling til Claude Code: video 007 (lang, 16:9), ny versjon 2026-11-30

Første forsøk ga Shorts, men ingen lang 16:9-video. Denne bestillingen står alene og er laget for å unngå det som trolig gikk galt:

| Trolig årsak | Hva som er annerledes nå |
|---|---|
| Alt fra før var Shorts (1080×1920), og den gamle bestillingen sa «gjenbruk komponentene fra Shortsene». Da arves lett 9:16-lerretet. | Ingen 9:16-komposisjoner gjenbrukes. Bare SVG-figurene, `look/` og lip sync-skriptet. Lerretet er `data-format="16x9"`, 1920×1080, og sjekkes i første steg og etter rendring. |
| Videoen ventet på skjermopptakene S1–S5, som ikke fantes. | Ingen opptak trengs. «Kopier og prøv» lages som animasjon med det forenklede Claude-vinduet. Opptak kan byttes inn senere. |
| Ti stopp-punkter og ca. 11 min tale gjorde den lett å legge til side mens Shortsene gikk raskt. | Tre stopp. Bygges kapittel for kapittel, men vises samlet. |
| Den lange lå i samme liste som Shortsene. | Lag den i en egen økt, uten andre videoer. |

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn alt i blokken under. Ikke lag andre videoer i samme økt.

```text
Vi skal lage video 007, og bare den: den første LANGE videoen på YouTube, «Bruk KI trygt: fem vaner som beskytter deg».

FORMAT (viktigst):
- LIGGENDE 16:9, 1920 × 1080 piksler, 30 bilder/s. IKKE 9:16, IKKE 1080×1920, IKKE en Short.
- Lengde ca. 11–13 minutter (talen bestemmer). Ingen innbrente undertekster; lag SRT-fil i stedet.
- Bruk <body data-format="16x9"> og .kl-lerret / .kl-trygg fra look/ki-lappen-video.css (trygg sone 72 px topp/bunn, 96 px sider).
- Ikke gjenbruk noen komposisjon, mal eller _felles-del fra Shortsene (de er 1080×1920). Lag en ny mappe prosjekter/_felles-16x9/
  for det som skal gå igjen i lange videoer (vignett, kapittelskilt, veien med fem skilt, prompt-kort, varselkort, sluttskjerm).
  SVG-figurene, look/ og lip sync-oppsettet kan brukes som før.
- Finnes prosjekter/2026-12-kjoretimen-trygg-ki/ fra før: se hva som er der, si kort hva du fant, og flytt den til
  prosjekter/_gammelt/ hvis den er i feil format. Start på nytt i prosjekter/2026-12-kjoretimen-trygg-ki/.

KILDER: Manuset er aiskolen/video/prosjekter/007-kjoretimen-trygg-ki/manus.md (tale, bilder, uttale, miniatyr, publisering).
Følg aiskolen/video (CLAUDE.md, konsept.md, figurer.md, stilguide.md, formater.md under «YouTube lang», stemme.md).
Boble er fortelleren: all tale er Boble med Grady-stemmen, lip sync når Boble er i bildet (figurer.md). Ingen ekte personer i bildet.

SKJERMOPPTAK TRENGS IKKE: Lag «Kopier og prøv»-delene (S1–S5 i manus.md) som animasjon med det forenklede Claude-vinduet
(som YouTube-tavla i karakterarket: nøytralt vindu uten logo, merket «Skjermopptak av Claude (forenklet her)»):
prompten skrives inn i feltet med tasteklikk, sendes, og svaret vises som grå linjer, med én eller to korte nøkkelsetninger
fra leksjonen markert med tusj (for eksempel «Sjekk på nav.no»). Ikke dikt opp lange svar fra Claude.
Innstillingene i skilt 2 lages som et forenklet innstillingspanel med bryteren «Help improve our AI models», spøkelsesikonet og «Delete».
Lag hver av dem som en egen komponent (opptak-S1.html … opptak-S5.html), så et ekte skjermopptak kan byttes inn senere.

GJØR DETTE, OG STOPP BARE TRE GANGER:

1. Formattest og plan. Lag en 5 sekunders test i 1920×1080: papirbakgrunn, veien med fem skilt nederst, Boble som går inn
   og vinker, tittelen «Bruk KI trygt». Rendre testen og kjør
   ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 test.mp4
   Svaret MÅ være 1920,1080. Lag også en enkel kapittelplan (en tabell med kapitlene og ca. tid) og 8 stillbilder i 1920×1080
   som viser utseendet: problemet, Lappen-kortet, veien med skiltene, ett «idé»-bilde, ett «Kopier og prøv»-bilde,
   Vakta, sjekklisten med Stempelet, sluttskjermen.
   Sjekk samtidig Claude-faktaene i manuset mot kildene i leksjonene 04–09 og si fra hvis noe er endret.
   STOPP 1: vis meg testfilmen, ffprobe-svaret, planen og stillbildene.

2. Stemme. Si hva hele talen koster (ca. 1 550 ord, ca. 11 min) og hva uttaleprøven koster. Lag først én prøve med de nye
   uttaleordene i manus.md (GDPR, Anthropic, Free/Pro/Max, Team/Enterprise, BankID, nav.no) i hele setninger.
   Når jeg har sagt ja til prisen: lag alle lydklippene, ett per avsnitt, med uttaleteksten. Ikke batch_size.
   Skriv det som virker inn i stemme.md. Kjør Whisper på alt (ordtidsstempler) og Rhubarb (munnformer).
   STOPP 2: la meg høre hele talen i rekkefølge som én fil, og si hvilke avsnitt du er usikker på.

3. Animasjon. Bygg hele filmen i 1920×1080, kapittel for kapittel (bruk gjerne underagenter, ett kapittel hver),
   og sett dem sammen til én komposisjon. Følg manus.md for bilder og tekst. Veien med fem skilt nederst viser fremdriften.
   Én Boble per bilde, én ting beveger seg om gangen, Boble med lip sync når Boble er i bildet.
   Musikk lavt under talen (gratis lisensiert eller Higgsfield, si pris først).
   STOPP 3: åpne forhåndsvisningen av hele filmen i nettleseren. Jeg gir tilbakemelding med tidspunkt.
   Rett det jeg ber om, og vis bare de delene som er endret.

4. Når jeg sier at den er god:
   - Rendre til MP4 (H.264, AAC 48 kHz, ca. −14 LUFS).
   - Sjekk med ffprobe at den er 1920×1080 og over 8 minutter. Er den ikke det, si fra og rett før noe annet.
   - Lag SRT-fil på bokmål fra Whisper-tidene med teksten fra manuset (ikke uttaleteksten).
   - Lag miniatyrbildet (1280×720) etter manus.md.
   - Skriv publisering.txt med beskrivelsen fra manus.md og kapitlene rettet etter den ferdige filmen. Sjekk at lenkene virker.

5. Lær av filmen: foreslå endringer i aiskolen/video (særlig formater.md og maler/manus-youtube.md, siden dette er
   den første lange). Oppdater status for 007 i aiskolen/video/prosjekter/README.md og manus.md.
   Commit til main (pull først) etter at jeg har sett endringene. Ingen videofiler i git.
```

**Forventet kostnad:** ca. 11 min tale i Higgsfield, en kort uttaleprøve, og eventuelt musikk. Claude Code sier prisen før stemmen lages.

**Tid:** Regn med to økter: steg 1–2 i den første, animasjonen i den andre. Fortsetter du i en ny økt, skriv «Fortsett video 007 fra steg 3».

**Skjermopptak senere (valgfritt):** Vil du bytte inn ekte opptak, ligger lista S1–S5 i manus.md. Legg filene i `prosjekter/2026-12-kjoretimen-trygg-ki/opptak/` og be Claude Code bytte dem inn.
