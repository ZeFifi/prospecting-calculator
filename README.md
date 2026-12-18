# Prospecting Calculator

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
