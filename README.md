# Mini Convertor

Mini Convertor est une application web gratuite qui permet de convertir rapidement des valeurs entre unités de mesure. Elle fonctionne entièrement dans le navigateur et ne nécessite ni compte ni serveur applicatif.

## Fonctionnalités

- 14 catégories : longueur, surface, angle, consommation, débit et taille de données, fréquence, masse, pression, temps, température, vitesse, volume et énergie.
- Conversion instantanée dans les deux sens et permutation des unités.
- Recherche des unités, précision d'affichage réglable et copie des valeurs.
- Historique récent et favoris conservés localement dans le navigateur.
- Partage d'une conversion par URL et affichage de la méthode de calcul.
- Thème clair/sombre et raccourci `Ctrl + Entrée`.

## Technologies

- React 19 et TypeScript
- Vite 8
- Tailwind CSS 4
- React Router
- Radix UI et Sonner
- Lucide React

## Prérequis

- Node.js 22.12 ou supérieur
- npm 10 ou supérieur

## Installation

```bash
# 1. Extraire l'archive et ouvrir le dossier du projet
cd mini_convertor-main

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur (généralement `http://localhost:5173`).

## Commandes disponibles

| Commande | Utilité |
|---|---|
| `npm run dev` | Démarre le serveur de développement. |
| `npm run build` | Vérifie les types TypeScript et génère la version de production dans `dist/`. |
| `npm run preview` | Sert localement la version compilée. |
| `npm run lint` | Exécute ESLint. |
| `npm test` | Exécute les tests unitaires du moteur de conversion avec le testeur natif de Node.js. |

## Configuration

Aucune variable d'environnement ni aucun service externe n'est nécessaire. L'historique, les favoris, le thème et la précision sont enregistrés dans le stockage local du navigateur. Les données restent sur l'appareil utilisé.

## Compilation et déploiement

```bash
npm run build
npm run preview
```

Publiez le contenu du dossier `dist/` sur un hébergement statique compatible avec les applications monopages (SPA). Configurez le serveur pour renvoyer `index.html` sur les routes inconnues afin que la page 404 de l'application et le routage client fonctionnent correctement.

Le domaine public n'étant pas défini dans ce dépôt, aucune URL canonique ni entrée de sitemap n'est préconfigurée. Ajoutez-les lorsque le domaine de production sera connu.

## Documentation complémentaire

Consultez le dossier [`docs/`](docs/) pour le guide d'utilisation, la description, l'architecture et la configuration.
