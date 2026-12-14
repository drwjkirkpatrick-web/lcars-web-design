# LCARS 2027 Color Palette Options

This document contains **16 interface color palettes** designed for LCARS-style
consoles using 2027 color-theory principles. Each palette contains **seven
fine-tuned colors** mapped to the semantic roles used by
`templates/lcars-components.css`:

| Role | Use |
|------|-----|
| **frame** | Elbows, title bars, footer bars |
| **primary** | Main action buttons, CTA blocks |
| **secondary** | Supporting bars, alternate panels |
| **data** | Readout text, data labels |
| **nav** | Navigation/secondary buttons |
| **alert** | Warning, engineering, red-alert states |
| **flash** | Press-flash, acknowledgement highlight |

## Design Principles Applied

- **WCAG 2.2 AA contrast**: every color achieves at least **4.5:1** against a
  black LCARS background, so labels and readouts remain readable.
- **Analogous and split-complementary harmonies** dominate 2027 UI trends,
  reducing retinal strain on high-nit OLED displays while preserving clear
  category separation.
- **Calm base + one loud accent**: most palettes keep saturation moderate and
  reserve the alert color for high-attention states.
- **OKLCH-style perceptual balance**: hues are spaced and lightness-matched so
  no single color visually dominates the frame.

## How to Use

1. Link the 2027 palette CSS after `lcars-components.css`:
   ```html
   <link rel="stylesheet" href="lcars-components.css">
   <link rel="stylesheet" href="palettes-2027.css">
   ```
2. Set the palette on the root element:
   ```html
   <html data-lcars-palette="luminous-blue">
   ```
3. The semantic aliases in `lcars-components.css` automatically adopt the new
   colors.

## The 16 Palettes

### luminous-blue

_WGSN 2027 Colour of the Year. Deep luminous blue with warm alert accent._

| Role | Hex |
|------|-----|
| frame | `#629AE8` |
| primary | `#4C8BF5` |
| secondary | `#92A1EB` |
| data | `#ADB2EA` |
| nav | `#8CC5D8` |
| alert | `#F35824` |
| flash | `#F9EA9E` |

### bio-teal

_Restorative biophilia: teal + olive on dark ground._

| Role | Hex |
|------|-----|
| frame | `#3BDCA7` |
| primary | `#1CC8AC` |
| secondary | `#84E0E0` |
| data | `#AFDAE8` |
| nav | `#9DBF58` |
| alert | `#ED8C2A` |
| flash | `#CCEFA8` |

### champagne-warm

_Champagne and greige warmth with espresso text._

| Role | Hex |
|------|-----|
| frame | `#DCC088` |
| primary | `#D68C41` |
| secondary | `#E2CFB5` |
| data | `#E8E0C9` |
| nav | `#A17FB2` |
| alert | `#E84F30` |
| flash | `#FCF4CE` |

### dusk-indigo

_Analogous indigo-violet family with apricot complement._

| Role | Hex |
|------|-----|
| frame | `#8A6DE3` |
| primary | `#7C6FE3` |
| secondary | `#B293D1` |
| data | `#D4B2E5` |
| nav | `#869BC4` |
| alert | `#EF8A42` |
| flash | `#F7F7BA` |

### energy-orange

_High-energy orange with split-complementary teal accent._

| Role | Hex |
|------|-----|
| frame | `#EF8A42` |
| primary | `#F26C0C` |
| secondary | `#EBC579` |
| data | `#EAB7AD` |
| nav | `#4DC0CB` |
| alert | `#ED2A2A` |
| flash | `#FCF49B` |

### digital-earth

_Sustainable earth tones: olive, clay, ochre._

| Role | Hex |
|------|-----|
| frame | `#A3BA5E` |
| primary | `#7BA63F` |
| secondary | `#C8CD97` |
| data | `#DBC4A2` |
| nav | `#C99F82` |
| alert | `#E25236` |
| flash | `#F7F2BA` |

### heat-map

_Violet to yellow heat gradient energy for sport/tech dashboards._

| Role | Hex |
|------|-----|
| frame | `#A855F7` |
| primary | `#DF1FDF` |
| secondary | `#9370DB` |
| data | `#F4D63D` |
| nav | `#D16086` |
| alert | `#E83030` |
| flash | `#FDFDB4` |

### riso-fluorescent

_Two-ink riso blue with fluorescent pink accent._

| Role | Hex |
|------|-----|
| frame | `#56AFDB` |
| primary | `#269DD8` |
| secondary | `#9CBFE2` |
| data | `#ED5EA5` |
| nav | `#8CD8CB` |
| alert | `#F32469` |
| flash | `#FEFF99` |

### deep-teal

_Deep teal with cloud-white data fields._

| Role | Hex |
|------|-----|
| frame | `#39B9C5` |
| primary | `#2DACB7` |
| secondary | `#A2C8DB` |
| data | `#DDE8ED` |
| nav | `#869BC4` |
| alert | `#EA7047` |
| flash | `#FBF3CF` |

### matcha-clay

_Matcha green and terracotta clay pairing._

| Role | Hex |
|------|-----|
| frame | `#9EBC75` |
| primary | `#7AA044` |
| secondary | `#84CD7D` |
| data | `#B7E0C1` |
| nav | `#CDB297` |
| alert | `#E25236` |
| flash | `#F7EDBA` |

### butter-cherry

_Butter yellow with cherry chrome red accent._

| Role | Hex |
|------|-----|
| frame | `#EDD55E` |
| primary | `#EDCD2A` |
| secondary | `#EAEAAD` |
| data | `#EBD8C5` |
| nav | `#D27996` |
| alert | `#F32447` |
| flash | `#FDF9CD` |

### olive-botanical

_Muted olive family with botanical secondary tones._

| Role | Hex |
|------|-----|
| frame | `#95AC52` |
| primary | `#7A8E3D` |
| secondary | `#A9CD97` |
| data | `#BCDBBC` |
| nav | `#69AE97` |
| alert | `#E85E30` |
| flash | `#E1F3BD` |

### clay-terracotta

_Warm clay and terracotta with cool nav accent._

| Role | Hex |
|------|-----|
| frame | `#CC8865` |
| primary | `#CC6632` |
| secondary | `#D4B890` |
| data | `#E0D9B7` |
| nav | `#7AA3B7` |
| alert | `#E23636` |
| flash | `#F9EEB8` |

### mineral-greige

_Low-chroma greige mineral palette with one loud accent._

| Role | Hex |
|------|-----|
| frame | `#B7AB93` |
| primary | `#B49964` |
| secondary | `#CFC9AF` |
| data | `#AFC4CF` |
| nav | `#9284AD` |
| alert | `#DC563B` |
| flash | `#F9F3D1` |

### pop-pink

_Dopamine design: vibrant pink with cyan data accent._

| Role | Hex |
|------|-----|
| frame | `#E05199` |
| primary | `#E8308C` |
| secondary | `#E598AC` |
| data | `#E5B2DC` |
| nav | `#4DA1CB` |
| alert | `#F37B24` |
| flash | `#FCEC9B` |

### eclipse-neon

_Dark-mode neon: cyan frame with green data and purple nav._

| Role | Hex |
|------|-----|
| frame | `#3BC1DC` |
| primary | `#19C3E5` |
| secondary | `#84BAE0` |
| data | `#70DB70` |
| nav | `#B674D6` |
| alert | `#ED2A2A` |
| flash | `#FEFF99` |

## Machine-Readable Formats

- `references/palettes-2027.json` — all palettes and metadata as JSON.
- `templates/palettes-2027.css` — ready-to-use CSS custom properties.

## Verification

All palettes were checked against the WCAG 2.2 relative-luminance formula for
contrast against `#000000`. Minimum ratio across every color: **4.5:1** (AA for
normal text). Many exceed 7:1 (AAA).
