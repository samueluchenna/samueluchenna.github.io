# samueluchenna.github.io

Portfolio site. Plain HTML and CSS — no build step, no dependencies, no npm install.
Edit a file, save it, push. GitHub Pages publishes it within a minute or two.

## Structure

```
index.html              Home — positioning, approach, work, services, about, contact
work/reveille.html      Case study 01 — Reveille Oil & Gas
assets/css/site.css     All styling. One file.
assets/img/             Images
  reveille/             Screenshots of the delivered Reveille site
  samuel-portrait.jpg   Portrait
  vibe-studio.jpg       Vibe Studio
```

## Previewing changes before you push

From the black Command Prompt window, in this folder:

    python -m http.server 8901

Then open <http://127.0.0.1:8901> in your browser. Stop it with Ctrl+C.

Open the file directly (double-clicking it) and the CSS will not load —
always use the server above.

## Publishing

    git add -A
    git commit -m "describe what changed"
    git push

Live at <https://samueluchenna.github.io/>.

## Adding a new case study

1. Copy `work/reveille.html` to `work/<client>.html`.
2. Replace the content. Keep the section order — situation, discovery, build,
   measurement, what is still open. The last section is the one that makes the
   rest believable; do not drop it.
3. Put images in `assets/img/<client>/`. Compress them first — nothing over
   ~150 KB. Always set `width` and `height` on every `<img>`.
4. Add a card to the "Selected work" section of `index.html`.

## House rules

These are the standard the site is written to. Breaking them costs more than
it saves.

- **No claim without a document behind it.** Every figure on this site can be
  traced to a report, an invoice, or a live page.
- **Numbers you cannot evidence do not go on.** If an engagement ended and the
  data went with it, describe the work and publish no figures.
- **Set `width` and `height` on every image**, and keep `height:auto` in the
  CSS — without it the browser uses the literal height attribute and stretches
  the image.
- **Check contrast before publishing.** All text must meet WCAG AA
  (4.5:1 normal, 3:1 for large text). When measuring, composite semi-transparent
  backgrounds first, or translucent overlays produce false failures.
- **Pin grid column counts** rather than using `auto-fit`, which silently adds a
  column at wide viewports and leaves empty cells.
