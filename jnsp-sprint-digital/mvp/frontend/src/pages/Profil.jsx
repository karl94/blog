import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { prefs } from '../prefs';
import { LANGUES, lireLangue } from '../i18n';

function Interrupteur({ id, libelle, detail, actif, onChange }) {
  return (
    <label htmlFor={id} className="flex min-h-tactile cursor-pointer items-center justify-between gap-3 py-2">
      <span><span className="block font-medium">{libelle}</span>{detail && <span className="text-sm text-slate-600">{detail}</span>}</span>
      <input id={id} type="checkbox" role="switch" className="peer sr-only" checked={actif} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden className={`relative h-7 w-12 shrink-0 rounded-full transition ${actif ? 'bg-vert-700' : 'bg-slate-300'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${actif ? 'left-6' : 'left-1'}`} />
      </span>
    </label>
  );
}

export default function Profil() {
  const { token, user, deconnexion } = useAuth();
  const nav = useNavigate();
  const [moi, setMoi] = useState(null);
  const [acces, setAcces] = useState(prefs.get('suivo_acces', { grandePolice: false, contraste: false }));
  const [message, setMessage] = useState('');
  useEffect(() => { api('/moi', { token }).then(setMoi); }, [token]);
  const majAcces = (a) => { setAcces(a); prefs.set('suivo_acces', a); prefs.appliquerAccessibilite(); };
  const canal = async (c) => { await api('/moi', { method: 'PATCH', token, body: { canal_prefere: c } }); setMoi({ ...moi, canal_prefere: c }); setMessage('Préférence enregistrée.'); };
  const langue = LANGUES.find((l) => l.code === lireLangue());
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="carte flex items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-vert-700 text-xl font-bold text-white">{(user?.nom || '?')[0]}</span>
        <div><p className="text-lg font-semibold">{moi?.nom || user?.nom}</p><p className="text-sm text-slate-600">{moi?.telephone}</p></div>
      </div>
      <section className="carte" id="notifications">
        <h2 className="font-semibold">Recevoir mes alertes par</h2>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Canal des alertes">
          {[['sms', 'SMS'], ['whatsapp', 'WhatsApp']].map(([c, l]) => (
            <button key={c} role="radio" aria-checked={moi?.canal_prefere === c} onClick={() => canal(c)}
              className={`btn ${moi?.canal_prefere === c ? 'bg-vert-700 text-white' : 'border border-slate-300 bg-white'}`}>{l}</button>
          ))}
        </div>
        {message && <p role="status" className="mt-2 text-sm text-vert-700">{message}</p>}
      </section>
      <section className="carte divide-y divide-slate-100">
        <h2 className="pb-2 font-semibold">Accessibilité</h2>
        <Interrupteur id="police" libelle="Grande police" detail="Agrandit tous les textes" actif={acces.grandePolice} onChange={(v) => majAcces({ ...acces, grandePolice: v })} />
        <Interrupteur id="contraste" libelle="Contraste élevé" detail="Textes plus foncés, bordures marquées" actif={acces.contraste} onChange={(v) => majAcces({ ...acces, contraste: v })} />
        <Link to="/langue" className="flex min-h-tactile items-center justify-between py-2"><span className="font-medium">Langue</span><span className="text-slate-600">{langue?.nom} ›</span></Link>
      </section>
      <section className="carte text-sm text-slate-700">
        <h2 className="mb-1 text-base font-semibold">Vos données</h2>
        <p>SUIVO n'utilise que votre numéro, votre nom et vos dossiers. Elles ne sont ni vendues ni partagées en dehors des administrations qui traitent vos demandes. Chaque consultation est tracée.</p>
        <p className="mt-2 text-slate-500">{moi?.consentement_le ? 'Vous avez accepté la politique de confidentialité.' : 'Consentement à confirmer lors de votre prochaine connexion.'}</p>
      </section>
      <button className="btn-secondaire w-full" onClick={() => { deconnexion(); nav('/'); }}>Se déconnecter</button>
    </div>
  );
}
