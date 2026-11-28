# Phase 4 — Le produit

Le code source est dans [`../../mvp`](../../mvp) : React + Tailwind (PWA) · Node.js + Express · PostgreSQL. Lancement en une commande : `docker compose up`, puis http://localhost:5173. Documentation technique et API : [`mvp/README.md`](../../mvp/README.md).

> **Statut honnête.** Cette version couvre les parcours des 3 démarches de référence et sert de base au pilote. Elle **n'est pas encore prête pour un déploiement réel** : il manque notamment l'envoi effectif des SMS, le canal USSD, l'audit de sécurité et l'hébergement (voir « Ce qui reste à faire »).

## Architecture

```mermaid
flowchart LR
  subgraph Clients
    PWA["Application web et mobile (PWA)<br/>usager · agent · chef de service<br/>hors connexion, grande police, contraste"]
    TEL["Téléphone basique<br/>SMS · USSD (prévu)"]
  end
  subgraph API["API Node.js + Express"]
    AUTH["Connexion par code SMS<br/>limitation, consentement"]
    WF["Moteur de suivi<br/>états, délais par étape, suspension"]
    ESC["Escalade automatique<br/>toutes les heures"]
    NOTIF["Adaptateur d'alertes<br/>SMS · WhatsApp"]
    ADM["Paramétrage des démarches"]
  end
  DB[("PostgreSQL<br/>démarches, étapes, demandes,<br/>journal d'audit immuable")]
  PWA --> API
  TEL --> NOTIF
  API --> DB
```

## Fonctions livrées dans cette phase (en plus du socle existant)

| Fonction | Où | Testée |
|---|---|---|
| Demande pour le compte d'un tiers (représentant légal des orphelins, aidant) | `POST /api/demandes` (`beneficiaire`), écrans 18, 21 | ✔ test 9 |
| Canal d'alerte au choix (SMS ou WhatsApp), utilisé par toutes les notifications | `PATCH /api/moi`, écran 27 | ✔ test 9 |
| Centre des alertes de l'usager | `GET /api/notifications`, écran 26 | ✔ test 9 |
| Escalade automatique des retards (une alerte par étape, journalisée, usager prévenu) | `verifierRetards`, toutes les heures + `POST /api/admin/verifier-retards` | ✔ test 11 |
| Paramétrage d'une démarche sans développement (étapes, services, délais, pièces) | `POST /api/admin/procedures` | ✔ test 10 |
| Limitation des demandes de code SMS (abus, coût) | 3 par numéro / 10 min | ✔ test 8 |
| Consentement explicite à la connexion, horodaté | écran 08, profil | — |
| Catalogue, fiche démarche, nouvelle demande en 3 étapes, confirmation avec QR et partage WhatsApp | écrans 15 à 20 | parcours navigateur |
| Suivi d'un dossier pour un proche (sans compte), scan du QR | écrans 05, 06, 25 | parcours navigateur |
| Accessibilité : grande police, contraste élevé, cibles de 48 px, structure prête pour les langues locales | écrans 27, 28, 03 | audit axe-core |
| États : chargement, vide, erreur réseau (message clair), hors connexion | écrans 11 à 14 | parcours navigateur |
| Identité visuelle branchée sur le code (tokens de la charte) | `src/theme/tokens.json` | — |

## Qualité

| Contrôle | Résultat |
|---|---|
| Tests de l'API (PostgreSQL réel) | **11 / 11** réussis (`cd mvp/backend && npm test`) |
| Parcours complet dans un navigateur (38 écrans, usager, agent, guichet, chef de service) | réussi, **aucune erreur JavaScript** |
| Accessibilité automatique (axe-core, règles WCAG 2.1 A et AA) sur 12 écrans | **0 violation** après correction de 2 défauts (contraste des boutons orange, attribut ARIA) |
| Poids de l'application (premier chargement, compressé) | **≈ 81 Ko de JavaScript + 5 Ko de CSS**, sous l'objectif de 200 Ko |
| Contrastes de la charte | tous ≥ 4,5:1 pour le texte (voir `produit/02-identite/contrastes.json`) |

## Sécurité et conformité (état actuel)
- Codes SMS hachés, valables 5 minutes, 5 essais maximum, demandes limitées ; jetons de session signés.
- Droits par service : un agent ne voit et ne traite que les dossiers de son service.
- Journal d'audit **immuable** (déclencheur PostgreSQL) ; suivi public **anonymisé** (initiales, sans bénéficiaire).
- Données minimales ; consentement horodaté ; aucune pièce sensible stockée dans cette version.
- Note pour la déclaration ARTCI : traitements = suivi des demandes et notifications ; données = téléphone, nom, dossiers, bénéficiaire ; destinataires = administrations qui traitent la demande ; durée de conservation à fixer avec elles.

## Guides
- [Guide de l'agent](./GUIDE-AGENT.md) : traiter un dossier en 4 gestes.
- [Guide de l'administrateur](./GUIDE-ADMINISTRATEUR.md) : paramétrer une démarche.

## Ce qui est fait
Toutes les fonctions listées ci-dessus, testées ; 38 écrans ; accessibilité vérifiée ; documentation de l'API et guides.

## Ce qui reste à faire (avant le pilote)
1. Brancher un agrégateur SMS et WhatsApp Business réels (`src/notify.js`) ; désactiver le mode démo (`DEMO_MODE=false`).
2. Canal USSD avec un opérateur ou un agrégateur.
3. Envoi de photos des pièces (stockage chiffré, durée de conservation).
4. Traductions dioula et baoulé ; messages vocaux.
5. Audit de sécurité externe, sauvegardes automatiques, supervision, test de charge.
6. Hébergement (de préférence local) et nom de domaine.
7. Rôle « chef de service » distinct de l'administrateur, avec escalade nominative.

## Points à valider par l'équipe
Les administrations pilotes ; les intitulés officiels et délais de chaque étape ; l'hébergeur ; la durée de conservation des données.
