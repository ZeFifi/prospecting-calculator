# Deploy the site to GitHub Pages with GitHub Actions

As the maintainer, I want every push to `main` checked and deployed automatically so that the public site always matches the main branch.

**Acceptance Criteria:**

1. `.github/workflows/deploy.yml` runs on every pull request and on every push to `main`, with the steps install, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
2. Any failing step fails the workflow and no deployment happens.
3. On push to `main` only, the workflow uploads `dist/` with `actions/upload-pages-artifact` and publishes it with `actions/deploy-pages`.
4. Pull request runs never deploy.
5. The site is reachable at `https://zefifi.github.io/prospecting-calculator/`, and its CSS and JS load without any 404.
6. The pnpm store is cached between runs.

**Definition of Done:**

- [ ] First deployment from `main` succeeded
- [ ] The live URL is listed in `README.md`
- [ ] Merged into `main`

**Notes / Additional Info:**

The Pages source of the repository is already set to "GitHub Actions" since the repository creation.

**Dependencies:**

Depends on 01 - Set up the Astro stack.

**Affected Areas:**

- `.github/workflows/deploy.yml`
- `README.md`
