# Write the SEO page content

As a freelancer searching how to avoid a gap between missions, I want a page that explains the method around the tool so that I trust the result and search engines can rank it.

**Acceptance Criteria:**

1. The page has a single `<h1>` reading "Quand recommencer à prospecter avant la fin de ta mission ?"
2. `<title>` and `<meta name="description">` are set, and the description is under 160 characters.
3. Below the tool, sections explain why gaps come back, the formula in plain words, and how to use the "À réveiller" list.
4. The page cites its context figures with links: an average gap of 41 days between missions in France (Hire-Balt) and the advice to start 6 to 8 weeks before the end (Fincy).
5. A FAQ of 3 to 4 questions is marked up with `FAQPage` JSON-LD and passes Google's Rich Results Test.
6. Canonical URL, Open Graph and Twitter card tags point to `https://zefifi.github.io/prospecting-calculator/`.
7. `@astrojs/sitemap` generates the sitemap, and `public/robots.txt` references it.
8. Heading levels are sequential with no skipped level.

**Definition of Done:**

- [ ] Copy reviewed and validated by the owner
- [ ] Rich Results Test passes on the deployed URL
- [ ] Merged into `main`

**Notes / Additional Info:**

Sources to link: https://www.hire-balt.com/fr/blog/bench-time-is-not-a-sourcing-problem and https://fincy.io/fr/blog/comment-trouver-des-missions-en-freelance-finance-guide-complet. The FAQ questions are still to be written. The tool lives at the root of the GitHub Pages base for now; the slug `/outils/quand-recommencer-a-prospecter` from the spec applies if it later moves to the brand domain.

**Dependencies:**

Depends on 01 - Set up the Astro stack and 07 - Render the prospecting plan. The copy can be drafted in parallel with tickets 03 to 09.

**Affected Areas:**

- `src/pages/index.astro`
- `src/layouts/`
- `astro.config.mjs`
- `public/robots.txt`
