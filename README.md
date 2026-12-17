# prospecting-calculator

Calculateur gratuit qui répond à une seule question : **quand un freelance doit-il recommencer à prospecter pour enchaîner sa prochaine mission sans creux ?**

## Le problème

Pendant une mission, la prospection s'arrête. Quand la mission se termine, il faut plusieurs semaines pour en signer une nouvelle, et le creux arrive. En France, l'intercontrat dure en moyenne 41 jours ([Hire-Balt](https://www.hire-balt.com/fr/blog/bench-time-is-not-a-sourcing-problem)), et il est conseillé de reprendre la prospection 6 à 8 semaines avant la fin de mission ([Fincy](https://fincy.io/fr/blog/comment-trouver-des-missions-en-freelance-finance-guide-complet)). La bonne date dépend pourtant du délai de signature de chacun.

## Le principe

Le calculateur part de la date de fin de mission et compte à rebours avec tes propres chiffres : délai habituel entre un premier échange et une signature, délai de démarrage, marge de sécurité, taux de signature de tes propositions.

Il donne :

- la date à laquelle recommencer à prospecter ;
- le nombre de propositions à avoir en cours, avec la probabilité réelle d'en signer au moins une ;
- le nombre d'échanges à ouvrir et le rythme par semaine ;
- le manque à gagner si tu attends la fin de mission (si tu indiques ton TJM) ;
- une liste de personnes à réveiller en priorité.

Le résultat peut être ajouté à ton agenda (fichier `.ics`) ou partagé par un lien.

## Confidentialité

Tout le calcul se fait dans le navigateur : aucune donnée saisie n'est envoyée ni stockée. La mesure d'audience (PostHog, sans posthog-js) compte des visites et des événements anonymes, sans cookie et sans aucune valeur saisie.

## Stack

- [Astro](https://astro.build/) en sortie statique, TypeScript strict
- Vitest pour les tests, Biome pour le lint et le formatage, pnpm
- Hébergement sur GitHub Pages, déployé par GitHub Actions
- PostHog (région EU) pour la mesure d'audience

## Site

https://zefifi.github.io/prospecting-calculator/, déployé par GitHub Actions à chaque push sur `main` (`.github/workflows/deploy.yml`). Chaque pull request lance les mêmes vérifications (lint, typecheck, tests, build) sans déployer.

## État et feuille de route

Le projet est en conception. Le développement suit les tickets du dossier [`issues/`](issues/), numérotés dans l'ordre de réalisation.

| N° | Ticket | Dépend de |
|---|---|---|
| 01 | Set up the Astro stack | |
| 02 | Deploy the site to GitHub Pages with GitHub Actions | 01 |
| 03 | Add date-only helpers | 01 |
| 04 | Validate calculator inputs | 03 |
| 05 | Compute the prospecting plan | 03, 04 |
| 06 | Build the calculator form | 01, 04, 05 |
| 07 | Render the prospecting plan | 03, 05, 06 |
| 08 | Add a shareable link | 04, 06, 07 |
| 09 | Export the plan to a calendar file | 03, 05, 07, 08 |
| 10 | Write the SEO page content | 01, 07 |
| 11 | Add a configurable call to action toward the paid app | 02, 07 |
| 12 | Track anonymous usage with GoatCounter | 02, 07, 08, 09, 11 |
| 13 | Publish the privacy notice and legal mentions | 10, 12 |
| 14 | Audit accessibility and performance before launch | 01 à 13 |
| 15 | Submit the sitemap to search engines | 02, 10 |

```mermaid
flowchart LR
  T01[01 Stack] --> T02[02 Déploiement]
  T01 --> T03[03 Dates]
  T03 --> T04[04 Validation]
  T03 --> T05[05 Calcul]
  T04 --> T05
  T05 --> T06[06 Formulaire]
  T04 --> T06
  T06 --> T07[07 Résultat]
  T07 --> T08[08 Lien partageable]
  T08 --> T09[09 Export agenda]
  T07 --> T10[10 Contenu SEO]
  T02 --> T11[11 Appel à l'action]
  T07 --> T11
  T09 --> T12[12 GoatCounter]
  T11 --> T12
  T10 --> T13[13 Confidentialité]
  T12 --> T13
  T13 --> T14[14 Audit]
  T02 --> T15[15 Sitemap]
  T10 --> T15
```

Les tickets 02 et 03 peuvent avancer en parallèle, de même que la rédaction du contenu du ticket 10.

## Développement

Prérequis : Node (version dans `.nvmrc`) et pnpm (version épinglée par `packageManager` dans `package.json`, via Corepack ou `pnpm self-update`).

```sh
pnpm install
pnpm dev        # serveur local
pnpm build      # site statique dans dist/
pnpm preview    # sert dist/ en local
pnpm test       # tests unitaires (Vitest, src/lib/**/*.test.ts)
pnpm lint       # biome check .
pnpm format     # applique les corrections Biome
pnpm typecheck  # astro check
```
