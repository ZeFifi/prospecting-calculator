# Set up the Astro stack

As the developer of the calculator, I want a configured Astro project so that every following ticket starts from the same tooling.

**Acceptance Criteria:**

1. `pnpm install` followed by `pnpm dev` serves a placeholder home page with `<html lang="fr">`.
2. `pnpm build` outputs a fully static site in `dist/` (Astro `output: 'static'`, no server adapter).
3. `astro.config.mjs` sets `site` to `https://zefifi.github.io` and `base` to `/prospecting-calculator`, and the built page loads its assets under that base.
4. TypeScript runs in strict mode and `pnpm typecheck` (`astro check`) exits with code 0.
5. `pnpm lint` runs `biome check .` with no errors, and `pnpm format` applies Biome fixes.
6. `pnpm test` runs Vitest and passes with one sample test in `src/lib/`.
7. The `packageManager` field in `package.json` pins pnpm, and `.nvmrc` pins the current Node LTS.
8. `.gitignore` excludes `node_modules/`, `dist/`, `.astro/` and `.env*` except `.env.example`.

**Definition of Done:**

- [ ] Every script above runs green locally
- [ ] The "Développement" section of `README.md` lists the scripts
- [ ] Merged into `main`

**Implementation suggestion:**

Scaffold with `pnpm create astro@latest` (minimal template, strict TypeScript). Keep pure logic in `src/lib/`, UI in `src/components/` and the calculator page in `src/pages/index.astro`. Restrict Vitest to `src/lib/**/*.test.ts`.

**Affected Areas:**

- `package.json`
- `astro.config.mjs`
- `tsconfig.json`
- `biome.json`
- `vitest.config.ts`
- `.gitignore`
- `.nvmrc`
