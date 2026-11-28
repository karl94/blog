import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth.jsx';
import { Erreur, Squelette } from '../components/Etats.jsx';

const ETAPES = ['Démarche', 'Pièces', 'Confirmation'];

export default function NouvelleDemande() {
  const { token } = useAuth();
  const [params] = useSearchParams();
  const [procedures, setProcedures] = useState(null);
  const [etape, setEtape] = useState(0);
  const [choix, setChoix] = useState(null);
  const [pourTiers, setPourTiers] = useState(false);
  const [beneficiaire, setBeneficiaire] = useState('');
  const [modePieces, setModePieces] = useState('guichet');
  const [coches, setCoches] = useState({});
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    api('/procedures').then((l) => {
      setProcedures(l);
      const pre = l.find((p) => p.code === params.get('demarche'));
      if (pre) { setChoix(pre.id); setEtape(1); }
    }).catch((e) => setErreur(e.message));
  }, [params]);
  const p = procedures?.find((x) => x.id === choix);

  async function deposer() {
    setEnvoi(true); setErreur('');
    try {
      const r = await api('/demandes', { method: 'POST', token, body: { procedure_id: choix, beneficiaire: pourTiers ? beneficiaire : null } });
      nav(`/depot/${r.numero}`);
    } catch (e) { setErreur(e.message); setEnvoi(false); }
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">Nouvelle demande</h1>
      <ol className="flex gap-2" aria-label="Progression">
        {ETAPES.map((l, i) => (
          <li key={l} className="flex-1" aria-current={i === etape ? 'step' : undefined}>
            <div className={`h-1.5 rounded-full ${i < etape ? 'bg-vert-700' : i === etape ? 'bg-orange-500' : 'bg-slate-200'}`} />
            <span className={`mt-1 block text-xs ${i === etape ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>{i + 1}. {l}</span>
          </li>
        ))}
      </ol>
      {erreur && <Erreur message={erreur} />}
      {!procedures && !erreur && <Squelette lignes={3} />}

      {etape === 0 && procedures && (
        <fieldset className="space-y-2">
          <legend className="etiquette">Quelle démarche souhaitez-vous faire ?</legend>
          {procedures.map((x) => (
            <label key={x.id} className={`carte flex cursor-pointer items-start gap-3 ${choix === x.id ? 'border-vert-600 ring-4 ring-vert-100' : ''}`}>
              <input type="radio" name="proc" className="mt-1 h-5 w-5 accent-vert-700" checked={choix === x.id} onChange={() => setChoix(x.id)} />
              <span><span className="block font-semibold">{x.nom}</span><span className="text-sm text-slate-600">{x.etapes.length} étapes · {x.etapes[0].organisme}</span></span>
            </label>
          ))}
          <button className="btn-primaire w-full" disabled={!choix} onClick={() => setEtape(1)}>Continuer</button>
        </fieldset>
      )}

      {etape === 1 && p && (
        <div className="space-y-3">
          <div className="carte">
            <h2 className="font-semibold">{p.nom} : pièces à fournir</h2>
            <ul className="mt-2 space-y-1">
              {p.pieces.map((x) => (
                <li key={x}><label className="flex min-h-tactile items-center gap-3 text-sm">
                  <input type="checkbox" className="h-5 w-5 accent-vert-700" checked={!!coches[x]} onChange={(e) => setCoches({ ...coches, [x]: e.target.checked })} />{x}
                </label></li>
              ))}
            </ul>
          </div>
          <fieldset className="carte space-y-2">
            <legend className="font-semibold">Comment fournir les pièces ?</legend>
            <label className="flex min-h-tactile items-center gap-3"><input type="radio" name="mode" className="h-5 w-5 accent-vert-700" checked={modePieces === 'guichet'} onChange={() => setModePieces('guichet')} />Je les apporterai au guichet</label>
            <label className="flex min-h-tactile items-center gap-3 text-slate-500"><input type="radio" name="mode" disabled className="h-5 w-5" />Les photographier ici <span className="rounded-full bg-orange-100 px-2 text-xs font-semibold text-orange-700">Prévu</span></label>
          </fieldset>
          <div className="carte space-y-2">
            <label className="flex min-h-tactile items-center gap-3 font-semibold">
              <input type="checkbox" className="h-5 w-5 accent-vert-700" checked={pourTiers} onChange={(e) => setPourTiers(e.target.checked)} />
              Je fais cette demande pour le compte d'une autre personne
            </label>
            {pourTiers && (
              <div>
                <label htmlFor="benef" className="etiquette">Pour qui ? (ex. : les enfants mineurs de feu M. Koné)</label>
                <input id="benef" className="champ" value={beneficiaire} onChange={(e) => setBeneficiaire(e.target.value)} maxLength={120} />
                <p className="mt-1 text-xs text-slate-500">Vous agissez comme représentant légal ou aidant. Le document de tutelle peut être demandé.</p>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-secondaire" onClick={() => setEtape(0)}>Retour</button>
            <button className="btn-primaire" disabled={pourTiers && !beneficiaire.trim()} onClick={() => setEtape(2)}>Continuer</button>
          </div>
        </div>
      )}

      {etape === 2 && p && (
        <div className="space-y-3">
          <div className="carte space-y-2">
            <h2 className="font-semibold">Vérifiez votre demande</h2>
            <p><span className="text-slate-500">Démarche :</span> <b>{p.nom}</b></p>
            {pourTiers && <p><span className="text-slate-500">Pour le compte de :</span> <b>{beneficiaire}</b></p>}
            <p><span className="text-slate-500">Pièces :</span> {modePieces === 'guichet' ? 'apportées au guichet' : 'jointes'}</p>
            <ol className="mt-2 space-y-1 text-sm text-slate-700">
              {p.etapes.map((e) => <li key={e.ordre}>{e.ordre}. {e.nom} — {e.service}</li>)}
            </ol>
          </div>
          <p className="text-sm text-slate-600">Vous recevrez un numéro de suivi et un SMS à chaque étape.</p>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-secondaire" onClick={() => setEtape(1)}>Retour</button>
            <button className="btn-primaire" onClick={deposer} disabled={envoi}>{envoi ? 'Envoi…' : 'Déposer'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
