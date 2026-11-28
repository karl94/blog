// Généré par generer.js à partir de tokens.json — ne pas modifier à la main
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
