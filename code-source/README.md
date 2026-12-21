# Code source du site

Mon site portfolio, fait en React avec Vite. Il présente mon profil, mon expérience, mes projets et mon parcours, pour les entreprises comme pour les écoles. Il a un mode clair et un mode sombre.

## Modifier le contenu

Tout le texte est dans `src/data.js` : profil, recherche, expériences, projets, compétences, parcours, engagements. Les images sont dans `public/img/`.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée (http://localhost:5173). Sous Windows, si PowerShell bloque `npm`, utiliser `npm.cmd`.

## Publier une mise à jour

```bash
npm run publier
```

La commande construit le site et place le résultat à la racine du dépôt (`index.html`, `assets/`, `img/`). Il reste à faire un commit et un push : GitHub Pages met le site à jour en une minute environ.
