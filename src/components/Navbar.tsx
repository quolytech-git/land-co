import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { NAV_LINKS, PROJECTS } from '../data/siteData';
import { SERVICES } from '../data/servicesData';
import { EyebrowBadge } from './EyebrowBadge';
import { LogoMark } from './LogoMark';
import { PillButton } from './PillButton';
import './Navbar.css';

const DRAWER_SUBTITLES: Record<string, string> = {
  '/': 'Solar solutions overview',
  '/about': 'Our mission & engineering values',
  '/services': 'Residential, commercial & storage',
  '/projects': 'Real Texas rooftop installations',
  '/pricing': 'Transparent solar planning',
  '/blog': 'Plain-English solar guides',
  '/contact': 'Request a free roof assessment',
};

export function Navbar() {
  const { pathname } = useLocation();
  const [openDrawerPath, setOpenDrawerPath] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const closeTimerRef = useRef<number | null>(null);

  const menuOpen = openDrawerPath === pathname;
  const featuredStories = PROJECTS.slice(0, 2);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsScrolled(currentY > 18);

      if (window.innerWidth <= 1020) {
        setIsCompact(false);
      } else if (currentY <= 110) {
        setIsCompact(false);
      } else if (delta > 5) {
        setIsCompact(true);
      } else if (delta < -5) {
        setIsCompact(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDrawerPath(null);
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isRouteActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const openMega = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  const compactActive = isCompact && !megaOpen && !menuOpen;

  return (
    <header className="ec-nav-outer">
      <motion.nav
        aria-label="Primary Navigation"
        onMouseLeave={() => {
          setHoveredPath(null);
          scheduleCloseMega();
        }}
        className={`ec-nav-shell ${isScrolled ? 'ec-nav-shell--scrolled' : ''} ${
          compactActive ? 'ec-nav-shell--compact' : ''
        }`}
        animate={{
          maxWidth: compactActive ? 820 : 1360,
          borderRadius: compactActive ? 34 : 22,
        }}
        transition={{
          type: 'spring',
          stiffness: 290,
          damping: 30,
          mass: 0.9,
        }}
      >
        <div className="ec-nav-bar">
          <Link to="/" aria-label="Ecovanta Home" style={{ flexShrink: 0 }}>
            <LogoMark variant="dark" size={compactActive ? 22 : 24} />
          </Link>

          <ul className="ec-nav__links">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.path);
              const isServices = item.path === '/services';
              const showPill =
                hoveredPath === item.path || (isServices && megaOpen);

              return (
                <li
                  key={item.path}
                  className="ec-nav__item"
                  onMouseEnter={() => {
                    setHoveredPath(item.path);
                    if (isServices) openMega();
                    else scheduleCloseMega();
                  }}
                >
                  {showPill && (
                    <motion.span
                      layoutId="ec-nav-hover-pill"
                      className="ec-nav__hover-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <Link
                    to={item.path}
                    onClick={() => setMegaOpen(false)}
                    className={`ec-nav__link ${
                      active ? 'ec-nav__link--active' : ''
                    }`}
                  >
                    {active && <span className="ec-nav__active-dot" />}
                    <span>{item.label}</span>
                    {isServices && (
                      <ChevronDown
                        size={13}
                        className={`ec-nav__chevron ${
                          megaOpen ? 'ec-nav__chevron--open' : ''
                        }`}
                      />
                    )}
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
            className={`ec-nav__toggle ${
              menuOpen ? 'ec-nav__toggle--open' : ''
            }`}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            onClick={() =>
              setOpenDrawerPath((prev) =>
                prev === pathname ? null : pathname
              )
            }
          >
            <span className="ec-nav__bar" />
            <span className="ec-nav__bar" />
          </button>
        </div>

        {/* Evermind-style Morphing Mega Dropdown */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="ec-nav-mega"
              onMouseEnter={openMega}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="ec-nav-mega__col">
                <EyebrowBadge
                  label="SOLAR SERVICES"
                  tone="light"
                  dot="ink"
                  trigger="mount"
                />
                <div className="ec-nav-mega__list">
                  {SERVICES.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="ec-nav-mega__link"
                    >
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: 14,
                          color: 'var(--ec-ink)',
                        }}
                      >
                        {srv.shortTitle}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                        {srv.tagline}
                      </span>
                    </Link>
                  ))}
                </div>
                <div style={{ marginTop: 4 }}>
                  <PillButton
                    label="Explore Pricing"
                    to="/pricing"
                    variant="stone"
                  />
                </div>
              </div>

              <div className="ec-nav-mega__col">
                <div className="ec-nav-mega__stories-head">
                  <EyebrowBadge
                    label="FEATURED WORK"
                    tone="light"
                    dot="ink"
                    trigger="mount"
                  />
                  <Link
                    to="/projects"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-mega__show-all"
                  >
                    SHOW ALL
                  </Link>
                </div>

                <div className="ec-nav-mega__cards">
                  {featuredStories.map((story) => (
                    <Link
                      key={story.id}
                      to="/projects"
                      onClick={() => setMegaOpen(false)}
                      className="ec-nav-story-card"
                    >
                      <img src={story.image} alt={story.title} />
                      <div className="ec-nav-story-card__scrim" />

                      <span
                        className="ec-glass-chip ec-glass-frost"
                        style={{ position: 'relative', zIndex: 2, width: 'fit-content' }}
                      >
                        {story.category}
                      </span>

                      <div className="ec-nav-story-card__bottom">
                        <div className="ec-nav-story-card__metric">
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 22,
                              fontWeight: 500,
                            }}
                          >
                            {story.capacity}
                          </div>
                          <div
                            style={{
                              fontSize: 13,
                              color: 'var(--ec-white-82)',
                            }}
                          >
                            {story.title}
                          </div>
                        </div>
                        <span
                          className="ec-nav-story-card__arrow"
                          aria-hidden="true"
                        >
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Integrated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="ec-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpenDrawerPath(null)}
                    className={`ec-nav-drawer__link ${
                      active ? 'ec-nav-drawer__link--active' : ''
                    }`}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 18,
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                        {DRAWER_SUBTITLES[item.path] ?? ''}
                      </div>
                    </div>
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
      </motion.nav>
    </header>
  );
}
