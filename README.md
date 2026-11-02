# Portfolio Mehdi Trari

Portfolio personnel de Mehdi Trari, développeur full-stack orienté back-end PHP/Symfony, diplômé du Master Cyber de l’Université Catholique de Lille, en recherche d’emploi et ouvert aux missions freelance.

Le site présente le profil, les compétences, cinq projets et les coordonnées. Il est disponible en français sur `/` et en anglais sur `/en`, via un bouton de langue dans l’en-tête, y compris sur mobile.

## Stack

- Next.js 16
- React 19
- TypeScript
- Motion
- Radix UI Icons
- Docker

## Lancer le projet en local

```bash
npm ci
npm run dev
```

Le site est ensuite disponible sur `http://localhost:3000`.

## Scripts utiles

```bash
npm run dev
npm run build
npm run start
npm run typecheck
```

## Docker

```bash
docker compose up --build
```

## Structure

- `AGENTS.md` : consignes pour Codex et les agents de code
- `app/profile.ts` : identité, âge et coordonnées
- `app/content.ts` : textes et données des deux langues, compétences et projets
- `app/portfolio.tsx` : interface interactive partagée
- `app/project-preview.tsx` : miniatures et agrandissement des captures des projets
- `app/(fr)/` : page française `/` et layout `lang="fr"`
- `app/(en)/` : page anglaise `/en` et layout `lang="en"`
- `app/site-layout.tsx` : document HTML partagé et métadonnées localisées
- `app/site-config.ts` : URL canonique et descriptions SEO
- `app/globals.css` : styles globaux et responsive
- `public/` : assets publics
- `public/images/projects/` : captures WebP des cinq projets

## Mettre à jour régulièrement le portfolio

1. Modifier `app/profile.ts` pour le numéro, l’email, les liens ou l’âge. L’âge est déclaré (25 ans au 1er novembre 2026) : aucune date de naissance n’a été supposée.
2. Modifier les textes dans `app/content.ts`, dans les versions `fr` **et** `en`. La structure anglaise est vérifiée par TypeScript. Les stacks et liens de projets communs sont réutilisés.
3. Si le statut professionnel évolue, mettre aussi à jour `app/site-config.ts` et `portfolio-instruction-sur-moi.md`. Pour les projets, synchroniser `portfolio-instruction-sur-mes-projets.md`.
4. Exécuter `npm run typecheck`, puis `npm run build`, successivement.
5. Vérifier `/` et `/en` sur mobile et desktop : bouton FR/EN, thème, carrousel, contact email et lien téléphonique.

Les consignes de présentation sont dans `style-instruction.md`. Les Markdown documentent les faits ; le site affiche les données TypeScript.

Exemple de demande à Codex : « Lis AGENTS.md, ajoute ce projet avec ces informations, mets à jour les deux langues et vérifie le build. »

## Production existante

Le déploiement utilise un VPS, Docker et Nginx ; voir `MISE_EN_PRODUCTION.md`. Un push sur `main` déclenche `.github/workflows/deploy.yml` sur le runner du VPS. Une modification locale ne publie pas le site.
