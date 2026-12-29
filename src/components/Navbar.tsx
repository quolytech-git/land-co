import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/siteData';
import { LogoMark } from './LogoMark';
import { PillButton } from './PillButton';
import './Navbar.css';

export function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const menuOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isRouteActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="ec-nav-outer">
      <nav
        className={`ec-nav ${scrolled ? 'ec-nav--scrolled' : ''}`}
        aria-label="Primary Navigation"
      >
        <Link to="/" aria-label="Ecovanta Home">
          <LogoMark variant="dark" size={24} />
        </Link>

        <ul className="ec-nav__links">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`ec-nav__link ${active ? 'ec-nav__link--active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ec-nav__cta">
          <PillButton label="Get a Free Quote" to="/contact" variant="dark" />
        </div>

        <button
          type="button"
          className={`ec-nav__toggle ${menuOpen ? 'ec-nav__toggle--open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        >
          <span className="ec-nav__bar" />
          <span className="ec-nav__bar" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="ec-nav-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`ec-nav-drawer__link ${
                    active ? 'ec-nav-drawer__link--active' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="ec-nav-drawer__dot" />}
                </Link>
              );
            })}
            <div className="ec-nav-drawer__cta">
              <PillButton
                label="Get a Free Quote"
                to="/contact"
                variant="dark"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
