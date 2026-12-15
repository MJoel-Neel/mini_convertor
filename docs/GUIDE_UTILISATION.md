# Guide d'utilisation

## 1. Récupérer le projet

Téléchargez l'archive ZIP, puis extrayez-la dans le dossier de votre choix. Ouvrez un terminal dans le dossier `mini_convertor-main`.

## 2. Installer et démarrer

Vérifiez que Node.js 22.12 ou supérieur et npm 10 ou supérieur sont installés, puis exécutez :

```bash
npm install
npm run dev
```

Ouvrez l'adresse locale affichée par Vite, habituellement `http://localhost:5173`.

## 3. Configuration

Aucun fichier `.env` n'est requis. L'application n'utilise ni API distante, ni base de données, ni service externe. Les préférences et données personnelles de l'outil sont stockées dans le navigateur.

## 4. Effectuer une conversion

1. Choisissez une catégorie dans la liste.
2. Saisissez une valeur dans le champ de gauche ou de droite.
3. Choisissez l'unité de départ et l'unité cible. Le champ de recherche au-dessus de chaque liste filtre les unités disponibles.
4. Le résultat est calculé automatiquement. Le bouton « Convertir » permet également de déclencher le calcul.
5. Utilisez le bouton avec les deux flèches pour inverser les unités et les valeurs.

Les valeurs négatives sont acceptées lorsque la catégorie le permet. Pour les températures, les valeurs sous le zéro absolu sont refusées.

## 5. Fonctions complémentaires

- **Copier** : utilisez l'icône de copie à côté d'une valeur.
- **Favoris** : l'étoile ajoute ou retire la paire catégorie/unités courante. Sélectionnez un favori pour la réutiliser.
- **Historique** : affiche les conversions enregistrées après l'utilisation du bouton « Convertir ». L'historique peut être effacé.
- **Précision** : choisissez le nombre maximal de décimales affichées.
- **Formule** : affiche une explication ou les facteurs utilisés.
- **Partager** : copie une URL qui restaure la catégorie, les unités et, si elle existe, la valeur initiale.
- **Thème** : utilisez l'icône en haut à droite pour basculer entre le thème clair et sombre.
- **Raccourci** : `Ctrl + Entrée` déclenche une conversion.

## 6. Données locales

L'historique, les favoris, le thème et la précision sont conservés dans le stockage local du navigateur. Ils ne sont pas synchronisés entre appareils. Effacer les données du site dans le navigateur peut les supprimer.

## 7. Commandes de développement

```bash
npm run dev      # serveur local
npm test         # tests du moteur de conversion
npm run lint     # analyse ESLint
npm run build    # compilation de production
npm run preview  # aperçu de la compilation
```

## 8. Problèmes fréquents

- **Le serveur ne démarre pas** : vérifiez la version de Node.js (`node --version`) et réinstallez les dépendances avec `npm install`.
- **Une unité n'apparaît pas** : effacez le texte du filtre d'unités.
- **Le presse-papiers ne fonctionne pas** : autorisez l'accès au presse-papiers et utilisez un contexte sécurisé (HTTPS ou localhost).
- **Une conversion de température est refusée** : vérifiez qu'elle ne se situe pas sous le zéro absolu.
- **Une route directe affiche une erreur sur l'hébergement** : configurez le serveur pour rediriger les routes de l'application vers `index.html`.
