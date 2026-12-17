# Redesign the calculator as a full-screen question flow

As a freelancer, I want each question to fill my screen on a calm background so that I answer one thing at a time without scrolling or distraction.

**Acceptance Criteria:**

1. Every question slide (mission end date, the eight number questions, the result headline) fits the viewport without any scroll: the stage plus the site header measure exactly `100svh`, at 1440×900, 768×1024, 390×844 and 320×568.
2. The stage spans the full width of the viewport, with no rounded corners and no page margin around it; its content stays on the `max-w-6xl` container lines.
3. The stage background is one fixed navy with still decoration (a soft light and planner ruling lines), no hue change from one slide to the next, no violet or magenta anywhere, and no moving shape other than the light easing with the progress.
4. The slide transition and the segmented progress bar keep their current behaviour, including the reduced-motion fallback.
5. Question, answer, gaps and button heights scale with the viewport height so that an error message or a hint never pushes the footer buttons out of the stage.
6. The section "Pourquoi le creux revient après chaque mission" and the FAQ (with its `FAQPage` JSON-LD) are no longer rendered on the page, but their code stays in the repository so they can be placed again once the form is complete.
7. `kit check` passes, and the existing keyboard, error and `aria-describedby` behaviour of the form is unchanged.

**Definition of Done:**

- [ ] Checked in a browser at the four sizes of criterion 1, in light and dark scheme
- [ ] Merged into `main`

**Notes / Additional Info:**

The design is reworked with the `design-taste-frontend` skill (Leonxlnx/taste-skill, installed in `.agents/skills/`): one palette, no violet, a ruled ground and a halo drawn in CSS, equal left and right edges, one section per screen. Only its principles and ground recipes apply here; its page-building pipeline (hero dealer, starter page, finish gate) targets marketing sites and is not used.

The remaining reading content (intro paragraph, "La formule, en clair", "Comment utiliser la liste « À réveiller »") stays below the stage for now. How the set-aside sections come back is decided once the form is complete. The `FAQPage` JSON-LD leaves with the visible FAQ because the markup must match visible content.

**Dependencies:**

Depends on 06 - Build the calculator form, 07 - Render the prospecting plan and 10 - Write the SEO page content.

**Affected Areas:**

- `src/components/CalculatorForm.astro`
- `src/components/NumberField.astro`
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`
- `DESIGN.md`
