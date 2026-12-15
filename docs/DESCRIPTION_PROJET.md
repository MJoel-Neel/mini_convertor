# Description du projet

## Contexte et objectif

Mini Convertor est un convertisseur d'unités compact destiné aux personnes qui souhaitent obtenir rapidement une équivalence entre unités de mesure, sans compte utilisateur ni interface encombrée.

## Problème traité

Les conversions courantes nécessitent souvent de rechercher une formule ou d'utiliser plusieurs outils. Mini Convertor regroupe quatorze catégories dans une interface unique et met à jour le résultat lorsque l'utilisateur modifie une valeur ou une unité.

## Public cible

L'application s'adresse au grand public, aux étudiants, aux enseignants et aux professionnels ayant besoin de conversions ponctuelles.

## Fonctionnalités

- Conversion bidirectionnelle dans 14 catégories.
- Recherche et sélection des unités.
- Validation des entrées, y compris les nombres négatifs et les limites physiques des températures.
- Permutation des unités, copie et partage par URL.
- Historique récent et favoris stockés localement.
- Réglage de la précision, formule indicative, thème clair/sombre et raccourci clavier.

## Caractéristiques techniques

Le projet est une application monopage (SPA) développée avec React 19, TypeScript, Vite et Tailwind CSS 4. Les calculs sont réalisés côté client. Aucune API, base de données, authentification ou variable d'environnement n'est requise.

## Évolutions possibles

- Ajouter des catégories et unités après validation de leurs facteurs de conversion.
- Ajouter des tests de composants et des tests de parcours dans un navigateur.
- Ajouter une page d'aide détaillée et des traductions supplémentaires.
- Configurer les URL canoniques et un sitemap lorsque le domaine public sera choisi.
