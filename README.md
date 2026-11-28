# Claude Skolen

Et gratis, norsk nettkurs i Claude for nybegynnere. Korte leksjoner (3–5 min), én idé per leksjon, med illustrasjoner og animasjoner. Ingen kontoer, ingen sporing: fremdriften lagres bare i nettleseren (localStorage).

## Slik er repoet bygd opp

| Mappe / fil | Hva |
|---|---|
| `innhold/leksjoner/` | Leksjonene som Markdown, `NN-slug.md` |
| `innhold/media/NN-slug/` | Bilder (SVG) og animasjoner (GIF, eller MP4/WebM) for hver leksjon |
| `innhold/MAL-leksjon.md` | Malen for nye leksjoner |
| `innhold/kurs.yml` | Kursnavn, nivåer, domene og Bunny-adresse |
| `media-kilder/` | HTML-kildene som GIF-ene lages fra |
| `scripts/` | Nettsidegeneratoren (Node, ingen rammeverk) |
| `src/assets/` | CSS og JavaScript (fremdrift, kopier-knapp) |
| `statichost.yml` | Byggeoppsett for statichost.eu |
| `.github/workflows/publiser.yml` | Sjekk på hver PR, publisering ved push til `main` |

## Lokalt

```bash
npm ci
npm run dev      # bygger og starter http://localhost:8080
npm run check    # bygger og feiler hvis en leksjon mangler noe
```

`npm run check` stopper bygget hvis en leksjon mangler frontmatter (`nummer`, `nivå`, `tittel`, `slug`, `lesetid`, `sist_sjekket`, `kilder`), forsidebilde, alt-tekst, minst én animasjon, eller sjekkliste, eller hvis et bilde det lenkes til ikke finnes.

## Ny leksjon

1. Kopier `innhold/MAL-leksjon.md` til `innhold/leksjoner/NN-slug.md`.
2. Legg bildene i `innhold/media/NN-slug/` og lenk til dem som `/media/NN-slug/fil.svg`.
3. Lenk til andre leksjoner med bare id-en, f.eks. `[Trygg bruk](04-trygg-bruk)`. Leksjoner som ikke finnes ennå vises som «kommer snart».
4. Åpne en PR. GitHub Actions sjekker leksjonen. Når PR-en flettes til `main`, publiseres siden.

## Publisering (CI/CD)

```
PR / main ──► Sjekk: npm run check (+ nedlastbar forhåndsvisning av dist/). Ingenting publiseres.
Release   ──► Publiser: sjekk taggen ──► video til Bunny (Stockholm) ──► grenen «publisert» flyttes til taggen
              ──► statichost.eu bygger og publiserer «publisert» (Sverige)
```

Merging til `main` publiserer ikke. Nettsiden oppdateres bare når du lager en release.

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
