// Phase 2 — Identité visuelle SUIVO : logos (SVG/PNG), icônes, design tokens, charte graphique (PDF)
// Usage : NODE_PATH=<modules avec sharp et playwright> node generer.js
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { chromium } = require('playwright');

const ICI = __dirname;
const LOGO = path.join(ICI, 'logo');
fs.mkdirSync(LOGO, { recursive: true });

// ------------------------------------------------------------------ Tokens (source unique de vérité)
const tokens = {
  nom: 'SUIVO',
  couleurs: {
    vert: { 50: '#EEF6F1', 100: '#D4EADC', 300: '#8FCBA8', 600: '#1F7A4D', 700: '#17603C', 800: '#124B2F', 900: '#0C3320' },
    orange: { 50: '#FFF4EA', 100: '#FFE3C7', 500: '#F28C28', 600: '#D9721A', 700: '#A3510D' },
    neutre: { 0: '#FFFFFF', 50: '#F8FAFC', 100: '#F1F5F9', 200: '#E2E8F0', 400: '#94A3B8', 500: '#64748B', 600: '#475569', 900: '#0F172A' },
    etat: {
      dansLesDelais: { texte: '#17603C', fond: '#EEF6F1', libelle: 'Dans les délais', picto: 'point plein' },
      echeanceProche: { texte: '#A3510D', fond: '#FFF4EA', libelle: 'Échéance proche', picto: 'sablier' },
      enRetard: { texte: '#B91C1C', fond: '#FEF2F2', libelle: 'En retard', picto: 'point d\'exclamation' },
      actionRequise: { texte: '#A3510D', fond: '#FFE3C7', libelle: 'Action requise', picto: 'main levée' },
    },
  },
  typographie: {
    famille: 'Inter',
    secours: ['system-ui', 'Roboto', 'Segoe UI', 'Arial', 'sans-serif'],
    echelle: { legende: '12px', petit: '14px', texte: '16px', sousTitre: '18px', titre: '24px', grandTitre: '32px', affiche: '48px' },
    graisses: { texte: 400, accent: 600, titre: 700, affiche: 800 },
    interligne: 1.45,
  },
  espacements: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px', 8: '32px' },
  rayons: { petit: '8px', moyen: '12px', carte: '16px', bouton: '12px', pilule: '999px' },
  tactile: { cibleMin: '48px' },
};

// ------------------------------------------------------------------ Logos
const V = tokens.couleurs.vert, O = tokens.couleurs.orange;
const symbole = (fond = V[700], trait = V[300], points = '#FFFFFF', final = O[500]) => `
  <rect width="512" height="512" rx="120" fill="${fond}"/>
  <path d="M130 372 C 130 300, 256 330, 256 256 S 382 212, 382 140" stroke="${trait}" stroke-width="26" fill="none" stroke-linecap="round"/>
  <circle cx="130" cy="372" r="36" fill="${points}"/>
  <circle cx="256" cy="256" r="36" fill="${points}"/>
  <circle cx="382" cy="140" r="48" fill="${final}" stroke="${fond}" stroke-width="12"/>`;
const svg = (vb, contenu) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${contenu}</svg>`;

const logos = {
  // Trois pistes explorées
  'piste-a-repere': svg('0 0 512 512', `<rect width="512" height="512" rx="120" fill="${V[50]}"/>
    <path d="M256 70C178 70 120 128 120 204c0 104 136 238 136 238s136-134 136-238c0-76-58-134-136-134z" fill="${V[700]}"/>
    <circle cx="256" cy="204" r="64" fill="#fff"/><path d="M226 204l22 22 40-44" stroke="${O[500]}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  'piste-b-chemin': svg('0 0 512 512', symbole()),
  'piste-c-dossier': svg('0 0 512 512', `<rect width="512" height="512" rx="120" fill="${V[50]}"/>
    <path d="M96 150h120l36 40h164a24 24 0 0 1 24 24v170a24 24 0 0 1-24 24H96a24 24 0 0 1-24-24V174a24 24 0 0 1 24-24z" fill="${V[700]}"/>
    <rect x="120" y="300" width="80" height="26" rx="13" fill="${V[300]}"/><rect x="216" y="300" width="80" height="26" rx="13" fill="${V[300]}"/><rect x="312" y="300" width="80" height="26" rx="13" fill="${O[500]}"/>`),
  // Version retenue : « le chemin »
  'suivo-symbole': svg('0 0 512 512', symbole()),
  'suivo-symbole-monochrome': svg('0 0 512 512', symbole('#0F172A', '#94A3B8', '#FFFFFF', '#FFFFFF')),
  'suivo-symbole-negatif': svg('0 0 512 512', symbole('#FFFFFF', V[100], V[700], O[500])),
  'suivo-logo-horizontal': svg('0 0 1300 400', `<g transform="translate(20,20) scale(0.703)">${symbole()}</g>
    <text x="440" y="275" font-family="Inter" font-weight="800" font-size="230" letter-spacing="-6" fill="${V[900]}">SUIVO</text>`),
  'suivo-logo-horizontal-negatif': svg('0 0 1300 400', `<rect width="1300" height="400" fill="${V[900]}"/><g transform="translate(20,20) scale(0.703)">${symbole()}</g>
    <text x="440" y="275" font-family="Inter" font-weight="800" font-size="230" letter-spacing="-6" fill="#FFFFFF">SUIVO</text>`),
  'suivo-logo-vertical': svg('0 0 800 900', `<g transform="translate(160,40) scale(0.94)">${symbole()}</g>
    <text x="400" y="760" text-anchor="middle" font-family="Inter" font-weight="800" font-size="200" letter-spacing="-5" fill="${V[900]}">SUIVO</text>
    <text x="400" y="850" text-anchor="middle" font-family="Inter" font-weight="500" font-size="52" fill="${V[700]}">Votre dossier, suivi comme un colis</text>`),
  // Icône masquable (zone de sécurité de 80 %)
  'suivo-icone-masquable': svg('0 0 512 512', `<rect width="512" height="512" fill="${V[700]}"/><g transform="translate(51,51) scale(0.8)">${symbole()}</g>`),
};

(async () => {
  for (const [nom, contenu] of Object.entries(logos)) fs.writeFileSync(path.join(LOGO, `${nom}.svg`), contenu);
  const png = (nom, largeur, sortie) => sharp(Buffer.from(logos[nom]), { density: 400 }).resize({ width: largeur }).png().toFile(path.join(LOGO, sortie));
  await png('suivo-symbole', 512, 'icone-512.png');
  await png('suivo-symbole', 192, 'icone-192.png');
  await png('suivo-icone-masquable', 512, 'icone-masquable-512.png');
  await png('suivo-symbole', 32, 'favicon-32.png');
  await png('suivo-symbole', 16, 'favicon-16.png');
  await png('suivo-logo-horizontal', 1300, 'logo-horizontal.png');
  await png('suivo-logo-horizontal-negatif', 1300, 'logo-horizontal-negatif.png');
  await png('suivo-logo-vertical', 800, 'logo-vertical.png');

  // Tokens JSON + preset Tailwind (réutilisé par l'application)
  fs.writeFileSync(path.join(ICI, 'tokens.json'), JSON.stringify(tokens, null, 2));
  fs.writeFileSync(path.join(ICI, 'tailwind.preset.cjs'), `// Généré par generer.js à partir de tokens.json — ne pas modifier à la main
const t = require('./tokens.json');
module.exports = {
  theme: {
    extend: {
      colors: { vert: t.couleurs.vert, orange: t.couleurs.orange },
      fontFamily: { sans: [t.typographie.famille, ...t.typographie.secours] },
      borderRadius: { carte: t.rayons.carte, bouton: t.rayons.bouton },
      minHeight: { tactile: t.tactile.cibleMin }, minWidth: { tactile: t.tactile.cibleMin },
    },
  },
};
`);

  // Contrastes (WCAG) pour la charte
  const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const paires = [['Texte vert 700 sur blanc', V[700], '#FFFFFF'], ['Blanc sur vert 700', '#FFFFFF', V[700]], ['Blanc sur vert 900', '#FFFFFF', V[900]], ['Texte 900 sur blanc', '#0F172A', '#FFFFFF'],
    ['Orange 700 sur blanc', O[700], '#FFFFFF'], ['Orange 700 sur orange 50', O[700], O[50]], ['Rouge retard sur fond retard', '#B91C1C', '#FEF2F2'], ['Gris 600 sur blanc', '#475569', '#FFFFFF'], ['Orange 500 sur blanc (décor seulement)', O[500], '#FFFFFF']];
  const contrastes = paires.map(([l, a, b]) => ({ l, a, b, r: ratio(a, b) }));
  fs.writeFileSync(path.join(ICI, 'contrastes.json'), JSON.stringify(contrastes.map((c) => ({ paire: c.l, ratio: +c.r.toFixed(2), AA_texte: c.r >= 4.5, AA_grand_texte: c.r >= 3 })), null, 2));

  // ---------------------------------------------------------------- Charte graphique (HTML -> PDF A4 paysage)
  const ill = (f) => `file://${path.join(ICI, '..', '..', '08-pitch-deck', 'illustre', 'svg', f)}`;
  const cap = (f) => `file://${path.join(ICI, '..', '03-ecrans', 'png', f)}`;
  const capSiExiste = (f, secours) => (fs.existsSync(path.join(ICI, '..', '03-ecrans', 'png', f)) ? cap(f) : `file://${path.join(ICI, '..', '..', 'assets', 'captures', secours)}`);
  const L = (n) => `file://${path.join(LOGO, n)}`;
  const nuancier = (nom, gamme) => Object.entries(gamme).map(([k, v]) => `<div class="nuance"><div class="pastille" style="background:${v}"></div><b>${nom} ${k}</b><span>${v}</span></div>`).join('');
  const pages = [
    `<section class="page couverture"><img src="${L('suivo-logo-horizontal-negatif.svg')}" class="logo-couv"><h1>Charte graphique</h1><p>Identité visuelle de SUIVO · version 1 · novembre 2026</p></section>`,
    `<section class="page"><h2>1. Plateforme de marque</h2><div class="cols">
      <div><h3>Mission</h3><p>Supprimer les déplacements inutiles entre le citoyen et son administration.</p>
      <h3>Promesse</h3><p class="grand">Votre dossier, suivi comme un colis.</p>
      <h3>Valeurs</h3><ul><li><b>Clarté</b> — dire où, qui, quand, sans détour.</li><li><b>Respect</b> — chaque usager compte, avec ou sans smartphone.</li><li><b>Confiance</b> — tout est tracé, rien n'est caché.</li><li><b>Sobriété</b> — léger, rapide, sans fioriture.</li></ul></div>
      <div><h3>Ton de voix</h3><p>Simple, chaleureux, précis. Vouvoiement. Phrases courtes. Verbes d'action.</p>
      <table><tr><th>À dire</th><th>À éviter</th></tr>
      <tr><td>« Votre dossier est à l'étape 2 sur 3, au service de liquidation des droits. »</td><td>« Votre requête est en cours d'instruction administrative. »</td></tr>
      <tr><td>« Il manque l'acte de naissance des enfants. Envoyez-le d'ici. »</td><td>« Dossier incomplet. Veuillez régulariser. »</td></tr>
      <tr><td>« Votre dossier est finalisé. Rendez-vous au Trésor public. »</td><td>« Clôture de la procédure effectuée. »</td></tr></table></div></div></section>`,
    `<section class="page"><h2>2. Trois pistes explorées</h2><div class="pistes">
      <figure><img src="${L('piste-a-repere.svg')}"><figcaption><b>A · Le repère</b><br>Une épingle de localisation et une coche. Claire, mais déjà très utilisée par les services de cartographie.</figcaption></figure>
      <figure class="retenue"><img src="${L('piste-b-chemin.svg')}"><figcaption><b>B · Le chemin — retenue</b><br>Trois étapes reliées, la dernière en orange : le suivi de colis appliqué au dossier. Unique, lisible en très petit.</figcaption></figure>
      <figure><img src="${L('piste-c-dossier.svg')}"><figcaption><b>C · Le dossier</b><br>Une chemise et sa barre de progression. Évidente, mais plus administrative que rassurante.</figcaption></figure></div></section>`,
    `<section class="page"><h2>3. Le logo</h2><div class="cols"><div><img src="${L('suivo-logo-horizontal.svg')}" class="logo-grand"><img src="${L('suivo-logo-vertical.svg')}" class="logo-vert"></div>
      <div><h3>Construction</h3><p>Un symbole carré aux angles arrondis : un chemin qui monte, trois étapes. Les deux premières sont franchies (blanc), la dernière est l'objectif (orange).</p>
      <h3>Zone de protection</h3><p>Laisser autour du logo un espace libre au moins égal à la hauteur d'un point d'étape.</p>
      <h3>Tailles minimales</h3><p>Symbole : 16 px à l'écran (favicon), 8 mm à l'impression. Logo horizontal : 96 px de large, 25 mm à l'impression.</p>
      <h3>Typographie du logotype</h3><p>Inter, graisse 800, approche resserrée. À vectoriser pour les fichiers d'impression.</p></div></div></section>`,
    `<section class="page"><h2>4. Déclinaisons</h2><div class="declinaisons">
      <figure><img src="${L('suivo-symbole.svg')}"><figcaption>Couleur</figcaption></figure>
      <figure><img src="${L('suivo-symbole-monochrome.svg')}"><figcaption>Monochrome</figcaption></figure>
      <figure class="fond-vert"><img src="${L('suivo-symbole-negatif.svg')}"><figcaption>Négatif</figcaption></figure>
      <figure><img src="${L('suivo-icone-masquable.svg')}" style="border-radius:50%"><figcaption>Icône d'application (masquable)</figcaption></figure>
      <figure><div class="petits"><img src="${L('favicon-16.png')}" style="width:16px"><img src="${L('favicon-32.png')}" style="width:32px"><img src="${L('icone-192.png')}" style="width:64px"></div><figcaption>16 · 32 · 64 px</figcaption></figure>
      <figure><div class="sms">SUIVO : dossier SUI-2026-000001 enregistré.</div><figcaption>Version SMS : le nom en majuscules, sans symbole</figcaption></figure></div>
      <h3>À ne pas faire</h3><p>Déformer le logo · changer ses couleurs · le placer sur une photo chargée · ajouter des emblèmes ou armoiries officiels · l'utiliser pour laisser croire à un service officiel sans accord.</p></section>`,
    `<section class="page"><h2>5. Couleurs</h2><p>Le vert domine (environ 60 % de la surface colorée) ; l'orange est réservé à ce qui demande l'attention : l'étape en cours, une action requise, l'objectif.</p>
      <div class="nuancier">${nuancier('Vert', V)}</div><div class="nuancier">${nuancier('Orange', O)}</div>
      <h3>Couleurs d'état — toujours doublées d'un libellé et d'un pictogramme</h3><div class="etats">${Object.values(tokens.couleurs.etat).map((e) => `<span style="color:${e.texte};background:${e.fond}">● ${e.libelle}</span>`).join('')}</div></section>`,
    `<section class="page"><h2>6. Contrastes et accessibilité</h2><table class="contr"><tr><th>Association</th><th>Exemple</th><th>Rapport de contraste</th><th>Texte courant (AA, ≥ 4,5)</th><th>Grand texte (AA, ≥ 3)</th></tr>
      ${contrastes.map((c) => `<tr><td>${c.l}</td><td><span class="ex" style="color:${c.a};background:${c.b}">Aa Dossier</span></td><td>${c.r.toFixed(2).replace('.', ',')} : 1</td><td>${c.r >= 4.5 ? '✔ conforme' : '✘ non'}</td><td>${c.r >= 3 ? '✔ conforme' : '✘ non'}</td></tr>`).join('')}</table>
      <p>Conséquence : l'orange 500 ne sert jamais pour du texte ; le texte orange utilise l'orange 700. Cibles tactiles d'au moins 48 px. Aucune information portée par la couleur seule.</p></section>`,
    `<section class="page"><h2>7. Typographie</h2><div class="cols"><div class="specimen"><p style="font-size:48px;font-weight:800">Aa Inter</p><p style="font-size:32px;font-weight:700">Grand titre — 32 px</p><p style="font-size:24px;font-weight:700">Titre — 24 px</p><p style="font-size:18px;font-weight:600">Sous-titre — 18 px</p><p style="font-size:16px">Texte courant — 16 px : Étape 2/3, Liquidation des droits.</p><p style="font-size:14px">Petit — 14 px</p><p style="font-size:12px">Légende — 12 px (minimum)</p></div>
      <div><h3>Pourquoi Inter</h3><p>Libre de droits, très lisible sur les écrans d'entrée de gamme, chiffres et accents nets, nombreuses graisses. Repli : la police système du téléphone.</p><h3>Règles</h3><ul><li>Texte courant : 16 px minimum dans l'application.</li><li>Pas de texte justifié ; alignement à gauche.</li><li>Pas de majuscules sur des phrases entières.</li><li>Option « grande police » dans le profil (+25 %).</li></ul></div></div></section>`,
    `<section class="page"><h2>8. Illustrations et pictogrammes</h2><p>Un style unique : pictogrammes plats, trait arrondi, vert et orange sur fond clair ; personnages stylisés et inclusifs ; scènes du quotidien ivoirien.</p>
      <div class="illus"><img src="${ill('scene-1-guichet.svg')}"><img src="${ill('scene-2-transport.svg')}"><img src="${ill('scene-3-attente.svg')}"><img src="${ill('scene-4-retour.svg')}"></div>
      <div class="illus avatars"><img src="${ill('avatar-awa.svg')}"><img src="${ill('avatar-konan.svg')}"><img src="${ill('avatar-bamba.svg')}"><img src="${ill('colis-suivi.svg')}"></div></section>`,
    `<section class="page"><h2>9. Le motif : la timeline du colis</h2><div class="cols"><div><div class="motif"><span class="f"></span><i></i><span class="f"></span><i></i><span class="c"></span><i class="v"></i><span></span></div>
      <p>Des points reliés : étapes franchies en vert, étape en cours en orange, étapes à venir en vert pâle. Il apparaît dans l'application (timeline du dossier), les présentations, les affiches et les reçus.</p></div>
      <div><img src="${capSiExiste('21-detail-dossier.png', '02-suivi-public-mobile.png')}" class="ecran"></div></div></section>`,
    `<section class="page"><h2>10. Applications</h2><div class="applis">
      <figure><img src="${capSiExiste('09-mes-dossiers.png', '03-mes-dossiers-mobile.png')}" class="ecran"><figcaption>Application mobile</figcaption></figure>
      <figure><div class="ticket"><img src="${L('suivo-logo-horizontal.svg')}"><b>Reçu de dépôt</b><p class="num">SUI-2026-000001</p><p>Capital décès (orphelins d'un fonctionnaire)</p><div class="qr"></div><p class="mini">Suivez votre dossier : suivo.ci ou *XXX#</p></div><figcaption>Reçu de dépôt (ticket 58 mm)</figcaption></figure>
      <figure><div class="affiche"><img src="${L('suivo-symbole.svg')}"><p>Où en est votre dossier ?</p><p class="pt">Scannez le QR de votre reçu ou tapez votre numéro sur suivo.ci</p></div><figcaption>Affiche de hall d'attente</figcaption></figure></div></section>`,
  ];
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>SUIVO — Charte graphique</title><style>
    @page { size: A4 landscape; margin: 0 } * { box-sizing: border-box } body { margin: 0; font-family: Inter, sans-serif; color: #0F172A }
    .page { width: 297mm; height: 210mm; padding: 16mm 18mm; page-break-after: always; position: relative; overflow: hidden }
    .page::after { content: 'SUIVO · Charte graphique'; position: absolute; bottom: 8mm; left: 18mm; font-size: 9pt; color: #64748B }
    h2 { font-size: 24pt; color: ${V[700]}; margin: 0 0 6mm } h3 { font-size: 12pt; margin: 4mm 0 1.5mm } p, li, td { font-size: 10.5pt; line-height: 1.45 }
    .couverture { background: ${V[900]}; color: #fff; display: flex; flex-direction: column; justify-content: center } .couverture::after { color: ${V[100]} }
    .couverture h1 { font-size: 40pt; margin: 8mm 0 2mm } .logo-couv { width: 150mm } .grand { font-size: 16pt; font-weight: 700; color: ${V[700]} }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12mm } table { border-collapse: collapse; width: 100% } th, td { border-bottom: 1px solid #E2E8F0; padding: 2mm; text-align: left; vertical-align: top } th { background: ${V[50]} }
    .pistes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10mm } .pistes img { width: 60mm; display: block; margin: 0 auto 4mm } .pistes .retenue { outline: 3px solid ${O[500]}; border-radius: 6mm; padding: 4mm }
    figcaption { font-size: 10pt; color: #475569; text-align: center } .logo-grand { width: 120mm; display: block; margin-bottom: 8mm } .logo-vert { width: 55mm }
    .declinaisons { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm 14mm; align-items: end } .declinaisons img { width: 28mm; display: block; margin: 0 auto 3mm } .fond-vert { background: ${V[900]}; padding: 4mm; border-radius: 4mm } .fond-vert figcaption { color: #fff }
    .petits { display: flex; align-items: end; gap: 4mm; justify-content: center; height: 28mm } .petits img { margin: 0 } .sms { font-family: monospace; font-size: 9pt; background: #F1F5F9; padding: 3mm; border-radius: 3mm; height: 28mm; display: flex; align-items: center }
    .nuancier { display: flex; gap: 3mm; margin: 3mm 0 } .nuance { width: 30mm; font-size: 8.5pt } .nuance b, .nuance span { display: block } .pastille { height: 16mm; border-radius: 3mm; border: 1px solid #E2E8F0; margin-bottom: 1.5mm }
    .etats { display: flex; gap: 4mm } .etats span { padding: 2mm 4mm; border-radius: 99px; font-weight: 700; font-size: 11pt } .ex { padding: 1mm 3mm; border-radius: 2mm; font-weight: 700 } .contr td { font-size: 9.5pt }
    .illus { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6mm; margin-top: 4mm } .illus img { width: 100% } .avatars img { width: 45mm; margin: auto }
    .motif { display: flex; align-items: center; margin: 12mm 0 } .motif span { width: 9mm; height: 9mm; border-radius: 50%; background: ${V[100]}; border: 2px solid #fff } .motif .f { background: ${V[700]} } .motif .c { background: ${O[500]}; width: 13mm; height: 13mm } .motif i { flex: 1; height: 2mm; background: ${V[700]} } .motif i.v { background: ${V[100]} }
    .ecran { width: 62mm; border: 3mm solid #111827; border-radius: 8mm; display: block; margin: auto } .applis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10mm; align-items: start }
    .ticket { width: 58mm; margin: auto; border: 1px dashed #94A3B8; padding: 4mm; font-size: 9pt; text-align: center } .ticket img { width: 32mm; display: block; margin: 0 auto 2mm } .ticket b { display: block } .ticket .num { font-family: monospace; font-size: 14pt; font-weight: 700 } .qr { width: 24mm; height: 24mm; margin: 2mm auto; background: repeating-conic-gradient(#0F172A 0 25%, #fff 0 50%) 0 0/4mm 4mm } .mini { font-size: 8pt }
    .affiche { background: ${V[900]}; color: #fff; padding: 8mm; border-radius: 4mm; text-align: center; height: 110mm } .affiche img { width: 28mm } .affiche p { font-size: 18pt; font-weight: 800 } .affiche .pt { font-size: 11pt; font-weight: 400; color: ${V[100]} }
  </style></head><body>${pages.join('')}</body></html>`;
  const fichierHtml = path.join(ICI, 'charte.html');
  fs.writeFileSync(fichierHtml, html);
  const navigateur = await chromium.launch();
  const page = await navigateur.newPage();
  await page.goto('file://' + fichierHtml, { waitUntil: 'networkidle' });
  await page.pdf({ path: path.join(ICI, 'SUIVO-charte-graphique.pdf'), width: '297mm', height: '210mm', printBackground: true });
  await navigateur.close();
  console.log('Identité générée');
})().catch((e) => { console.error(e); process.exit(1); });
