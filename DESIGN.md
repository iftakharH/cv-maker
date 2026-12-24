---
name: CV Maker
description: Privacy-first, ATS-safe resume builder with a calm, document-first interface — the resume is the hero, the UI gets out of the way.
colors:
  bg: "#FAFAF8"
  bg-subtle: "#F4F3EF"
  surface: "#FFFFFF"
  surface-subtle: "#F7F6F3"
  ink: "#17181B"
  ink-2: "#4C5158"
  ink-3: "#7C8189"
  line: "#E6E4DE"
  line-strong: "#D6D3CB"
  accent: "#2451E0"
  accent-deep: "#1C40B8"
  accent-soft: "#EDF1FD"
  green: "#0E7A43"
  green-soft: "#E8F5ED"
  amber: "#96600B"
  amber-soft: "#FBF1DC"
  red: "#C2362C"
  red-soft: "#FCECEB"
  resume-black: "#000000"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(36px, 4vw, 54px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  section-heading:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "clamp(28px, 3vw, 38px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
  document:
    fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  document-serif:
    fontFamily: "Georgia, 'Times New Roman', serif"
  document-cm:
    fontFamily: "'CM Serif', Georgia, 'Times New Roman', serif"
rounded:
  control: "8px"
  entry: "10px"
  panel: "12px"
  card: "14px"
  window: "16px"
  banner: "18px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
    rounded: "{rounded.control}"
    padding: "0 13px"
    height: "36px"
  button-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.line-strong}"
    rounded: "{rounded.control}"
    padding: "0 13px"
    height: "36px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.line-strong}"
    rounded: "{rounded.control}"
    height: "38px"
---

# Design System: CV Maker

## Overview

**Creative North Star: "The resume is the hero."**

CV Maker is a document tool, and the interface behaves like one: a quiet, warm-white canvas, white cards with hairline borders and soft shadows, one type family (Archivo), and a single ink-blue accent. Nothing decorates the page for its own sake — no rubber stamps, labels, rulers, textures or marquees. The product itself is the marketing: the landing page shows a real builder window with a live, editable resume preview and a gallery of the nine templates rendered as true miniature resumes. The builder puts the form on the left and the actual A4 sheet — scaled proportionally, like real paper — on the right.

The resume document is the opposite of the shell's soft neutrality: ATS-safe stationery in Arial, Georgia or Computer Modern, single column, exact 15 mm print margins. The shell stays calm so the document earns trust.

**Key Characteristics:**
- Warm-white ground (`#FAFAF8`), white surfaces, 1px hairline borders, soft shadows, 8–18px radii
- One accent — ink blue `#2451E0` — for links, active states, focus rings, progress and the next-step CTA; ink black for primary buttons
- Sentence-case labels, headings and buttons; Archivo at 400–800; no monospace or ALL-CAPS apparatus
- Semantic color only: green = complete/ready/found, amber = in progress, red = missing/over-one-page
- Live product preview in the hero; template gallery cards are real miniature resumes that open the builder pre-set to that template
- True-A4 preview: the 210 mm sheet is scaled uniformly to the preview column, so the on-screen proportions match the printed page at every viewport
- Subtle motion: 140–160ms color transitions, soft hover lifts, 8–12px reveal rise, light confetti at 8/8

## Colors

### Primary
- **Ink** (#17181B): Primary buttons, headings, wordmark mark, dark closing panel, footer text.
- **Ink Blue** (#2451E0): The one accent — links, active nav chips/templates, focus rings, keyword progress, "Go to section" button, step numbers, "Use template →".

### Secondary
- **Green** (#0E7A43 / soft #E8F5ED): Complete/ready/found, ATS meter, "Fits one A4 page" dot, check marks.
- **Amber** (#96600B / soft #FBF1DC): In-progress stamps and the in-progress ATS dot.
- **Red** (#C2362C / soft #FCECEB): Missing keywords, over-one-page dot, delete hover.

### Neutral
- **BG** (#FAFAF8): App and landing ground.
- **BG Subtle** (#F4F3EF): Preview canvas behind the A4 sheet, template thumbnail well in landing cards.
- **Surface** (#FFFFFF): Cards, panels, inputs, buttons, template picker, sheets.
- **Surface Subtle** (#F7F6F3): Entry cards, hover states, chip fills, fake inputs.
- **Ink 2 / Ink 3** (#4C5158 / #7C8189): Secondary text and muted labels — ≥4.5:1 on white for body sizes.
- **Line / Line Strong** (#E6E4DE / #D6D3CB): Hairline dividers, card borders, input borders.

### Named Rules
**The One Accent Rule.** Ink blue is the only accent hue in the shell. If it isn't interactive, active, progress or a step number, it stays neutral.

**The Semantic Rule.** Green, amber and red carry only status meaning. Never decorative.

## Typography

**UI Font:** Archivo (self-hosted variable), fallback Helvetica Neue / Arial. One family for everything outside the resume.
**Document Fonts:** Arial (Classic, Minimal, Modern, Bold, Compact), Georgia (Elegant, Executive), Computer Modern via self-hosted woff2 (LaTeX).

**Character:** Calm and direct. Headings 800 with tight negative tracking; body 400–500 at 14–16.5px; labels and buttons 500–600 at 12.5–14.5px in sentence case. No uppercase micro-labels, no mono apparatus, no display-serif cosplay.

### Hierarchy
- **Display** (800, clamp 36–54px, 1.04): Landing headline.
- **Section Heading** (800, clamp 28–38px, 1.1): Landing section titles.
- **Title** (700, 15px): Plate headings, card names, FAQ questions (600, 15px).
- **Body** (400, 14–16.5px, 1.5–1.6): Leads, hints, checklists, descriptions.
- **Label** (600, 12.5px): Field labels, kickers, stats captions, metadata.
- **Document:** Arial 13px / Georgia / Computer Modern — never Archivo.

### Named Rules
**The One Voice Rule.** Archivo speaks for the tool; the resume uses ATS-standard fonts. The two never swap, and the tool never uses a decorative typeface.

## Layout

**Landing** (max-width 1200px, 24px gutters): sticky translucent nav → two-column hero (copy left: pill, headline, sub, CTAs, fineprint, 4 stats; live product window right with editable demo form + resume sheet) → hairline-separated sections: 9-template gallery (3×3 cards of real miniature resumes; clicking one opens the builder with that template), how it works (3 border-top columns), why ATS-safe (copy left, 4 check items right), FAQ (intro left, ruled disclosure list right) → ink closing panel → simple footer. Stacks at 980px; single-column gallery and compact window at 620px.

**Builder** (max-width 1400px, 24px gutters, 5fr/6fr split above 1024px): sticky white top bar → left column: welcome card (first run), ATS readiness panel, job keyword match panel, sticky section-navigator chips, stacked white plate cards; right column (sticky, internally scrollable): template picker with nine live thumbnails + accent swatches, then the tinted preview stage containing the fit pill and the proportionally scaled A4 sheet. Below 1024px: single column with a fixed bottom Edit / Preview toggle; the section rail becomes one horizontal-scroll row; template thumbnails become a 5-column grid.

## Elevation & Depth

Soft, realistic elevation on a warm-white ground: hairline borders define edges; shadows are low-contrast and diffuse so cards float gently rather than shout.

### Shadow Vocabulary
- **sm** (`0 1px 2px rgba(20,22,26,.05)`): Plates, panels, picker, pills, mini sheets, stage cards.
- **md** (`0 1px 2px … , 0 8px 24px rgba(20,22,26,.07)`): Hovered template cards, saved tick, toast md.
- **lg** (`0 4px 12px … , 0 24px 56px rgba(20,22,26,.13)`): Landing product window, menus, mobile pane toggle.
- **sheet** (`0 10px 30px rgba(20,22,26,.12), 0 1px 2px rgba(20,22,26,.06)`): The A4 sheet on screen only.

## Shapes

Quietly rounded: controls 8px, entry cards 10px, panels/nav rail/picker 12px, landing cards/stage 14px, product window 16px, closing panel 18px; pills (999px) only for status chips, keyword chips, swatches, fit pill and the saved tick. The A4 sheet keeps near-square 2px corners — it is paper.

## Components

### Top bar
- Sticky, white 92% with blur, 1px bottom hairline, 57px tall (wraps on mobile to ~91px; height published as `--band-h`).
- Wordmark: ink rounded square "CV" + 700 "CV Maker"; vertical hairline divider; profile menu button (bordered, name + chevron); spacer; ATS status readout (status dot + `ATS 8/8 · Ready`), ghost "Load example" and "Clear all", bordered "Export" menu, ink "Download PDF" primary.
- Menus: white card, 1px border, 12px radius, shadow-lg, sentence-case group labels (Profiles / Export / Backup), icons + 600 titles + muted hints, soft hover; fixed full-width under the bar on ≤1023px.

### Plates (section cards)
- White card, 1px border, 12px radius, 20px padding, shadow-sm; 20px field labels in ink-2.
- Header: muted two-digit number (`01`) + 700 title + status chip when non-empty (Complete = green-soft/green pill, In progress = amber-soft/amber) + ghost eye toggle.
- Entry cards: surface-subtle inset, 10px radius, muted index, ghost icon buttons (delete hovers red-soft/red), bordered "Add …" button with blue plus.
- Focus-within turns the entry card white; hidden plates dim their title.

### ATS readiness panel
- White panel; header row "ATS readiness" + right-aligned score (`8/8 Ready` in green when complete, otherwise `7/8 checks`).
- 6px rounded progress track; green fill. Optional next-step nudge: accent-soft rounded box with blue "Next best step" label, the check text and a blue "Go to section" button that scrolls to and focuses the field.
- Checklist rows: 16px check squares (green filled with white check when passed, hairline outline when open); muted footer note.

### Job keyword match panel
- Same panel shell; title + `10/14 found` score; labeled textarea; blue meter; summary line; rounded chips — missing = red-soft/red, found = green-soft/green. Runs client-side; text persists per profile.

### Template picker
- White panel with header `Template  Classic — The timeless standard`, a 9-column grid of living miniature thumbnails (true A4 aspect, each in its template's own typeface and accent), caption under each; selected = blue border ring + blue caption.
- Accent ink row: five circular swatches (Black, Ink blue, Oxblood, Forest, Umber) with blue ring on the active swatch + current ink name; Europass locks swatches and shows its EU-format note.
- Below 640px the grid becomes 5 columns.

### Preview stage + fit pill
- Tinted canvas (`#F4F3EF`), 1px border, 14px radius, padding-top 50px. Fit pill floats top-left: white pill with green dot `Fits one A4 page` or red dot `Over one A4 page by N mm — trim a line or try Compact`.
- The sheet is rendered at true 210 mm (794px) and scaled uniformly via transform to the column width (with height reserved by ResizeObserver), so the preview always has real A4 proportions. Padding is always 15 mm, matching print. Hidden in print, where the sheet prints at exact 210×297 mm.

### Welcome card (first run)
- White card with a 3px blue left rule: blue "Start here" kicker, 20px "Let's build your resume.", muted explanation, ink "Load the example" + bordered "Start blank", muted footnote. Visible only while the profile is empty.

### Section navigator
- Sticky translucent white bar under the top bar (inside the left column): 11 quiet text chips `01 Contact` with a 6px status dot (green complete, amber partial, outline empty); active = accent-soft fill + blue text; hidden sections dim. Two rows at 1440px; single horizontal-scroll row + static on ≤1023px. Publishes `--nav-h` (plus band height) so plate scroll margins and the active-section observer line up.

### Engagement details
- **Saved tick**: bottom-right white pill with green check, fades after 1.9s.
- **Toast**: ink pill-center card, 2600ms; ink confetti + toast when a profile first reaches 8/8.
- **Mobile pane toggle**: fixed bottom-center white bar with 4px padding, ink active segment (Edit / Preview); app-main reserves 96px bottom space.
- **Plate scroll**: `scroll-margin-top: band + nav + 22px`.

### Landing page components
- **Product window**: white rounded card, shadow-lg; bar with three neutral dots, "CV Maker — My resume", green `ATS 8/8` pill, thumbnail Download PDF chip; body split into a live demo form (two real inputs for name/title + two ghost fields + a preview of section rows with green Complete chips) and a tinted proof canvas with a real small resume sheet that updates as you type.
- **Template gallery**: 3×3 white cards; each holds a tinted well with a true A4 miniature resume (white sheet, soft shadow, real content, template-specific typography and accent); name + "Use template →" on hover (always visible on touch) + blurb; clicking opens the builder with that template selected.
- **Steps**: three border-top columns with blue `01/02/03`, 17px titles, 14.5px copy.
- **Why ATS-safe**: left heading/lead, right four items each with a 22px green-soft circle check.
- **FAQ**: ruled disclosure list (hairline top/bottom per row), 15px 600 questions, rotating plus, 14px answers.
- **Closing panel**: ink panel 18px radius, centered white headline, muted subcopy, white primary + outline secondary.
- **Footer**: hairline top, two muted 12.5px lines.

## Do's and Don'ts

### Do:
- **Do** keep the resume the visual hero on both landing and builder — show real product and real templates.
- **Do** use one accent (ink blue) for interactive/active/progress things and ink for primary buttons.
- **Do** use sentence case and Archivo for all UI text; keep labels at 12.5px/600.
- **Do** keep borders hairline (1px), radii 8–18px and shadows soft.
- **Do** use green/amber/red only for status.
- **Do** keep every template single-column, standard-font, exact 15mm margins, true A4 proportions.

### Don't:
- **Don't** add decorative labels, stamps, rulers, crop marks, textures, marquees or fake metadata.
- **Don't** use monospace, ALL-CAPS micro-labels, pill buttons or hard offset shadows in the shell.
- **Don't** introduce a second accent color or gradient/glass effects.
- **Don't** let Archivo or any UI color leak into the resume document or its print output.
- **Don't** invent claims or numbers in copy.
