# Validate calculator inputs

As a freelancer using the calculator, I want clear errors on wrong values so that I never get a plan computed from impossible inputs.

**Acceptance Criteria:**

1. `src/lib/validate.ts` exports `validateInput(raw, today)` returning either `{ ok: true, input }` with typed values or `{ ok: false, errors }` keyed by field name.
2. Fields, defaults and bounds match the table in Notes.
3. `missionEnd` is required unless `endUnknown` is true, in which case `renewalDate` is required instead and becomes the end date used by the plan.
4. The end date must be a valid date no earlier than today minus 365 days.
5. Numeric fields accept integers only, and decimals, negatives or values outside their bounds produce an error.
6. `dailyRate` is optional, and an empty value yields `undefined` with no error.
7. Any other empty field falls back to its default value.
8. Error messages are in French and state the allowed range, for example "Entre 1 et 26 semaines".
9. `winOneIn = 0` and `signWeeks = 30` each return an error and no input.

**Definition of Done:**

- [ ] Unit tests cover each bound, the `endUnknown` switch and the empty `dailyRate`
- [ ] The `Input` type is exported from `src/lib/types.ts`
- [ ] Merged into `main`

**Notes / Additional Info:**

| Field | Default | Bounds | French label |
|---|---|---|---|
| `missionEnd` | none (required) | valid date, today minus 365 days or later | "Ta mission se termine le" |
| `endUnknown` | `false` | boolean | "Mission reconductible, pas de date de fin" |
| `renewalDate` | none (required when `endUnknown`) | same as `missionEnd` | "Date du prochain point de renouvellement" |
| `signWeeks` | 4 | 1 to 26 | "Entre un premier échange et une signature, il te faut d'habitude … semaines" |
| `startWeeks` | 1 | 0 to 12 | "Entre la signature et le premier jour facturé : … semaines" |
| `marginWeeks` | 2 | 0 to 8 | "Marge de sécurité" |
| `winOneIn` | 3 | 1 to 20 | "Tu signes environ 1 proposition sur …" |
| `proposalsOpen` | 0 | 0 to 50 | "Propositions déjà envoyées, en attente de réponse" |
| `convOneIn` | 2 | 1 to 20 | "Il faut environ … échanges pour obtenir 1 proposition" |
| `convOpen` | 0 | 0 to 200 | "Échanges en cours, sans proposition pour l'instant" |
| `dailyRate` | empty | 0 to 5000 | "Ton TJM" |

Rates are entered as "1 in N" integers on purpose, to avoid float rounding such as `ceil(1 / 0.33) = 4`. The defaults of `convOneIn` and `marginWeeks` are unsourced assumptions to revisit later.

**Dependencies:**

Depends on 03 - Add date-only helpers.

**Affected Areas:**

- `src/lib/validate.ts`
- `src/lib/validate.test.ts`
- `src/lib/types.ts`
