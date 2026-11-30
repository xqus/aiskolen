# KI-lappen

Gratis, norske nettkurs i KI for nybegynnere: et verktøynøytralt grunnkurs og et Claude-kurs, med plass til flere (f.eks. ChatGPT). Korte leksjoner (3–5 min), én idé per leksjon, med illustrasjoner og animasjoner. Ingen kontoer, ingen sporing: fremdriften lagres bare i nettleseren (localStorage).

## Slik er repoet bygd opp

| Mappe / fil | Hva |
|---|---|
| `innhold/nettsted.yml` | Navn, forsidetekst, domene, Bunny-adresse og omdirigeringer fra gamle adresser |
| `innhold/kurs/<kurs-id>/kurs.yml` | Ett kurs: tittel, tekst, nivåer og leksjoner som «kommer» |
| `innhold/kurs/<kurs-id>/leksjoner/` | Leksjonene som Markdown, `NN-slug.md`. Nummereringen starter på 01 i hvert kurs |
| `innhold/media/<kurs-id>/NN-slug/` | Bilder (SVG) og animasjoner (GIF, eller MP4/WebM) for hver leksjon |
| `innhold/media/deling/` | Delingsbilder (PNG 1200×630) for Facebook, LinkedIn o.l. |
| `innhold/MAL-leksjon.md` | Malen for nye leksjoner |
| `innhold/blogg/` | Blogginnleggene som Markdown, `ÅÅÅÅ-MM-DD-slug.md`. Malen er `_MAL-innlegg.md` |
| `media-kilder/` | HTML-kildene som GIF-ene lages fra |
| `scripts/` | Nettsidegeneratoren (Node, ingen rammeverk) |
| `src/assets/` | CSS og JavaScript (fremdrift, kopier-knapp) |
| `statichost.yml` | Byggeoppsett for statichost.eu |
| `ghost/` | Ghost-temaet og skriptet som flytter innholdet til Ghost. Se `ghost/README.md` |
| `.github/workflows/` | `sjekk.yml` (sjekk på PR og main), `publiser.yml` (publisering ved release), `blogg-release.yml` (release når en blogg-PR merges) |

## Lokalt

```bash
npm ci
npm run dev      # bygger og starter http://localhost:8080
npm run check    # bygger og feiler hvis en leksjon mangler noe
```

`npm run check` stopper bygget hvis en leksjon mangler frontmatter (`nummer`, `nivå`, `tittel`, `slug`, `lesetid`, `sist_sjekket`, `kilder`), forsidebilde, alt-tekst, minst én animasjon, eller sjekkliste, eller hvis et bilde det lenkes til ikke finnes.

## Kursene

| Kurs-id | Adresse | Hva |
|---|---|---|
| `grunnkurs` | `/grunnkurs/` | Grunnkurs i KI. Verktøynøytralt, med Claude som eksempel |
| `claude` | `/claude/` | Claude-kurset: Artifacts, Prosjekter, Minne, Koblinger, Skills, Claude Code |
| 18 workshops | `/workshops/` | Praktiske kurs med små steg, se «Workshops» under |

Hvert kurs har egen fremdrift i nettleseren (`localStorage`-nøkkelen `ki-lappen:<kurs-id>:v1`).

**Nytt kurs** (f.eks. ChatGPT): lag `innhold/kurs/chatgpt/kurs.yml` (kopier fra et annet kurs og sett `rekkefølge`), og fjern kurset fra `kommende_kurs` i `innhold/nettsted.yml`. Forsiden får et nytt kurskort automatisk.

## Ny leksjon

1. Kopier `innhold/MAL-leksjon.md` til `innhold/kurs/<kurs-id>/leksjoner/NN-slug.md`.
2. Legg bildene i `innhold/media/<kurs-id>/NN-slug/` og lenk til dem som `/media/<kurs-id>/NN-slug/fil.svg`.
3. Lenk til leksjoner i samme kurs med bare id-en, f.eks. `[Trygg bruk](04-trygg-bruk)`, og til et annet kurs med `[Artifacts](claude/01-artifacts)`. Leksjoner som ikke finnes ennå vises som «kommer snart».
4. Fjern leksjonen fra `kommer:` i kursets `kurs.yml`.
5. Lag delingsbilde: `npm run build && node scripts/lag-delingsbilder.cjs` (krever Playwright).
6. Kjør `npm run check` og commit til `main`. Siden publiseres først når du lager en release.

Flytter du en leksjon, legg den gamle adressen inn under `omdirigeringer` i `innhold/nettsted.yml`.

## Workshops

En workshop er et lite, praktisk kurs der man bygger noe man får bruk for, f.eks. «Før husholdningsregnskap med Claude». Den er et vanlig kurs med `type: workshop` i `kurs.yml`, vises i en egen seksjon på forsiden og på `/workshops/`, og leksjonene kalles «steg».

- `innhold/kurs/<workshop-id>/kurs.yml` har i tillegg: `bilde` (kortbilde, `/media/workshops/<id>.svg`), `for_hvem`, `resultat`, `bruker` (Claude-funksjoner), `krever` (abonnement) og `tid`. Stegene som ikke er skrevet ennå står i `kommer:` som en enkel liste i rekkefølge.
- Stegene er vanlige leksjoner i `leksjoner/NN-slug.md`, men uten `nivå`. Skriv «I dette steget lærer du …» i ingressen. Fjern steget fra `kommer:` når det er skrevet.
- Illustrasjonene lages av `python3 media-kilder/workshop-illustrasjoner.py`. GIF-kildene heter `media-kilder/workshop-<navn>-NN.html`.
- Planlagte workshops (uten steg) vises som «Kommer» med planen synlig.

## Bloggen

Bloggen ligger på `/blogg/` (lenke i toppmenyen), med RSS på `/blogg/feed.xml`. De tre nyeste innleggene vises også på forsiden.

- Et innlegg er `innhold/blogg/ÅÅÅÅ-MM-DD-slug.md`. Kopier `innhold/blogg/_MAL-innlegg.md`. Filer som starter med `_` publiseres ikke.
- Forfatter: `blogg_forfatter` i `innhold/nettsted.yml` (Audun, avatar `innhold/media/forfatter/audun.svg`). Kan overstyres med `forfatter:` i et innlegg.
- Påkrevd frontmatter: `tittel`, `dato` (samme som i filnavnet), `beskrivelse` (under 200 tegn), `kilder` (liste med `tittel` og `url`), `illustrasjon` og `illustrasjon_alt`. Valgfritt: `stikkord`, `oppdatert`.
- Illustrasjon: `python3 media-kilder/blogg-illustrasjoner.py ÅÅÅÅ-MM-DD-slug lover sikkerhet modeller` lager `innhold/media/blogg/<id>/illustrasjon.svg` i samme stil som kursene (Boble, flate former, 4 px strek) og foreslår alt-tekst. Motiver: funksjoner, modeller, lover, sikkerhet, svindel, norge, forskning, bilde, jobb, skole. `--hero` lager toppbildet til `/blogg/`.
- Delingsbilde (PNG): `npm run build && node scripts/lag-delingsbilder.cjs` lager `innhold/media/deling/blogg/<id>.png`.
- Lenk til leksjoner med `kurs-id/NN-slug`, f.eks. `[Trygg bruk](grunnkurs/04-trygg-bruk)`.
- En planlagt oppgave i Claude skriver ukens innlegg søndag morgen ut fra den daglige nyhetsloggen og sender det til Ghost som utkast; det publiseres mandag (se ghost/README.md). Når en PR som endrer `innhold/blogg/` merges, lager `blogg-release.yml` en ny release (neste patch-versjon) og publiserer den med en gang.

## Søkemotorer (SEO)

Byggeren lager dette automatisk:

- Korte, norske adresser: `/<kurs>/<NN-slug>/`, med `lang="nb"`.
- `<title>`, `meta description` (fra «I denne leksjonen lærer du …»), `canonical` mot `site_url`.
- Open Graph og Twitter-kort med PNG-delingsbilde (leksjon → kurs → forside, det nærmeste som finnes).
- Strukturerte data (JSON-LD): `WebSite` og `ItemList` på forsiden, `Course` på kurssidene, `LearningResource` og `BreadcrumbList` på leksjonene.
- Bloggen: `BlogPosting` og `Blog`, `article:published_time` og RSS-feed med `<link rel="alternate">` på alle sider.
- `sitemap.xml` med `lastmod` fra `sist_sjekket`, og `robots.txt` som peker til den.
- Sider som sender gamle adresser videre (med `canonical` og `noindex`), og `noindex` på 404-siden.
- Raske sider: ingen rammeverk, ingen sporing, egne skrifter, bilder med `loading="lazy"`.

## Publisering (CI/CD)

```
PR / main ──► Sjekk: npm run check (+ nedlastbar forhåndsvisning av dist/). Ingenting publiseres.
Release   ──► Publiser: sjekk taggen ──► video til Bunny (Stockholm) ──► grenen «publisert» flyttes til taggen
              ──► statichost.eu bygger og publiserer «publisert» (Sverige)
```

Merging til `main` publiserer ikke. Nettsiden oppdateres bare når du lager en release. Unntak: når en PR som endrer bloggen merges, lages releasen automatisk (se Bloggen over).

### Slik publiserer du en ny versjon

1. Gå til **Releases → Draft a new release** i GitHub.
2. Under *Choose a tag*, skriv en ny tag, f.eks. `v1.2.0`, og velg *Create new tag on publish*. Target er `main`.
3. Klikk *Generate release notes* (valgfritt), og så **Publish release**.
4. Følg kjøringen under **Actions → Publiser**. Etter et halvt minutt er den nye versjonen ute.

Vil du rulle tilbake, kjører du **Actions → Publiser → Run workflow** med en eldre tag, f.eks. `v1.1.0`.

### Hemmeligheter i GitHub

Legg dem inn under **Settings → Secrets and variables → Actions → New repository secret**:

| Navn | Hvor du finner verdien | Påkrevd |
|---|---|---|
| `STATICHOST_SITE` | Navnet på siten i statichost-dashbordet (det som står i `https://builder.statichost.eu/NAVN`) | Ja |
| `STATICHOST_API_TOKEN` | statichost: *My account* → API keys. Slå også på «krev token» under site → *Source & build* | Anbefalt |
| `BUNNY_STORAGE_ZONE` | Bunny: navnet på Storage Zone (region Stockholm) | Når vi tar i bruk video |
| `BUNNY_STORAGE_PASSWORD` | Bunny: Storage Zone → *FTP & API Access* → Password | Når vi tar i bruk video |

### Engangsoppsett hos statichost.eu

1. Lag konto og en ny site som peker på `https://github.com/xqus/aiskolen` (branch **`publisert`**, ikke `main`). Er repoet privat, legg sitens SSH-nøkkel inn som *Deploy key* i GitHub.
2. Ikke legg til statichost som webhook i GitHub, og slå ikke på automatisk bygg ved push. Publiseringen startes av Actions når en release publiseres.
3. Domene: site → *Settings → Domains*. Pek DNS til `SITENAME.statichost.page.` (CNAME for `www`, ALIAS/ANAME eller A/AAAA for roten). HTTPS ordnes automatisk.
4. Sett `site_url` i `innhold/kurs.yml` til domenet.

### Bunny (video)

GIF-er ligger i repoet. Lengre klipp som MP4/WebM lastes opp til Bunny Storage av workflowen. Sett `media_cdn_url` i `innhold/kurs.yml` til Pull Zone-adressen (f.eks. `https://claude-skolen.b-cdn.net`), så peker videoene dit.
