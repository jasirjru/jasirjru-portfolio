---
name: Jasir Abdul Hameed, Portfolio
description: An engineer's drawing set. Each project is one numbered sheet; every number is a dimension carrying its tolerance and its split.
colors:
  ground: "#eef2e6"
  grid-minor: "rgb(46 91 57 / 0.065)"
  grid-major: "rgb(46 91 57 / 0.11)"
  sheet: "#fcfbf7"
  sheet-back: "#e3e9d8"
  ink: "#17251c"
  ink-soft: "#3b4b40"
  pencil: "#57665b"
  green: "#2e5b39"
  green-deep: "#1d3d27"
  sage: "#a9bca1"
  line-ink: "#93a88c"
  rule: "#dfe5d6"
  mint: "#d8eac4"
  red: "#b0391f"
  red-wash: "#f7e4dc"
  brass: "#c9973a"
  brass-hi: "#f0c66a"
  brass-glow: "rgb(232 181 74 / 0.5)"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.4rem, 5.6vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
  lede:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.08rem, 1.6vw, 1.22rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.04em"
    fontVariation: "\"wdth\" 118"
  view-label:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "0.05em"
    fontVariation: "\"wdth\" 120"
  ui:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.1
    fontVariation: "\"wdth\" 106"
  figure:
    fontFamily: "Geist Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
    fontFeature: "\"tnum\" 1"
rounded:
  hairline: "4px"
  box: "10px"
  drawing: "12px"
  card: "14px"
  sheet: "18px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  max: "76rem"
  grid-minor: "20px"
  grid-major: "100px"
  sheet-pad: "clamp(1.1rem, 3vw, 2rem)"
  view-gap: "1.75rem"
  view-gap-wide: "2.75rem"
  rerank-row: "2.6rem"
  rerank-row-phone: "3.5rem"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.25rem"
    height: "2.9rem"
  button-ink-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sheet}"
  button-line:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.25rem"
    height: "2.9rem"
  button-line-hover:
    textColor: "{colors.green}"
  button-small:
    padding: "0.45rem 0.95rem"
    height: "2.5rem"
  nav-cta:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1rem"
  nav-cta-hover:
    backgroundColor: "{colors.green-deep}"
  chip-action:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.green-deep}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.85rem"
    height: "2.5rem"
  chip-action-hover:
    backgroundColor: "{colors.mint}"
  toggle:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "3px"
  toggle-option:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "2.4rem"
  toggle-option-active:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sheet}"
  sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.sheet-pad}"
  sheet-number:
    textColor: "{colors.green}"
    typography: "{typography.figure}"
    rounded: "{rounded.circle}"
    size: "3rem"
  flow-step:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "0.7rem 0.9rem"
  flow-step-final:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.sheet}"
  figure-tile:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "0.6rem 0.75rem"
  redline:
    backgroundColor: "{colors.red-wash}"
    textColor: "{colors.red}"
    padding: "0.95rem 1.05rem"
  rerank-row:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    height: "{spacing.rerank-row}"
  rerank-row-top:
    backgroundColor: "{colors.mint}"
  register-card:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.card}"
    padding: "1rem 1.1rem"
---

# Design System: Jasir Abdul Hameed, Portfolio

## Overview

**Creative North Star: "The Drawing Set"**

The site is an engineer's drawing set laid on a green engineering pad. The page ground is pale green paper ruled with a faint grid (20px minor, 100px major). On it sit warm-white sheets with rounded corners, each with a second sheet peeking out behind it and a soft stacked-paper shadow. Each project is one numbered sheet, read in a fixed order: a plan view (what it does), a section view (how it was measured), a redline (what the evidence does not establish), and a title block (stack, benchmark, status, sheet number).

Linework is forest-green ink. Every measured number is drawn as a dimension: a bar with tolerance brackets for its 95% interval, a dot for the point value, and a dimension callout with arrowheads and dashed extension lines for a difference. Copper-red is the redline pen: it marks limits, open status and wrong results, never praise. Mint is the highlighter. Type is a warm serif for reading, a wide uppercase grotesk for title-block lettering, and a mono for figures. The page is light-only by design: it is paper.

Density is calm and phone-first. Motion is scarce: the cover drawing turns slowly and can be paused, and the ShopRank sheet reranks once. Everything else holds still apart from small hover and press state changes.

**Key Characteristics:**
- Green engineering-pad ground, warm-white sheets with a peeking back sheet
- Forest-green ink; copper-red only for limits; mint highlighter for the top result
- Source Serif 4 for reading, Archivo wide caps for title-block lettering, Geist Mono for figures
- Numbers drawn as dimensions with tolerance brackets, never as bare stat tiles
- Every project sheet ends in a title block and carries a circled sheet number
- Light-only; two pieces of motion, both stoppable

## Colors

A low-chroma green family on warm paper, with one copper-red reserved for limits.

### Primary
- **Forest Ink Green** (`green`): links, focus rings, sheet-number bubbles, flow leader lines and arrowheads, the "ours" dimension bar, active toggle, contact CTA. The site's single working accent.
- **Deep Forest** (`green-deep`): hover state of green fills, the final step of a flow chain, view titles, highlighted figures (the result column, the contact email).

### Secondary
- **Copper Redline** (`red`): revision clouds, delta revision triangles, low-trust ellipses, "In progress" and pending status text, the wrong-product mark in the rerank list, the active query on the cover drawing.
- **Redline Wash** (`red-wash`): the tint inside a revision cloud (applied at 45% opacity).

### Tertiary
- **Highlighter Mint** (`mint`): the top-ranked rerank row (gradient fading right), text selection, chip hover, the key labels inside the final flow step, sheet-index row hover (at 55%).

### Neutral
- **Engineering Pad** (`ground`): page background, figure tiles, chip and toggle beds, inline code.
- **Grid Rule Minor / Major** (`grid-minor`, `grid-major`): the 20px and 100px pad grid; minor only inside the cover drawing frame (16px).
- **Warm Sheet** (`sheet`): every sheet, the register, flow boxes, rerank rows, text on dark fills.
- **Back Sheet** (`sheet-back`): the sheet peeking behind each sheet.
- **Drafting Ink** (`ink`): body text, headings, the ink button, the heavy 1.5px top rule of indexes, tables and lists.
- **Soft Ink** (`ink-soft`): ledes, paragraph copy inside sheets, nav links.
- **Pencil** (`pencil`): title-block keys, scales, secondary figures, neutral dimension bars, "not established" trust ellipses.
- **Sage** (`sage`): flow box borders, link underlines, the stroke under the sheet number.
- **Line Ink** (`line-ink`): the cover drawing's construction frame and the dimension scale rule.
- **Rule** (`rule`): 1px dividers, title-block cell borders, dashed dimension baselines.

### Named Rules
**The Redline Rule.** Copper-red means "limit": an open status, a revision note, a low-trust result, a wrong product, or the subject being measured on the cover drawing. It is never used for buttons, links, decoration or to celebrate a good number. Good results are green.

**The One Ink Rule.** Green is the only working accent. Hierarchy comes from ink weight (ink, ink-soft, pencil), not from new hues.

**The Paper-Only Rule.** The system is light-only (`color-scheme: light`). There is no dark theme; a drawing set is paper.

## Typography

**Display Font:** Source Serif 4 (with Iowan Old Style, Palatino Linotype, Georgia)
**Body Font:** Source Serif 4, optical sizing on
**Label Font:** Archivo, variable width, used wide (106% to 120%)
**Mono Font:** Geist Mono, tabular figures

**Character:** A warm, bookish serif carries every sentence; a wide grotesk in small caps does the title-block lettering a draughtsman would stencil; a mono sets every figure so columns of numbers line up.

### Hierarchy
- **Display** (500, clamp(2.4rem, 5.6vw, 4.5rem), 1.04): the cover headline only, max 13em wide.
- **Headline** (500, clamp(1.9rem, 4vw, 2.75rem), 1.05): project sheet titles. Paired sheets step down to clamp(1.7rem, 3vw, 2.2rem).
- **Section** (500, clamp(1.8rem, 3.6vw, 2.6rem), 1.1): Evidence, About and Contact headings. The sheet-index heading sits between, at clamp(1.55rem, 3vw, 2.2rem).
- **Title** (600, 1.25rem, 1.25): project names in the sheet index.
- **Lede** (400, clamp(1.08rem, 1.6vw, 1.22rem), 1.6): cover summary and project claims, 34 to 36em wide.
- **Body** (400, 1.0625rem, 1.65): all reading copy, capped at 34 to 38em.
- **Label** (600, 0.72rem, 0.04em, uppercase, width 118%): title-block keys, register column heads, fact keys.
- **View label** (650, 0.8rem, 0.05em, uppercase, width 120%): "Plan" / "Section" view titles, followed by an italic serif gloss in pencil.
- **UI** (600, 0.95rem, width 106%): buttons, nav, chips, toggles.
- **Figure** (Geist Mono 500, 1rem, tabular): dimension values, sheet numbers, rerank positions, scores, register numbers.

### Named Rules
**The Lettering Rule.** Uppercase wide Archivo is title-block lettering: it labels a field, a column or a view. It never heads a section or sits above a headline.

**The Figures-in-Mono Rule.** Every measured number is set in Geist Mono with tabular figures; prose numbers in sentences stay serif.

## Layout

Phone-first, single column, centred in a 76rem container with a fluid gutter of clamp(1rem, 4vw, 2.5rem). The pad grid is fixed to the page, not to content, so sheets read as laid on top of it.

- **Cover:** one column; from 960px it splits 1.08fr / 0.92fr (copy left, Sheet 00 right) with a 3.5rem gap and a min height of min(46rem, 100svh − 4rem). The drawing frame is 1 / 0.82 on phones and 1 / 0.72 wide.
- **Sheet index:** a ruled list. Phones: number, name and state on one line with the description below. From 760px: four columns (3rem, 11rem, 1fr, 10rem).
- **Project sheet:** a header with the sheet-number bubble, then plan and section views stacked; from 900px they sit side by side (1fr 1fr, 2.75rem gap). The title block closes the sheet in auto-fit columns (min 10.5rem).
- **Paired sheets:** ExamEval and CustomerIQ share a row from 900px; their title blocks pin to the sheet bottom.
- **Measurement register:** a full table (min 46rem, scrolls inside its sheet) above 700px; at 700px and below each row becomes its own card in a two-column grid with inline labels.
- **Dimension rows:** label 12rem, bar 1fr, value 7.5rem; at 640px and below the label and value share a line and the bar runs full width beneath.
- **Rhythm:** section padding uses clamp() pairs (about 2.5rem to 5rem); sheets are separated by clamp(2.25rem, 5vw, 3.5rem).
- **Breakpoints:** 340, 480, 560, 640, 700, 760, 900, 960px.

## Elevation & Depth

Depth is physical paper, not interface layers. Each sheet carries one soft three-part shadow and a second sheet behind it (filled `sheet-back`, offset 7px right and 8px down, rotated 0.6deg, with a 1px hairline). The ink button gets its own small lift. Everything inside a sheet is flat and separated by rules.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 1px 1px rgb(23 37 28 / 0.05), 0 2px 6px -2px rgb(23 37 28 / 0.08), 0 22px 44px -26px rgb(29 61 39 / 0.38)`): every sheet, the register wrapper and the register cards on phones.
- **Ink button** (`box-shadow: 0 1px 2px rgb(23 37 28 / 0.25), 0 8px 18px -8px rgb(23 37 28 / 0.5)`): the primary button only.
- **Back sheet hairline** (`box-shadow: 0 0 0 1px rgb(23 37 28 / 0.05)`): the edge of the peeking sheet.

### Named Rules
**The Stacked Paper Rule.** Only sheets are lifted. Content inside a sheet stays flat, separated by 1px `rule` lines and 1.5px `ink` top rules, never by nested shadows.

## Shapes

Soft paper corners outside, drafting geometry inside. Sheets round at 18px, the cover drawing frame at 12px, register cards on phones at 14px, flow boxes and figure tiles at 10px, code and focus rings at 4px. Controls are full pills (999px). Circles are reserved for meaning: the sheet-number bubble, the circled grade around a winning score, and hand-drawn trust ellipses. Lines carry the drafting vocabulary: 1px rules, 1.5px heavy rules and bubble strokes, dashed extension lines, small arrowheads, scalloped revision clouds and the delta triangle.

## Components

### Buttons
Rounded pills lettered in wide Archivo; confident, not glossy.
- **Shape:** full pill (999px), min height 2.9rem (2.5rem small).
- **Ink (primary):** ink fill, sheet text, small lift shadow. Hover: fill turns forest green.
- **Line (secondary):** sheet fill with a 1.5px inset ink outline. Hover: text and outline turn green.
- **Press:** translateY(1px). **Disabled:** 55% opacity.
- **Focus (all interactive):** 2px green outline, 3px offset.

### Chips and toggles
- **Action chip** ("Next query", "Pause"): ground fill, green-deep text, pill, min 2.5rem. Hover: mint.
- **Order toggle:** a ground bed with a 1px inset rule; options are pills, the pressed option fills green with sheet text. Hidden without JavaScript.

### Sheets and title blocks
- **Sheet:** warm-white, 18px corners, sheet shadow, back sheet peeking. Padding clamp(1.1rem, 3vw, 2rem).
- **Sheet-number bubble:** a 3rem circle, 1.5px green stroke, mono number, with a short sage stroke across its lower half like a drawing callout.
- **Title block:** a strip of cells divided by 1px rules: uppercase label key above an Archivo value. Open items (pending status) set in red. The cover title block stacks its cells vertically.

### Navigation
A sticky title strip: ground at 88% with a 10px blur, a 1px rule beneath. Brand is a circled serif "J" plus the name in Archivo. Links in ink-soft turn green on hover; Contact is a green pill. Below 560px, About and Evidence drop out of the strip; below 340px the name hides and the bubble remains.

### Plan view: flow chain
A vertical chain of 10px-cornered boxes with sage borders, joined by 1px green leader lines ending in a small arrowhead. Each box starts with an uppercase green key. The final box is filled green-deep with sheet text and mint keys. A parallel step splits into two side-by-side boxes.

### Section view: dimension bars and callouts
- **Dimension bar:** a dashed rule baseline, a tolerance bracket (1.5px end ticks joined by a 1.5px bar) spanning the 95% interval, and a dot at the point value. Neutral results draw in pencil; the project's own result draws in green with a soft green halo and a bold label. The value sits right in mono with the interval in small pencil below.
- **Dimension callout (delta):** dashed green extension lines at both values, a 1px dimension line with arrowheads at each end, an italic green-deep label and the signed difference in mono.
- **Scale:** mono ticks under a 1px line-ink rule, aligned to the bar column.
- **Figure tiles:** three ground tiles, label above a mono figure.

### Redline (revision cloud)
A red-wash panel ringed by a scalloped copper-red revision cloud, led by a red delta triangle holding a revision number. The note opens with a red bold lead ("In progress.") and reads in a dark copper-brown. One per project sheet, always after the section view.

### Rerank list (signature)
A ruled list under a 1.5px ink rule showing one real search. Each row: mono position, a relevance mark (green check for exact, pencil plus for complement, red cross for wrong product), and the title. Wrong products are struck through in faint red. The top row carries the mint highlighter. Rows keep identity and move to their new rank with a transform (0.9s, ease-out), FLIP-style; eight rows show in a window that fades into the sheet at the bottom. Below sits the score pair: the old score in pencil, an arrow, and the new score circled in green.

### Measurement register
A table on a sheet: uppercase Archivo column heads over a 1.5px ink rule, project names in serif, numbers in mono with the result column in bold green-deep. Trust is graded with a hand-drawn ellipse around the text: green for held-out, red for development or tuned-on-same-set, pencil for not established. At 700px and below each row becomes a card with inline labels.

### Cover drawing (motion)
A canvas on Sheet 00 draws 126 real product embeddings as an ink point cloud inside a line-ink construction cube, with the active query in red and leader lines to its nearest titles. It turns slowly (0.07 rad/s), tilts slightly with the pointer, and moves to the next query every 5.2s, fading the new query in over about 0.4s. It stops when off screen or when the tab is hidden, has a Pause button, and under reduced motion shows one still frame with the Pause button removed. Without JavaScript the frame is hidden and the title block caption stands alone.

### Portrait plate (sheet 06, brass exception)
One illustrated portrait of the owner in ink with gold-leaf accents, set against a plain deep forest-green backdrop (the system's green-deep) with a soft warm-gold glow and rim light behind him, in the drawing-set world (owner request, 2 Dec 2026: one image, illustrated not a realistic photo, gold and glowing; owner chose this style over a 3D-film style; background chosen over graph-paper versions, whose printed grid clashed with the page grid). Made locally from one of his photos with FLUX.2 Klein 4B (distilled, fp8) image edit in ComfyUI 0.42.1 on the laptop GPU; background light specks removed with a small SciPy filter limited to the backdrop; shipped as a 560x700 metadata-free WebP. Brass is used only here: a 1px brass hairline and an outer brass ring around a 16px-corner plate, brass registration corner marks, and a soft radial brass glow behind the plate that breathes slowly (6s, alternate). First view: a brass scan line draws the plate top to bottom (1.4s) and a sheen crosses once. The title block says how the image was made. Reduced motion: no breathing, scan or sheen.

## Do's and Don'ts

### Do:
- **Do** set every sheet on `sheet` (#fcfbf7) with the 18px corner, the sheet shadow and the peeking back sheet.
- **Do** draw measured numbers as dimension bars with their tolerance bracket and name the split and baseline beside them.
- **Do** close every project sheet with a title block and number it with the sheet-number bubble.
- **Do** keep copper-red (#b0391f) for limits: open status, revision clouds, low-trust grades, wrong results.
- **Do** set figures in Geist Mono with tabular numerals.
- **Do** keep motion to the cover drawing, the one rerank and the portrait plate, all stopped by `prefers-reduced-motion`; give any continuous motion a Pause control.
- **Do** use mint only as a highlighter on the single top result or a hover.

### Don't:
- **Don't** add a dark theme; the system is light-only paper.
- **Don't** use red for calls to action, links, decoration or good news.
- **Don't** introduce a second accent hue; use ink weight for hierarchy. The one exception is brass on the portrait plate.
- **Don't** put shadows on elements inside a sheet; separate with rules.
- **Don't** place uppercase Archivo lettering above headings as a kicker or eyebrow; it labels fields, columns and views only.
- **Don't** show a number as a bare stat tile without its split, baseline or interval.
- **Don't** add entrance animations, fade-in reveals or scroll parallax; the rerank and the portrait plate's draw-in are the only motion triggered by scrolling into view.
