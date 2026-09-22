# samueluchenna.github.io

Portfolio site. Plain HTML, CSS and one small JS file — no build step, no
dependencies, no `npm install`. Edit a file, save it, push. GitHub Pages
publishes it within a minute or two.

## Structure

```
index.html              Home — hero with work, selected work, free-check sample, how it works, services, about, contact
work/reveille.html      Case study 01 — Reveille Oil & Gas
assets/css/site.css     All styling. One file.
assets/js/site.js       Menu, scroll reveal, sticky contact bar. Optional.
assets/favicon.svg      Tab icon
assets/img/
  reveille/             Screenshots of the delivered Reveille site
  work/                 Workshop photographs
  samuel-portrait.jpg   Portrait
```

## Previewing changes before you push

From the black Command Prompt window, in this folder:

    python -m http.server 8901

Then open <http://127.0.0.1:8901>. Stop it with Ctrl+C.

Opening the file directly by double-clicking will not load the CSS. Always
use the server above.

## Publishing

    git add -A
    git commit -m "describe what changed"
    git push

Live at <https://samueluchenna.github.io/>.

## Adding a new case study

1. Copy `work/reveille.html` to `work/<client>.html`.
2. Replace the content. Keep the section order — situation, discovery, build,
   measurement, what is still open. The last section is what makes the rest
   believable; do not drop it.
3. Put images in `assets/img/<client>/`, nothing over ~150 KB, and set
   `width` and `height` on every `<img>`.
4. Add a card to the "Selected work" section of `index.html`.

## Design system

- **Type** — Archivo throughout (700 for headings, 400/500 for body),
  JetBrains Mono for labels and figures.
- **Colour** — near-black `#0F1211` on neutral paper `#F4F4F1`, one cobalt
  accent `#1B45D8`. Warm creams and corals were tried and removed: they read
  soft. Do not reintroduce a warm accent.
- **Layout** — 1040 px column, 640 px prose measure. Everything hangs off one
  left axis so the eye is led down the page rather than across it.
- **Rhythm** — sections alternate paper / soft paper / near-black.

## House rules

- **Work first.** A visitor should see real work on the first screen and the
  case study within one scroll. The hero carries the Reveille screenshots for that reason.
- **Never publish a client's weaknesses that could cost them business** (e.g. certificate
  or licence status). Describe the checking habit, not what it found.
- **Nothing above the fold is `data-rise`.** Hidden-until-scrolled hero content showed a
  blank first screen on phones.

Learned the hard way on this site. Breaking them costs more than it saves.

- **No claim without a document behind it.** Every figure here traces to a
  report, an invoice, or a live page.
- **Numbers you cannot evidence do not go on.** If an engagement ended and the
  data went with it, describe the work and publish no figures.
- **`.js`-gate anything that starts hidden.** `[data-rise]` sets `opacity:0`
  and only JavaScript sets it back. Without the `.js` class on `<html>`, a
  visitor whose JavaScript fails sees a completely blank page.
- **`.nav > a` outranks `.btn`.** Any button inside the nav loses its colour
  and padding unless both are restated. This has broken three times.
- **Set `width` and `height` on every image** and keep `height:auto` in the
  CSS, or the browser uses the literal height attribute and stretches it.
- **Check contrast before publishing** — WCAG AA, 4.5:1 normal and 3:1 large.
  Composite semi-transparent backgrounds first, or translucent overlays
  produce false failures.
- **Pin grid column counts.** `auto-fit` silently adds a column at wide
  viewports and leaves empty cells showing the grid's rule colour.
- **Nothing persists a dismissal.** The contact bar comes back on reload by
  design; a stored dismissal quietly removes the site's main call to action.
