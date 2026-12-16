# Add a shareable link

As a freelancer, I want to copy a link that reopens my plan so that I can bookmark it or send it to someone.

**Acceptance Criteria:**

1. `src/lib/share.ts` exports `encodeInput(input)` and `decodeInput(search)`, and `decodeInput(encodeInput(x))` returns the same values for every field.
2. Only values that differ from their defaults are written to the query string.
3. The "Copier le lien" button copies the current URL with the encoded query string through the Clipboard API, then shows "Lien copié" for 2 seconds.
4. Opening a URL that carries valid values pre-fills the form and shows the plan right away.
5. Unknown keys are ignored, and invalid values fall back to their defaults without breaking the page.
6. The URL is built in the browser only, with no network request.
7. After each valid computation, the address bar updates with `history.replaceState`, so a refresh keeps the plan.

**Definition of Done:**

- [ ] Round-trip unit tests for `encodeInput` and `decodeInput`, including unknown keys and invalid values
- [ ] Merged into `main`

**Implementation suggestion:**

Use short stable keys: `e` for `missionEnd`, `u` for `endUnknown`, `r` for `renewalDate`, `s` for `signWeeks`, `d` for `startWeeks`, `m` for `marginWeeks`, `w` for `winOneIn`, `p` for `proposalsOpen`, `c` for `convOneIn`, `o` for `convOpen` and `t` for `dailyRate`. Run decoded values through `validateInput` rather than trusting them.

**Dependencies:**

Depends on 04 - Validate calculator inputs, 06 - Build the calculator form and 07 - Render the prospecting plan.

**Affected Areas:**

- `src/lib/share.ts`
- `src/lib/share.test.ts`
- `src/components/PlanResult.astro`
- `src/components/CalculatorForm.astro`
