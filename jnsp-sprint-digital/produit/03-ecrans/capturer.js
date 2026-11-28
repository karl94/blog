// Phase 3 — Capture de tous les écrans mobiles (360 × 800) depuis l'application en fonctionnement.
// Prérequis : base initialisée (npm run db:init), API sur :4000 et interface sur :5173.
// Usage : NODE_PATH=<modules avec playwright et qrcode> node capturer.js
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const QRCode = require('qrcode');

const BASE = process.env.BASE || 'http://localhost:5173';
const OUT = path.join(__dirname, 'png');
fs.mkdirSync(OUT, { recursive: true });
const ecrans = [];

(async () => {
  const navigateur = await chromium.launch();
  const erreurs = [];
  async function session() {
    const ctx = await navigateur.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2, locale: 'fr-FR', serviceWorkers: 'block' });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => erreurs.push(String(e)));
    return { ctx, page };
  }
  async function cliche(page, nom, titre, pleine = false) {
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, `${nom}.png`), fullPage: pleine });
    ecrans.push([nom, titre]);
  }
  async function connexion(page, tel) {
    await page.goto(`${BASE}/connexion`);
    await page.fill('#tel', tel);
    await page.check('input[type=checkbox]');
    await page.click('form button:has-text("Recevoir mon code")');
    await page.waitForSelector('#code');
  }
  const valider = async (page) => { await page.click('form button:has-text("Se connecter")'); await page.waitForFunction(() => /mes-dossiers|agent/.test(location.pathname)); };

  // ---------------------------------------------------------------- Visiteur
  let { ctx, page } = await session();
  await page.goto(`${BASE}/bienvenue`); await cliche(page, '01-bienvenue-1', 'Introduction (1/3)');
  await page.click('text=Suivant'); await page.click('text=Suivant'); await cliche(page, '02-bienvenue-3', 'Introduction (3/3) : même sans smartphone');
  await page.click('text=Commencer'); await page.waitForSelector('text=Choisissez votre langue'); await cliche(page, '03-langue', 'Choix de la langue');
  await page.goto(BASE); await page.waitForSelector('text=Démarches disponibles'); await cliche(page, '04-accueil', 'Accueil');
  await page.goto(`${BASE}/suivi/SUI-2026-000001`); await page.waitForSelector('text=Étape 2/3'); await cliche(page, '05-suivi-public', 'Suivi sans compte (nom masqué)', true);
  await page.goto(`${BASE}/scanner`); await page.waitForTimeout(600); await cliche(page, '06-scanner', 'Scanner le QR du reçu');
  await page.goto(`${BASE}/demarches`); await page.waitForSelector('text=Création de titre foncier'); await cliche(page, '15-demarches', 'Catalogue des démarches');
  await page.goto(`${BASE}/demarches/CAPITAL_DECES`); await page.waitForSelector('text=Pièces à préparer'); await cliche(page, '16-fiche-demarche', 'Fiche d\'une démarche', true);
  await page.goto(`${BASE}/aide`); await page.waitForSelector('text=Guichets'); await page.click('summary >> nth=1'); await cliche(page, '29-aide', 'Aide et guichets', true);
  await connexion(page, '0700000001'); await cliche(page, '07-connexion', 'Connexion : saisie du code reçu par SMS');
  await ctx.close();

  // ---------------------------------------------------------------- Usager : Awa
  ({ ctx, page } = await session());
  await page.goto(`${BASE}/connexion`); await page.fill('#tel', '0700000001'); await page.fill('#nom', '');
  await cliche(page, '08-connexion-numero', 'Connexion : numéro et consentement');
  await page.check('input[type=checkbox]'); await page.click('form button:has-text("Recevoir mon code")'); await page.waitForSelector('#code'); await valider(page);
  // Suivi d'un dossier pour un proche (enregistré sur l'appareil)
  await page.evaluate(() => localStorage.setItem('suivo_suivis', JSON.stringify([{ numero: 'SUI-2026-000004', libelle: 'Dossier de ma tante' }])));
  await page.goto(`${BASE}/mes-dossiers`); await page.waitForSelector('text=SUI-2026-000003'); await cliche(page, '09-mes-dossiers', 'Mes dossiers');
  await page.click('button[role=tab]:has-text("Action requise")'); await cliche(page, '10-mes-dossiers-filtre', 'Mes dossiers : filtre « Action requise »');
  await page.click('button[role=tab]:has-text("Tous")'); await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await cliche(page, '25-suivis-proche', 'Dossiers suivis pour un proche');
  // États : chargement, erreur, hors connexion
  await page.route('**/api/demandes', (r) => setTimeout(() => r.continue().catch(() => {}), 4000));
  await page.goto(`${BASE}/mes-dossiers`); await page.waitForTimeout(400); await cliche(page, '12-etat-chargement', 'État : chargement');
  await page.unroute('**/api/demandes');
  await page.route('**/api/demandes', (r) => r.abort());
  await page.goto(`${BASE}/mes-dossiers`); await page.waitForSelector('text=Un problème est survenu'); await cliche(page, '13-etat-erreur', 'État : erreur réseau');
  await page.unroute('**/api/demandes');
  await page.goto(`${BASE}/mes-dossiers`); await page.waitForSelector('text=SUI-2026-000003');
  await ctx.setOffline(true); await page.waitForSelector('text=hors connexion'); await cliche(page, '14-etat-hors-ligne', 'État : hors connexion'); await ctx.setOffline(false);
  // Détail, action requise, relance, finalisé
  await page.goto(`${BASE}/dossier/SUI-2026-000001`); await page.waitForSelector('text=Demande faite pour le compte de'); await cliche(page, '21-detail-dossier', 'Détail d\'un dossier (pour le compte des orphelins)', true);
  await page.click('button:has-text("Relancer")'); await page.waitForSelector('text=Le service responsable a été alerté'); await cliche(page, '23-relance', 'Relance d\'un dossier en retard');
  await page.goto(`${BASE}/dossier/SUI-2026-000003`); await page.waitForSelector('text=Action requise de votre part'); await cliche(page, '22-action-requise', 'Action requise : pièce manquante', true);
  await page.goto(`${BASE}/dossier/SUI-2026-000002`); await page.waitForSelector('text=Préparer votre passage'); await cliche(page, '24-finalise', 'Dossier finalisé : préparer son passage', true);
  // Nouvelle demande en 3 étapes
  await page.goto(`${BASE}/nouvelle-demande`); await page.waitForSelector('text=Quelle démarche'); await page.click('text=Capital décès'); await cliche(page, '17-nouvelle-1-demarche', 'Nouvelle demande 1/3 : démarche');
  await page.click('button:has-text("Continuer")'); await page.click('text=Je fais cette demande pour le compte'); await page.fill('#benef', 'Les enfants mineurs de feu M. Koné');
  await page.check('input[type=checkbox] >> nth=0'); await cliche(page, '18-nouvelle-2-pieces', 'Nouvelle demande 2/3 : pièces et bénéficiaire', true);
  await page.click('button:has-text("Continuer")'); await cliche(page, '19-nouvelle-3-confirmation', 'Nouvelle demande 3/3 : vérification');
  await page.click('button:has-text("Déposer")'); await page.waitForSelector('text=Demande enregistrée'); await page.waitForSelector('img[alt^="QR code"]'); await cliche(page, '20-depot-confirmation', 'Confirmation : numéro, QR, partage WhatsApp', true);
  // Alertes et profil
  await page.goto(`${BASE}/notifications`); await page.waitForSelector('text=Alertes'); await page.waitForTimeout(400); await cliche(page, '26-notifications', 'Centre des alertes');
  await page.goto(`${BASE}/profil`); await page.waitForSelector('text=Accessibilité'); await cliche(page, '27-profil', 'Profil, alertes, accessibilité, données', true);
  await page.click('label[for=police]'); await page.goto(`${BASE}/mes-dossiers`); await page.waitForSelector('text=SUI-2026-000003'); await cliche(page, '28-grande-police', 'Option grande police');
  await page.goto(`${BASE}/profil`); await page.click('label[for=police]');
  await ctx.close();

  // ---------------------------------------------------------------- Nouvel usager : état vide
  ({ ctx, page } = await session());
  await page.goto(`${BASE}/connexion`); await page.fill('#tel', '0712345678'); await page.fill('#nom', 'Yao Kouassi'); await page.check('input[type=checkbox]');
  await page.click('form button:has-text("Recevoir mon code")'); await page.waitForSelector('#code'); await valider(page);
  await page.waitForSelector('text=Aucun dossier pour l\'instant'); await cliche(page, '11-etat-vide', 'État : aucun dossier');
  await ctx.close();

  // ---------------------------------------------------------------- Agent de liquidation
  ({ ctx, page } = await session());
  await connexion(page, '0700000021'); await valider(page);
  await page.waitForSelector('text=File de travail'); await cliche(page, '30-agent-file', 'Agent : file de travail triée par urgence', true);
  await page.goto(`${BASE}/scanner`); await page.waitForTimeout(600); await cliche(page, '31-agent-scanner', 'Agent : scan du QR d\'un dossier papier');
  await page.goto(`${BASE}/dossier/SUI-2026-000001`); await page.waitForSelector('text=Valider l\'étape'); await cliche(page, '32-agent-actions', 'Agent : valider, demander une pièce, rejeter', true);
  await ctx.close();

  // ---------------------------------------------------------------- Guichet, remise, pilotage
  ({ ctx, page } = await session());
  await connexion(page, '0700000010'); await valider(page);
  await page.goto(`${BASE}/agent/guichet`); await page.fill('#t', '0505123456'); await page.fill('#nm', 'Konan Kouassi'); await page.selectOption('#p', '1');
  await page.click('text=Enregistrer et imprimer le reçu'); await page.waitForSelector('img[alt^="QR code"]'); await cliche(page, '33-agent-guichet-recu', 'Guichet : dépôt et reçu QR', true);
  await page.goto(`${BASE}/dossier/SUI-2026-000002`); await page.waitForSelector('text=Remettre'); await cliche(page, '34-agent-remise', 'Agent : remise et clôture du dossier', true);
  await ctx.close();
  ({ ctx, page } = await session());
  await connexion(page, '0700000099'); await valider(page);
  await page.goto(`${BASE}/pilotage`); await page.waitForSelector('text=Goulots'); await cliche(page, '35-pilotage', 'Chef de service : tableau de bord', true);
  await ctx.close();

  // ---------------------------------------------------------------- Canaux sans smartphone (maquettes)
  ({ ctx, page } = await session());
  await page.setViewportSize({ width: 1240, height: 900 });
  await page.goto('file://' + path.join(__dirname, 'canaux.html'));
  const qr = await QRCode.toDataURL(`${BASE}/suivi/SUI-2026-000001`, { width: 240, margin: 1 });
  await page.evaluate((src) => { document.getElementById('qr').src = src; }, qr);
  await page.waitForTimeout(300);
  for (const [id, nom, titre] of [['ussd', '36-ussd', 'USSD (prévu)'], ['sms', '37-sms', 'Modèles de SMS'], ['recu', '38-recu-ticket', 'Reçu de dépôt (ticket 58 mm)']]) {
    await page.locator(`#${id}`).screenshot({ path: path.join(OUT, `${nom}.png`) }); ecrans.push([nom, titre]);
  }
  await ctx.close();

  await navigateur.close();
  ecrans.sort((a, b) => a[0].localeCompare(b[0]));
  fs.writeFileSync(path.join(__dirname, 'ecrans.json'), JSON.stringify(ecrans, null, 1));
  console.log(`${ecrans.length} écrans capturés ; erreurs JS : ${erreurs.length ? erreurs.join(' | ') : 'aucune'}`);
})().catch((e) => { console.error(e); process.exit(1); });
