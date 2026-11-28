import { useEffect } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import { prefs } from './prefs';
import { t } from './i18n';
import { BandeauHorsLigne } from './components/Etats.jsx';
import Accueil from './pages/Accueil.jsx';
import Bienvenue from './pages/Bienvenue.jsx';
import Langue from './pages/Langue.jsx';
import Suivi from './pages/Suivi.jsx';
import Scanner from './pages/Scanner.jsx';
import Connexion from './pages/Connexion.jsx';
import MesDossiers from './pages/MesDossiers.jsx';
import Demarches, { Demarche } from './pages/Demarches.jsx';
import NouvelleDemande from './pages/NouvelleDemande.jsx';
import Depot from './pages/Depot.jsx';
import Dossier from './pages/Dossier.jsx';
import Notifications from './pages/Notifications.jsx';
import Profil from './pages/Profil.jsx';
import Aide from './pages/Aide.jsx';
import AgentFile from './pages/AgentFile.jsx';
import Guichet from './pages/Guichet.jsx';
import Pilotage from './pages/Pilotage.jsx';

function Protege({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/connexion" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function Entete() {
  const { user, deconnexion } = useAuth();
  const nav = useNavigate();
  const lien = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-vert-50 hover:bg-white/10'}`;
  const estAgent = user && ['agent', 'admin'].includes(user.role);
  return (
    <header className="bg-vert-800 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link to="/" className="mr-auto flex items-center gap-2 text-lg font-extrabold tracking-tight" aria-label="SUIVO, accueil">
          <img src="/icon.svg" alt="" className="h-8 w-8" /> SUIVO
        </Link>
        <nav className="flex flex-wrap items-center gap-1" aria-label="Navigation principale">
          {user?.role === 'usager' && <NavLink to="/mes-dossiers" className={`${lien({})} hidden sm:inline-flex`}>Mes dossiers</NavLink>}
          {estAgent && <NavLink to="/agent" className={lien}>File</NavLink>}
          {estAgent && <NavLink to="/agent/guichet" className={lien}>Guichet</NavLink>}
          {estAgent && <NavLink to="/pilotage" className={lien}>Pilotage</NavLink>}
          {user ? (
            estAgent && <button className="rounded-lg px-3 py-2 text-sm text-vert-50 hover:bg-white/10" onClick={() => { deconnexion(); nav('/'); }}>Déconnexion</button>
          ) : (
            <NavLink to="/connexion" className={lien}>Se connecter</NavLink>
          )}
          {!estAgent && <NavLink to="/aide" className={lien} aria-label="Aide">?</NavLink>}
        </nav>
      </div>
    </header>
  );
}

// Barre d'onglets mobile de l'usager (zones tactiles de 56 px)
function BarreOnglets() {
  const { user } = useAuth();
  if (user?.role !== 'usager') return null;
  const onglets = [['/mes-dossiers', '📂', t('nav.dossiers')], ['/demarches', '🗂️', t('nav.demarches')], ['/notifications', '🔔', t('nav.notifications')], ['/profil', '👤', t('nav.profil')]];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white sm:hidden" aria-label="Onglets">
      <ul className="grid grid-cols-4">
        {onglets.map(([to, icone, libelle]) => (
          <li key={to}>
            <NavLink to={to} className={({ isActive }) => `flex min-h-[56px] flex-col items-center justify-center text-xs font-medium ${isActive ? 'text-vert-700' : 'text-slate-500'}`}>
              <span aria-hidden className="text-lg leading-none">{icone}</span>{libelle}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  useEffect(() => { prefs.appliquerAccessibilite(); }, []);
  const plein = pathname === '/bienvenue';
  return (
    <div className="flex min-h-screen flex-col">
      {!plein && <Entete />}
      <BandeauHorsLigne />
      <main className={`mx-auto w-full max-w-5xl flex-1 ${plein ? '' : 'px-4 py-6'} ${user?.role === 'usager' ? 'pb-24 sm:pb-6' : ''}`}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/bienvenue" element={<Bienvenue />} />
          <Route path="/langue" element={<Langue />} />
          <Route path="/suivi" element={<Suivi />} />
          <Route path="/suivi/:numero" element={<Suivi />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/demarches" element={<Demarches />} />
          <Route path="/demarches/:code" element={<Demarche />} />
          <Route path="/aide" element={<Aide />} />
          <Route path="/mes-dossiers" element={<Protege><MesDossiers /></Protege>} />
          <Route path="/nouvelle-demande" element={<Protege><NouvelleDemande /></Protege>} />
          <Route path="/depot/:numero" element={<Protege><Depot /></Protege>} />
          <Route path="/dossier/:numero" element={<Protege><Dossier /></Protege>} />
          <Route path="/notifications" element={<Protege><Notifications /></Protege>} />
          <Route path="/profil" element={<Protege><Profil /></Protege>} />
          <Route path="/agent" element={<Protege roles={['agent', 'admin']}><AgentFile /></Protege>} />
          <Route path="/agent/guichet" element={<Protege roles={['agent', 'admin']}><Guichet /></Protege>} />
          <Route path="/pilotage" element={<Protege roles={['agent', 'admin']}><Pilotage /></Protege>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!plein && (
        <footer className="hidden border-t border-slate-200 py-4 text-center text-xs text-slate-500 sm:block">
          SUIVO · JNSP Sprint Digital 2026 · Données fictives
        </footer>
      )}
      <BarreOnglets />
    </div>
  );
}
