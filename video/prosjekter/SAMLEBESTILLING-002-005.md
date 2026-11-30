# Samlebestilling: lag video 002–005 i én økt

Fire Shorts som kan lages samtidig. Rekkefølgen er lagt opp så du sier ja til alt som er likt (manus, stemme) én gang, og så tar én video om gangen gjennom animasjon og forhåndsvisning.

| Nr | Video | Serie | Leksjon |
|---|---|---|---|
| 002 | [Ser du svindelen?](002-vakta-svindel-sms/manus.md) | Vakta! | Grunnkurs 9 |
| 003 | [Langt brev? Få det i tre punkter](003-brev-i-tre-punkter/manus.md) | Ett minutt med Boble | Grunnkurs 3 |
| 004 | [KI-ord: hallusinering](004-ki-ord-hallusinering/manus.md) | KI-ord | Grunnkurs 4 |
| 005 | [Grønt, gult og rødt på jobben](005-gront-gult-rodt/manus.md) | Ett minutt med Boble | Grunnkurs 8 |

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn blokken:

```text
Vi skal lage fire Shorts i samme økt: video 002, 003, 004 og 005.
Manusene ligger i aiskolen/video/prosjekter/002-vakta-svindel-sms/, 003-brev-i-tre-punkter/, 004-ki-ord-hallusinering/ og 005-gront-gult-rodt/ (manus.md i hver).
Hver mappe har også en bestilling.md med detaljer (figurer, forsidebilde). Følg instruks-pakken i aiskolen/video og lærdommene fra video 001.
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Gjenbruk komponentene fra prosjekter/2026-11-tre-ting-bedre-svar/. Lag en felles mal-mappe prosjekter/_felles/ med det som går igjen
(undertekster, fremdriftslinje, prompt-kort, varselkort, sluttbilde med L-skilt, Boble med blunk), så alle fire bruker den.
Prosjektmappene heter prosjekter/2026-11-<navn>/ som i bestillingene.

Runde 1, manus: Les alle fire manusene og leksjonene de bygger på. Si fra om noe ikke stemmer. STOPP til jeg har godkjent dem.

Runde 2, stemme for alle fire: Si hva talen til alle fire koster til sammen. Lag så alle lydfilene med Grady (stemme.md),
én fil per rute, uttaleteksten der den finnes, ingen batch_size. La meg høre video for video. STOPP.
Lag på nytt bare det jeg ber om. Nye uttaleord inn i stemme.md. Kjør Whisper på alt.

Runde 3, én video om gangen (002, så 003, 004, 005): bygg animasjonen i HyperFrames, åpne forhåndsvisningen, STOPP for tilbakemelding.
Når jeg sier at en er god, gå videre til neste. Bruk gjerne underagenter til å bygge neste video mens jeg ser på den forrige,
men vis meg bare én forhåndsvisning om gangen.

Runde 4, rendring: når alle fire er godkjent, rendre alle (MP4, SRT, forsidebilde) og skriv publisering.txt i hver mappe. Sjekk lenkene.

Runde 5, lær: samle det vi rettet i alle fire, foreslå endringer i instruks-pakken, oppdater status i prosjekter/README.md og manus.md,
og commit til main etter at jeg har sett dem. Ingen videofiler i git.
```

**Forventet kostnad:** ca. 3–3,5 minutter tale i Higgsfield til sammen, og eventuelt musikk. Claude Code sier prisen før stemmen lages.

**Forslag til publisering:** én Short om dagen eller annenhver dag, i rekkefølgen 002 (svindel er lett å dele), 004, 003, 005.
