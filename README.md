# LCARS Web Design

**Build authentic Star Trek: TNG LCARS interfaces for the web** — Okuda's design grammar, canon color palettes, pure-CSS elbow geometry, mechanical animations, procedural audio chirps, and a 2027-ready palette system. No frameworks. No images. Just HTML/CSS/JS.

![LCARS Base Template](docs/screenshots/lcars-base.png)

## What's Inside

| Path | Contents |
|------|----------|
| `SKILL.md` | The complete skill: grammar rules, workflow, pitfalls, verification checklist |
| `references/color-palettes.md` | Every canon palette: TNG 2357/2369/2375/2379, Picard, Lower Decks (+PADD), Nemesis Blue — as CSS custom properties |
| `references/design-system.md` | Okuda's design system: geometry math, layout patterns, typography scale, color semantics by department |
| `references/animations.md` | The five canon moves: boot sweep, steps() blinks, press flash, readout ticks, red alert + Web Audio beep snippets |
| `references/palettes-2027.md` | **16 modern 2027 palette options** (7 colors each), fine-tuned for contrast and interface roles |
| `references/palettes-2027.json` | Machine-readable version of the 2027 palettes |
| `templates/lcars-components.css` | The complete component library: elbows, bars, buttons, panels, readouts, color utilities, animation classes |
| `templates/lcars-base.html` | Minimal single-file starter — elbow + title bar + button column + panel |
| `templates/lcars-dashboard.html` | Full animated dashboard — live readouts, CSS bar chart, status footer, red-alert toggle, procedural beeps |
| `templates/lcars-padd.html` | Handheld / mobile PADD layout — horizontal button row, message cards, thin footer |
| `templates/lcars-palette-gallery.html` | Render all 2027 palettes as mini LCARS cards |
| `templates/palettes-2027.css` | Drop-in CSS that maps every 2027 palette to the semantic component variables |
| `scripts/lcars-core.js` | Reusable JS primitives: `LcarsAudio`, `LcarsAlert`, `LcarsReadout`, `LcarsBoot`, `LcarsChart`, `LcarsTelemetry` |
| `scripts/build_palette.py` | Emit CSS custom properties for any canon era (now includes Lower Decks PADD) |
| `docs/screenshots/` | Verified renders of all templates and the 2027 gallery |

## Quick Start

```bash
# Serve from the repo root so relative paths resolve
python3 -m http.server 8080 --bind 127.0.0.1

# Open any template
open http://localhost:8080/templates/lcars-dashboard.html
open http://localhost:8080/templates/lcars-padd.html
open http://localhost:8080/templates/lcars-palette-gallery.html

# Generate a palette for your era
python3 scripts/build_palette.py 2369 > my-palette.css   # classic TNG
python3 scripts/build_palette.py picard                  # ST:P modern
python3 scripts/build_palette.py --list                  # all 9 palettes
```

## Design Principles (The Okuda Rules)

1. **Everything implies function** — no decoration, every block does something
2. **The frame is the interface** — L-shaped elbows + bars on black negative space
3. **Color is semantic** — frame, primary, data, nav, alert each have a role
4. **Ultra-condensed uppercase type** — Antonio (web stand-in for Swiss 911 Ultra Compressed)
5. **Flat light** — no gradients, no shadows, no easing; panels snap, lights hard-blink

![LCARS Dashboard Template](docs/screenshots/lcars-dashboard.png)

## 2027 Palette Renders

The dashboard in the **Luminous Blue** 2027 palette:

![LCARS Dashboard — Luminous Blue 2027](docs/screenshots/lcars-dashboard-luminous-blue.png)

The full **2027 palette gallery** (16 sets × 7 colors):

![LCARS 2027 Palette Gallery](docs/screenshots/lcars-palette-gallery-2027.png)

## Semantic Theming

`templates/lcars-components.css` now exposes semantic aliases so any template can swap palette by changing one attribute:

```css
--lcars-frame      /* elbows, title bars */
--lcars-primary    /* main buttons */
--lcars-secondary  /* supporting bars */
--lcars-data       /* readout text / data labels */
--lcars-nav        /* navigation buttons */
--lcars-alert      /* engineering / alert */
--lcars-flash      /* press-flash highlight */
```

Swap a canon era instantly:

```html
<html data-lcars-palette="picard">
<!-- or lower-decks, nemesis-blue, lower-decks-padd -->
```

The 2027 palettes add 16 more options:

```html
<link rel="stylesheet" href="templates/lcars-components.css">
<link rel="stylesheet" href="templates/palettes-2027.css">
<html data-lcars-palette="luminous-blue">
```

## Canon Color Sample (TNG 2369)

```css
--lcars-golden-tanoi: #FFCC66;   /* primary frame */
--lcars-neon-carrot:  #FF9933;   /* primary buttons */
--lcars-anakiwa:      #99CCFF;   /* data displays */
--lcars-lilac:        #CC99CC;   /* navigation */
--lcars-red-damask:   #DD6644;   /* alert only */
```

Full 31-color named palette plus 7 theme variants in `references/color-palettes.md`. Sixteen 2027 options are in `references/palettes-2027.md`.

## The Elbow, Mathematically

The signature L-shape is a rounded rect with an inner black cutout — no images, no SVG:

```css
.lcars-elbow { border-top-left-radius: 70px 50px; }        /* outer: elliptical */
.lcars-elbow::after {                                       /* inner cutout */
  left: var(--col-w); top: var(--bar-h); right: 0; bottom: 0;
  background: #000; border-top-left-radius: 35px 25px;      /* ~half of outer */
}
```

Geometry tokens (`--bar-h`, `--col-w`) scale the whole frame proportionally — verified rendering across desktop, kiosk, and mobile sizes.

## Sound Without Audio Files

Procedural Web Audio chirps (a 1600Hz sine burst with a fast pitch drop reads as an authentic panel beep):

```js
import { LcarsAudio } from '../scripts/lcars-core.js';
LcarsAudio.beep(1600, 0.05);  // standard button chirp
LcarsAudio.confirm();           // higher chirp
LcarsAudio.alert();             // lower bonk
LcarsAudio.klaxon(0.8);         // red-alert sweep
```

## Accessibility

- Real `<button>` elements with visible `:focus-visible` outlines
- ARIA labels/roles, skip link, and `.lcars-sr-only` utility
- `prefers-reduced-motion` honored (sweeps disabled; blinks slowed)
- Every 2027 palette verified ≥ 4.5:1 contrast against black

## 2027 Color Palettes

`references/palettes-2027.md` documents the design rationale and lists all 16 sets. Highlights:

- **Luminous Blue** — WGSN 2027 Colour of the Year
- **Bio-Teal / Olive Botanical** — restorative biophilia
- **Champagne Warm / Mineral Greige** — low-glare warm neutrals
- **Energy Orange / Pop Pink** — dopamine accents with accessible contrast
- **Heat Map / Riso Fluorescent / Eclipse Neon** — high-tech dashboard palettes

Each palette ships with a machine-readable JSON entry and CSS custom-property block.

## Heritage

Design language by **Michael Okuda** (1987). Palette data verified against the trekcolors canon set and thelcars.com theme guide. 2027 palettes synthesized from current color-theory research: analogous/split-complementary harmonies, WCAG 2.2 AA contrast, calm-base-plus-one-accent proportion.

This repo is a fan-made design toolkit for educational/demonstration purposes — Star Trek is a trademark of Paramount; no affiliation.

## License

MIT — see the show, build the future.
