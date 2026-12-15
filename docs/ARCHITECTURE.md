# Architecture

## Vue d'ensemble

Mini Convertor est une SPA React. L'interface et les calculs sont exécutés dans le navigateur ; aucun backend ni base de données ne sont présents.

## Organisation des dossiers

```text
.
├── public/                 # Favicon, manifeste et robots.txt
├── src/
│   ├── assets/              # Ressources importées par l'application
│   ├── components/          # Interface et composants UI
│   ├── context/             # État partagé du convertisseur
│   ├── hooks/               # Hook d'accès au contexte
│   ├── lib/                 # Calculs, formatage et utilitaires
│   ├── App.tsx              # Routes de l'application
│   ├── main.tsx             # Point d'entrée React
│   └── type.ts              # Types métier
├── tests/                   # Tests du moteur de conversion
└── docs/                    # Documentation
```

## Modules principaux

- `src/lib/convertionBase.ts` : catalogue des catégories et unités, facteurs de conversion, conversions spéciales de température et de consommation, validation et formatage des nombres.
- `src/context/unitConvertorContext.tsx` : catégorie active, unités sélectionnées, valeurs et direction de saisie ; déclenche le calcul lorsque les données changent.
- `src/hooks/unitConvertorHook.ts` : expose le contexte aux composants.
- `src/components/unitConvertorUserInput.tsx` : saisie, filtres d'unités, permutation, copie, favoris, historique, précision, partage et formule.
- `src/components/unitConvertorDimensionSelect.tsx` : sélection de la catégorie.
- `src/components/navbar.tsx` : navigation d'accueil et thème.
- `src/components/unitConvertorInteface.tsx` : composition générale de la page.

## Flux de données

1. L'utilisateur choisit une catégorie et deux unités.
2. Le contexte charge les unités de la catégorie depuis le catalogue statique.
3. Une saisie est analysée et validée avant d'être stockée dans l'état React.
4. Le moteur convertit la valeur via une unité de référence ou une formule dédiée.
5. Le résultat est renvoyé au contexte et affiché dans l'autre champ.
6. L'historique et les favoris sont conservés dans `localStorage` à la demande de l'utilisateur.

## Stockage

Aucune base de données n'est utilisée. Les clés locales principales sont :

- `mini-convertor-history` : historique récent (limité à 30 entrées).
- `mini-convertor-favorites` : paires catégorie/unités favorites.
- `mini-convertor-precision` : précision d'affichage.
- `mini-unit-convertor-theme` : thème sélectionné.

## Routage et déploiement

`react-router-dom` gère la route principale `/` et une page applicative 404. L'hébergement statique doit fournir `index.html` en fallback pour les routes SPA. Le domaine n'étant pas défini, les URL canoniques et le sitemap ne sont pas renseignés.
