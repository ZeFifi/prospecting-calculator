---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/BaseLayout.astro"]
---

## Scope

Home page of the calculator (form, plan result, SEO content, FAQ) plus the shared layout used by the legal pages. Mode: Operate (the content sections below the tool read as Read).

## Audience and job

French freelancer mid-mission, once per mission: enter the end date and own delays, leave with the restart date and a weekly pace, export to calendar or share.

## Constraints

shadcn/ui (Base UI) rendered at build time, no client React; JS under 20 KB gzip; copy unchanged; light/dark themes following the system with a remembered toggle; FAQ as an exclusive accordion on native details.

## Direction contract

- THESIS: The plan is a page of a paper weekly planner (semainier): the weeks left are ISO-numbered lines in the margin, and the week to restart is marked with highlighter. It refuses the SaaS calculator card with one giant number.
- OWN-WORLD: White ruled paper and planner ink; agenda blue rules and primary (#2F5DA8 family), navy cover band for the shell, highlighter yellow (#FFE45C) only for the restart week and the active prospecting weeks, deadline red (#D02F2F family) for the signature deadline and errors. Archivo variable (condensed width for week numbers and margins, normal for text), tabular figures, 1px blue rules instead of shadows. Dark: the same planner under a desk lamp, navy-ink ground, paper-white text, highlighter stays pigment.
- STORY: The visitor fills in their numbers, reads one sentence answering when, sees the weeks laid out as planner lines up to the mission end with the pace per week in the right margin, then adds the plan to their calendar or copies the link.
- FIRST VIEWPORT: Navy cover band with the site name and the theme switch; h1 and lead on the paper; on wide screens the form in a left column and the result in a right column (empty state before submit), on narrow screens stacked; the primary action "Calculer mon plan" in planner blue at the end of the form.
- FORM: Semainier (weekly planner), position 1 of the grounded list, chosen as the alternate pick; seed:b5eac6da5151c923.
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Signature move

The key-dates timeline drawn as planner week lines: ISO week number in a condensed left margin (S51), one fixed-height ruled line per week, key dates written on their week line, the prospecting weeks highlighted, weekly pace right-aligned in the margin; idle stretches folded into one line.
