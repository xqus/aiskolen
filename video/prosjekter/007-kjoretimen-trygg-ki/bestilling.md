# Bestilling til Claude Code: video 007

Den første lange videoen (Kjøretimen, 16:9). Lag gjerne video 006 først, så finnes gangen, vignett-delene og navneskiltet i `prosjekter/_felles/`.

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn alt i blokken under. Ta skjermopptakene (lista i manus.md) når Claude Code ber om dem, eller før du starter.

```text
Vi skal lage video 007: den første lange Kjøretime-videoen på YouTube (16:9), «Bruk KI trygt: fem vaner som beskytter deg».
Den kombinerer grunnkursleksjonene 4–9. Manuset ligger i aiskolen/video/prosjekter/007-kjoretimen-trygg-ki/manus.md.
Følg instruks-pakken i aiskolen/video (CLAUDE.md, konsept.md, figurer.md, stilguide.md, formater.md, stemme.md, maler/manus-youtube.md).
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Alt du trenger ligger i repoet. Du trenger ikke åpne karakterarket i Claude Design.
Gjenbruk prosjekter/_felles/ og komponentene fra Shortsene (undertekster, prompt-kort, varselkort, Boble med blunk, gangen).
Lag prosjektet i prosjekter/2026-12-kjoretimen-trygg-ki/. Stopp der jeg skal si ja:

1. Manus: Les manus.md og de seks leksjonene den bygger på (aiskolen/innhold/kurs/grunnkurs/leksjoner/04–09).
   Sjekk fakta om Claude mot kildene i leksjonene (privacy.claude.com og support.claude.com): treningsbryteren, 5 år, 30 dager,
   inkognito, sletting, tommel opp/ned, eksport, Team/Enterprise. Si fra om noe er endret. Jeg godkjenner manuset.

2. Storyboard: lag et storyboard etter maler/storyboard.md, én rute per avsnitt i manuset (ca. 35 ruter), 16:9.
   Lag det som en HTML-side jeg kan åpne i nettleseren, med figurene fra aiskolen/video/figurer/svg/.
   Vis veien med fem skilt nederst som fremdrift (fylt for ferdige skilt, stiplet for de som kommer).
   A/B-forslag der du er usikker. STOPP til jeg skriver «Storyboardet er godkjent».

3. Stemme, test først: lag én prøve med Grady (stemme.md) av ordene i «Nye uttaleord» i manus.md, i én setning sammen med
   nabosetninger. Si prisen først. La meg høre. Det som virker, skrives inn i stemme.md.

4. Voiceover: si hva hele talen koster (ca. 1 550 ord, ca. 11 min). Lag så ett lydklipp per avsnitt i manuset
   med uttaleteksten (bytt ordene etter stemme.md). Ikke batch_size. La meg høre del for del (problemet og intro, skilt 1–5,
   sjekkliste og slutt). STOPP etter hver del. Lag på nytt bare det jeg ber om.

5. Kjør Whisper (norsk modell) og lag ordtidsstempler. Undertekstene bruker teksten fra manuset, ikke uttaleteksten.

6. Skjermopptak: jeg legger opptakene S1–S5 i prosjektmappen/opptak/. Sjekk at ingen personlige opplysninger synes
   (sideliste, varsler, faner, e-post). Klipp bort ventetid, men behold ekte svar. Zoom maks 1,6×, klikk-ring i sol.

7. Animasjon med HyperFrames: 1920×1080, 30 bilder/s. Bygg én del om gangen (problemet + vignett + hva du lærer, så hvert skilt,
   så sjekkliste og sluttskjerm) og vis forhåndsvisning etter hver del. STOPP for tilbakemelding med tidspunkt.
   Vignetten lages som gjenbrukbar komponent i prosjekter/_felles/ (alle Kjøretimer skal bruke den).
   Figurer: Boble (gange, peker, tenker, holder, jubler, vinker, øyne og blunk), vakta-stopp/-peker/-oi/-hender,
   stempel-jubler, folk-randi(-mobil), folk-jonas, folk-amira-mobil, l-skilt. Én Boble per bilde.
   Boble er fortelleren: lip sync med Rhubarb (--recognizer phonetic) og tabellen i figurer.md når Boble er i bildet.
   I skjermopptak står Boble i et hjørne og snakker, maks en tredjedel av høyden. Én ting beveger seg om gangen.
   Musikk og lydeffekter: gratis lisensierte lyder eller Higgsfield (si pris først).

8. Når hele filmen er god: rendre til MP4 (H.264, AAC 48 kHz, ca. −14 LUFS) og lag SRT-fil på bokmål (ikke brent inn).
   Lag miniatyrbildet (1280×720) etter manus.md som HTML og PNG.
   Sjekk kapittel-tidene mot den ferdige filmen og rett dem i publiseringsteksten.

9. Skriv publiseringstekstene fra manus.md i publisering.txt med riktige kapitler, og sjekk at alle lenkene til leksjonene virker.

10. «Lær av filmen»: foreslå endringer i instruks-pakken (særlig maler/manus-youtube.md og formater.md, siden dette er den første
    lange), oppdater status i aiskolen/video/prosjekter/README.md og manus.md, og commit til main etter at jeg har sett endringene.
    Ingen videofiler i git.
```

**Forventet kostnad:** ca. 11 min tale i Higgsfield (sjekk pris per minutt først; den står ikke i stemme.md ennå), en kort uttaleprøve, og eventuelt musikk. Claude Code sier prisen før hvert steg.

**Tid:** Regn med flere økter. Storyboardet og stemmen kan gjøres i én økt, animasjonen skilt for skilt i neste.
