import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, delaiRestant } from '../api';
import { useAuth } from '../auth.jsx';
import { prefs } from '../prefs';
import { BadgeNiveau, BadgeStatut } from '../components/Timeline.jsx';
import { Erreur, Squelette, Vide } from '../components/Etats.jsx';

const FILTRES = [
  ['tous', 'Tous', () => true],
  ['cours', 'En cours', (d) => ['SOUMIS', 'EN_COURS'].includes(d.statut)],
  ['action', 'Action requise', (d) => d.statut === 'ATTENTE_USAGER'],
  ['fin', 'Finalisés', (d) => ['PRET', 'RETIRE'].includes(d.statut)],
];

function CarteDossier({ d, lien }) {
  return (
    <Link to={lien} className="carte block hover:border-vert-600">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm text-slate-500">{d.numero}</span>
        <BadgeStatut statut={d.statut} />
        <BadgeNiveau niveau={d.etape_courante?.niveau} />
      </div>
      <p className="mt-1 font-semibold">{d.procedure.nom}</p>
      {d.beneficiaire && <p className="text-sm text-slate-600">Pour : {d.beneficiaire}</p>}
      {['SOUMIS', 'EN_COURS'].includes(d.statut) && (
        <p className="text-sm text-slate-600">Étape {d.etape_ordre}/{d.etapes.length} · {d.etape_courante.service} · {delaiRestant(d.etape_courante.echeance)}</p>
      )}
      {d.statut === 'ATTENTE_USAGER' && <p className="text-sm font-medium text-orange-700">⚠ {d.message_attente}</p>}
      {d.statut === 'PRET' && <p className="text-sm font-medium text-vert-700">Finalisé — rendez-vous : {d.etapes[0].service}</p>}
      <div className="mt-3 flex gap-1" aria-hidden>
        {d.etapes.map((e) => (
          <span key={e.ordre} className={`h-1.5 flex-1 rounded-full ${e.etat === 'fait' ? 'bg-vert-600' : e.etat === 'en_cours' ? 'bg-orange-500' : 'bg-slate-200'}`} />
        ))}
      </div>
    </Link>
  );
}

export default function MesDossiers() {
  const { token, user } = useAuth();
  const [dossiers, setDossiers] = useState(null);
  const [suivis, setSuivis] = useState([]);
  const [filtre, setFiltre] = useState('tous');
  const [erreur, setErreur] = useState('');
  const charger = () => { setErreur(''); api('/demandes', { token }).then(setDossiers).catch((e) => setErreur(e.message)); };
  useEffect(charger, [token]);
  useEffect(() => {
    Promise.all(prefs.suivis().map((s) => api(`/suivi/${s.numero}`).then((d) => ({ ...d, libelle: s.libelle })).catch(() => null)))
      .then((l) => setSuivis(l.filter(Boolean)));
  }, []);
  const f = FILTRES.find((x) => x[0] === filtre)[2];
  const liste = dossiers?.filter(f);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm text-slate-500">Bonjour {user?.nom || ''}</p>
          <h1 className="text-2xl font-bold">Mes dossiers</h1>
        </div>
        <Link to="/nouvelle-demande" className="btn-primaire">+ Nouvelle demande</Link>
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Filtrer les dossiers">
        {FILTRES.map(([k, l, fn]) => (
          <button key={k} role="tab" aria-selected={filtre === k} onClick={() => setFiltre(k)}
            className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-medium ${filtre === k ? 'border-vert-700 bg-vert-700 text-white' : 'border-slate-300 bg-white text-slate-700'}`}>
            {l}{dossiers && ` (${dossiers.filter(fn).length})`}
          </button>
        ))}
      </div>
      {erreur && <Erreur message={erreur} onReessayer={charger} />}
      {!dossiers && !erreur && <Squelette />}
      {dossiers?.length === 0 && (
        <Vide titre="Aucun dossier pour l'instant" texte="Déposez une demande en ligne, ou suivez un dossier déposé au guichet avec son numéro."
          action={<Link to="/demarches" className="btn-primaire">Voir les démarches</Link>} />
      )}
      {dossiers?.length > 0 && liste.length === 0 && <p className="carte text-slate-600">Aucun dossier dans cette catégorie.</p>}
      <ul className="space-y-3">{liste?.map((d) => <li key={d.numero}><CarteDossier d={d} lien={`/dossier/${d.numero}`} /></li>)}</ul>

      {suivis.length > 0 && (
        <section className="space-y-3 pt-2">
          <h2 className="text-lg font-bold">Dossiers que je suis pour un proche</h2>
          <ul className="space-y-3">{suivis.map((d) => <li key={d.numero}><CarteDossier d={{ ...d, beneficiaire: d.libelle }} lien={`/suivi/${d.numero}`} /></li>)}</ul>
        </section>
      )}
    </div>
  );
}
