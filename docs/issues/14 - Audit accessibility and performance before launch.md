# Audit accessibility and performance before launch

As the maintainer, I want the deployed page checked against real constraints so that the launch ships no barrier and no slow load.

**Acceptance Criteria:**

1. axe DevTools reports no violation on the page in each of the four plan states.
2. The full flow (fill in, submit, copy the link, download the `.ics` file) works with the keyboard only and with VoiceOver on macOS.
3. Lighthouse mobile scores at least 95 in Performance, Accessibility, Best Practices and SEO on the deployed URL.
4. The page has no horizontal scroll at 320 px wide and stays usable at 200 % zoom.
5. The JavaScript shipped by the site, GoatCounter excluded, stays under 20 KB gzipped.
6. Every issue found is fixed or filed as a new ticket.

**Definition of Done:**

- [ ] Audit results recorded in the pull request description
- [ ] Merged into `main`

**Notes / Additional Info:**

The thresholds above are proposals, to confirm before starting.

**Dependencies:**

Depends on tickets 01 to 13.

**Affected Areas:**

- All pages and components
