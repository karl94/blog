import { useEffect, useState } from 'react';
import { api } from '../api';

const FAQ = [
  ['Où trouver mon numéro de suivi ?', 'Il est envoyé par SMS au dépôt et inscrit sur votre reçu, sous la forme SUI-2026-000123.'],
  ['Je n\'ai pas de smartphone : comment suivre mon dossier ?', 'Vous recevez un SMS à chaque étape. Un proche peut aussi suivre votre dossier avec le numéro. Le code USSD est prévu pour le pilote.'],
  ['On me demande une pièce : que faire ?', 'Ouvrez le dossier et répondez directement, ou déposez la pièce au guichet. Le délai est suspendu pendant ce temps.'],
  ['Mon dossier est en retard : que faire ?', 'Quand le délai prévu est dépassé, un bouton « Relancer » alerte le service responsable (une fois toutes les 48 h).'],
  ['Mes données sont-elles protégées ?', 'Oui : seules les administrations qui traitent votre demande y ont accès et chaque action est tracée.'],
];

export default function Aide() {
  const [services, setServices] = useState([]);
  useEffect(() => { api('/services').then(setServices).catch(() => {}); }, []);
  const guichets = services.filter((s) => /guichet/i.test(s.nom));
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">Aide</h1>
      <section className="space-y-2">
        {FAQ.map(([q, r]) => (
          <details key={q} className="carte">
            <summary className="min-h-tactile cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-sm text-slate-700">{r}</p>
          </details>
        ))}
      </section>
      <section className="carte">
        <h2 className="font-semibold">Guichets où déposer et retirer</h2>
        <ul className="mt-2 space-y-2 text-sm">{guichets.map((g) => <li key={g.id} className="flex gap-2"><span aria-hidden>📍</span><span><b>{g.nom}</b><br />{g.organisme}</span></li>)}</ul>
      </section>
      <section className="carte">
        <h2 className="font-semibold">Nous contacter</h2>
        <p className="text-sm text-slate-700">Assistance par téléphone et WhatsApp : numéro communiqué au lancement du pilote.</p>
      </section>
    </div>
  );
}
