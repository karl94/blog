# Phase 2 — Identité visuelle

- **Charte graphique** : [`SUIVO-charte-graphique.pdf`](./SUIVO-charte-graphique.pdf) (11 pages) : plateforme de marque, ton de voix, pistes de logo, logo et déclinaisons, couleurs, contrastes, typographie, illustrations, motif, applications.
- **Logos et icônes** : dossier [`logo/`](./logo) — SVG (sources) et PNG.
- **Design tokens** : [`tokens.json`](./tokens.json) (couleurs, typographie, espacements, rayons, couleurs d'état) et [`tailwind.preset.cjs`](./tailwind.preset.cjs). **L'application les utilise directement** (`mvp/frontend/src/theme/tokens.json`) : changer une couleur ici la change partout.
- **Contrastes vérifiés** : [`contrastes.json`](./contrastes.json).
- **Régénérer** : `node generer.js` (nécessite `sharp` et `playwright`).

## Le logo retenu : « le chemin »
Trois étapes reliées par un chemin qui monte ; les deux premières sont franchies (blanc), la dernière est l'objectif (orange). C'est le suivi de colis appliqué au dossier, lisible même à 16 px.

| Fichier | Usage |
|---|---|
| `suivo-symbole.svg` | Symbole couleur (icône, réseaux sociaux) |
| `suivo-logo-horizontal.svg` / `-negatif.svg` | En-têtes, documents, présentations |
| `suivo-logo-vertical.svg` | Affiches, couvertures |
| `suivo-symbole-monochrome.svg` / `-negatif.svg` | Impression une couleur, fonds foncés |
| `suivo-icone-masquable.svg`, `icone-192.png`, `icone-512.png`, `icone-masquable-512.png` | Icône de l'application installée (PWA) |
| `favicon-16.png`, `favicon-32.png` | Onglet du navigateur |
| `piste-a-repere.svg`, `piste-b-chemin.svg`, `piste-c-dossier.svg` | Les trois pistes explorées |

## Accessibilité
Toutes les associations de couleurs utilisées pour du texte respectent le niveau AA (≥ 4,5:1). La vérification a conduit à **foncer l'orange 700** (`#A3510D`) : l'ancienne valeur ne passait pas sur fond orange clair. L'orange 500 est réservé aux éléments décoratifs (2,45:1).

## Ce qui est fait
Plateforme de marque, ton de voix, 3 pistes de logo, logo retenu et ses déclinaisons, icônes d'application, palette, contrastes, typographie, style d'illustration, motif, charte PDF, tokens branchés sur l'application.

## Ce qui reste à faire
Vectoriser le logotype (texte en Inter) pour l'impression professionnelle ; dépôt de la marque à l'OAPI une fois le nom validé ; déclinaisons papeterie (affiches A3, kakémono, cartes).

## Points à valider par l'équipe
Le choix de la piste B ; la palette (vert et orange).
