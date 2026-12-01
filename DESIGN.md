---
name: Howard Ding portfolio
description: A kinetic print portfolio connecting firmware with the physical world.
colors:
  blue: "#2549da"
  yellow: "#e8eaa3"
  lavender: "#e3e0ef"
  navy: "#172c3b"
  paper: "#f9f9f2"
  muted-foreground: "#53616b"
  border: "#b6bdb8"
  on-dark-muted: "#b9c6ce"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(3.5rem,13vw,13rem)"
    fontWeight: 500
    lineHeight: 0.85
    letterSpacing: "-.055em"
  headline:
    fontFamily: "Bricolage, sans-serif"
    fontSize: "clamp(3rem,5vw,4.7rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-.035em"
  title:
    fontFamily: "Bricolage, sans-serif"
    fontSize: "clamp(2.7rem,4.3vw,4rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-.035em"
  body:
    fontFamily: "Hanken, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken, sans-serif"
    fontSize: ".8125rem"
    fontWeight: 400
    lineHeight: 1.65
  link:
    fontFamily: "Hanken, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 550
    lineHeight: 1.65
rounded:
  panel: "1rem"
  control: "2rem"
  watch-figure: "50% 50% .8rem .8rem"
spacing:
  compact: ".5rem"
  base: "1rem"
  pair: "1.5rem"
  group: "2rem"
  block: "3rem"
  section-mobile: "4.5rem"
  section: "7rem"
components:
  text-link:
    textColor: "{colors.navy}"
    typography: "{typography.link}"
    padding: ".5rem 0"
  artwork-control:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
    padding: ".55rem .8rem"
  artwork-control-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.yellow}"
  pcb-panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "3.3rem"
  watch-figure:
    backgroundColor: "{colors.blue}"
    rounded: "{rounded.watch-figure}"
    padding: "1.6rem 1rem 1rem"
---

# Design System: Howard Ding portfolio

## Overview

**Creative North Star: "Kinetic Print Portfolio"**

This system pairs broad, quiet color fields with closely woven mathematical linework. Expressive display type and simple system drawings give firmware and embedded engineering an artistic presentation while keeping the work easy to read. The identity comes from the relationship between optical movement, precise diagrams, and generous open space.

The north star describes the implemented direction recorded in the surface brief; it is not a separate user-selected brand name. This document records the code in `app/globals.css`, `app/page.tsx`, and `components/signal-art.tsx`. It does not establish additional visual variants.

**Key Characteristics:**

- Warm yellow and paper fields, optical blue emphasis, and quiet lavender passages.
- Large Bricolage headings paired with readable Hanken text.
- Open two-column spreads, thin rules, and conceptual engineering diagrams.
- Slow controllable artwork movement with an accessible still state.

## Colors

The palette combines warm print-like grounds with a saturated blue and deep navy ink. Frontmatter values are normative; the CSS custom properties remain the implementation source.

### Primary

- **Optical Blue** (`blue`, CSS `--blue` / `--primary`): emphasized heading spans, links on hover, contact background, selection, focus outlines, and the smartwatch diagram ground.

### Secondary

- **Butter Yellow** (`yellow`, CSS `--yellow` / `--secondary` / `--accent`): header and hero ground; inverse emphasis and focus treatment inside blue or navy regions.

### Tertiary

- **Quiet Lavender** (`lavender`, CSS `--lavender`): the experience region, separating longer reading from the project spreads.

### Neutral

- **Navy Ink** (`navy`, CSS `--navy` / `--foreground`): default text, the featured jump band, and the PCB panel.
- **Warm Paper** (`paper`, CSS `--paper` / `--background`): default page ground and light text on dark fields.
- **Muted Slate** (`muted-foreground`): supporting prose, technology lists, and secondary footer text.
- **Pencil Rule** (`border`): separators between project rows, education content, and build notes.
- **Light Slate** (`on-dark-muted`): secondary copy in the navy PCB panel.

The artwork uses its own translucent optical-blue strokes (`rgba(29,67,220,.74)` and `rgba(29,67,220,.27)`), rather than literal copies of the primary token. These are drawing materials, not additional interface accents. The `.dark` selector currently shares the root palette; there is no separate dark design.

**The Field Rule.** Establish hierarchy with region-level color and readable foregrounds. Use blue or yellow emphasis within those fields as implemented, including yellow focus outlines on the dark panels.

## Typography

**Display Font:** Bodoni Moda with Georgia fallback is reserved for “Logic in motion.” The italic second line carries the yellow accent. Selected Projects and other headings use Bricolage Grotesque.

**Body Font:** Hanken Grotesk, registered locally as `Hanken`, with sans-serif fallback.

The pairing is rounded and expressive in headings, clear and steady in supporting copy. Local variable fonts use `font-display: swap`; there is no separate monospace role.

### Hierarchy

- **Display:** the main statement uses the display token. Its optical size is fixed at 40 for visible hairlines on the dark opening field.
- **Headline:** section headings use the headline token, balancing lines. Mobile uses (`clamp(2.8rem,10vw,4rem)`). The contact heading has its own larger range (`clamp(4rem,7vw,6rem)`) and a mobile size (4.5rem).
- **Title:** project spread titles use the title token. Intermediate and mobile sizes are (2.8rem), with the mobile PCB title at (2.5rem). Experience titles use (2rem) and compact project titles (1.65rem).
- **Body:** the default body token supports continuous reading. Project summaries use (1.15rem / 1.6), reducing to the body size on mobile. Long experience copy is capped at (67ch); project summaries at (33rem).
- **Label:** dates, technologies, and footnotes use the label token; captions are smaller (.75rem). Labels use sentence case. Link and disclosure labels use the link token.

**The Reading Rule.** Keep detailed engineering explanations in Hanken at a comfortable measure. Reserve the tight tracking and large Bricolage scale for headings and short proof points.

## Layout

The page uses full-width color regions with shared horizontal gutters (4.5vw). Main sections have vertical padding from `spacing.section`; mobile gutters become (6vw), with `spacing.section-mobile` vertical padding. Above (1600px), side padding is `max(4.5vw,calc((100vw - 1460px)/2))`, limiting the spread's effective content width.

Desktop compositions are intentionally varied: section introductions use a (1.35fr / .65fr) grid; project studies use (1.1fr / 1fr); the navy study reverses the emphasis (1fr / 1.1fr). Experience rows use (.7fr / 1.3fr), while secondary project rows and contact use equal columns. Skills use three columns. Typical split gaps range from (3vw) to (7vw).

At (1000px) and below, navigation and spread gaps tighten, the main statement steps down, and the artwork shifts to keep the text clearing. At (700px) and below, content grids become one column, skills stack, and the PCB drawing moves above its text. The artwork becomes a flow element (23rem high), rather than an absolutely positioned layer. Navigation retains Work and Say hello; Experience and About links are hidden. The footer drops its middle note and wraps.

## Elevation & Depth

There are no box shadows in this portfolio stylesheet. Depth comes from flat color fields, thin dividers, drawing overlap, and the contrast between small reading type and large headings. The hero uses an isolated stacking context to place copy above the line artwork; this is compositional layering rather than a floating card treatment.

**The Flat Surface Rule.** Continue the current vocabulary of tonal fields and rules when extending the page. Existing panels do not use shadows or gradients.

## Shapes

Most content has open, square boundaries. Fine single-pixel rules divide rows and disclosure areas. The navy project panel uses the panel radius; the artwork control uses a capsule radius. The smartwatch illustration uses a distinctive arched top with lightly rounded lower corners, captured in the watch-figure token. Diagram geometry uses fine strokes, small component corner radii, circles, and orthogonal traces.

## Components

### Text links and contact links

Links are compact inline text with directional SVG arrows. Main text links have a current-color bottom rule and the frontmatter padding. Their arrows move diagonally (.15rem) on hover over (.25s ease). The email link is a larger full-width row with a bottom rule; it and the social links turn yellow on hover inside the contact field.

### Artwork control

The single button is a small bordered capsule beside the art caption. It switches from a yellow ground to navy on hover. Its label and icon reflect Pause, Play, or Still. Disabled reduced-motion presentation uses opacity (.7) and a default cursor. `aria-pressed` reports manual pause state; the button has an explicit action label.

### Project spreads and diagrams

Project content generally sits directly on the page. The watch diagram sits in the arched blue figure; the PCB study is the navy rounded panel with paper text and yellow drawing strokes. On mobile, that panel padding reduces first to (2rem) at the intermediate breakpoint and then (1.6rem). Technology labels are plain wrapping text, not filled chips. SVG diagrams have accessible titles; captions identify architecture and conceptual routing studies.

### Build notes

Native `details` / `summary` disclosures preserve browser keyboard behavior. A top rule and a right-aligned plus mark the expansion affordance; the icon rotates (45deg) when open, with a (.25s ease) transition. Summary text turns blue on hover, or yellow within the navy panel. Secondary project rows omit the disclosure's extra border.

### Navigation and keyboard focus

The non-sticky header pairs the name with a compact row of section links. The wordmark is Bricolage (1.6rem, weight 650) with a blue period. Navigation uses Hanken (.9375rem), and the contact item has a bottom rule. Mobile reduces the wordmark to (1.35rem) and navigation text to (.875rem).

Links, buttons, and summaries share a visible focus outline (3px, offset 5px). It is blue on light grounds and yellow in the navy and contact regions. A skip link becomes visible on focus. There are no visible form fields in this page.

### Signal artwork

The canvas draws (76) continuous rings with two stroke opacities and widths (.85px and .65px). Pointer position gently changes tilt, easing toward its target by (.04) per draw. Drawing is throttled to roughly (32ms) intervals, with device pixel ratio capped at (2). The intersection observer skips drawing outside the viewport; hidden-document state freezes time advancement. Manual pause preserves the current time. Reduced motion produces a still rendering, disables the control, removes CSS transitions and animations, and changes smooth scrolling to automatic scrolling.

## Do's and Don'ts

### Do:

- **Do** preserve the relationship between quiet color fields, precise line drawings, and readable engineering copy.
- **Do** reuse the shared gutters, section rhythm, font roles, and foreground pairings.
- **Do** keep keyboard focus visible and preserve the reduced-motion still state.
- **Do** identify conceptual diagrams accurately in visible captions and accessible titles.

### Don't:

- **Don't** replace the established print-like direction with the neon developer dashboard rejected in the surface brief.
- **Don't** turn the open project spreads into an interchangeable grid of cards.
- **Don't** present conceptual drawings as project photographs or actual board layouts.
- **Don't** introduce an unimplemented dark palette or claim the shared `.dark` selector provides one.
