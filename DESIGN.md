---
name: Calculateur de prospection freelance
description: A blue and white wrap-up: one question per slide, big type, a dot grid with soft lights, then the plan told as slides.
colors:
  blue-50: "oklch(0.98 0.012 250)"
  blue-100: "oklch(0.955 0.03 250)"
  blue-200: "oklch(0.9 0.06 252)"
  blue-500: "oklch(0.62 0.19 257)"
  blue-600: "oklch(0.53 0.21 259)"
  blue-700: "oklch(0.46 0.19 260)"
  blue-800: "oklch(0.38 0.15 261)"
  blue-950: "oklch(0.22 0.07 263)"
  white: "oklch(1 0 0)"
typography:
  display:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1rem + 3.4vw, 3.75rem)"
    fontWeight: 620
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "clamp(6rem, 34cqi, 15rem)"
    fontWeight: 600
    lineHeight: 0.85
    letterSpacing: "-0.065em"
  body:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  pill: "999px"
  card: "1.125rem"
  sheet: "1.5rem"
components:
  button-solid:
    backgroundColor: "{colors.white}"
    textColor: "{colors.blue-700}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
  button-ghost:
    backgroundColor: "oklch(1 0 0 / 0.12)"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
  stage:
    backgroundColor: "{colors.blue-600}"
    textColor: "{colors.white}"
  sheet:
    backgroundColor: "{colors.white}"
    textColor: "{colors.blue-950}"
    rounded: "{rounded.sheet}"
---

# Design System: Calculateur de prospection freelance

## Overview
**Creative North Star: "Le Récap"**

The calculator is a year-in-review story. The top of the page is a full-height blue stage; each question owns the whole screen, set in very large type, and the plan that follows is told the same way, one figure per slide. Below the stage the page turns white and reads like a normal page.

There is one scheme: blue and white. No dark mode, no theme switch, no yellow, no red. The hue stays between 250 and 263 so every step reads as blue, never violet.

Sobriety comes from restraint, not from absence of motion: one typeface, one background, one button shape. The movement is slow and purposeful: words rising out of a mask, a stagger on the answer, a figure counting up, a ring filling to the probability, a grid of dots behind the stage, where soft lights take turns and the dots near the pointer light up.

The UI is Astro components styled with Tailwind CSS v4 and a few small scripts, rendered at build time. `lucide-react` icons become static SVG at build time: no React hydration and no component library.

**Key Characteristics:**
- Full-height stage (100svh): header band, segmented progress, slide, navigation.
- One question, one answer per slide; the plan is a second deck of slides in the same form.
- Inter Variable, tabular numerals on figures and dates.
- Pills for every action; round 3.5rem steppers (− / +) beside every numeric answer.
- A white sheet on the blue stage for what must be read (the key dates).

## Colors
Defined as `--color-blue-*` in `src/styles/global.css`. White text on the stage is `--on-blue` and `--on-blue-soft`, both checked above 4.5:1 against the lightest point of the ambient glow.

- **Stage blue** (`blue-600` to `blue-800`, 165° gradient): ground of the stage and the header band. Glows never go lighter than about `oklch(0.58 0.2 256)`, which is the limit for white text.
- **White**: text on the stage, the solid button, the progress fill, the sheet.
- **Ink** (`blue-950`): text on white. Secondary text on white is `blue-900`; links `blue-600`.
- **Washes** (`blue-50` to `blue-200`): hover rows, prospecting weeks and the idle-week lines on the sheet, step numbers on the reading page.
- **Alpha whites** (`--on-blue-fill` 12%, `--on-blue-line` 35%): ghost buttons, pills, input underlines.

Errors have no red: a white chip with an alert icon and a blue message, the field underline turns dashed, the field shakes once.

## Typography
**Font:** Inter Variable (`@fontsource-variable/inter`, optical sizing), fallback `system-ui`. Hierarchy by size and weight only.

- **Question / headline** (620, `clamp(1.875rem, 1rem + 3.4vw, 3.75rem)`, 1.04, -0.035em, balanced, max 22ch): each question and slide title; `display` goes up to 5.25rem for the plan headline.
- **Figure** (600, up to 15rem, line height 0.85): the big numbers of the plan. Sized in container units so four digits still fit at 320px.
- **Answer** (600, `clamp(4.5rem, 3rem + 11vw, 8.5rem)`): numeric input, with its unit beside it at 1.125rem to 1.5rem; dates at 1.875rem to 3.5rem.
- **Body** (400, 1rem, 1.5): reading page below the stage, lead paragraph at 1.25rem to 1.5rem.

French punctuation: `?`, `:`, `;`, `!` stay on the line of the word before with a non-breaking space.

## Layout
- One `.wrap` line (72rem, gutter `clamp(1.25rem, 5vw, 2.5rem)`) shared by the header, progress, slide and navigation: left and right edges are equal everywhere.
- A slide is a flex column; its content is centred vertically and the slide scrolls when it is taller than the space (short phones, 200% zoom). The bottom edge fades so a long slide reads as scrollable.
- From 52rem of slide width, figure slides split in two (figure left, ring right) and list slides put the title left and the list or sheet right.
- Navigation: note on the left, Retour and Suivant on the right; on a phone the note moves under the buttons' row and Suivant takes the free width. 44px minimum targets throughout.

## Motion
- **Slides**: all slides sit in one grid cell. The leaving slide fades and moves 3rem away, the next fades in from the other side; direction follows the way the user goes (`--dir`).
- **Entrance**: words rise out of a mask (45ms stagger), the rest of the slide rises and unblurs in a 70ms stagger. Played on load and on every slide change.
- **Figures** count up from 0 after the slide settles; the probability ring fills to its value.
- **Ambient**: three radial glows drift (24 to 36s loops) and shift with progress; three rings grow and fade every 14s.
- **Pointer**: every button, pill, row and card lifts 2px on hover, presses to 97% on click; arrows slide 4px; underlines draw in.
- **Reduced motion**: slides cross-fade in 150ms, nothing drifts, nothing counts, nothing animates on entrance.
- Opening a shared link shows the plan at once (`data-instant`), no slide crosses the screen.

## Components
- **Progress**: one 4px segment per slide in a 44px hit area; current is white, answered are 55% white and are buttons that go back. After the last question the bar switches to the slides of the plan.
- **Number answer**: borderless input with a 4px underline (full white on hover and focus), `−` and `+` round buttons (ArrowUp and ArrowDown work in the field), a daily rate moves by 50 €.
- **Date answer**: native date input; the native picker is drawn for a dark surface, because it opens over the blue stage.
- **Toggle pill**: the "reconductible" checkbox, the whole pill is the target.
- **Sheet**: the key dates, a white rounded panel; prospecting weeks wash `blue-100` with a 4px `blue-600` left edge and the weekly pace on the right.
- **Checklist and steps**: translucent white rows that lift on hover; checked rows dim and strike through.
- **Reading page**: white ground, editorial rows (title left, text right from 64rem), numbered steps in `blue-100` discs.

## Do's and Don'ts

### Do:
- **Do** keep the stage the only blue surface and the sheet the only white surface on it.
- **Do** keep white text above 4.5:1: the lightest glow is capped, new glows must be measured on a screenshot.
- **Do** build every new answer or slide on `.slide` and `.rise` so the entrance and the direction come for free.
- **Do** keep names out of Tailwind's utility vocabulary (`.ring` is one: the gauge is `.gauge`).

### Don't:
- **Don't** add a dark mode, a theme switch or a second palette.
- **Don't** use red, yellow or violet; errors are white chips with an icon.
- **Don't** auto-advance slides or run a timer; the user turns the pages.
- **Don't** fade cards in on scroll on the reading page.
