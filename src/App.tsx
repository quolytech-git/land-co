import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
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
import { IntroReadyContext } from './utils/introReady';
import {
  getLenis,
  scrollToElement,
  scrollToTop,
} from './utils/smoothScroll';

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

function ScrollManager({ introReady }: { introReady: boolean }) {
  // `key` changes on every navigation, so clicking the same link again works.
  const { pathname, hash, key } = useLocation();
  // Scrolling is locked behind the loading screen: hold anchor jumps until then.
  const waiting = hash !== '' && !introReady;

  // Start smooth scrolling once for the whole app.
  useEffect(() => {
    getLenis();
  }, []);

  useEffect(() => {
    if (waiting) return;
    if (!hash) {
      scrollToTop();
      return;
    }

    // Lazy-loaded pages may not have rendered the anchor yet: look for it
    // for a short while before giving up and going to the top.
    let frame = 0;
    let tries = 0;
    const find = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        scrollToElement(target);
      } else if (tries++ < 90) {
        frame = requestAnimationFrame(find);
      } else {
        scrollToTop();
      }
    };
    find();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, waiting]);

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
  const [introReady, setIntroReady] = useState(false);
  // Start slightly after the loader begins fading, once the page shows through.
  const handleLoaded = useCallback(() => {
    window.setTimeout(() => setIntroReady(true), 250);
  }, []);

  return (
    <BrowserRouter>
      <LoadingScreen onComplete={handleLoaded} />
      <ScrollProgressBar />
      <ScrollManager introReady={introReady} />
      <Navbar />
      <IntroReadyContext.Provider value={introReady}>
        <main>
          <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
            <AppRoutes />
          </Suspense>
        </main>
        <Footer />
      </IntroReadyContext.Provider>
    </BrowserRouter>
  );
}

export default App;
