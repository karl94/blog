// Préférences locales (par appareil) : accessibilité, langue, dossiers suivis pour un proche, introduction vue.
const lire = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage indisponible */ } };

export const prefs = {
  get: lire,
  set: ecrire,
  appliquerAccessibilite() {
    const a = lire('suivo_acces', { grandePolice: false, contraste: false });
    document.documentElement.classList.toggle('grande-police', !!a.grandePolice);
    document.documentElement.classList.toggle('contraste', !!a.contraste);
    return a;
  },
  suivis: () => lire('suivo_suivis', []),
  suivre(numero, libelle) {
    const l = lire('suivo_suivis', []).filter((x) => x.numero !== numero);
    ecrire('suivo_suivis', [{ numero, libelle }, ...l].slice(0, 10));
  },
  nePlusSuivre(numero) { ecrire('suivo_suivis', lire('suivo_suivis', []).filter((x) => x.numero !== numero)); },
};
