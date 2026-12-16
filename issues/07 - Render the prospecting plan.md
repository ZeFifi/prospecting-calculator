# Render the prospecting plan

As a freelancer, I want the result in one sentence with a few key numbers so that I know what to do this week.

**Acceptance Criteria:**

1. `src/components/PlanResult.astro` listens to `plan:computed` and shows the headline matching the current `state`, as listed in Notes, inside an `aria-live="polite"` region.
2. Three key figures show `proposalsNeeded`, `convToOpen` and `weeklyPace`.
3. Under the proposals figure, the line "{p} % de chances d'en signer au moins une, vise {proposalsFor80} pour 80 %" shows `pAtLeastOne` rounded to the nearest percent, and its second half is hidden when `proposalsFor80` equals `proposalsNeeded`.
4. When `convToOpen` is 0, the message "Ton pipeline couvre la suite, garde ton créneau hebdo" replaces the pace figure.
5. When `dailyRate` is set, a cost line shows `costIfWait` or `costGap` formatted in euros with the `fr-FR` locale, followed by "Manque à gagner estimé, en jours ouvrés, hors congés."
6. In `early` and `now`, a timeline shows today, `restartShown`, `latestOpen`, `signatureBy` and the end date in chronological order, formatted with `formatDateFr`.
7. In `late` and `gap`, an urgency list replaces the timeline, in this order: contact the people who already know you, follow up the proposals of the last months, build a targeted list of companies from the SIRENE directory.
8. A static "À réveiller" checklist lists satisfied past clients, "pas maintenant" contacts to call back, unanswered proposals, a referral request to the current client, and a question about a second phase or maintenance.
9. Singular and plural forms are correct for 1 ("1 semaine", "1 jour", "1 échange").
10. Nothing from the result renders before the first valid computation.

**Definition of Done:**

- [ ] Each of the four states checked manually with the test inputs of ticket 05
- [ ] Merged into `main`

**Notes / Additional Info:**

| State | Headline |
|---|---|
| `early` | "Recommence à prospecter le {restartShown}. D'ici là, réveille une personne par semaine." |
| `now` | "C'est maintenant. Ouvre {weeklyPace} échanges par semaine jusqu'au {latestOpen}." |
| `late` | "Tu as {delayDays} jours de retard. Creux probable : environ {ceil(gapDays / 7)} semaines." |
| `gap` | "Le creux est déjà là. Première mission probable vers le {firstMissionBy}." |

The "À réveiller" list and the urgency order come from the Matomen guide (https://matomen.com/guides/entre-deux-missions).

**Dependencies:**

Depends on 03 - Add date-only helpers, 05 - Compute the prospecting plan and 06 - Build the calculator form.

**Affected Areas:**

- `src/components/PlanResult.astro`
- `src/pages/index.astro`
