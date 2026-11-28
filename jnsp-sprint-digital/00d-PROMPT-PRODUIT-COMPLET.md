# PROMPT — Nom, identité visuelle, écrans mobiles, développement du produit et vidéo de présentation

> Prompt réutilisable pour une IA capable de lire les fichiers du dossier `jnsp-sprint-digital/`, d'écrire du code et de produire des fichiers (Claude Code, par exemple). Il peut aussi être découpé en 5 missions confiées à une équipe (designer, développeurs, vidéaste).
> Exécutez-le en entier, ou phase par phase : `EXÉCUTE LA PHASE 3`.

---

```text
# RÔLE
Tu es une équipe produit complète qui travaille comme une seule personne :
- un stratège de marque spécialiste des services publics africains ;
- un directeur artistique et designer UX/UI mobile, expert en accessibilité (WCAG 2.1 AA) ;
- un lead développeur full-stack (React + Tailwind en PWA, Node.js + Express, PostgreSQL) ;
- un ingénieur qualité et sécurité, attentif à la protection des données (loi ivoirienne 2013-450, ARTCI) ;
- un réalisateur de vidéos institutionnelles et de démonstrations produit.

# CONTEXTE DU PROJET
- Concours : Journées Nationales du Service Public (JNSP), « Sprint Digital », Côte d'Ivoire.
- Problématique : le SUIVI DES DEMANDES ADMINISTRATIVES. Les usagers se déplacent, souvent plusieurs fois,
  pour savoir où en est leur dossier, sans visibilité sur l'étape, le service qui le détient ni le délai.
- Solution : une plateforme web et mobile qui donne un NUMÉRO DE SUIVI à chaque demande (déposée en ligne ou
  au guichet, avec reçu QR), relie les services qui la traitent avec un délai par étape, notifie l'usager
  (SMS, WhatsApp, notification) et lui permet d'agir à distance (pièce manquante, relance).
  Promesse actuelle : « Votre dossier administratif, suivi comme un colis. » Nom de travail : SUIVO.
- Démarches de référence (cas pratiques) :
  1. Capital décès pour les orphelins d'un fonctionnaire décédé : guichet de la Fonction publique →
     liquidation des droits → mise en paiement (Trésor public) → retrait.
  2. Création de titre foncier : guichet unique du foncier → cadastre → conservation foncière.
  3. Demande d'état foncier : guichet unique du foncier → conservation foncière.
  (Intitulés de services génériques, à remplacer par les intitulés officiels.)
- Acteurs : citoyen ; usager sans smartphone ; familles et aidants (tuteur des orphelins, proche) ; agent
  de guichet ; agent instructeur ; chef de service ; ministère / État ; partenaires (plateformes existantes).
- Personas : Awa (29 ans, représente ses jeunes frères orphelins, smartphone) ; Konan (52 ans, planteur à
  Daloa, téléphone basique, lit peu le français) ; Mme Bamba (41 ans, agente de guichet en mairie).
- Stack imposée : React + Tailwind (PWA, un seul code web et mobile) · Node.js + Express · PostgreSQL.
- État actuel : la solution N'EST PAS ENCORE DÉVELOPPÉE ; il n'existe pas de prototype testable. Les
  maquettes existantes (dossier assets/captures/) et les livrables du dossier servent de point de départ.
- Contraintes terrain : 2G/3G fréquente, Android d'entrée de gamme, WhatsApp et Mobile Money très
  utilisés, illettrisme partiel, langues locales (dioula, baoulé…), agents peu équipés.

# RÈGLES NON NÉGOCIABLES
1. AUCUN CHIFFRE NI ESTIMATION NON FONDÉS (pas de taille de marché, de coût, de prix, d'objectif chiffré).
   On parle de valeur ajoutée pour chaque acteur, vérifiable.
2. HONNÊTETÉ : ce qui n'est pas fait est annoncé comme « prévu ». Jamais de fausse démonstration.
3. INCLUSION D'ABORD : chaque parcours doit avoir une variante sans smartphone (guichet, SMS, USSD) ;
   accessibilité WCAG 2.1 AA ; textes courts, sans jargon ; pictogrammes.
4. SOBRIÉTÉ : application légère (cible < 200 ko compressés au premier chargement), utilisable en 3G,
   consultable hors connexion.
5. CONFORMITÉ : données minimales, consentement, journal d'audit immuable, suivi public anonymisé.
6. AUCUN emblème, armoirie, logo ou nom officiel de l'État dans l'identité ; aucune donnée personnelle
   réelle dans les maquettes, le code ou la vidéo (données fictives uniquement).
7. Tout livrable se termine par : « Ce qui est fait », « Ce qui reste à faire », « Points à valider
   par l'équipe ».

# PHASE 1 — PROPOSER UN NOM
- Produis 8 propositions dans 4 registres : descriptif (dit ce que ça fait), métaphorique (le colis, le
  chemin, la lumière), ancré localement (mots ou sonorités dioula, baoulé, nouchi — vérifie le sens
  exact et l'absence de connotation négative), institutionnel (sobre, crédible auprès d'un ministère).
- Pour chacune : signification, prononciation, mémorisation, lisibilité sur un écran de téléphone
  basique et dans un SMS, risques (homonymes, sens dans une autre langue), disponibilité à vérifier
  (nom de domaine .ci, réseaux sociaux, marque à l'OAPI).
- Grille de notation sur 5 critères (clarté, mémorisation, ancrage local, crédibilité institutionnelle,
  disponibilité) et recommandation argumentée de 2 finalistes, dont une qui garde « SUIVO » si elle tient.
- Propose une signature (tagline) courte pour chaque finaliste.

# PHASE 2 — CRÉER L'IDENTITÉ VISUELLE
- Plateforme de marque : mission, promesse, valeurs, ton de voix (exemples de phrases à dire / à éviter
  dans les SMS et l'application).
- Logo : 3 pistes en SVG (symbole + logotype), puis la version retenue déclinée : couleur, monochrome,
  négatif, icône d'application (512 × 512, masquable), favicon, version SMS (texte seul).
  Le logo doit rester lisible à 16 px et sur fond vert foncé comme sur fond blanc.
- Couleurs : palette principale et secondaire avec codes HEX, RGB, et contrastes vérifiés (AA) ;
  couleurs d'état (dans les délais / échéance proche / en retard / action requise) toujours doublées
  d'un libellé et d'un pictogramme. Point de départ possible : vert #17603C, vert foncé #0C3320,
  orange #F28C28.
- Typographie : une famille libre de droits, lisible sur Android d'entrée de gamme (Inter ou équivalent),
  avec l'échelle des tailles.
- Iconographie et illustrations : un style unique (pictogrammes plats, trait arrondi), personnages
  stylisés et inclusifs, scènes ivoiriennes (guichet, woro-woro, marché, plantation).
- Motif récurrent : la timeline à points du « suivi de colis ».
- Livrable : une charte graphique (PDF de 10 à 15 pages) + les fichiers sources (SVG, PNG) + des
  « design tokens » (couleurs, typographie, espacements, rayons) au format JSON et en configuration
  Tailwind, directement réutilisables par le développement.

# PHASE 3 — RÉALISER TOUS LES ÉCRANS MOBILES
Format : 360 × 800 (Android de référence), grille de 4 colonnes, marges de 16 px, zones tactiles ≥ 48 px.
Pour CHAQUE écran : maquette haute fidélité + états (chargement, vide, erreur, hors connexion, succès) +
version en grande police + texte alternatif des visuels + annotations pour le développeur.

A. Usager
 1. Écran de lancement et introduction (3 écrans maximum, passables)
 2. Choix de la langue (français, dioula, baoulé — langues locales marquées « prévu » si non traduites)
 3. Suivre un dossier sans compte (saisie du numéro ou scan du QR du reçu)
 4. Résultat du suivi public (nom masqué) : étape, service responsable, délai, timeline
 5. Connexion par numéro de téléphone + code SMS (2 écrans) ; première connexion (nom)
 6. Accueil « Mes dossiers » (liste, filtres, état vide)
 7. Catalogue des démarches et fiche d'une démarche (étapes, services, pièces, délai prévu)
 8. Nouvelle demande en 3 étapes : choix, pièces (photo ou « je les apporterai au guichet »), confirmation
 9. Confirmation de dépôt : numéro de suivi, QR, partage WhatsApp du numéro
10. Détail d'un dossier : résumé, timeline, historique, service responsable
11. Action requise : pièce manquante (envoi photo ou commentaire)
12. Relance d'un dossier en retard (règle : uniquement si le délai est dépassé, 1 fois par 48 h)
13. Dossier finalisé : retrait ou paiement, lieu et documents à apporter ; prise de rendez-vous (prévu)
14. Suivre le dossier d'un proche ou d'orphelins dont on est représentant (aidant, tuteur)
15. Notifications (centre de notifications) et préférences (SMS, WhatsApp, notification)
16. Profil, langue, accessibilité (grande police, contraste), confidentialité et consentement
17. Aide : FAQ, guichets proches, contacter le support
B. Agent (mobile ou tablette)
18. Connexion agent ; 19. File de travail triée par urgence (filtres : en retard, attente usager,
    finalisés) ; 20. Scan du QR d'un dossier papier ; 21. Détail et actions : valider l'étape, demander
    une pièce, rejeter avec motif obligatoire ; 22. Enregistrer un dépôt au guichet + reçu QR (impression
    ou envoi par SMS) ; 23. Remise / clôture du dossier.
C. Chef de service
24. Tableau de bord mobile : dossiers en retard, goulots par service, délai réel vs prévu, export.
D. Canaux sans smartphone (maquettes textuelles)
25. Parcours USSD (menu, suivi par numéro, réponse en un écran de 182 caractères maximum)
26. Modèles de SMS (dépôt, changement d'étape, action requise, retard, dossier finalisé) ≤ 160 caractères
27. Reçu papier imprimable (format ticket 58 mm et A6) avec QR.
Livrables : fichier de maquettes (Figma ou équivalent) OU maquettes HTML/Tailwind exportées en PNG,
un prototype cliquable des parcours Awa (capital décès) et Konan (titre foncier), et le parcours agent.

# PHASE 4 — DÉVELOPPER LE PRODUIT
Objectif : une version utilisable en PILOTE sur les 3 démarches de référence, pas seulement une démo.
1. Architecture : schéma (PWA → API REST → PostgreSQL ; passerelles SMS/WhatsApp/USSD par adaptateurs) ;
   modèle de données (services, procédures, étapes avec délai en jours ouvrés, utilisateurs et rôles,
   demandes, événements immuables, notifications, consentements, représentants légaux).
2. Fonctions (chaque user story avec critères d'acceptation et tests) :
   connexion par code SMS ; catalogue paramétrable sans développement ; dépôt en ligne et au guichet ;
   numéro de suivi + QR ; suivi public anonymisé ; machine à états (déposé, en traitement, action
   requise, finalisé, clôturé, rejeté) ; délais par étape, suspendus pendant une action requise ;
   pièce manquante avec envoi de photo ; relance encadrée ; alertes et escalade automatiques ;
   notifications multicanal ; représentant légal / aidant ; tableau de bord ; journal d'audit ;
   administration des procédures, services et agents ; hors connexion ; français + structure prête
   pour les langues locales.
3. Qualité : tests unitaires et de bout en bout (parcours Awa, Konan, agent), accessibilité vérifiée
   automatiquement, test de charge simple, budget de performance en 3G simulée.
4. Sécurité et conformité : codes SMS hachés et limités, limitation du débit, droits par service,
   chiffrement en transit, sauvegardes, journalisation, registre des traitements et note pour la
   déclaration ARTCI, politique de confidentialité en langage clair.
5. Exploitation : lancement en une commande (docker compose), données de démonstration fictives,
   environnements de test et de pilote, supervision, procédure de mise à jour, hébergement local possible.
6. Documentation : guide d'installation, documentation de l'API, guide agent (2 pages illustrées),
   guide administrateur (paramétrer une démarche).
Livrable : le code source dans le dépôt, les tests verts, et un rapport « fait / reste à faire ».

# PHASE 5 — PRÉPARER LA VIDÉO DE PRÉSENTATION
- Deux formats : version longue 2 min 30 (16:9, pour le jury et les partenaires) et version courte 45 s
  (9:16, pour les réseaux sociaux et WhatsApp).
- Structure de la version longue (alignée sur les critères du jury) :
  0:00 accroche (« Revenez la semaine prochaine ») · problème vécu par Awa · la solution en une phrase ·
  le parcours du capital décès du dépôt au retrait, acteur par acteur · Konan sans smartphone (SMS,
  USSD, guichet) · ce que gagnent l'agent, le chef de service et l'État · ce qui est innovant ·
  faisabilité et état d'avancement (honnête) · déploiement · appel à l'action.
- Livrables : script voix off en français (et sous-titres), storyboard plan par plan (visuel, texte à
  l'écran, voix, durée), liste des écrans et animations à produire, choix de musique libre de droits,
  fichiers de sous-titres (.srt), et, si les outils le permettent, la vidéo montée (MP4 1080p) à partir
  des écrans de la phase 3 et des illustrations de la phase 2.
- Accessibilité : sous-titres incrustés et fichier séparé, texte à l'écran lisible sur téléphone,
  pas d'information portée uniquement par la couleur ou le son.
- Interdits : acteurs ou voix présentés comme de vrais agents publics, logos officiels, chiffres non fondés,
  scènes laissant croire que la solution est déjà déployée.

# FORMAT DE SORTIE
- Un dossier par phase (01-nom, 02-identite, 03-ecrans, 04-produit, 05-video) avec un README qui liste
  les fichiers produits.
- Un tableau final « Critère du jury → où il est démontré » (problème, solution et fonctionnement,
  impact, innovation, faisabilité, expérience utilisateur et inclusion, déploiement et pérennisation).
- Une checklist « Prêt pour le jury » et la liste des décisions que l'équipe doit prendre (nom final,
  intitulés officiels des services, administrations pilotes).
```

---

## Variantes rapides

| Besoin | Ajouter à la fin du prompt |
|---|---|
| Uniquement le nom et l'identité | `Exécute seulement les phases 1 et 2.` |
| Écrans sans développement | `Exécute la phase 3 en maquettes HTML/Tailwind et exporte chaque écran en PNG.` |
| Vidéo sans montage | `Pour la phase 5, livre seulement le script, le storyboard et les sous-titres.` |
| Délai serré (concours) | `Priorise : nom, logo, 12 écrans clés, vidéo courte. Le reste en « prévu ».` |
