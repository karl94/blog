# Guide de l'administrateur — paramétrer une démarche

Une démarche SUIVO, c'est : un **code**, un **nom**, une **description**, la **liste des pièces**, et des **étapes ordonnées**, chacune confiée à un **service** avec un **délai en jours ouvrés**. Aucun développement n'est nécessaire.

## 1. Préparer la fiche avec l'administration
| Question à poser | Exemple (création de titre foncier) |
|---|---|
| Quelles sont les étapes, dans l'ordre ? | Réception et contrôle · Contrôle technique et cadastral · Immatriculation et établissement du titre |
| Quel service est responsable de chaque étape ? | Guichet unique du foncier · Service du cadastre · Conservation foncière |
| Quel délai l'administration s'engage-t-elle à tenir, par étape ? | À fixer avec chaque chef de service |
| Quelles pièces l'usager doit-il fournir ? | Document d'attribution, plan du géomètre, pièce d'identité, justificatif de paiement |

> Les délais affichés à l'usager sont des **engagements de l'administration**. Ils sont ensuite comparés aux délais réels dans le tableau de bord, pour être ajustés.

## 2. Vérifier les services existants
```bash
curl http://localhost:4000/api/services
```
Chaque service a un `id`. S'il manque un service, l'ajouter en base (`INSERT INTO services (nom, organisme) VALUES (…)`) — une interface d'administration des services est prévue.

## 3. Créer la démarche
Connecté avec un compte administrateur (jeton dans `$JETON`) :
```bash
curl -X POST http://localhost:4000/api/admin/procedures \
  -H "Authorization: Bearer $JETON" -H "Content-Type: application/json" \
  -d '{
    "code": "LEGALISATION",
    "nom": "Légalisation de document",
    "description": "Certification de la conformité d'\''une copie à l'\''original.",
    "pieces": ["Document original", "Copie à légaliser", "Pièce d'\''identité"],
    "etapes": [
      { "nom": "Vérification de la conformité", "service_id": 1, "sla_jours": 1 },
      { "nom": "Signature", "service_id": 2, "sla_jours": 1 }
    ]
  }'
```
Réponses possibles : `201` (créée) · `400` (champ manquant, service inconnu, délai invalide) · `403` (compte non administrateur) · `409` (code déjà utilisé).

La démarche apparaît aussitôt dans le catalogue des usagers et dans le formulaire du guichet.

## 4. Créer les comptes agents
Un agent est un utilisateur avec le rôle `agent`, rattaché à **un** service :
```sql
INSERT INTO utilisateurs (telephone, nom, role, service_id) VALUES ('07XXXXXXXX', 'Prénom Nom (service)', 'agent', 9);
```
Il se connecte ensuite avec son numéro et un code SMS. (Une interface de gestion des agents est prévue.)

## 5. Suivre et ajuster
- Le tableau de bord compare, pour chaque étape, le délai réel (médiane) au délai prévu.
- L'escalade automatique alerte, une fois par étape, quand un délai est dépassé.
- Ajuster un délai : pour l'instant directement en base (table `etapes`) ; l'étape en cours de chaque dossier garde l'échéance déjà calculée, les étapes suivantes prennent le nouveau délai. Une gestion des versions de démarches est prévue.
