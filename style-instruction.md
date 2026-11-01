# Style instructions - Portfolio Mehdi

## Direction
- Portfolio simple, elegant, lisible et oriente recruteurs tech.
- Version francaise sur `/` et version anglaise complete sur `/en`, avec un bouton de langue visible sur desktop et mobile.
- Contenu professionnel confirme, sans placeholders. Textes dans `app/content.ts` et coordonnees dans `app/profile.ts`.
- L'interface doit rester sobre, mais avec assez de creativite pour ne pas ressembler a une page statique.

## Couleurs
- Utiliser une palette inspiree de Radix Colors Brown comme couleur principale.
- Garder un fond clair et chaud, avec des surfaces legerement contrastees.
- Eviter une page uniquement brune : utiliser des neutres froids/chauds et un accent discret pour le contraste.
- Les couleurs doivent garder un bon niveau de lisibilite sur mobile et desktop.

## Icones
- Utiliser `@radix-ui/react-icons` pour les icones d'actions, liens, projets et points forts.
- Les icones doivent aider a scanner la page, pas decorer inutilement.

## Animations
- Animations rapides et nettes : entre 120ms et 450ms selon l'effet.
- Apparitions rapides au chargement et au scroll.
- Micro-interactions visibles sur boutons, cartes projets, liens et elements de navigation.
- Eviter les animations lentes, lourdes ou distrayantes.

## Layout
- Page unique avec sections : hero, profil, competences, projets, experience/valeur, contact.
- Priorite aux informations utiles pour un recruteur : role, stack, projets, impact, disponibilite, contact.
- Design responsive avec une lecture confortable sur mobile.
- Conserver les themes clair et sombre et la palette existante lors des mises a jour de contenu.
- Rendre le statut de recherche d'emploi, le diplome obtenu et les coordonnees faciles a trouver.
- Sur mobile et tablette (jusqu'a 900px), utiliser une carte de profil compacte : identite et statut a cote d'un petit portrait, description et trois points forts dessous. Garder la hauteur naturelle, sans couper le contenu ni empiler trois grandes tuiles verticales.
- Sur grand ecran, limiter la largeur de la carte de profil et donner une hauteur adaptee au portrait avec un cadrage vers le haut pour conserver la tete entiere. Ne pas etirer la photo dans une bande panoramique.
- Dans le header, presenter le telephone et l'email avec le meme style, un lien d'action et un bouton de copie. Adapter les liens secondaires a l'espace disponible.
- Pour les projets, afficher les vraies captures dans des miniatures 16:9 en haut des cartes, sans deformer ni couper les interfaces. Proposer un agrandissement au clic et au clavier, avec fermeture par Echap. Garder des fichiers WebP legers et des textes alternatifs FR/EN.
- Lorsqu'un projet a plusieurs captures, afficher des fleches et un compteur sur la miniature et dans l'agrandissement. Permettre le glissement horizontal et les touches gauche/droite sans faire changer de projet ; garder le defilement vertical sur mobile.

## Accessibilite et langues
- Donner aux pages un attribut HTML `lang` correct des le rendu serveur.
- Traduire aussi les libelles accessibles, les textes alternatifs, le carrousel et les messages de copie d'email.
- Garder des focus clavier visibles, des cibles tactiles confortables et un contraste lisible dans les deux themes.
- Respecter `prefers-reduced-motion` et conserver la navigation clavier et tactile du carrousel.
- Utiliser FR / EN avec un libelle accessible explicite pour la langue cible.

## Ton
- Texte concis, professionnel, humain.
- Ne pas trop expliquer l'interface dans la page : le portfolio doit etre directement utilisable.
