# Phase 3 — Tous les écrans mobiles

Les écrans ont été **réalisés directement dans l'application** (React + Tailwind, avec les tokens de la charte), puis capturés automatiquement au format de référence **360 × 800** (Android). Une maquette est donc aussi un écran qui fonctionne : pas d'écart entre le design et le produit.

- **Planches PDF** (pour le jury et l'équipe) : [`SUIVO-ecrans-mobiles.pdf`](./SUIVO-ecrans-mobiles.pdf), 38 écrans sur 13 pages.
- **Images** : dossier [`png/`](./png) (densité ×2).
- **Prototype cliquable** : l'application elle-même (`mvp/`, lancement en une commande). Parcours conseillés : Awa (`0700000001`, capital décès), un visiteur qui suit un dossier de titre foncier avec son numéro, l'agent de liquidation (`0700000021`).
- **Régénérer** : base initialisée, API et interface lancées, puis `node capturer.js` et `node planches.js`.

## Correspondance avec les écrans demandés par le prompt

| Écran demandé | Capture(s) |
|---|---|
| 1. Lancement et introduction | 01, 02 |
| 2. Choix de la langue | 03 |
| 3. Suivre sans compte (numéro ou QR) | 04, 05, 06 |
| 4. Résultat du suivi public | 05 |
| 5. Connexion par code SMS | 07, 08 |
| 6. Mes dossiers (liste, filtres, vide) | 09, 10, 11 |
| 7. Catalogue et fiche démarche | 15, 16 |
| 8. Nouvelle demande en 3 étapes | 17, 18, 19 |
| 9. Confirmation de dépôt (numéro, QR, WhatsApp) | 20 |
| 10. Détail d'un dossier | 21 |
| 11. Action requise | 22 |
| 12. Relance | 23 |
| 13. Dossier finalisé | 24 (rendez-vous : prévu) |
| 14. Suivi pour un proche / représentant légal | 18, 21, 25 |
| 15. Notifications et préférences | 26, 27 |
| 16. Profil, accessibilité, confidentialité | 27, 28 |
| 17. Aide | 29 |
| 18–19. Connexion et file agent | 30 |
| 20. Scan du QR (agent) | 31 |
| 21. Détail et actions agent | 32 |
| 22. Dépôt au guichet et reçu | 33 |
| 23. Remise et clôture | 34 |
| 24. Tableau de bord chef de service | 35 |
| 25. USSD | 36 (maquette, prévu) |
| 26. Modèles de SMS | 37 |
| 27. Reçu papier | 38 |
| États : chargement, vide, erreur, hors connexion | 12, 11, 13, 14 |
| Version grande police | 28 |

## Principes appliqués à tous les écrans
- Zones tactiles d'au moins 48 px ; barre d'onglets de 56 px pour l'usager.
- Textes en 16 px minimum ; option « grande police » (+25 %) et « contraste élevé » dans le profil.
- Couleurs d'état toujours accompagnées d'un libellé ; contraste AA vérifié (voir la charte).
- Ce qui n'est pas encore développé est affiché avec la mention **« Prévu »** (langues locales, photo des pièces, rendez-vous, USSD).
- Données fictives uniquement.

## Liste complète

| # | Écran | Aperçu |
|---|---|---|
| 01 | Introduction (1/3) | <img src="png/01-bienvenue-1.png" width="120"> |
| 02 | Introduction (3/3) : même sans smartphone | <img src="png/02-bienvenue-3.png" width="120"> |
| 03 | Choix de la langue | <img src="png/03-langue.png" width="120"> |
| 04 | Accueil | <img src="png/04-accueil.png" width="120"> |
| 05 | Suivi sans compte (nom masqué) | <img src="png/05-suivi-public.png" width="120"> |
| 06 | Scanner le QR du reçu | <img src="png/06-scanner.png" width="120"> |
| 07 | Connexion : saisie du code reçu par SMS | <img src="png/07-connexion.png" width="120"> |
| 08 | Connexion : numéro et consentement | <img src="png/08-connexion-numero.png" width="120"> |
| 09 | Mes dossiers | <img src="png/09-mes-dossiers.png" width="120"> |
| 10 | Mes dossiers : filtre « Action requise » | <img src="png/10-mes-dossiers-filtre.png" width="120"> |
| 11 | État : aucun dossier | <img src="png/11-etat-vide.png" width="120"> |
| 12 | État : chargement | <img src="png/12-etat-chargement.png" width="120"> |
| 13 | État : erreur réseau | <img src="png/13-etat-erreur.png" width="120"> |
| 14 | État : hors connexion | <img src="png/14-etat-hors-ligne.png" width="120"> |
| 15 | Catalogue des démarches | <img src="png/15-demarches.png" width="120"> |
| 16 | Fiche d'une démarche | <img src="png/16-fiche-demarche.png" width="120"> |
| 17 | Nouvelle demande 1/3 : démarche | <img src="png/17-nouvelle-1-demarche.png" width="120"> |
| 18 | Nouvelle demande 2/3 : pièces et bénéficiaire | <img src="png/18-nouvelle-2-pieces.png" width="120"> |
| 19 | Nouvelle demande 3/3 : vérification | <img src="png/19-nouvelle-3-confirmation.png" width="120"> |
| 20 | Confirmation : numéro, QR, partage WhatsApp | <img src="png/20-depot-confirmation.png" width="120"> |
| 21 | Détail d'un dossier (pour le compte des orphelins) | <img src="png/21-detail-dossier.png" width="120"> |
| 22 | Action requise : pièce manquante | <img src="png/22-action-requise.png" width="120"> |
| 23 | Relance d'un dossier en retard | <img src="png/23-relance.png" width="120"> |
| 24 | Dossier finalisé : préparer son passage | <img src="png/24-finalise.png" width="120"> |
| 25 | Dossiers suivis pour un proche | <img src="png/25-suivis-proche.png" width="120"> |
| 26 | Centre des alertes | <img src="png/26-notifications.png" width="120"> |
| 27 | Profil, alertes, accessibilité, données | <img src="png/27-profil.png" width="120"> |
| 28 | Option grande police | <img src="png/28-grande-police.png" width="120"> |
| 29 | Aide et guichets | <img src="png/29-aide.png" width="120"> |
| 30 | Agent : file de travail triée par urgence | <img src="png/30-agent-file.png" width="120"> |
| 31 | Agent : scan du QR d'un dossier papier | <img src="png/31-agent-scanner.png" width="120"> |
| 32 | Agent : valider, demander une pièce, rejeter | <img src="png/32-agent-actions.png" width="120"> |
| 33 | Guichet : dépôt et reçu QR | <img src="png/33-agent-guichet-recu.png" width="120"> |
| 34 | Agent : remise et clôture du dossier | <img src="png/34-agent-remise.png" width="120"> |
| 35 | Chef de service : tableau de bord | <img src="png/35-pilotage.png" width="120"> |
| 36 | USSD (prévu) | <img src="png/36-ussd.png" width="120"> |
| 37 | Modèles de SMS | <img src="png/37-sms.png" width="120"> |
| 38 | Reçu de dépôt (ticket 58 mm) | <img src="png/38-recu-ticket.png" width="120"> |

## Ce qui est fait
38 écrans (usager, agent, chef de service, canaux sans smartphone), états de chargement, vide, erreur et hors connexion, version grande police, planches PDF.

## Ce qui reste à faire
Traductions en dioula et baoulé ; envoi de photos des pièces ; prise de rendez-vous ; parcours USSD réel (avec un opérateur) ; tests d'utilisabilité avec 8 usagers et 4 agents.

## Points à valider par l'équipe
Le nom définitif ; les intitulés officiels des services ; le numéro d'assistance affiché dans l'aide.
