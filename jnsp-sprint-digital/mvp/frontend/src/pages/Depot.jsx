import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import QRCode from 'qrcode';

export default function Depot() {
  const { numero } = useParams();
  const [qr, setQr] = useState('');
  const lien = `${window.location.origin}/suivi/${numero}`;
  useEffect(() => { QRCode.toDataURL(lien, { width: 360, margin: 1 }).then(setQr); }, [lien]);
  const partage = `https://wa.me/?text=${encodeURIComponent(`Mon dossier SUIVO : ${numero}. Suivez-le ici : ${lien}`)}`;
  return (
    <div className="mx-auto max-w-md space-y-4 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-vert-700 text-3xl text-white" aria-hidden>✓</div>
      <h1 className="text-2xl font-bold">Demande enregistrée</h1>
      <p className="text-slate-600">Conservez ce numéro : il vous permet de suivre votre dossier, à vous ou à un proche.</p>
      <div className="carte">
        <p className="text-sm text-slate-500">Numéro de suivi</p>
        <p className="font-mono text-3xl font-bold tracking-wide">{numero}</p>
        {qr && <img src={qr} alt={`QR code du dossier ${numero}`} className="mx-auto mt-3 h-40 w-40" />}
        <p className="mt-2 text-sm text-slate-600">Un SMS de confirmation vous a été envoyé.</p>
      </div>
      <a href={partage} target="_blank" rel="noreferrer" className="btn w-full bg-[#1E8E4E] text-white">Partager le numéro sur WhatsApp</a>
      <Link to={`/dossier/${numero}`} className="btn-primaire w-full">Voir mon dossier</Link>
      <Link to="/mes-dossiers" className="block text-sm text-vert-700 underline">Retour à mes dossiers</Link>
    </div>
  );
}
