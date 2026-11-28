// Phase 5 — Vidéos de présentation SUIVO : storyboard, sous-titres (.srt), images des plans et montage MP4.
// Usage : NODE_PATH=<modules avec playwright> node generer-video.js   (nécessite ffmpeg)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ICI = __dirname;
const R = (...p) => 'file://' + path.join(ICI, '..', ...p);
const ECRAN = (n) => R('03-ecrans', 'png', `${n}.png`);
const ILL = (n) => 'file://' + path.join(ICI, '..', '..', '08-pitch-deck', 'illustre', 'svg', `${n}.svg`);
const LOGO = (n) => R('02-identite', 'logo', n);
const FPS = 25;

// ------------------------------------------------------------------ Plans : [durée (s), mise en page, contenu, voix off]
const LONGUE = [
  [6, 'titre', { sur: 'Suivi des demandes administratives', titre: '« Revenez la semaine prochaine. »', illus: 'scene-1-guichet' }, '« Revenez la semaine prochaine. » Combien de fois l\'avez-vous entendu ?'],
  [9, 'vignettes', { titre: 'Le problème', items: [['scene-1-guichet', 'Dépôt'], ['scene-2-transport', 'Retour'], ['scene-3-attente', '« Pas encore prêt »'], ['scene-4-retour', '« Il manque une pièce »']] }, 'Pour savoir où en est un dossier, il faut souvent revenir au guichet : du temps, de l\'argent, et aucune visibilité.'],
  [9, 'persona', { illus: 'avatar-awa', nom: 'Awa, 29 ans', texte: 'Elle représente ses jeunes frères orphelins pour obtenir le capital décès de leur père, fonctionnaire.' }, 'Awa a perdu son père, fonctionnaire. Elle demande le capital décès pour ses jeunes frères, sans jamais savoir où en est le dossier.'],
  [8, 'marque', { titre: 'Votre dossier administratif, suivi comme un colis' }, 'SUIVO : votre dossier administratif, suivi comme un colis.'],
  [9, 'ecrans', { titre: 'Déposer', texte: 'En ligne ou au guichet : un numéro de suivi et un reçu avec QR code.', ecrans: ['19-nouvelle-3-confirmation', '20-depot-confirmation'] }, 'Awa dépose sa demande en ligne, ou au guichet. Elle reçoit un numéro de suivi et un reçu avec QR code.'],
  [9, 'ecrans', { titre: 'Suivre', texte: 'L\'étape en cours, le service qui détient le dossier, le délai restant.', ecrans: ['05-suivi-public'] }, 'À tout moment, elle voit l\'étape en cours, le service qui détient le dossier, et le délai restant.'],
  [9, 'ecrans', { titre: 'Agir à distance', texte: 'Une pièce manque ? Awa est prévenue par SMS et répond sans se déplacer. Le délai est suspendu.', ecrans: ['22-action-requise', '37-sms'] }, 'S\'il manque une pièce, elle est prévenue par SMS et répond à distance. Le délai est suspendu pendant ce temps.'],
  [9, 'ecrans', { titre: 'Jamais oublié', texte: 'Délai dépassé : le service est alerté automatiquement, et Awa peut relancer en un clic.', ecrans: ['23-relance', '30-agent-file'] }, 'Si le délai est dépassé, le service est alerté automatiquement, et Awa peut relancer en un clic.'],
  [8, 'ecrans', { titre: 'Pour l\'agent : un clic', texte: 'Valider l\'étape, demander une pièce, rejeter avec un motif.', ecrans: ['32-agent-actions'] }, 'Pour l\'agent, une action égale un clic : valider, demander une pièce, ou rejeter avec un motif.'],
  [8, 'ecrans', { titre: 'Un seul déplacement', texte: 'Dossier finalisé : Awa est prévenue et ne se déplace qu\'une fois.', ecrans: ['24-finalise'] }, 'Quand le dossier est finalisé, Awa est prévenue. Elle ne se déplace qu\'une seule fois.'],
  [9, 'persona-ecrans', { illus: 'avatar-konan', nom: 'Konan, planteur à Daloa', texte: 'Sans smartphone : reçu au guichet, SMS à chaque étape. Il suit le titre foncier de sa plantation.', ecrans: ['38-recu-ticket'] }, 'Konan, planteur à Daloa, n\'a pas de smartphone. Reçu au guichet, SMS à chaque étape : il suit le titre foncier de sa plantation.'],
  [9, 'ecrans', { titre: 'Pour le service public', texte: 'Les retards et les blocages enfin visibles. L\'État mesure les délais réels de ses services.', ecrans: ['35-pilotage'] }, 'Le chef de service voit les retards et les blocages. L\'État mesure enfin les délais réels de ses services.'],
  [9, 'liste', { titre: 'Ce qui est nouveau', items: ['Un numéro de suivi pour toute démarche, même sur papier', 'Une couche qui relie les administrations sans remplacer leurs outils', 'Un délai visible pour chaque étape', 'Un historique infalsifiable'] }, 'Ce qui est nouveau : un numéro de suivi pour toute démarche, même sur papier, qui relie les administrations sans remplacer leurs outils.'],
  [8, 'ecrans', { titre: 'Accessible à tous', texte: 'Grande police, contraste élevé, faible connexion, SMS. Langues locales et USSD prévus.', ecrans: ['28-grande-police', '36-ussd'] }, 'Simple pour chacun, accessible à tous : grande police, faible connexion, SMS, et bientôt les langues locales.'],
  [9, 'etat', { titre: 'Où en sommes-nous ?', items: [['Fait', 'Conception, identité, écrans, version en développement'], ['À finaliser', 'SMS réels, USSD, sécurité, hébergement'], ['Ensuite', 'Pilote avec des administrations volontaires']] }, 'SUIVO n\'est pas encore déployé. Sa faisabilité technique est établie ; il reste à finaliser la solution avant un pilote.'],
  [8, 'liste', { titre: 'Notre proposition', items: ['Un pilote avec des administrations volontaires', 'Fonction publique · foncier · état civil', 'Mesurer ensemble les déplacements évités et les délais gagnés'] }, 'Nous proposons un pilote avec des administrations volontaires, pour mesurer ensemble les déplacements évités.'],
  [7, 'fin', { titre: 'Pour qu\'aucun Ivoirien n\'ait plus à demander « où en est mon dossier ? »' }, 'Pour qu\'aucun Ivoirien n\'ait plus à demander : « où en est mon dossier ? »'],
];
const COURTE = [
  [7, 'titre', { sur: 'Suivi des démarches', titre: '« Revenez la semaine prochaine. »', illus: 'scene-1-guichet' }, '« Revenez la semaine prochaine. » Vous connaissez ?'],
  [8, 'marque', { titre: 'Votre dossier, suivi comme un colis' }, 'Avec SUIVO, votre dossier administratif se suit comme un colis.'],
  [8, 'ecrans', { titre: 'Où ? Qui ? Quand ?', texte: 'L\'étape, le service, le délai restant.', ecrans: ['05-suivi-public'] }, 'L\'étape en cours, le service qui le traite, le délai restant.'],
  [8, 'ecrans', { titre: 'Prévenu à chaque étape', texte: 'Par SMS ou WhatsApp, même sans smartphone.', ecrans: ['37-sms'] }, 'Un SMS à chaque étape, même sans smartphone.'],
  [7, 'ecrans', { titre: 'Un seul déplacement', texte: 'Pièce manquante ? Répondez à distance.', ecrans: ['22-action-requise'] }, 'Une pièce manque ? Répondez à distance. Vous ne vous déplacez qu\'une fois.'],
  [7, 'fin', { titre: 'Bientôt en pilote.' }, 'SUIVO. Bientôt en pilote.'],
];

// ------------------------------------------------------------------ Gabarits HTML des plans
function plan(type, c, voix, vertical) {
  const tel = (n) => `<div class="tel"><img src="${ECRAN(n)}"></div>`;
  const corps = {
    titre: () => `<div class="sombre centre"><p class="sur">${c.sur}</p><h1>${c.titre}</h1><img class="illus" src="${ILL(c.illus)}"></div>`,
    vignettes: () => `<div class="clair"><h2>${c.titre}</h2><div class="vign">${c.items.map(([i, l], k) => `<figure><img src="${ILL(i)}"><figcaption><b>${k + 1}</b> ${l}</figcaption></figure>`).join('')}</div></div>`,
    persona: () => `<div class="clair rangee"><img class="avatar" src="${ILL(c.illus)}"><div><h2>${c.nom}</h2><p class="grand">${c.texte}</p></div></div>`,
    marque: () => `<div class="sombre centre"><img class="logo" src="${LOGO('suivo-logo-horizontal-negatif.svg')}"><p class="promesse">${c.titre}</p></div>`,
    ecrans: () => `<div class="clair rangee"><div class="txt"><h2>${c.titre}</h2><p class="grand">${c.texte}</p></div><div class="tels">${c.ecrans.map(tel).join('')}</div></div>`,
    'persona-ecrans': () => `<div class="clair rangee"><div class="txt"><img class="avatar petit" src="${ILL(c.illus)}"><h2>${c.nom}</h2><p class="grand">${c.texte}</p></div><div class="tels">${c.ecrans.map(tel).join('')}</div></div>`,
    liste: () => `<div class="clair"><h2>${c.titre}</h2><ul class="liste">${c.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`,
    etat: () => `<div class="clair"><h2>${c.titre}</h2><div class="etat">${c.items.map(([t, d], k) => `<div class="e e${k}"><b>${t}</b><span>${d}</span></div>`).join('<i>➜</i>')}</div></div>`,
    fin: () => `<div class="sombre centre"><img class="logo" src="${LOGO('suivo-logo-horizontal-negatif.svg')}"><p class="promesse">${c.titre}</p></div>`,
  }[type]();
  const fictif = c.ecrans ? '<div class="fictif">Écrans de l\'application en développement · données fictives</div>' : '';
  return `<section class="plan ${vertical ? 'v' : 'h'}">${corps}${fictif}<div class="st">${voix}</div></section>`;
}

const CSS = `
* { box-sizing: border-box; margin: 0 } body { font-family: Inter, sans-serif; background: #000 }
.plan { position: relative; overflow: hidden; color: #0F172A } .h { width: 1920px; height: 1080px } .v { width: 1080px; height: 1920px }
.plan > div:first-child { position: absolute; inset: 0; padding: 90px 120px 190px }
.v > div:first-child { padding: 140px 70px 330px }
.sombre { background: #0C3320; color: #fff } .clair { background: #F8FAFC }
.centre { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center }
.sur { color: #F28C28; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; font-size: 30px }
h1 { font-size: 92px; font-weight: 800; margin: 24px 0 30px; line-height: 1.05 } .v h1 { font-size: 84px }
h2 { font-size: 66px; font-weight: 800; color: #17603C; margin-bottom: 26px } .v h2 { font-size: 64px }
.grand { font-size: 40px; line-height: 1.35; color: #334155 } .v .grand { font-size: 44px }
.illus { height: 330px; border-radius: 40px } .v .illus { height: 480px; margin-top: 30px }
.logo { width: 900px } .v .logo { width: 820px } .promesse { font-size: 56px; font-weight: 700; margin-top: 50px; max-width: 1400px; line-height: 1.2 } .v .promesse { font-size: 62px }
.vign { display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px } .vign img { width: 100%; border-radius: 28px } .vign figcaption { font-size: 34px; font-weight: 700; margin-top: 18px }
.vign b { display: inline-flex; width: 52px; height: 52px; border-radius: 50%; background: #F28C28; color: #0C3320; align-items: center; justify-content: center; margin-right: 10px }
.rangee { display: flex; align-items: center; gap: 90px } .v .rangee, .v.rangee { flex-direction: column; justify-content: center; gap: 50px; text-align: center }
.v > .rangee { flex-direction: column; justify-content: center; gap: 50px; text-align: center }
.avatar { width: 480px; height: 480px } .avatar.petit { width: 220px; height: 220px; margin-bottom: 20px }
.txt { flex: 1 } .tels { display: flex; gap: 50px }
.tel { width: 360px; height: 760px; border: 16px solid #111827; border-radius: 56px; overflow: hidden; background: #fff; box-shadow: 0 30px 60px rgba(0,0,0,.25) }
.v .tel { width: 470px; height: 990px } .tel img { width: 100%; display: block }
.liste { font-size: 46px; line-height: 1.3; padding-left: 0; list-style: none } .liste li { margin: 30px 0; padding-left: 70px; position: relative }
.liste li::before { content: ''; position: absolute; left: 0; top: 10px; width: 36px; height: 36px; border-radius: 50%; background: #17603C; box-shadow: inset 0 0 0 9px #8FCBA8 }
.etat { display: flex; align-items: center; gap: 30px; margin-top: 40px } .etat i { font-size: 60px; color: #F28C28; font-style: normal }
.e { flex: 1; border-radius: 28px; padding: 40px; border: 5px solid; min-height: 300px } .e b { display: block; font-size: 46px; margin-bottom: 16px } .e span { font-size: 36px; line-height: 1.3 }
.e0 { border-color: #17603C; background: #EEF6F1 } .e0 b { color: #17603C } .e1 { border-color: #F28C28; background: #FFF4EA } .e1 b { color: #A3510D } .e2 { border-color: #64748B; background: #fff }
.st { position: absolute; left: 0; right: 0; bottom: 0; padding: 34px 120px 44px; background: rgba(15,23,42,.88); color: #fff; font-size: 40px; line-height: 1.3; text-align: center }
.v .st { padding: 40px 60px 70px; font-size: 46px }
.fictif { position: absolute; top: 28px; right: 36px; background: rgba(15,23,42,.75); color: #fff; font-size: 22px; padding: 8px 16px; border-radius: 999px } .v .fictif { font-size: 26px; top: 40px; right: 40px }
`;

const srt = (plans) => {
  let t = 0;
  const f = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000); const m = Math.floor(ms / 60000) % 60; const se = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(se).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
  return plans.map(([d, , , v], i) => { const s = `${i + 1}\n${f(t + 0.2)} --> ${f(t + d - 0.2)}\n${v}\n`; t += d; return s; }).join('\n');
};

async function produire(nom, plans, vertical) {
  const dossier = path.join(ICI, `plans-${nom}`);
  fs.mkdirSync(dossier, { recursive: true });
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${plans.map(([, t, c, v]) => plan(t, c, v, vertical)).join('')}</body></html>`;
  fs.writeFileSync(path.join(dossier, 'plans.html'), html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: vertical ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(dossier, 'plans.html'), { waitUntil: 'networkidle' });
  const sections = await p.$$('section.plan');
  for (const [i, s] of sections.entries()) await s.screenshot({ path: path.join(dossier, `plan-${String(i + 1).padStart(2, '0')}.png`) });
  await b.close();
  fs.writeFileSync(path.join(ICI, `SUIVO-${nom}.srt`), srt(plans));

  // Montage : léger zoom sur chaque plan, fondus, piste audio silencieuse (la voix off est à enregistrer)
  const [W, H] = vertical ? [1080, 1920] : [1920, 1080];
  const clips = [];
  plans.forEach(([d], i) => {
    const img = path.join(dossier, `plan-${String(i + 1).padStart(2, '0')}.png`);
    const clip = path.join(dossier, `clip-${String(i + 1).padStart(2, '0')}.mp4`);
    const n = d * FPS;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-i', img, '-vf',
      `scale=${W * 2}:${H * 2},zoompan=z='1+0.03*on/${n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${n}:s=${W}x${H}:fps=${FPS},fade=t=in:st=0:d=0.35,fade=t=out:st=${d - 0.35}:d=0.35,format=yuv420p`,
      '-t', String(d), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', clip]);
    clips.push(clip);
  });
  const liste = path.join(dossier, 'clips.txt');
  fs.writeFileSync(liste, clips.map((c) => `file '${c}'`).join('\n'));
  const sortie = path.join(ICI, `SUIVO-${nom}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', liste, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
    '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-movflags', '+faststart', sortie]);
  clips.forEach((c) => fs.unlinkSync(c));
  fs.unlinkSync(liste);
  return plans.reduce((s, [d]) => s + d, 0);
}

function storyboard(titre, plans, format) {
  let t = 0;
  const lignes = plans.map(([d, type, c, v], i) => {
    const debut = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; t += d;
    const visuel = c.ecrans ? `Écrans ${c.ecrans.join(', ')}` : c.illus ? `Illustration ${c.illus}` : type === 'marque' || type === 'fin' ? 'Logo SUIVO sur vert foncé' : type === 'vignettes' ? '4 vignettes illustrées' : 'Texte animé';
    const texte = c.titre || c.nom || '';
    return `| ${i + 1} | ${debut} | ${d} s | ![](plans-${format}/plan-${String(i + 1).padStart(2, '0')}.png) | ${visuel} | ${texte.replace(/\|/g, '/')} | ${v} |`;
  });
  return `## ${titre}\n\n| # | Début | Durée | Aperçu | Visuel | Texte à l'écran | Voix off |\n|---|---|---|---|---|---|---|\n${lignes.join('\n')}\n\n**Durée totale : ${Math.floor(t / 60)} min ${String(t % 60).padStart(2, '0')} s**\n`;
}

(async () => {
  const d1 = await produire('video-longue-16x9', LONGUE, false);
  const d2 = await produire('video-courte-9x16', COURTE, true);
  fs.writeFileSync(path.join(ICI, 'STORYBOARD.md'), `# Storyboard des vidéos SUIVO\n\nChaque plan : visuel, texte à l'écran et voix off. Les sous-titres sont incrustés dans les vidéos et fournis à part (.srt).\n\n${storyboard('Version longue — 16:9 (jury, partenaires)', LONGUE, 'video-longue-16x9')}\n${storyboard('Version courte — 9:16 (WhatsApp, réseaux sociaux)', COURTE, 'video-courte-9x16')}`);
  fs.writeFileSync(path.join(ICI, 'SCRIPT-VOIX-OFF.md'), `# Script de la voix off\n\nÀ enregistrer par une voix chaleureuse et posée, en français (débit d'environ 140 mots par minute). Chaque réplique correspond à un plan ; respecter les durées indiquées dans le storyboard.\n\n## Version longue (${Math.floor(d1 / 60)} min ${d1 % 60} s)\n\n${LONGUE.map(([d, , , v], i) => `${i + 1}. *(${d} s)* ${v}`).join('\n')}\n\n## Version courte (${d2} s)\n\n${COURTE.map(([d, , , v], i) => `${i + 1}. *(${d} s)* ${v}`).join('\n')}\n`);
  console.log(`Vidéos : longue ${d1} s, courte ${d2} s`);
})().catch((e) => { console.error(e); process.exit(1); });
