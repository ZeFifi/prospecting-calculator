# Add a configurable call to action toward the paid app

As the maintainer, I want to switch on a call to action without changing code so that I can link the paid app once its brand exists.

**Acceptance Criteria:**

1. The call to action reads `PUBLIC_CTA_URL` and `PUBLIC_CTA_LABEL` at build time.
2. When `PUBLIC_CTA_URL` is empty or unset, no call to action markup is rendered.
3. When it is set, a link labelled with `PUBLIC_CTA_LABEL` appears below the result, opens in the same tab and carries `utm_source=prospecting-calculator`.
4. `.env.example` documents both variables, and the deploy workflow passes them from GitHub repository variables.

**Definition of Done:**

- [ ] Build checked with and without `PUBLIC_CTA_URL`
- [ ] Merged into `main`

**Notes / Additional Info:**

The brand and URL of the paid app are not decided yet, so the default build ships without a call to action.

**Dependencies:**

Depends on 02 - Deploy the site to GitHub Pages with GitHub Actions and 07 - Render the prospecting plan.

**Affected Areas:**

- `src/components/PlanResult.astro`
- `.env.example`
- `.github/workflows/deploy.yml`
