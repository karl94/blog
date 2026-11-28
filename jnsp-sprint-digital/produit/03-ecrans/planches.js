// Assemble les écrans capturés en planches PDF (A4 paysage, 4 écrans par page, avec leur titre)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ICI = __dirname;
const ecrans = JSON.parse(fs.readFileSync(path.join(ICI, 'ecrans.json'), 'utf8'));
const groupes = [
  ['A. Usager', (n) => +n.slice(0, 2) <= 29],
  ['B. Agent', (n) => +n.slice(0, 2) >= 30 && +n.slice(0, 2) <= 34],
  ['C. Chef de service', (n) => n.startsWith('35')],
  ['D. Canaux sans smartphone', (n) => +n.slice(0, 2) >= 36],
];
let pages = `<section class="page couv"><img src="../02-identite/logo/suivo-logo-horizontal-negatif.svg"><h1>Écrans mobiles</h1><p>${ecrans.length} écrans · format de référence 360 × 800 · captures de l'application</p></section>`;
for (const [titre, filtre] of groupes) {
  const liste = ecrans.filter(([n]) => filtre(n));
  for (let i = 0; i < liste.length; i += 4) {
    pages += `<section class="page"><h2>${titre}${liste.length > 4 ? ` (${i / 4 + 1}/${Math.ceil(liste.length / 4)})` : ''}</h2><div class="grille">${liste.slice(i, i + 4).map(([n, t]) =>
      `<figure><div class="cadre${+n.slice(0, 2) >= 36 ? ' libre' : ''}"><img src="png/${n}.png" alt="${t}"></div><figcaption><b>${n.slice(0, 2)}</b> · ${t}</figcaption></figure>`).join('')}</div></section>`;
  }
}
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>SUIVO — Écrans mobiles</title><style>
  @page { size: A4 landscape; margin: 0 } * { box-sizing: border-box } body { margin: 0; font-family: Inter, sans-serif; color: #0F172A }
  .page { width: 297mm; height: 210mm; padding: 12mm 14mm; page-break-after: always; overflow: hidden; position: relative }
  .page::after { content: 'SUIVO · Écrans mobiles'; position: absolute; bottom: 6mm; left: 14mm; font-size: 8pt; color: #64748B }
  .couv { background: #0C3320; color: #fff; display: flex; flex-direction: column; justify-content: center } .couv img { width: 130mm } .couv h1 { font-size: 36pt; margin: 6mm 0 2mm }
  h2 { color: #17603C; font-size: 18pt; margin: 0 0 5mm } .grille { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8mm }
  .cadre { height: 138mm; border: 2.5mm solid #111827; border-radius: 7mm; overflow: hidden; background: #fff } .cadre img { width: 100%; display: block } .cadre.libre { aspect-ratio: auto; border: 0; border-radius: 0; background: none; max-height: 160mm } .cadre.libre img { max-height: 160mm; object-fit: contain }
  figcaption { font-size: 8.5pt; margin-top: 2mm; color: #334155 }
</style></head><body>${pages}</body></html>`;
fs.writeFileSync(path.join(ICI, 'planches.html'), html);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(ICI, 'planches.html'), { waitUntil: 'networkidle' });
  await p.pdf({ path: path.join(ICI, 'SUIVO-ecrans-mobiles.pdf'), width: '297mm', height: '210mm', printBackground: true });
  await b.close(); console.log('planches OK');
})();
