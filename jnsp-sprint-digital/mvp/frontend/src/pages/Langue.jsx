import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LANGUES, lireLangue } from '../i18n';
import { prefs } from '../prefs';

export default function Langue() {
  const [choix, setChoix] = useState(lireLangue());
  const nav = useNavigate();
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Choisissez votre langue</h1>
      <p className="text-slate-600">Vous pourrez la changer à tout moment dans votre profil.</p>
      <div className="space-y-2" role="radiogroup" aria-label="Langue">
        {LANGUES.map((l) => (
          <button key={l.code} role="radio" aria-checked={choix === l.code} disabled={!l.disponible}
            onClick={() => setChoix(l.code)}
            className={`carte flex w-full min-h-tactile items-center justify-between text-left ${choix === l.code ? 'border-vert-600 ring-4 ring-vert-100' : ''} disabled:opacity-60`}>
            <span className="text-lg font-semibold">{l.nom}</span>
            {l.disponible ? (choix === l.code && <span className="text-vert-700">✓</span>)
              : <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700">Prévu</span>}
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-500">Les messages vocaux en dioula et en baoulé sont prévus pour le pilote.</p>
      <button className="btn-primaire w-full" onClick={() => { prefs.set('suivo_langue', choix); try { localStorage.setItem('suivo_langue', choix); } catch { /* */ } nav('/'); }}>Continuer</button>
    </div>
  );
}
