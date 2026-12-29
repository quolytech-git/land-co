import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SatnetPage } from './pages/SatnetPage';
import { NetworkServicePage } from './pages/NetworkServicePage';
import { LaserTechPage } from './pages/LaserTechPage';
import { TopconPage } from './pages/TopconPage';
import { PartnersPage } from './pages/PartnersPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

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

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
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
    </AnimatePresence>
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
        <AnimatedRoutes />
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
