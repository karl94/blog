# Phase 5 — Vidéos de présentation

| Fichier | Format | Durée | Usage |
|---|---|---|---|
| [`SUIVO-video-longue-16x9.mp4`](./SUIVO-video-longue-16x9.mp4) | 1920 × 1080, H.264 | 2 min 23 s | Jury, partenaires, projection |
| [`SUIVO-video-courte-9x16.mp4`](./SUIVO-video-courte-9x16.mp4) | 1080 × 1920, H.264 | 45 s | WhatsApp, réseaux sociaux |
| [`SCRIPT-VOIX-OFF.md`](./SCRIPT-VOIX-OFF.md) | — | — | Texte à enregistrer, réplique par réplique |
| [`STORYBOARD.md`](./STORYBOARD.md) | — | — | Plan par plan : aperçu, visuel, texte à l'écran, voix off, durée |
| [`SUIVO-video-longue-16x9.srt`](./SUIVO-video-longue-16x9.srt), [`SUIVO-video-courte-9x16.srt`](./SUIVO-video-courte-9x16.srt) | SubRip | — | Sous-titres séparés (accessibilité, plateformes) |

**Régénérer** : `node generer-video.js` (Playwright + ffmpeg). Les plans viennent des écrans réels (phase 3), des illustrations et du logo (phase 2).

## Structure de la version longue (alignée sur les critères du jury)
Accroche « Revenez la semaine prochaine » → le problème (4 vignettes) → Awa et le capital décès des orphelins → la solution (logo, promesse) → déposer → suivre → agir à distance → retard et relance → l'agent en un clic → un seul déplacement → Konan sans smartphone (titre foncier) → impact sur le service public → ce qui est nouveau → accessibilité → **où en sommes-nous (honnête)** → la proposition de pilote → signature.

## Choix éditoriaux
- **Aucun chiffre non fondé** ; aucun logo ni emblème officiel ; personnages illustrés (pas d'acteurs présentés comme de vrais agents publics).
- Les plans qui montrent l'application portent la mention **« Écrans de l'application en développement · données fictives »**.
- Le plan « Où en sommes-nous ? » dit clairement que SUIVO **n'est pas encore déployé**.
- Sous-titres **incrustés** (lisibles sur téléphone, sans le son) et fournis à part.

## Limites de cette version
- **Pas de voix off ni de musique** : aucun outil de synthèse vocale de qualité n'était disponible ; la piste audio est silencieuse. La vidéo est néanmoins compréhensible grâce aux sous-titres.
- Animation simple (léger zoom et fondus).

## Pour finaliser
1. Enregistrer la voix off à partir de `SCRIPT-VOIX-OFF.md` (une voix chaleureuse, environ 140 mots par minute).
2. Ajouter une musique libre de droits discrète (par exemple depuis une bibliothèque sous licence libre ; vérifier la licence).
3. Mixer avec la vidéo (ou remonter dans un logiciel de montage à partir des images du dossier `plans-…`).

## Ce qui est fait
Script, storyboard, sous-titres, deux vidéos montées aux formats 16:9 et 9:16.

## Ce qui reste à faire
Voix off, musique, éventuellement animations des écrans (défilement, clics) filmées dans l'application.

## Points à valider par l'équipe
Le ton du script ; la voix (homme ou femme, accent) ; la diffusion de la version courte avant ou après le concours.
