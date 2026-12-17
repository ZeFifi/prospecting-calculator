# Track anonymous usage with GoatCounter

As the maintainer, I want to count usage without cookies and without any input value so that I can measure the tool while keeping its privacy promise.

**Acceptance Criteria:**

1. The GoatCounter script loads only in production builds and only when `PUBLIC_GOATCOUNTER_CODE` is set.
2. Page views are counted with the path only, and the query string holding the inputs is never sent.
3. Events are sent for `calcul-lance` (first valid plan per page load), `lien-copie`, `ics-telecharge` and `cta-clic`.
4. No event name, path or parameter contains an input value.
5. The tracking creates no cookie and no local storage entry.
6. The four events appear in the GoatCounter dashboard after a production deployment.

**Definition of Done:**

- [ ] Network requests checked in the browser devtools for the absence of query strings and input values
- [ ] `PUBLIC_GOATCOUNTER_CODE` documented in `.env.example` and set as a repository variable
- [ ] Merged into `main`

**Notes / Additional Info:**

The spec also mentioned measuring the distribution of `signWeeks` and `winOneIn`. It is out of scope here because the page promises that no input leaves the browser; it would need an explicit consent.

**Implementation suggestion:**

Override the counted path with `window.goatcounter = { path: () => location.pathname }` before the script loads, and send events with `goatcounter.count({ path: 'calcul-lance', event: true })` from the `plan:computed` listener and the button handlers.

**Dependencies:**

Depends on 02 - Deploy the site to GitHub Pages with GitHub Actions, 07 - Render the prospecting plan, 08 - Add a shareable link, 09 - Export the plan to a calendar file and 11 - Add a configurable call to action toward the paid app.

**Affected Areas:**

- `src/layouts/`
- `src/components/PlanResult.astro`
- `.env.example`
- `.github/workflows/deploy.yml`
