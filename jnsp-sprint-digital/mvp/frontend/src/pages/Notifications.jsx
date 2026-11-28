import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, dateFr } from '../api';
import { useAuth } from '../auth.jsx';
import { Erreur, Squelette, Vide } from '../components/Etats.jsx';

const type = (m) => (/action requise/i.test(m) ? ['⚠️', 'bg-orange-100'] : /finalisé/i.test(m) ? ['✅', 'bg-vert-100'] : /dépassé|retard/i.test(m) ? ['⏰', 'bg-red-100'] : ['📍', 'bg-vert-50']);

export default function Notifications() {
  const { token } = useAuth();
  const [liste, setListe] = useState(null);
  const [erreur, setErreur] = useState('');
  useEffect(() => { api('/notifications', { token }).then(setListe).catch((e) => setErreur(e.message)); }, [token]);
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-bold">Alertes</h1>
        <Link to="/profil#notifications" className="text-sm text-vert-700 underline">Préférences</Link>
      </div>
      {erreur && <Erreur message={erreur} />}
      {!liste && !erreur && <Squelette />}
      {liste?.length === 0 && <Vide titre="Aucune alerte pour l'instant" texte="Vous serez prévenu à chaque étape de vos dossiers." />}
      <ul className="space-y-2">
        {liste?.map((n) => {
          const [ic, fond] = type(n.message);
          return (
            <li key={n.id} className="carte flex gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${fond}`} aria-hidden>{ic}</span>
              <div className="min-w-0">
                <p className="text-sm">{n.message.replace(/ https?:\/\/\S+$/, '')}</p>
                <p className="mt-1 text-xs text-slate-500">{dateFr(n.cree_le, true)} · {n.canal === 'whatsapp' ? 'WhatsApp' : 'SMS'}
                  {n.numero && <> · <Link to={`/dossier/${n.numero}`} className="text-vert-700 underline">voir le dossier</Link></>}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
