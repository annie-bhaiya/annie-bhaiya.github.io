---
name: divyansh.live
description: Divyansh Jain’s engineering portfolio and notebook, set as a printed folio.
colors:
  paper: "#f4f1e7"
  ink: "#151512"
  signal: "#b5fa28"
  accent: "#365908"
  muted: "#585851"
  divider: "#bbb9af"
  surface: "#ebe9e0"
typography:
  chapter:
    fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif"
    fontWeight: 400
    fontSize: "clamp(2.8rem,7.1vw,8rem)"
    letterSpacing: "-.025em"
    lineHeight: 1.02
  emphasis:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontWeight: 400
    fontSize: "1.17em"
    lineHeight: 0.9
    letterSpacing: "-.045em"
  prose:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(17px,1.32vw,21px)"
    letterSpacing: "-.012em"
    lineHeight: 1.72
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(15px,1.1vw,20px)"
    fontWeight: 650
    letterSpacing: "-.018em"
    lineHeight: 1.2
  tape:
    fontFamily: "Caveat, cursive"
    fontSize: "clamp(21px,2vw,34px)"
    fontWeight: 650
    lineHeight: 1.15
  mono:
    fontFamily: "IBM Plex Mono, Consolas, 'Courier New', monospace"
    fontSize: "clamp(11px,.87vw,14px)"
    fontWeight: 500
    letterSpacing: ".05em"
    lineHeight: 1.4
rounded:
  action: "0"
  surface: "0"
spacing:
  gutter: "clamp(20px,5vw,112px)"
  gap: "clamp(68px,8vw,144px)"
  space-2: "8px"
  space-4: "16px"
components:
  chapter-title:
    typography: "{typography.chapter}"
  tape:
    typography: "{typography.tape}"
    textColor: "{colors.ink}"
    backgroundColor: "{colors.signal}"
    padding: ".12em .46em .16em"
  action:
    typography: "{typography.label}"
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.action}"
    padding: "16px 24px"
  action-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  link:
    typography: "{typography.label}"
  copy-email:
    backgroundColor: "{colors.surface}"
    padding: "8px 16px"
    rounded: "{rounded.action}"
---

# Design System: divyansh.live

## Overview

**Creative North Star: "The Printed Folio"**

The cover pairs Divyansh’s name with a cutout portrait against the mountains. A lime stroke runs behind the photograph, and a finer loop crosses the jacket below the face.

Inside, ruled rows carry the work. Give the featured product room for a real interface capture. Let readers compare the other projects by scanning names, summaries and dates.

**Key Characteristics:**

- A halftone portrait with a pale cut edge
- Condensed capitals paired with italic serif
- Ruled indexes and narrow reading columns

## Colors

### Primary

**Signal** marks the current route, tape, selection and interactive highlights. Use the deeper **accent** for focus and link text on paper.

### Neutral

Use **ink** on **paper**, **muted** for supporting text, **divider** between entries and **surface** for secondary controls. In dark mode reverse paper and ink, switch accent to signal and use the dark surface tokens in `tokens.css`.

**The Ink on Lime Rule.** Keep text on a solid lime field in ink in both themes.

## Typography

Set chapter openings in uppercase Anton and the final emphasized word in Instrument Serif italic at its natural width. Use Archivo for prose and controls, IBM Plex Mono for dates and the location strip, and Caveat for short handwritten labels.

## Layout

Center the page within 1600px. Space chapters with the fluid gap. Pair a 22% contents column with up to 750px of article text. At 900px and below, center a single article column up to 720px wide. At 760px and below, put the introduction and actions above the portrait.

## Elevation & Depth

Carry one grain layer across the page. Multiply at 38% on paper and screen inverted grain at 24% on ink. Keep the portrait edge and clipped highlights crisp.

## Shapes

Use square corners and 1px rules. Tilt the clipped handwritten tape by −3° and the current navigation highlight by −4°.

## Components

- **Navigation.** Show the lime stroke on the current page, hover and keyboard focus. On small screens the monogram replaces the Index link.
- **Actions.** Reverse text against the filled button. On hover, turn the fill lime and move the arrow in its pointing direction. Leave secondary links unfilled.
- **Project index.** Pair DocYard with its capture. Give each subsequent row a mark, name, summary and date. Underline its title on hover or focus within.
- **Copy email.** Use a bordered control next to the visible address. Confirm success with a check and “Email copied” for two seconds.

## Do's and Don'ts

### Do:

- **Do** give keyboard focus a 2px accent outline with a 3px offset.
- **Do** keep the portrait’s eyes and mouth clear of graphic strokes.

### Don't:

- **Don't** apply the portrait halftone to product captures.
- **Don't** run reveal animations or transitions when reduced motion is requested.
