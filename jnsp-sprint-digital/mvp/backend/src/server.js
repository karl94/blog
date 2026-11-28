const app = require('./app');

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => console.log(`SUIVO API prête sur http://localhost:${PORT}`));

// Escalade automatique des dossiers en retard, toutes les heures
const { tx } = require('./db');
const { verifierRetards } = require('./demandes');
const verifier = () => tx((c) => verifierRetards(c)).then((n) => n && console.log(`Escalade : ${n} dossier(s) en retard signalé(s)`)).catch((e) => console.error('Escalade', e.message));
setInterval(verifier, 60 * 60 * 1000).unref();
setTimeout(verifier, 5000).unref();
