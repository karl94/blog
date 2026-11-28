import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { prefs } from '../prefs';

const ECRANS = [
  ['/illustrations/scene-1-guichet.svg', 'Fini les allers-retours', 'Plus besoin de revenir au guichet pour demander où en est votre dossier.'],
  ['/illustrations/colis-suivi.svg', 'Suivez votre dossier comme un colis', 'Un numéro, chaque étape, le service qui le traite et le délai restant.'],
  ['/illustrations/avatar-konan.svg', 'Même sans smartphone', 'Reçu avec QR au guichet, SMS à chaque étape. Un proche peut suivre pour vous.'],
];

export default function Bienvenue() {
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const fin = () => { prefs.set('suivo_intro_vue', true); nav('/langue'); };
  const [img, titre, texte] = ECRANS[i];
  return (
    <div className="flex min-h-screen flex-col bg-vert-900 px-6 pb-8 pt-10 text-white">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-lg font-extrabold"><img src="/icon.svg" alt="" className="h-8 w-8" /> SUIVO</span>
        <button className="min-h-tactile px-2 text-sm text-vert-100 underline" onClick={fin}>Passer</button>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="flex h-56 w-56 items-center justify-center rounded-[2rem] bg-white/95 p-4"><img src={img} alt="" className="max-h-full" /></div>
        <h1 className="mt-8 text-2xl font-extrabold">{titre}</h1>
        <p className="mt-3 max-w-xs text-vert-100">{texte}</p>
      </div>
      <div className="mb-6 flex justify-center gap-2" role="img" aria-label={`Écran ${i + 1} sur ${ECRANS.length}`}>
        {ECRANS.map((_, k) => <span key={k} className={`h-2.5 rounded-full ${k === i ? 'w-8 bg-orange-500' : 'w-2.5 bg-white/40'}`} />)}
      </div>
      <button className="btn bg-orange-500 font-bold text-vert-900 hover:bg-orange-600" onClick={() => (i < ECRANS.length - 1 ? setI(i + 1) : fin())}>
        {i < ECRANS.length - 1 ? 'Suivant' : 'Commencer'}
      </button>
    </div>
  );
}
