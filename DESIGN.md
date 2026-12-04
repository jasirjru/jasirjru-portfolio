---
name: Jasir Abdul Hameed, Portfolio (v3)
description: An editorial poster on cream paper. A giant ink "jru" signature, the illustrated portrait standing in front of it with real depth, and one dark forest band where ShopRank re-files real product cards.
colors:
  paper: "#f2eee3"
  paper-2: "#e9e3d3"
  ink: "#141814"
  ink-2: "#474d45"
  muted: "#5f655c"
  rule: "#cbc4b1"
  green: "#1f6b47"
  forest: "#1c3a29"
  forest-2: "#10241a"
  forest-3: "#24503a"
  gold: "#d4a03a"
  gold-hi: "#f0c46a"
  gold-ink: "#7d5810"
  cab-0: "#0b1d14"
  cab-1: "#0f2619"
  card: "#f2ecd9"
  card-gold: "#f6e2a6"
  card-ink: "#1b2a20"
  brass: "#e0b04f"
  brass-hi: "#f6d28a"
  text-on-dark: "#ece6d2"
  text-2-on-dark: "#b8c2b0"
  text-3-on-dark: "#9aa592"
  rust: "#9c3f24"
typography:
  signature:
    asset: "src/components/Signature.astro (one filled SVG path, currentColor)"
    height: "min(44% of the 1320px column, 32svh)"
    use: "the hero only; generated with FLUX.2 Klein in ComfyUI and traced to SVG"
  wordmark:
    fontFamily: "Anton"
    use: "case-study project names and the Next project link only"
  display:
    fontFamily: "Newsreader"
    fontWeight: 500
    fontSize: "clamp(2.2rem, 1.6rem + 2.6vw, 3.8rem)"
    letterSpacing: "-0.03em"
    case: "sentence case"
  figure:
    fontFamily: "Newsreader"
    fontWeight: 500
    letterSpacing: "-0.035em"
    use: "big numbers, ranks, project numerals"
  body:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.08rem)"
    lineHeight: 1.55
  label:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 700
    fontSize: "0.72rem"
    letterSpacing: "0.14em"
    case: "uppercase"
---

# Design System: Jasir Abdul Hameed, Portfolio (v3)

## Overview

A poster, not a dashboard. The page opens on cream paper with a giant ink signature, **jru** (the owner's handle). The owner's
illustrated portrait (ink hatching and gold leaf) stands in front of the letters on a forest-green disc with a warm
gold glow. Below it, the sections read like a printed programme: numbered project cards, a results strip, one dark
forest band for the ShopRank demo, and a contact block. Typography follows the owner's own Pulse site: Newsreader
headings and figures in sentence case, Plus Jakarta Sans text, tracked green caps for labels.

## Colors

- **Paper and ink** carry the page. Text is `ink` (#141814) or `ink-2`; helper text `muted` (#5f655c, AA on paper).
- **Forest** owns two places only: the disc behind the portrait and the demo band (`cab-0`/`cab-1`).
- **Gold** is light, not paint: the portrait's glow, the brass edges of the demo cards, the right-answer cards.
  Small gold text on paper uses `gold-ink`; labels on paper use `green`.
- **Rust** marks wrong products on the demo cards, nowhere else.

## Typography

- The hero mark is the "jru" signature, not type. Anton only for case-study project names. Never for running text.
- Newsreader 500, sentence case, negative tracking for headings, numbers and ranks.
- Plus Jakarta Sans for text, buttons and the tracked caps labels.

## Components

- **Hero**: the signature writes itself left to right on load (a CSS clip-path wipe); the portrait is a WebGL2 depth-parallax canvas over the static `<img>`.
- **Project card**: an ink-and-gold illustration (720x648, tilts toward the pointer with a gold sheen), a Newsreader
  numeral, the name, one plain line, the figure with its test and baseline.
- **Results strip**: real result bars (ours as a forest-to-gold line, the baseline as an ink tick), each naming its test.
- **Card podium** (demo band): results as playing cards (5:8). The top three stand on a podium as large cards, #4–#8 sit
  in a row of smaller cards (full-width strips on phones). Each card has its rank and reviewer mark in the corner, the
  title and brand, and a badge "↑ from #8" in ShopRank's order. Exact matches are gold. Chips and the order toggle sit
  above the table; a face-down deck holds the rest of the results.
- **Case study**: Anton project name, Newsreader one-liner, a spec strip of figures with "vs baseline" captions, a
  framed screenshot of the live page, a results chart with 95% intervals, numbered steps, and the limits on a dark band.

## Motion

One authored moment per surface. Hero: the signature writes on, the sun glows up, the portrait draws itself in ink and then turns
toward the pointer with a moving gold light. Demo: cards are dealt from the deck, then lift, flip over and fly to their place in ShopRank's order.
Elsewhere only scroll-driven fades (CSS `animation-timeline: view()`). All of it stops under `prefers-reduced-motion`.

## Do's and Don'ts

- Do keep every number tied to its test set and baseline.
- Do keep the portrait the only person on the site.
- Don't add job-seeking copy, a resume link, skill-percentage bars or testimonials.
- Don't add side labels or rotating seals to the hero (owner removed them, 3 Dec 2026).
- The hero mark is the "jru" signature (owner chose it over JASIR, PROOF, SIGNAL and a "Jasir" signature, 3 Dec 2026).
