import { useEffect, useState } from 'react';
import { t } from '../i18n';

// Chargement : squelettes gris plutôt qu'un écran blanc
export function Squelette({ lignes = 3 }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Chargement">
      {Array.from({ length: lignes }).map((_, i) => (
        <div key={i} className="carte animate-pulse">
          <div className="h-3 w-1/3 rounded bg-slate-200" />
          <div className="mt-3 h-4 w-2/3 rounded bg-slate-200" />
          <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export function Vide({ illustration = '/illustrations/colis-suivi.svg', titre, texte, action }) {
  return (
    <div className="carte flex flex-col items-center py-8 text-center">
      <img src={illustration} alt="" className="h-28 w-28" />
      <p className="mt-3 text-lg font-semibold">{titre}</p>
      {texte && <p className="mt-1 max-w-xs text-sm text-slate-600">{texte}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Erreur({ message, onReessayer }) {
  return (
    <div role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
      <p className="font-semibold">Un problème est survenu</p>
      <p className="text-sm">{message}</p>
      {onReessayer && <button className="mt-2 text-sm font-semibold underline" onClick={onReessayer}>Réessayer</button>}
    </div>
  );
}

// Bandeau hors connexion (l'application reste consultable grâce au cache)
export function BandeauHorsLigne() {
  const [horsLigne, setHorsLigne] = useState(typeof navigator !== 'undefined' && !navigator.onLine);
  useEffect(() => {
    const maj = () => setHorsLigne(!navigator.onLine);
    window.addEventListener('online', maj); window.addEventListener('offline', maj);
    return () => { window.removeEventListener('online', maj); window.removeEventListener('offline', maj); };
  }, []);
  if (!horsLigne) return null;
  return <div role="status" className="bg-slate-800 px-4 py-2 text-center text-sm text-white">⚡ {t('hors_ligne')}</div>;
}
