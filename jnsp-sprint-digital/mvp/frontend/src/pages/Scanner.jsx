import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Scan du QR d'un reçu : utilise la caméra et le détecteur natif du navigateur quand il existe ;
// sinon, saisie manuelle du numéro.
export default function Scanner() {
  const video = useRef(null);
  const [etat, setEtat] = useState('demarrage');
  const [saisie, setSaisie] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    let flux; let actif = true; let minuterie;
    (async () => {
      if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) { setEtat('indisponible'); return; }
      try {
        flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (!actif) return;
        video.current.srcObject = flux; await video.current.play(); setEtat('scan');
        const detecteur = new window.BarcodeDetector({ formats: ['qr_code'] });
        const boucle = async () => {
          const codes = await detecteur.detect(video.current).catch(() => []);
          const m = codes[0]?.rawValue?.match(/SUI-\d{4}-\d{6}/);
          if (m) nav(`/suivi/${m[0]}`); else minuterie = setTimeout(boucle, 400);
        };
        boucle();
      } catch { setEtat('refus'); }
    })();
    return () => { actif = false; clearTimeout(minuterie); flux?.getTracks().forEach((t) => t.stop()); };
  }, [nav]);

  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Scanner le QR du reçu</h1>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-900">
        <video ref={video} className="h-full w-full object-cover" muted playsInline />
        <div className="absolute inset-10 rounded-2xl border-4 border-orange-500" aria-hidden />
        <p className="absolute inset-x-0 bottom-3 text-center text-sm text-white">
          {etat === 'scan' ? 'Placez le QR code dans le cadre' : etat === 'refus' ? 'Caméra non autorisée' : etat === 'indisponible' ? 'Scan non disponible sur ce téléphone' : 'Ouverture de la caméra…'}
        </p>
      </div>
      <form className="carte space-y-2" onSubmit={(e) => { e.preventDefault(); if (saisie.trim()) nav(`/suivi/${saisie.trim().toUpperCase()}`); }}>
        <label htmlFor="num" className="etiquette">Ou saisissez le numéro inscrit sur le reçu</label>
        <input id="num" className="champ" placeholder="SUI-2026-000001" value={saisie} onChange={(e) => setSaisie(e.target.value)} />
        <button className="btn-primaire w-full">Suivre</button>
      </form>
    </div>
  );
}
