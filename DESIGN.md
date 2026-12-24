---
name: CV Maker
description: Privacy-first, ATS-safe resume builder in a Proof Sheet shell — a paper-white print studio around a quiet, print-ready document.
colors:
  paper: "#F4F3EF"
  paper-deep: "#ECEAE3"
  card: "#FFFFFF"
  field: "#FBFAF7"
  ink: "#121212"
  ink-soft: "#4A4842"
  ink-faint: "#77756E"
  red: "#E5352B"
  red-deep: "#C9271E"
  blue: "#2447E0"
  blue-deep: "#1B37B5"
  yellow: "#FFD23F"
  yellow-soft: "#FFE08A"
  green: "#0A7A3D"
  line-soft: "#C9C6BD"
  line-faint: "#E2DFD7"
  resume-black: "#000000"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(40px, 4.3vw, 60px)"
    fontWeight: 900
    lineHeight: 0.99
    letterSpacing: "-0.035em"
  section-heading:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(30px, 3.3vw, 44px)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "12.5px"
    fontWeight: 900
    letterSpacing: "0.1em"
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "ui-monospace, 'Cascadia Mono', 'Courier New', monospace"
    fontSize: "9.5px"
    fontWeight: 700
    letterSpacing: "0.12em"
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
  xs: "1px"
  control: "2px"
  card: "3px"
  circle: "50%"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#FFFFFF"
    rounded: "{rounded.card}"
    padding: "0 16px"
    height: "38px"
  button-default:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0 16px"
    height: "38px"
  input-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "38px"
---

# Design System: CV Maker

## Overview

**Creative North Star: "The proof sheet — a print studio around a quiet document."**

The app is styled as a working print shop's proof desk: paper-white ground (`#F4F3EF`), ink rules and hairlines, squared corners, mono docket labels, crop marks, ruler ticks, a press colour-control strip, and three spot inks — press red, riso blue and marker yellow. The A4 sheet is the hero object: a clean white proof with a soft paper shadow, a verification stamp and live technical notes. Inside it, the resume document is strict, single-column, ATS-safe stationery in standard fonts. The shell is loud and tactile; the artifact is quiet and printable.

The world commits to ink-and-print devices deliberately (2px ink rules, 1.5px hairline borders, 2–3px corner radii, 2–3px hard offset shadows for tactile controls, 3px circle stamps for verification, red/blue/yellow spot inks only). These never leak into print output: the printed resume is plain black-on-white with exact A4 margins.

**Key Characteristics:**
- Paper-white ground, white cards with 1.5–2px ink borders, squared 2–3px corners, no pills
- Press red primary actions, riso blue information headers, marker yellow highlights, green reserved for complete/pass, ink black for docket headers
- Mono uppercase micro-labels for every field label, stamp, count, readout and kicker
- Numbered section plates as crisp job tickets with ink-red-blue-yellow accent number badges and stamped states
- Template picker as a specimen sheet: 9 mini-specimens in Standard + Europass, accent ink swatches as squared chips
- A4 proof on a tinted dotted light table with corner crop marks and a live fit tag
- Tactile motion: buttons and cards lift and press flat, sheets swap with a 260ms pop, stamps stamp-in, landing sections reveal and cards pop in staggered

## Colors

Spot inks and paper tones only; no gradients in the shell except the yellow marker highlight and the soft proof-table wash. All saturation comes from flat fills.

### Primary
- **Press Red** (#E5352B): Primary action — Download PDF, primary CTA, active nudge button, stamp ring, missing keyword chips, final-band offset shadow.
- **Riso Blue** (#2447E0): Information — Keyword Matcher header, "Add" buttons, "LIVE PROOF" tag, blueprint crosses, FAQ/template accents, focus rings.

### Secondary
- **Marker Yellow** (#FFD23F): Highlight — headline marker strokes, hover fills, partial stamps, nudge-free highlights, active nav lift shadow, final CTA button, verified stamp on the ink band.
- **Press Green** (#0A7A3D): Completeness only — complete stamps, pass swatches, ATS meter fill, saved tick, fit-ok tag.

### Neutral
- **Paper** (#F4F3EF): App ground and landing stage.
- **Paper Deep** (#ECEAE3): Editor frame tray, preview light table, status blocks.
- **Card** (#FFFFFF): Plates, slips, picker, menus and the resume sheet itself.
- **Field** (#FBFAF7): Input and entry-card fills; focus turns them white with a red ring.
- **Ink** (#121212): All rules and borders, primary text, dark docket headers, welcome card, footer, closing band.
- **Ink Soft / Faint** (#4A4842 / #77756E): Secondary text, hints, labels — ≥4.5:1 on paper.
- **Line Soft / Faint** (#C9C6BD / #E2DFD7): Hairline input borders, specimen frames, dashed dividers.

### Named Rules
**The Spot Ink Rule.** Red acts, blue informs, yellow highlights, green confirms, ink structures. No ink is used decoratively outside its role.

**The One Red Rule.** Only one press-red primary button is visible per view.

## Typography

**Display Font:** Archivo (self-hosted variable), fallback Helvetica Neue/Arial
**Body Font:** Archivo, fallback Helvetica Neue/Arial
**Document Fonts:** Arial (Classic, Minimal, Modern, Bold, Compact), Georgia (Elegant, Executive), Computer Modern via self-hosted woff2 (LaTeX)
**Data Font:** ui-monospace stack for field labels, stamps, readouts, kickers, specimen captions and proof notes

**Character:** Heavy black weights with tight negative tracking carry the landing voice; mono uppercase micro-labels (9.5–10.5px, 0.12–0.16em) carry all apparatus — labels, dockets, stamps, captions. The resume document never uses the UI face.

### Hierarchy
- **Display** (900, clamp 40–60px, 0.99): Landing headline, with a yellow marker stroke under one phrase.
- **Section Heading** (900, clamp 30–44px, 1.04): Landing section titles, optionally with a blue word or yellow marker.
- **Title** (900, 12.5px, 0.1em, uppercase): Plate headings.
- **Body** (500–600, 13.5px, 1.5): Inputs, checklist rows, hints, leads.
- **Label** (mono 700, 9.5px, 0.12em, uppercase): Field labels, template/accent labels, kickers.
- **Data** (mono 700, 10px, 0.1em): ATS readout, stamps, menu labels, proof notes, specimen captions.

### Named Rules
**The Two Layers Rule.** The workshop uses Archivo + mono apparatus; the document uses ATS-standard fonts. They never swap.

## Layout

Builder: two-pane grid (max-width 7xl, 1024px breakpoint) — the left editor column stacks the welcome card, ATS slip, keyword matcher and the editor frame (paper-deep tray) holding the sticky section rail and white plates; the right column is sticky on desktop and holds the specimen-sheet template picker above the tinted preview light table with the A4 proof. Mobile (≤1023px) swaps panes through a fixed bottom Edit / Preview toggle. Landing: 60px docket nav, hero with left copy (eyebrow, display headline, sub, CTAs, mono note, stats row, try-it card) and right proof stage (ruler, crop marks, sheet, stamp, tags, proof notes); ink tape marquee; sections (how it works, 9-template specimen grid, why it works, FAQ index, ink closing band with stamp); ink footer. Landing stacks at 1024px.

## Elevation & Depth

Depth is graphic and printed: 2–3px hard offset shadows (`--shadow-pop-sm` 2px, `--shadow-pop` 3px, `--shadow-pop-lg` 5px) for interactive cards, plates, buttons and menus, collapsing when pressed. The only soft blur shadow is the A4 sheet's paper lift (`0 22px 44px rgba(20,20,20,.16)`), marking the document as a physical sheet. The closing band and welcome card add a 4–6px spot-colour offset shadow (red) like a misregistered riso layer.

### Shadow Vocabulary
- **pop-sm** (`2px 2px 0 var(--ink)`): Plates, entry buttons, spec tabs, fit tags, small active states.
- **pop** (`3px 3px 0 var(--ink)`): Buttons, slips, picker, step cards, template cards, nav rail.
- **pop-lg** (`5px 5px 0 var(--ink)`): Menus, hovered cards, nudge popovers.
- **sheet** (`0 22px 44px rgba(20,20,20,.16)`): The A4 sheet on screen only.

## Shapes

Squared and print-like: buttons 3px, cards/plates/slips 3px, inputs/entry cards/specimens 2px, badges/tags/stamps 1–2px, template cards 3px. Circles are reserved for stamps (hero verification stamp, closing-band stamp), swatch buttons stay squared. The A4 sheet has square corners — it is a document.

## Components

### Buttons (stamped rectangles)
- **Shape:** 3px radius, 2px ink border, 38px height, pop shadow
- **Primary:** Press-red fill, white text (Download PDF / hero CTA / Save)
- **Sun:** Yellow fill, ink text (Load example / final CTA)
- **Default:** White fill, ink text; hover → yellow fill, lift 1px and shadow 4px; press → translate(3px,3px) + shadow collapse
- **Add buttons:** Riso-blue fill, white text; hover → yellow fill with ink text

### Header band (docket bar)
- Paper ground, 2px ink bottom rule, 5px press colour-control strip (red / blue / yellow / ink) below it; height published as `--band-h` by ResizeObserver so sticky offsets follow.
- Wordmark: ink square "CV" monogram + 900 "CV Maker" + mono "RESUME WORKS" tag (hidden < 1280px).
- Readout: white bordered mono tag `ATS 8/8 · READY`, green count. Header buttons: Load example, Clear all, Export menu, red Download PDF.

### Plates (numbered job tickets)
- **Shape:** 3px card, 2px ink border, pop-sm shadow, white on the paper-deep editor tray
- **Header:** accent-cycled ink number badge in 2px radius (ink → red → blue → yellow cycle) + 900 uppercase title + eye toggle + stamped state
- **States:** COMPLETE (green rectangular stamp, white text — spring stamp-in), PARTIAL (yellow stamp), EMPTY (hairline outline); fill swatch solid/hatched/dotted beside the stamp
- **Focus behavior:** sibling plates dim to 58%

### Inspection Slips (ATS + Keyword Matcher)
- ATS slip: ink docket header (`ATS READINESS`, yellow mono score), red/ink hatched meter with green fill, red-framed NEXT BEST STEP nudge with red "Go to section" button, check rows marked by fill swatches, dashed footer note.
- Keyword Matcher slip: same shell with riso-blue header and white score (`10/14 FOUND`); textarea; blue meter with blue fill; keyword chips — missing = red fill white text, found = green fill white text. Runs client-side; text persists per profile.
- One-page fit tag floats at the top-left of the preview light table: green `FITS ONE A4 PAGE`, red `OVER ONE A4 PAGE BY {mm} MM — TRIM A BULLET OR TRY COMPACT`; measured live with a ResizeObserver against 297mm, hidden in print.
- Europass document: language entries print a five-cell CEFR self-assessment grid (Listening / Reading / Spoken interaction / Spoken production / Writing, A1–C2) with hairline cell borders, tiny uppercase labels and bold level values.

### Template Picker (specimen sheet)
- Card with mono labels; 9 tabs in one wrapping row (3×3 grid on ≤1023px): each tab shows a mini specimen (`Jane Doe` in the template's own face/accent, rule and lines) plus a mono caption; Europass carries an `EU` tag.
- Active tab = ink border + pop-sm shadow + ink caption; hover lifts 1px.
- Accent row: five squared ink swatches (Black, Ink blue, Oxblood, Forest, Umber) with double-ring active state; Europass locks swatches and shows its EU-format note.

### Inputs / Fields
- **Style:** field fill, 1.5px line-soft border, 2px radius; mono uppercase labels
- **Focus:** red border + inset red ring + 3px red tint halo; white fill; red caret

### Engagement layer
- **Colour bar**: the 5px red/blue/yellow/ink press strip under the header band (hidden in print).
- **Section rail** (sticky under the band inside the editor tray): 11 squared chips with spot-ink number badges, a 9px state square (green = complete, yellow = partial, outlined = empty); active chip inverts to ink with a 2px red lift shadow; hidden sections dim to 40%. Two rows at 1440px, single horizontal-scroll row + static under 1024px. Publishes `--nav-h` via ResizeObserver; plates use it in `scroll-margin-top`; the IntersectionObserver root margin is computed from band + rail height.
- **Next-step nudge** (inside the ATS slip): paper inset card with red mono `NEXT BEST STEP` label, the check text and a red "Go to section" button with a right-pointing chevron; jumps to and focuses the matching field.
- **Welcome card** (first run, empty profile): ink dotted job ticket with a red corner disc, yellow kicker + mono `FILE 01 · NEW RESUME`, yellow Load the example button and white Start blank; red 4px offset shadow. Disappears once content exists.
- **Saved tick**: fixed bottom-right white mono tag with a green check; pops in and fades after 1.9s.
- **Mobile pane toggle**: fixed bottom-center squared two-segment bar (Edit / Preview); active segment is ink with paper text.
- **Landing try-it**: white bordered card under the stats row — label `TRY IT — TYPE AND WATCH THE PROOF`; inputs focus with a red ring and drive the demo sheet's name/role, which re-enter with a 260ms pop.
- **Celebration**: red/blue/yellow/green/ink confetti + ink toast with red edge when a profile first reaches 8/8.
- **Motion**: buttons lift 1px (shadow 3→4px) on hover and press flat; plates lift 1px on hover unless focused; landing sections reveal with a 20px rise and their cards pop in staggered (60–70ms steppers); plates enter with a 10px rise; stamps stamp-in.

### Landing stage (the proof)
- Ruler ticks (41 ticks, every 5th taller and ink) above the centered white sheet; registration crosshairs at the four sheet corners; soft blue spotlight wash behind the sheet.
- The sheet: 1px ink border, soft sheet shadow, rotated −1.2deg, Arial specimen content that updates with the try-it inputs; blue `LIVE PROOF` tag at the stage edge and ink `SHEET 1 OF 1 · A4` tag above the ruler.
- Verification stamp: double-ring red circle (`ATS 8/8 / VERIFIED`), rotated 9°, overlapping the sheet's right edge; proof notes in mono under the sheet (`MARGINS 15 MM · BAKED INTO THE SHEET / FONTS ARIAL / GEORGIA / COMPUTER MODERN`).
- Ink tape marquee: mono uppercase claims separated by yellow diamonds, 24s loop.
- Template section: 3×3 grid of white cards, each with a live specimen in its template's own style, name, Standard/Europass mono tag and blurb.
- Closing band: ink dotted panel with red offset shadow, yellow kicker, yellow marker words, yellow primary CTA and a large yellow double-ring `ATS 8/8 VERIFIED` stamp on the right.

### Header Menus (Export + Profile) + Toast
- Two dropdowns share one panel language: white surface, 2px ink border, 3px radius, pop-lg shadow, mono group labels, menu items with drawn 1.8-stroke icons + bold title + hint line; hover fills yellow; dashed dividers; mono PDF settings note.
  - **Export** (312px): EXPORT group (Download PDF, Copy as plain text, .txt, .docx, .tex, .html) + BACKUP group (Save/Load .json).
  - **Profile** (272px): PROFILES list with a red drawn check on the active profile, then New profile / Rename / Delete. Same outer-click + Escape dismissal; fixed panels under the header on ≤1023px.
- Feedback appears as an ink toast with a 4px red left edge (paper text, 2600ms, fixed bottom-center).

## Do's and Don'ts

### Do:
- **Do** keep all chrome on paper/white with ink rules; spot inks only in their roles (red acts, blue informs, yellow highlights, green confirms).
- **Do** use hard offset shadows and press-flat physics on every button, tab and card.
- **Do** use mono uppercase apparatus (labels, stamps, kickers, captions) at 9–10.5px with 0.1–0.16em tracking.
- **Do** keep the resume output in standard fonts with exact A4 print margins, whatever the template.
- **Do** use crop marks, ruler ticks and proof notes around the sheet to reinforce the print-studio idea.
- **Do** cycle plate + rail number badges ink → red → blue → yellow.

### Don't:
- **Don't** use pill-shaped buttons, chips, tags or stamps — keep corners at 1–3px.
- **Don't** add glassmorphism, big soft UI shadows or decorative gradients; blur shadows belong to the sheet only.
- **Don't** let the UI face (Archivo), mono labels or spot inks leak into the resume document or its print output.
- **Don't** use more than one press-red primary button per view.
- **Don't** use green for decoration — it means complete, pass, saved or verified.
