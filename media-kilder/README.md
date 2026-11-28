# Kilder for GIF-animasjoner

Hver GIF er en liten HTML-side med en `render(t)`-funksjon. Slik lager du GIF-en:

```bash
mkdir -p frames && node frames.cjs "$PWD/01-kopier-og-prov.html" frames 13 15 800 500
ffmpeg -framerate 15 -i frames/f%04d.png \
  -vf "split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" \
  ../media/01-hva-er-claude/kopier-og-prov.gif
```

Argumenter til frames.cjs: html-fil, mappe, varighet (sek), bilder per sek, bredde, høyde. Krever Playwright og ffmpeg.

Stil: bakgrunn #FBF3E6 / #EEF3EF, mørkeblå #1F2A44, terrakotta #D97757, salvie #8FB39A, sennep #E8B04B, skrift Inter.
Bruk vår egen stjerne-figur, ikke Anthropic sin logo.

## Samtale-animasjoner (fra leksjon 2)

`chat-motor.js` lager «Kopier og prøv»-animasjoner av en samtale. Lag en liten HTML-fil som setter `window.CFG` (se `02-kopier-og-prov.html`) og laster motoren. Varigheten regnes ut automatisk.

```bash
node lag-gif.cjs 02-kopier-og-prov.html ../innhold/media/02-din-forste-samtale/kopier-og-prov.gif
```

`lag-gif.cjs` tar bildene, lager GIF-en med ffmpeg og leser varigheten fra `window.DUR`. Andre animasjoner kan også bruke den, så lenge de setter `window.DUR` og har en `render(t)`-funksjon.
