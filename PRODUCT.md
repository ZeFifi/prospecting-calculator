# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

French freelancers (developers, consultants) in the middle of a mission. They open the calculator about once per mission, when the end date comes into view, to know when to start prospecting again so the next mission follows without a gap.

## Product Purpose

A free calculator that answers one question: when should a freelancer restart prospecting to chain the next mission without an idle period? It gives the date to restart, the number of proposals to keep open with the real probability of signing at least one, the conversations to open and the weekly pace, the income lost by waiting (when a daily rate is given), and a list of people to wake up first. The plan can be added to a calendar (`.ics`) or shared by link. Success: the visitor leaves with a date and a weekly pace, and adds it to their calendar or shares it.

## Positioning

It counts backwards from the mission end date with the visitor's own figures (signing delay, start delay, safety margin, proposal win rate, conversations per proposal) instead of the generic "6 to 8 weeks before the end" advice, and states the real probability of signing at least one proposal.

## Operating Context

Used alone, during a working week, on desktop or mobile. Lives next to the visitor's calendar: the plan exports to an `.ics` file and the URL carries the inputs so it can be bookmarked or shared.

## Capabilities and Constraints

- Static site on GitHub Pages (Astro, static output), base path `/prospecting-calculator/`.
- All computation runs in the browser; no entered value is sent or stored. Audience is measured with PostHog (EU), through its capture endpoint and no SDK: cookieless, no person profile, with four anonymous events.
- Optional call to action toward a paid app, configured at build time (`PUBLIC_CTA_URL`, `PUBLIC_CTA_LABEL`); off by default.
- Launch thresholds (ticket 14): no axe violation in the four plan states, keyboard-only and VoiceOver flow, Lighthouse mobile ≥ 95 in all four categories, no horizontal scroll at 320 px, usable at 200 % zoom, shipped JavaScript under 20 KB gzipped.
- UI in Astro components styled with Tailwind CSS v4 (`src/styles/global.css`) and small scripts, rendered at build time. `lucide-react` icons are rendered to static SVG at build time: no React hydration (no `client:` directive), no React runtime shipped, no component library.
- One scheme, blue and white: no dark mode, no theme switch, nothing stored in the browser.
- The calculator is a wrap-up: one question per full-screen slide, then the plan told as slides.

## Brand Commitments

- French, informal second person (tutoiement), plain and concrete.
- No brand yet; the paid app's name is undecided.
- Page copy is fixed: design changes never rewrite the existing text.

## Evidence on Hand

- Cited sources only: Hire-Balt (41-day average bench time in France), Fincy (restart 6 to 8 weeks before the end), Matomen guide "Entre deux missions".
- No testimonials, user counts, or benchmarks exist; never invent them.

## Product Principles

- One question, one answer: the date and the pace come first.
- The visitor's own numbers beat generic advice.
- Privacy is a feature: nothing leaves the browser.
- Honest maths: show probabilities, not promises.
