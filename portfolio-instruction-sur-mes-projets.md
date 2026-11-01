# Projets du portfolio

Référence éditoriale issue du contexte déjà présent dans le dépôt, revue le **1er novembre 2026**. Les liens ci-dessous sont documentés ; leur présence ne garantit pas la disponibilité actuelle des sites. Les cartes et leurs traductions sont centralisées dans `app/content.ts`.

Conserver les **cinq projets** et leurs liens. Distinguer fonctionnalités réalisées et possibilités d’évolution. Ne pas inventer de clients, métriques, fonctionnalités ou liens.

## Roaming Lille — plateforme de location saisonnière

Site professionnel mis en production pour une activité de location de logements meublés à Lille et dans sa métropole.

- Fonctionnalités documentées : catalogue, recherche par destination/dates/voyageurs, pages de logements, avis Airbnb, français/anglais, formulaire de contact par email, réservation directe, responsive.
- Stack documentée : PHP 8.4, Symfony 8, Doctrine ORM, PostgreSQL 16, Twig, Bootstrap 5.3, Stimulus, Hotwire Turbo, Webpack Encore, Flatpickr, Symfony Security/Mailer, Docker Compose, PHPUnit.
- Carte existante : PHP 8, Symfony 8, PostgreSQL, Twig, Bootstrap, Docker, GitHub Actions.
- Site : https://roaminglille.com/
- Aucun dépôt public renseigné : ne pas fabriquer de lien GitHub.

## DevSpot — matching recruteurs / développeurs

Application Symfony de mise en relation entre recruteurs et développeurs. Présente dans le code existant ; absente de l’ancien Markdown.

- Fonctionnalités documentées : profils, offres, messagerie temps réel Mercure, matching IA en langage naturel français via CamemBERT.
- Stack : Symfony 7, PHP 8.3, PostgreSQL, Mercure, Tailwind CSS, Python ML, CamemBERT, CI/CD.
- Site : https://devspot.software/
- Dépôt : https://github.com/MehdiTrari/DevSpot

## Pizzeria O’Trari — site vitrine

Site Symfony présentant une pizzeria et son catalogue de pizzas, avec une structure MVC évolutive. Le contexte d’origine le décrit comme fictif ou pédagogique ; ne pas le présenter comme une commande client confirmée.

- Fonctionnalités documentées : présentation, catalogue, interface responsive, séparation des contrôleurs/templates/assets et configuration par environnement.
- Contact, commandes et administration sont des **pistes d’évolution**, pas des fonctionnalités à déclarer comme livrées.
- Stack documentée : PHP 8.x, Symfony 6.x, Doctrine ORM, Twig, JavaScript, Stimulus, CSS, npm, Docker Compose, Composer. La carte existante mentionne aussi GitHub Actions.
- Site : https://otraripizza.me/
- Dépôt : https://github.com/MehdiTrari/PizzeriaSite

## Nexus Dashboard — League of Legends

Application web distribuée réalisée en projet semestriel de M2 Cyber avec .NET Aspire.

- Fonctionnalités documentées : wiki public et détails des champions, compte joueur via l’API Riot Games, rang/historique/statistiques, astuces communautaires, administration et synchronisation des données, authentification et rôles Keycloak.
- Architecture : Frontend / Backend / Persistence / ServiceDefaults.
- Stack : .NET 9, Aspire, Minimal API, Entity Framework Core, Blazor, SQL Server, Keycloak/OIDC, xUnit, Docker, GitHub Actions, Riot Games API.
- Tests documentés : unitaires et intégration, endpoints, logique métier et règles de sécurité.
- Dépôt : https://github.com/MehdiTrari/LoLProject
- Vidéo : https://www.youtube.com/watch?v=0ujCTgUZrZI

## CSO SoloQ Leaderboard Bot — Discord / League of Legends

Bot qui suit le classement Solo/Duo des membres d’un serveur Discord.

- Fonctionnalités documentées : leaderboard par rang/LP actualisé toutes les dix minutes, association compte Discord/Riot, suivi des changements de pseudo par PUUID, liens OP.GG, emojis de rang, panel lier/délier/rafraîchir, commandes slash, logs administrateur.
- Stack : Node.js, JavaScript, Discord.js, Riot Games API, OP.GG, stockage JSON local, dotenv, scripts npm ; boutons et modals pour les interactions.
- Dépôt : https://github.com/MehdiTrari/BotDiscordCSO

## Ajouter ou modifier un projet

Renseigner un titre, le contexte réel (client, personnel ou académique), une courte description, la stack et seulement les liens connus. Modifier les cartes dans les deux langues de `app/content.ts` et ce document. Les noms de produits et les URL restent identiques dans les deux langues.

## Captures d’écran

Les captures fournies par Mehdi le 1er novembre 2026 sont stockées en WebP dans `public/images/projects/`. Les noms correspondent aux projets, indépendamment de l’ordre des pièces jointes :

| Projet | Capture complète | Miniature |
| --- | --- | --- |
| CSO SoloQ Leaderboard Bot | `cso-bot.webp` | `cso-bot-preview.webp` |
| Roaming Lille (accueil) | `roaming-lille.webp` | même fichier |
| Roaming Lille (logements) | `roaming-lille-logements.webp` | même fichier |
| Roaming Lille (avis voyageurs) | `roaming-lille-avis.webp` | même fichier |
| DevSpot (matching) | `devspot.webp` | même fichier |
| DevSpot (dashboard recruteur) | `devspot-dashboard.webp` | même fichier |
| Pizzeria O’Trari | `otrari-pizza.webp` | même fichier |
| Nexus Dashboard | `nexus-dashboard.webp` | même fichier |

Les captures complètes conservent leur cadrage, sont limitées à 1600 px de large sans agrandissement et compressées en WebP. La miniature du bot montre les boutons et le début du classement plutôt que le grand espace vide de Discord ; l’agrandissement montre la capture complète.

Chaque projet déclare un tableau `images` dans `app/content.ts`. Chaque entrée contient `src`, `preview`, les dimensions, la couleur de fond et un texte alternatif traduit. L’image d’accueil reste en première position ; les nouvelles captures sont ajoutées à la suite, dans l’ordre fourni par Mehdi.

`app/project-preview.tsx` gère l’agrandissement accessible, les flèches et le compteur lorsque le projet contient plusieurs images. Le glissement horizontal et les touches gauche/droite changent la capture dans la carte et dans le dialogue, sans déplacer le carrousel des projets. Les galeries bouclent de la dernière à la première image. Le dialogue conserve la sélection, se ferme avec Échap et restitue le focus. Remplacer les fichiers par de vraies captures lors des prochaines mises à jour, sans inventer d’interface.
