# Publish the privacy notice and legal mentions

As a freelancer, I want to know what happens to my figures so that I can trust the tool with them.

**Acceptance Criteria:**

1. A `/confidentialite` page states that the computation runs in the browser, that no input is sent or stored, and that GoatCounter counts anonymous visits and events without cookies.
2. A `/mentions-legales` page identifies the publisher and the host (GitHub Pages, operated by GitHub, Inc.).
3. Both pages are linked from the footer of every page.
4. A one-line notice under the form reads "Calcul fait dans ton navigateur, aucune donnée envoyée."

**Definition of Done:**

- [ ] Publisher details filled in and validated by the owner
- [ ] Merged into `main`

**Notes / Additional Info:**

The publisher identity required for the legal mentions (name, status, contact) has to be provided by the owner before launch.

**Dependencies:**

Depends on 10 - Write the SEO page content and 12 - Track anonymous usage with GoatCounter.

**Affected Areas:**

- `src/pages/confidentialite.astro`
- `src/pages/mentions-legales.astro`
- `src/layouts/`
- `src/components/CalculatorForm.astro`
