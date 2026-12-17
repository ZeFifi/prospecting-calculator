# Compute the prospecting plan

As a freelancer whose mission ends soon, I want the calculator to tell me when to restart prospecting and how much to do so that my next mission starts right after the current one.

**Acceptance Criteria:**

1. `src/lib/plan.ts` exports a pure function `computePlan(input, today)` returning a `Plan`, with no access to the clock, the DOM or the network.
2. `latestOpen = endDate - (signWeeks + startWeeks) weeks`, `restartDate = latestOpen - marginWeeks weeks`, and `restartShown = maxDate(today, mondayOfWeek(restartDate))` so the displayed date is never in the past.
3. `signatureBy = endDate - startWeeks weeks`.
4. `proposalsNeeded = winOneIn`, `pAtLeastOne = 1 - (1 - 1 / winOneIn) ^ proposalsNeeded`, and `proposalsFor80` is the smallest count whose probability of at least one signature reaches 0.8.
5. `convToOpen = max(0, (proposalsNeeded - proposalsOpen) * convOneIn - convOpen)`, computed with integers only.
6. `windowWeeks = max(1, ceil(diffDays(maxDate(today, restartDate), latestOpen) / 7))` and `weeklyPace = ceil(convToOpen / windowWeeks)`.
7. `state` is `early` when today is before `restartDate`, `now` from `restartDate` to `latestOpen` included, `late` after `latestOpen` and before `endDate`, and `gap` from `endDate` on.
8. In `late`, `delayDays = diffDays(latestOpen, today)` and `gapDays = diffDays(endDate, today + (signWeeks + startWeeks) weeks)`.
9. In `gap`, `firstMissionBy = today + (signWeeks + startWeeks) weeks`.
10. When `dailyRate` is set, `costIfWait = dailyRate * 5 * (signWeeks + startWeeks)` in `early` and `now`, and `costGap = dailyRate * round(gapDays * 5 / 7)` in `late`.
11. Unit tests reproduce every row of the test table in Notes.

**Definition of Done:**

- [ ] Every row of the test table passes
- [ ] The `Plan` type is exported from `src/lib/types.ts`
- [ ] Merged into `main`

**Notes / Additional Info:**

Base input for the tests: today `2026-12-16`, end date `2027-03-31`, `signWeeks` 4, `startWeeks` 2, `marginWeeks` 2, `winOneIn` 3, `proposalsOpen` 1, `convOneIn` 2, `convOpen` 1, `dailyRate` 500.

| Case | Change from base | Expected |
|---|---|---|
| Nominal | none | `latestOpen` 2027-02-17, `restartDate` 2027-02-03, `restartShown` 2027-02-01, `state` early, `proposalsNeeded` 3, `pAtLeastOne` 19/27, `proposalsFor80` 4, `convToOpen` 3, `windowWeeks` 2, `weeklyPace` 2, `costIfWait` 15000 |
| Same week as restart | today 2027-02-02 | `state` early, `restartShown` 2027-02-02 |
| In window | today 2027-02-10 | `state` now, `windowWeeks` 1, `weeklyPace` 3 |
| Late | today 2027-03-01 | `state` late, `delayDays` 12, `gapDays` 12, `costGap` 4500 |
| Gap | today 2027-04-05 | `state` gap, `firstMissionBy` 2027-05-17 |
| Covered pipeline | `proposalsOpen` 3 | `convToOpen` 0 |
| Certain win | `winOneIn` 1 | `proposalsNeeded` 1, `pAtLeastOne` 1, `proposalsFor80` 1 |
| No margin | `marginWeeks` 0 | `restartDate` 2027-02-17, `windowWeeks` 1, `weeklyPace` 3 |
| Renewal | `endUnknown`, `renewalDate` 2027-02-28 | `latestOpen` 2027-01-17, `restartDate` 2027-01-03, `restartShown` 2026-12-28 |

The method follows the counting-back advice of the Matomen guide (https://matomen.com/guides/entre-deux-missions): start from the end date and subtract one's own usual signing time.

**Dependencies:**

Depends on 03 - Add date-only helpers and 04 - Validate calculator inputs.

**Affected Areas:**

- `src/lib/plan.ts`
- `src/lib/plan.test.ts`
- `src/lib/types.ts`
