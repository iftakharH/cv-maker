---
name: CV Maker
description: Privacy-first, ATS-safe resume builder in a Dopamine Editorial shell — loud workshop, quiet document.
colors:
  cream: "#FFF6EA"
  ink: "#111111"
  cobalt: "#2743E3"
  cobalt-deep: "#1D33B8"
  coral: "#FF5A3C"
  yellow: "#FFC93C"
  grass: "#0A7A3D"
  grape: "#7C3AED"
  resume-black: "#000000"
  ink-soft: "#444038"
  ink-faint: "#6E695D"
  paper: "#FFFFFF"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(40px, 4.4vw, 62px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 900
    letterSpacing: "0.08em"
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    letterSpacing: "0.09em"
  data:
    fontFamily: "ui-monospace, 'Cascadia Mono', 'Courier New', monospace"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.1em"
  document:
    fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  document-serif:
    fontFamily: "Georgia, 'Times New Roman', serif"
  document-cm:
    fontFamily: "'CM Serif', Georgia, 'Times New Roman', serif"
rounded:
  xs: "3px"
  sm: "6px"
  md: "9px"
  chip: "8px"
  soft: "10px"
  card: "14px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "38px"
---

# Design System: CV Maker

## Overview

**Creative North Star: "A loud workshop for a quiet document."**

The shell is Dopamine Editorial — cream ground, chunky ink borders, hard offset shadows, cobalt/coral/yellow blocks, stickers, a scrolling marquee, and springy press-down physics. Inside it, the resume document is the opposite: strict, single-column, ATS-safe stationery in standard fonts. The tension is the design: the workshop earns attention; the artifact earns trust.

The world committed to neobrutalist-adjacent devices deliberately (2.5–3px ink borders, hard offset shadows, flat saturated color blocks) — these are the world's chosen language, not defaults. The resume sheet never inherits them when printed: print output is plain black-on-white with exact A4 margins.

**Key Characteristics:**
- Cream ground with ink borders everywhere; one cobalt primary action per view
- Numbered section plates as chunky cards with rotating accent-colored number chips (cobalt/coral/yellow/grass/grape cycle)
- Stamped states COMPLETE / PARTIAL / EMPTY with solid / hatched / dotted fill blocks and a spring stamp-in
- Section show/hide eye toggles; template picker split into Standard + Europass families with live mini-specimens
- The A4 sheet rests on tilted color blocks with a 100% PRIVATE starburst; exports match the preview exactly
- Springy motion: press-down buttons (translate + shadow collapse), floating sheet wiggle, scrolling marquee ribbon

## Colors

Flat saturated color blocks on warm cream, all outlined in ink. No gradients in the shell.

### Primary
- **Cobalt** (#2743E3): The primary action color — Download PDF, primary CTA, first number chip. One saturated voice per view.

### Secondary
- **Coral** (#FF5A3C): Color block behind the resume sheet, danger-button hover, second cycle chip.
- **Sunshine Yellow** (#FFC93C): Hover fill for ghost buttons, third cycle chip, the marker underline in the landing headline.
- **Grass** (#0A7A3D): Completeness only — solid state fills, pass meter.
- **Grape** (#7C3AED): Fourth cycle chip accent.

### Neutral
- **Cream** (#FFF6EA): The app ground; deepened cream (#F9EAD6) for entry card fills.
- **Ink** (#111111): All borders (2.5–3px), primary text, dark footer.
- **Ink Soft / Faint** (#444038 / #6E695D): Secondary text, placeholders, hints — ≥4.5:1 on cream.
- **Paper** (#FFFFFF): Cards, buttons, and the resume sheet itself.

### Named Rules
**The Block Rule.** Color blocks are backdrops for the document, never containers for content. Content sits on white paper.

**The One Cobalt Rule.** Only one cobalt-filled primary button is visible per view.

## Typography

**Display Font:** Archivo (self-hosted variable), fallback Helvetica Neue/Arial
**Body Font:** Archivo, fallback Helvetica Neue/Arial
**Document Fonts:** Arial (all standard templates), Georgia (Elegant), Computer Modern via self-hosted KaTeX woff2 (LaTeX template)
**Data Font:** ui-monospace stack for export labels, stamps, counts, the PDF settings hint

**Character:** Heavy black weights with tight negative tracking carry the landing voice; small tracked uppercase carries hierarchy in the editor. The resume document never uses the UI face.

### Hierarchy
- **Display** (900, clamp 40–62px, 1.02): Landing headline only, with marker underline and one cobalt word.
- **Title** (900, 13px, 0.08em, uppercase): Plate headings.
- **Body** (600, 13.5px, 1.5): Inputs, checklist rows, hints.
- **Label** (800, 11px, 0.09em, uppercase): Field labels.
- **Data** (700, 10–13px mono, 0.06–0.14em): ATS pill, header menus, stamps, mini-specimen captions.

### Named Rules
**The Two Layers Rule.** The workshop uses Archivo; the document uses ATS-standard fonts. They never swap.

## Layout

Builder: two-pane grid (max-width 7xl) — chunky white plates with dot-grid texture behind on the left; template picker + A4 sheet on color blocks right (sticky desktop, stacked mobile). Landing: hero with left text / right stage, then full-width tilted marquee ribbon, then stacked sections (steps, templates grid, ATS, FAQ). Mobile stacks everything at 960px.

## Elevation & Depth

Depth is flat and graphic: hard offset shadows (`3px 3px 0` small, `5px 5px 0` large, ink) that collapse to zero when a control is pressed. Real blur shadows are reserved for the resume sheet only — marking it as the physical document. This world deliberately uses hard offset shadows as its committed language (neobrutalist-pop); do not mix blur shadows into UI chrome.

### Shadow Vocabulary
- **pop** (`3px 3px 0 var(--ink)`): Buttons, small cards.
- **pop-lg** (`5px 5px 0 var(--ink)`): Plates, template picker, step cards.
- **sheet** (`7px 7px 0 var(--ink)` on screen only): The resume document in the editor preview.

## Shapes

Rounded-chunky hybrid: cards 14px, fields 9px, chips/pills 999px, number chips 8px. All outlined 2–3px ink. The A4 sheet keeps square corners — it is a document. Accent swatches are the only circles.

## Components

### Buttons (chunky pills)
- **Shape:** 999px pill, 2.5px ink border, 38px height
- **Primary:** Cobalt fill, white text (Download PDF / hero CTA)
- **Ghost:** White fill, ink text; hover → yellow fill; press → translate(3px,3px) + shadow collapse
- **Mini:** 30px height variant for the export row and profile controls

### Plates (numbered sections)
- **Shape:** 14px card, 2.5px ink border, pop-lg shadow, white on the dot-grid cream
- **Header:** accent-cycled number chip (rotated -2°) + 900-weight uppercase title + eye toggle + stamped state
- **States:** COMPLETE (grass pill), PARTIAL (yellow pill), EMPTY (outlined); spring stamp-in on completion
- **Focus behavior:** sibling plates dim to 60%

### Inspection Slip (ATS checklist)
- Yellow-headed card with ink meter (solid green progress over hatched track), check rows marked by fill blocks.

### Keyword Matcher slip
- Same slip shell with a cobalt header and white score (`10/14 FOUND`); textarea for the job description; dotted meter + green fill; keyword chips — missing = coral fill with ink text, found = grass fill with white text. Runs client-side; text persists per profile.
- One-page fit pill floats at the top-left of the preview stage: grass pill `FITS ONE A4 PAGE`, coral pill `OVER ONE A4 PAGE BY {mm} MM — TRIM A BULLET OR TRY COMPACT`; measured live with a ResizeObserver against 297mm, hidden in print.
- Europass document: language entries print a five-cell CEFR self-assessment grid (Listening / Reading / Spoken interaction / Spoken production / Writing, A1–C2) with hairline cell borders, mono-free tiny uppercase labels and bold level values.

### Template Picker
- Chunky card with two labeled families: Standard (Classic, Modern, Elegant, Compact, LaTeX) and Europass; live 13px mini-specimens; active tab = ink shadow + colored specimen rule; circular accent swatches with double-ring active state.

### Inputs / Fields
- **Style:** white fill, 2px ink-tinted border, 9px radius
- **Focus:** ink border + inset ring + offset tint shadow; coral caret

### Engagement layer
- **Band stripes**: a 6px repeating cobalt/coral/yellow/grass strip under the header band (hidden in print); the band height stays measured via `--band-h`, so sticky offsets follow automatically.
- **Section rail** (inside the editor frame, sticky under the band): 11 pill chips with colored number badges (same accent cycle as the plates), a state square (grass = complete, yellow = partial, outlined = empty) and a yellow active ring; hidden sections dim to 45%. Wraps to two rows on desktop, becomes a single horizontal-scroll row (static) under 1024px.
- **Next-step nudge** (inside the ATS slip): cream inset card with a cobalt mono `NEXT BEST STEP` label, the check text and a yellow "Go to section" pill whose chevron points right.
- **Welcome card** (first run, empty profile): cobalt block with a coral corner disc, yellow kicker chip, yellow primary button and a yellow mono footnote.
- **Saved tick**: fixed bottom-right white pill with a grass check, pops in and fades after 1.9s.
- **Mobile pane toggle**: fixed bottom-center segmented pill (Edit / Preview); active segment is cobalt with white label.
- **Landing try-it**: white chunky card under the hero chips; inputs focus to yellow and drive the demo sheet's name/role, which re-enter with a 260ms pop.
- **Motion**: chunky buttons lift 2px (shadow grows to 5px) on hover and press flat on click; plates lift 2px on hover unless focused; landing sections reveal with a 22px rise and their cards pop in with 70ms staggers; headings carry cobalt words or yellow marker underlines; the closing cobalt band carries a dot texture.

### Landing stage
- Tilted coral/yellow blocks (3px ink border, sway animation), the floating sheet (wiggle), starburst badge (clip-path, stamp-in), sticker chips (hard shadows), scrolling marquee ribbon (16s linear loop).

### Header Menus (Export + Profile) + Toast
- Two dropdowns share one chunky panel language: white surface, 3px ink border, 14px radius, pop-lg shadow, mono group labels, menu items with drawn 1.8-stroke icons + bold title + secondary hint line; hover fills yellow; dashed ink dividers.
  - **Export** (312px): EXPORT group (Download PDF, Copy as plain text, .txt, .tex, .html) + BACKUP group (Save/Load .json) + mono footnote repeating the PDF print settings.
  - **Profile** (272px, opened by the chunky profile-name pill): PROFILES list with a drawn check on the active profile, then New profile / Rename / Delete. Same outer-click + Escape dismissal; full-width fixed panels under the header on <1024px.
- Feedback appears as an ink pill toast (cream text, 2600ms, fixed bottom-center, spring entrance) after export, copy, backup, profile and clear actions.

## Do's and Don'ts

### Do:
- **Do** keep all UI chrome on cream/white with ink borders; color blocks only as document backdrops.
- **Do** use spring press physics on every chunky control (translate + shadow collapse on :active).
- **Do** keep the resume output in standard fonts with exact A4 print margins, whatever the template.
- **Do** cycle plate accent chips in cobalt→coral→yellow→grass→grape order.

### Don't:
- **Don't** put content on color blocks — white paper carries text.
- **Don't** add gradients, glass, or blur shadows to the shell; the world is flat, bordered, and offset.
- **Don't** let the UI face (Archivo) or the pop language leak into the resume document or its print output.
- **Don't** use more than one cobalt primary button per view.
