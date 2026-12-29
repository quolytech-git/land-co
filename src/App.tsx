import { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const SatnetPage = lazy(() =>
  import('./pages/SatnetPage').then((m) => ({ default: m.SatnetPage }))
);
const NetworkServicePage = lazy(() =>
  import('./pages/NetworkServicePage').then((m) => ({
    default: m.NetworkServicePage,
  }))
);
const LaserTechPage = lazy(() =>
  import('./pages/LaserTechPage').then((m) => ({ default: m.LaserTechPage }))
);
const TopconPage = lazy(() =>
  import('./pages/TopconPage').then((m) => ({ default: m.TopconPage }))
);
const PartnersPage = lazy(() =>
  import('./pages/PartnersPage').then((m) => ({ default: m.PartnersPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
        <Route path="/shtepi" element={<HomePage />} />
        <Route path="/sht%C3%ABpi" element={<HomePage />} />

        <Route path="/rreth-nesh" element={<AboutPage />} />
        <Route path="/rreth_nesh" element={<AboutPage />} />

        <Route path="/projekte" element={<ProjectsPage />} />

        <Route path="/satnet" element={<SatnetPage />} />
        <Route path="/satnet_live_rtk_cors_network" element={<SatnetPage />} />

        <Route path="/sherbim-rrjeti" element={<NetworkServicePage />} />
        <Route path="/sherbim_rrjeti" element={<NetworkServicePage />} />
        <Route path="/sh%C3%ABrbim_rrjeti" element={<NetworkServicePage />} />

        <Route path="/produkte-lasertech" element={<LaserTechPage />} />
        <Route path="/produkte_lasertech" element={<LaserTechPage />} />

        <Route path="/produkte-topcon" element={<TopconPage />} />
        <Route path="/produkte_topcon" element={<TopconPage />} />

        <Route path="/partnere" element={<PartnersPage />} />
        <Route path="/partner%C3%AB" element={<PartnersPage />} />

        <Route path="/kontakt" element={<ContactPage />} />

        {/* Legacy convenience redirects */}
        <Route path="/about" element={<Navigate to="/rreth-nesh" replace />} />
        <Route path="/projects" element={<Navigate to="/projekte" replace />} />
        <Route path="/pricing" element={<Navigate to="/sherbim-rrjeti" replace />} />
        <Route path="/contact" element={<Navigate to="/kontakt" replace />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <LoadingScreen />
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <AppRoutes />
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
