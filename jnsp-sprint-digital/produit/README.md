# SUIVO — Nom, identité, écrans, produit et vidéo

Exécution du prompt [`00d-PROMPT-PRODUIT-COMPLET.md`](../00d-PROMPT-PRODUIT-COMPLET.md).

| Phase | Dossier | Livrables principaux |
|---|---|---|
| 1. Nom | [`01-nom/`](./01-nom) | 8 propositions, grille de notation, 2 finalistes (**SUIVO** recommandé, Akwaba Suivi en alternative), plan de vérification |
| 2. Identité visuelle | [`02-identite/`](./02-identite) | [Charte graphique (PDF, 11 p.)](./02-identite/SUIVO-charte-graphique.pdf), logo « le chemin » et déclinaisons, icônes, design tokens branchés sur l'application, contrastes vérifiés |
| 3. Écrans mobiles | [`03-ecrans/`](./03-ecrans) | [38 écrans en planches (PDF)](./03-ecrans/SUIVO-ecrans-mobiles.pdf) : usager, agent, chef de service, USSD, SMS, reçu ; états chargement / vide / erreur / hors connexion |
| 4. Produit | [`04-produit/`](./04-produit) + code dans [`../mvp`](../mvp) | Nouvelles fonctions (représentant légal, alertes SMS/WhatsApp, escalade automatique, paramétrage des démarches, consentement, limitation des codes), 11 tests réussis, 0 violation d'accessibilité, guides agent et administrateur |
| 5. Vidéo | [`05-video/`](./05-video) | [Vidéo 2 min 23 (16:9)](./05-video/SUIVO-video-longue-16x9.mp4), [vidéo 45 s (9:16)](./05-video/SUIVO-video-courte-9x16.mp4), script de voix off, storyboard, sous-titres |

## Critères du jury → où ils sont démontrés

| Critère | Démonstration |
|---|---|
| Le problème à résoudre | Vidéo (plans 1–3) · écrans 01–02 · personas |
| La solution et son fonctionnement | Écrans 04–24 · vidéo (plans 4–10) · guide agent |
| L'impact sur le citoyen et le service public | Écrans 25 (proche), 30–35 (agent, chef de service) · vidéo (plans 11–12) |
| Le caractère innovant | Numéro unique même pour un dépôt papier (écrans 33, 38) · délais par étape suspendus pendant une action requise · escalade automatique · vidéo (plan 13) |
| La faisabilité technique et opérationnelle | Code dans `mvp/`, 11 tests, audit d'accessibilité, guides · statut honnête : pas encore déployé |
| L'expérience utilisateur et l'inclusion | Charte (contrastes), écrans 03, 11–14, 27–28, 36–38 · consentement · langues locales et USSD annoncés « prévus » |
| Le potentiel de déploiement et de pérennisation | Paramétrage des démarches sans développement (guide administrateur) · tokens et logo réutilisables · lancement en une commande |

## Checklist « Prêt pour le jury »
- [x] Nom recommandé et identité cohérente sur tous les supports
- [x] Écrans couvrant les 3 démarches de référence et tous les acteurs
- [x] Aucun chiffre non fondé ; ce qui n'existe pas est annoncé « prévu »
- [x] Vidéos sous-titrées, statut d'avancement honnête
- [ ] Enregistrer la voix off et ajouter la musique
- [ ] Vérifier la disponibilité du nom (domaine .ci, réseaux sociaux, OAPI)
- [ ] Remplacer les intitulés génériques de services par les intitulés officiels
- [ ] Tester les écrans avec quelques usagers et agents

## Décisions à prendre par l'équipe
1. Le nom définitif (SUIVO ou Akwaba Suivi).
2. Les administrations pilotes et les intitulés officiels de leurs services.
3. La voix de la vidéo et sa diffusion.
4. L'hébergeur et la durée de conservation des données.
