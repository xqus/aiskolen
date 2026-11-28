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
