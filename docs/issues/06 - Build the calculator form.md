# Build the calculator form

As a freelancer, I want a short form with sensible defaults so that I get my restart date in under a minute.

**Acceptance Criteria:**

1. `src/components/CalculatorForm.astro` renders the simple mode fields `missionEnd`, `signWeeks`, `winOneIn` and `proposalsOpen` with the French labels from ticket 04.
2. `startWeeks`, `marginWeeks`, `convOneIn`, `convOpen` and `dailyRate` sit in a collapsed `<details>` block titled "Réglages avancés", prefilled with their defaults (`dailyRate` empty).
3. Checking "Mission reconductible, pas de date de fin" hides `missionEnd` and shows `renewalDate`, and unchecking restores the previous state.
4. Every field has a visible `<label>`, numeric fields use `inputmode="numeric"`, and date fields use `<input type="date">`.
5. Submitting runs `validateInput`, each error appears next to its field and is linked with `aria-describedby`, and focus moves to the first invalid field.
6. After a first valid submit, any later valid change recomputes the plan without a new submit.
7. Each valid computation dispatches a `plan:computed` `CustomEvent` on `document` with `{ input, plan }` in `detail`.
8. The form works with the keyboard only and at 320 px wide without horizontal scrolling.
9. The client code ships as plain TypeScript in an Astro `<script>`, with no UI framework.

**Definition of Done:**

- [ ] Checked manually on desktop Chrome, Firefox, Safari and on iOS Safari
- [ ] Merged into `main`

**Implementation suggestion:**

The `plan:computed` event lets the result, the shareable link, the calendar export and the analytics listen without importing each other.

**Dependencies:**

Depends on 01 - Set up the Astro stack, 04 - Validate calculator inputs and 05 - Compute the prospecting plan.

**Affected Areas:**

- `src/components/CalculatorForm.astro`
- `src/pages/index.astro`
