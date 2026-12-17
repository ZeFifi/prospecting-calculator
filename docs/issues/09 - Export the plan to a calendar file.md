# Export the plan to a calendar file

As a freelancer, I want to add my restart date to my calendar so that I get reminded without creating an account.

**Acceptance Criteria:**

1. An "Ajouter à mon agenda" button appears in the `early` and `now` states only.
2. Clicking it downloads `prospection.ics`, generated in the browser with no network request.
3. In `early`, the file contains two events from 09:00 to 09:30 Europe/Paris time, titled "Recommencer à prospecter" on `restartShown` and "Dernier jour pour ouvrir de nouveaux échanges" on `latestOpen`.
4. In `now`, the file contains only the `latestOpen` event.
5. Each event description lists `proposalsNeeded`, `convToOpen` and `weeklyPace`, and ends with the shareable link from ticket 08.
6. The file follows RFC 5545: stable `UID` per event, `DTSTAMP`, escaped commas, semicolons and line breaks, and lines folded at 75 octets.
7. The file imports without error into Google Calendar, Apple Calendar and Outlook, with events at 09:00 Paris time.
8. `buildIcs(plan, input, url)` in `src/lib/ics.ts` is a pure function covered by unit tests.

**Definition of Done:**

- [ ] Import checked manually in the three calendar apps
- [ ] Merged into `main`

**Implementation suggestion:**

Either include a `VTIMEZONE` block for `Europe/Paris` with `TZID` on each date, or write UTC times computed from the Paris offset of each event date.

**Dependencies:**

Depends on 03 - Add date-only helpers, 05 - Compute the prospecting plan, 07 - Render the prospecting plan and 08 - Add a shareable link.

**Affected Areas:**

- `src/lib/ics.ts`
- `src/lib/ics.test.ts`
- `src/components/PlanResult.astro`
