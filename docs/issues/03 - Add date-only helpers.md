# Add date-only helpers

As the developer of the calculator, I want date helpers that ignore time of day and daylight saving changes so that every computed date is exact to the day.

**Acceptance Criteria:**

1. `src/lib/dates.ts` exposes an `IsoDate` type (a `YYYY-MM-DD` string) and the functions `parseIsoDate`, `addDays`, `addWeeks`, `diffDays`, `mondayOfWeek`, `compareDates`, `maxDate`, `todayInParis` and `formatDateFr`.
2. `parseIsoDate('2027-02-30')` and `parseIsoDate('abc')` return `null`, and `parseIsoDate('2027-02-28')` returns `'2027-02-28'`.
3. `addWeeks('2027-03-31', -6)` returns `'2027-02-17'`.
4. `mondayOfWeek` follows ISO weeks: `'2027-02-03'` returns `'2027-02-01'`, a Monday returns itself, and `'2027-01-03'` (a Sunday) returns `'2026-12-28'`.
5. `diffDays('2027-03-27', '2027-03-29')` returns `2` across the switch to summer time on 2027-03-28.
6. `todayInParis()` returns the Paris calendar date whatever the machine timezone, and accepts an injected `Date` for tests.
7. `formatDateFr('2027-02-01')` returns `'lundi 1er février 2027'` and `formatDateFr('2027-02-17')` returns `'mercredi 17 février 2027'`.

**Definition of Done:**

- [ ] Unit tests cover every criterion above
- [ ] The module never calls local-time `Date` methods such as `getDate` or `setDate`
- [ ] Merged into `main`

**Implementation suggestion:**

Do the arithmetic on `Date.UTC` timestamps and read values back with the `getUTC*` methods. Use `Intl.DateTimeFormat` with `timeZone: 'Europe/Paris'` for `todayInParis`, and the `fr-FR` locale for weekday and month names, adding the "1er" rule by hand.

**Dependencies:**

Depends on 01 - Set up the Astro stack.

**Affected Areas:**

- `src/lib/dates.ts`
- `src/lib/dates.test.ts`
