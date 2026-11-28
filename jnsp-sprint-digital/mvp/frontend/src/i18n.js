// Structure prête pour les langues locales. Seul le français est traduit pour l'instant :
// les autres langues retombent sur le français et sont signalées « prévu » dans l'interface.
const LANGUES = [
  { code: 'fr', nom: 'Français', disponible: true },
  { code: 'dioula', nom: 'Dioula', disponible: false },
  { code: 'baoule', nom: 'Baoulé', disponible: false },
];

const TEXTES = {
  fr: {
    'nav.dossiers': 'Mes dossiers', 'nav.demarches': 'Démarches', 'nav.notifications': 'Alertes', 'nav.profil': 'Profil',
    'hors_ligne': 'Vous êtes hors connexion : les dernières informations connues sont affichées.',
  },
};

const lireLangue = () => { try { return localStorage.getItem('suivo_langue') || 'fr'; } catch { return 'fr'; } };
export const t = (cle) => (TEXTES[lireLangue()] || TEXTES.fr)[cle] || TEXTES.fr[cle] || cle;
export { LANGUES, lireLangue };
