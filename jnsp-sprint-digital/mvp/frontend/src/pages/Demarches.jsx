import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { Erreur, Squelette } from '../components/Etats.jsx';

const ICONES = { CAPITAL_DECES: '🕊️', TITRE_FONCIER: '🏡', ETAT_FONCIER: '📜', ACTE_NAISSANCE: '👶', PERMIS_CONSTRUIRE: '🏗️' };

export default function Demarches() {
  const [liste, setListe] = useState(null);
  const [erreur, setErreur] = useState('');
  const [q, setQ] = useState('');
  const charger = () => { setErreur(''); api('/procedures').then(setListe).catch((e) => setErreur(e.message)); };
  useEffect(charger, []);
  const filtre = liste?.filter((p) => p.nom.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Les démarches</h1>
      <label htmlFor="q" className="sr-only">Rechercher une démarche</label>
      <input id="q" className="champ" placeholder="Rechercher : foncier, décès, naissance…" value={q} onChange={(e) => setQ(e.target.value)} />
      {erreur && <Erreur message={erreur} onReessayer={charger} />}
      {!liste && !erreur && <Squelette lignes={4} />}
      <ul className="space-y-3">
        {filtre?.map((p) => (
          <li key={p.id}>
            <Link to={`/demarches/${p.code}`} className="carte flex items-center gap-3 hover:border-vert-600">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-vert-50 text-2xl" aria-hidden>{ICONES[p.code] || '📄'}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{p.nom}</span>
                <span className="text-sm text-slate-600">{p.etapes.length} étapes · {[...new Set(p.etapes.map((e) => e.organisme))].join(', ')}</span>
              </span>
              <span aria-hidden className="text-slate-400">›</span>
            </Link>
          </li>
        ))}
      </ul>
      {filtre?.length === 0 && <p className="text-slate-600">Aucune démarche ne correspond. Essayez un autre mot.</p>}
    </div>
  );
}

export function Demarche() {
  const { code } = useParams();
  const { user } = useAuth();
  const [p, setP] = useState(null);
  useEffect(() => { api('/procedures').then((l) => setP(l.find((x) => x.code === code) || false)); }, [code]);
  if (p === null) return <Squelette lignes={2} />;
  if (p === false) return <Erreur message="Démarche introuvable." />;
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Link to="/demarches" className="text-sm text-vert-700 underline">← Toutes les démarches</Link>
      <div className="flex items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-vert-50 text-3xl" aria-hidden>{ICONES[p.code] || '📄'}</span>
        <h1 className="text-2xl font-bold">{p.nom}</h1>
      </div>
      <p className="text-slate-700">{p.description}</p>
      <div className="carte">
        <h2 className="font-semibold">Pièces à préparer</h2>
        <ul className="mt-2 space-y-1.5">{p.pieces.map((x) => <li key={x} className="flex gap-2 text-sm"><span className="text-vert-700">☐</span>{x}</li>)}</ul>
      </div>
      <div className="carte">
        <h2 className="font-semibold">Le parcours de votre dossier</h2>
        <ol className="mt-3 space-y-3">
          {p.etapes.map((e) => (
            <li key={e.ordre} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-vert-700 text-sm font-bold text-white">{e.ordre}</span>
              <span><span className="block font-medium">{e.nom}</span><span className="text-sm text-slate-600">{e.service} · {e.organisme}</span></span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-slate-600">Délai prévu : {p.delai_total_jours} jours ouvrés (indicatif, fixé par l'administration).</p>
      </div>
      <Link to={user ? `/nouvelle-demande?demarche=${p.code}` : '/connexion'} className="btn-primaire w-full">Faire cette demande</Link>
      <p className="text-center text-sm text-slate-600">Sans smartphone ? Présentez-vous au guichet : l'agent enregistre votre demande et vous remet un reçu avec QR.</p>
    </div>
  );
}
