# Submit the sitemap to search engines

As the maintainer, I want search engines to know the sitemap so that every page of the calculator gets crawled.

**Acceptance Criteria:**

1. `https://zefifi.github.io/prospecting-calculator/sitemap-index.xml` is submitted in Google Search Console and Bing Webmaster Tools, and both report it as read without errors.
2. The three pages (`/`, `/confidentialite/`, `/mentions-legales/`) appear as discovered in Search Console.

**Definition of Done:**

- [ ] Sitemap status "Success" in Google Search Console
- [ ] Sitemap processed in Bing Webmaster Tools

**Notes / Additional Info:**

Found during the launch audit (ticket 14). Crawlers only read `robots.txt` at the root of a host, here `https://zefifi.github.io/robots.txt`, which belongs to the `zefifi.github.io` user site and not to this repository. The `Sitemap:` line of `public/robots.txt` (ticket 10) is therefore never read while the site lives under `/prospecting-calculator/`. It becomes effective as is if the tool moves to its own domain. Search Console needs a URL-prefix property for `https://zefifi.github.io/prospecting-calculator/`, verified with an HTML file in `public/` or a `<meta name="google-site-verification">` tag.

**Dependencies:**

Depends on 02 - Deploy the site to GitHub Pages with GitHub Actions and 10 - Write the SEO page content.

**Affected Areas:**

- `public/` (verification file), or `src/layouts/BaseLayout.astro` (verification meta tag)
