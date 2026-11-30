# KI-lappen video: instruks-pakken

Alt som trengs for å lage videoer til KI-lappen på YouTube (lange og Shorts) og Instagram, i samme stil som nettsiden. Pakken er laget for både Audun og Claude Code.

**Karakterark og konseptkort (Claude Design):** https://claude.ai/artifact/Wdqa89UdZ5kz8Dv6VA4V6x

**Slik flyter arbeidet (fast regel fra Audun 2026-11-30):** Claude i prosjektet på claude.ai skriver instruks-pakken, manus og videobestillinger og committer dem rett til `main` i repoet. Audun puller i Claude Code på egen maskin, der `~/KI-lappen-video/CLAUDE.md` bare er linjen `@aiskolen/video/CLAUDE.md`, så instruksene alltid er de nyeste. Ingenting kopieres for hånd. Boble er fortelleren (Higgsfield-stemmen), og Audun er aldri med i bildet.

Karakterarket er en oversikt å se på. Claude Code trenger det ikke: alt det viser, finnes også i repoet (figurene i `figurer/svg/`, reglene i `figurer.md`, `konsept.md`, `stilguide.md` og `formater.md`). Repoet er fasit.

## Innhold

| Fil | Hva |
|---|---|
| [INSTALLER.md](INSTALLER.md) | Installer HyperFrames, Whisper og resten med Claude Code. **Start her.** |
| [konsept.md](konsept.md) | Ideen («Kjøretimen»), hvem som snakker, det faste forløpet og seriene |
| [figurer.md](figurer.md) | Karakterark i tekst: Boble, Vakta, Stempelet, hverdagsfolk og rekvisitter |
| [stilguide.md](stilguide.md) | Farger, skrift, bevegelse, lyd, undertekster, trygg sone, KI-merking, personvern |
| [formater.md](formater.md) | YouTube lang, Shorts, Reels, karusell og Stories: mål, lengde og oppbygging |
| [stemme.md](stemme.md) | Fortellerstemmen: valgt stemme, innstillinger og uttaleliste |
| [CLAUDE.md](CLAUDE.md) | Instruks til Claude Code (kopieres til arbeidsmappen) |
| [kanal/](kanal/) | YouTube-kanalen: profilbilde, banner, vannmerke, beskrivelse, lenker, nøkkelord, opplastingsmal og trailer-idé |
| [prosjekter/](prosjekter/) | Manus, storyboard og bestilling per video (ikke videofilene) |
| [maler/](maler/) | Manus (lang og kort), storyboard, workshop-trailer, karusell, publisering og ferdige bestillinger |
| [look/](look/) | CSS med farger, fonter og byggeklosser (`.kl-*`) til HyperFrames |
| [figurer/](figurer/) | `figurer.js` (figurene som kode) og `svg/` (44 ferdige SVG-er) |

## Slik lages en video

1. **Velg serie og kilde.** En leksjon, en workshop eller ukas KI-post.
2. **Manus** etter malen. Godkjenn.
3. **Storyboard.** Godkjenn rute for rute.
4. **Lag talen** med Higgsfield (se stemme.md), og ta opp skjermopptak.
5. **Animer** i HyperFrames med figurene og `look/`. Forhåndsvis i nettleseren og rett.
6. **Rendre** én gang, til slutt.
7. **Publiser** med publiseringsmalen og KI-merking.
8. **Lær:** legg det du rettet inn i pakken.

## Verktøy

- **HyperFrames** (HeyGen, åpen kildekode): HTML til video, med Claude Code-skills. Erstatter et vanlig redigeringsprogram for animasjon, tekst og undertekster.
- **Whisper / NB-Whisper:** tale til tekst med ordtidsstempler, lokalt.
- **FFmpeg:** video og lyd.
- **Claude Design:** storyboard og karakterark.
- **Higgsfield** (koblet til Claude Code): fortellerstemmen, musikk, lydeffekter og bildeutkast til nye figurer. Koster kreditter, så spør om pris først.

Workshop 27 «Video og animasjon» (`innhold/kurs/video-og-animasjon/`) lærer bort den samme arbeidsmåten til seerne.
