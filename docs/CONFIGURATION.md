# Configuration

## Prérequis techniques

- Node.js 22.12 ou supérieur.
- npm 10 ou supérieur.
- Un navigateur récent compatible avec les API Web standard.

## Installation

```bash
npm install
```

## Variables d'environnement et services externes

Aucune variable d'environnement n'est nécessaire. Aucun service externe, API, backend ou base de données n'est utilisé.

## Configuration locale

```bash
npm run dev
```

Vite démarre le serveur de développement et indique l'URL locale dans le terminal.

## Configuration de production

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient les fichiers statiques à déployer. Configurez le serveur web pour réécrire les routes de l'application vers `index.html`.

## Tests et qualité

```bash
npm test
npm run lint
npm run build
```

Les tests unitaires utilisent le module `node:test` et le mécanisme de suppression des types TypeScript de Node.js. Ils nécessitent Node.js 22.12 ou supérieur.

## Migrations

Aucune migration n'est nécessaire : le projet ne possède pas de base de données.

## Sécurité et confidentialité

- Ne placez aucun secret dans le code client.
- Les préférences et données d'historique restent dans le stockage local du navigateur.
- Le presse-papiers nécessite l'autorisation du navigateur et, hors localhost, un contexte HTTPS.
- Le manifeste et les favicons ne contiennent aucune donnée privée.

## Favicon provisoire

Les fichiers `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` et `site.webmanifest` constituent une identité temporaire. Remplacez-les par les ressources graphiques définitives avant une publication de marque. Conservez les noms et mettez à jour les références de `index.html` et du manifeste si nécessaire.

## SEO et domaine

Les métadonnées génériques, Open Graph, Twitter Cards et les données structurées sont intégrées. Aucun domaine public n'ayant été communiqué, aucune URL canonique ni sitemap absolu n'a été inventé. Après choix du domaine, ajouter une URL canonique, `og:url` et un `sitemap.xml` cohérent.
