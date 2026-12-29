import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS, NAV_LINKS } from '../data/landcoData';
import { MEDIA } from '../data/media';
import { EyebrowBadge } from './EyebrowBadge';
import { LogoMark } from './LogoMark';
import { PillButton } from './PillButton';
import './Navbar.css';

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

  useEffect(() => {
    // Distance travelled in the current direction. The navbar only changes
    // state after a deliberate scroll, so small or smooth-scroll steps
    // don't make it flicker between compact and full.
    const TOGGLE_DISTANCE = 32;
    let travel = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const currentY = Math.max(window.scrollY, 0);
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      setIsScrolled(currentY > 18);

      if (window.innerWidth <= 1140 || currentY <= 110) {
        travel = 0;
        setIsCompact(false);
        return;
      }

      if (delta === 0) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;

      if (travel > TOGGLE_DISTANCE) {
        setIsCompact(true);
        setMegaOpen(false);
      } else if (travel < -TOGGLE_DISTANCE) {
        setIsCompact(false);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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
    if (path === '/') return pathname === '/' || pathname === '/shtepi';
    if (path === '/produkte-lasertech' && pathname === '/produkte-topcon') {
      return true;
    }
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
        aria-label="Navigimi kryesor"
        onMouseLeave={() => {
          setHoveredPath(null);
          scheduleCloseMega();
        }}
        className={`ec-nav-shell ${isScrolled ? 'ec-nav-shell--scrolled' : ''} ${
          compactActive ? 'ec-nav-shell--compact' : ''
        }`}
        animate={{
          maxWidth: compactActive ? 1050 : 1360,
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
          <Link to="/" aria-label="Land & Co Shtëpi" style={{ flexShrink: 0 }}>
            <LogoMark variant="dark" size={compactActive ? 21 : 23} />
          </Link>

          <ul className="ec-nav__links">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.path);
              const isProducts = item.path === '/produkte-lasertech';
              const showPill =
                hoveredPath === item.path || (isProducts && megaOpen);

              return (
                <li
                  key={item.path}
                  className="ec-nav__item"
                  onMouseEnter={() => {
                    setHoveredPath(item.path);
                    if (isProducts) openMega();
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
                    {active && (
                      <motion.span
                        layoutId="ec-nav-active-dot"
                        className="ec-nav__active-dot"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span>{item.label}</span>
                    {isProducts && (
                      <ChevronDown
                        size={12}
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
            <PillButton label="Akses SATNET" to="/satnet" variant="dark" />
          </div>

          <button
            type="button"
            className={`ec-nav__toggle ${
              menuOpen ? 'ec-nav__toggle--open' : ''
            }`}
            aria-label={
              menuOpen ? 'Mbyll menunë e navigimit' : 'Hap menunë e navigimit'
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

        {/* Morphing Mega Dropdown for Products & Portals */}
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
                  label="KATALOGJE & PORTALE"
                  tone="light"
                  dot="ink"
                  trigger="mount"
                />
                <div className="ec-nav-mega__list">
                  <Link
                    to="/produkte-lasertech"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-mega__link"
                  >
                    <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--ec-ink)' }}>
                      Produkte LaserTech
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                      TruPulse 200 Series, 200L, 200X, 360 Series / B / R
                    </span>
                  </Link>

                  <Link
                    to="/produkte-topcon"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-mega__link"
                  >
                    <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--ec-ink)' }}>
                      Topcon Positioning System (Katalog shtesë)
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                      Faqe shtesë e indeksuar; jashtë menusë kryesore origjinale
                    </span>
                  </Link>

                  <a
                    href={EXTERNAL_LINKS.shop}
                    target="_blank"
                    rel="noreferrer"
                    className="ec-nav-mega__link"
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: 'var(--ec-ink)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <span>Dyqani (shop.landcoal.com)</span>
                      <ExternalLink size={12} />
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                      Lidhje e jashtme (përmbajtja nuk u verifikua në raport)
                    </span>
                  </a>

                  <a
                    href={EXTERNAL_LINKS.portal}
                    target="_blank"
                    rel="noreferrer"
                    className="ec-nav-mega__link"
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: 'var(--ec-ink)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <span>Portali (web2.landcoal.com)</span>
                      <ExternalLink size={12} />
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                      Material shtesë dhe modele 3D (përmbajtja e paverifikuar)
                    </span>
                  </a>
                </div>
              </div>

              <div className="ec-nav-mega__col">
                <div className="ec-nav-mega__stories-head">
                  <EyebrowBadge
                    label="REFERENCA & SHËRBIME"
                    tone="light"
                    dot="ink"
                    trigger="mount"
                  />
                  <Link
                    to="/projekte"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-mega__show-all"
                  >
                    TË GJITHA PROJEKTET
                  </Link>
                </div>

                <div className="ec-nav-mega__cards">
                  <Link
                    to="/satnet"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-story-card"
                  >
                    <img src={MEDIA.gnssRtkSurveyor} alt="SATNET Live Albania GNSS" />
                    <div className="ec-nav-story-card__scrim" />
                    <span
                      className="ec-glass-chip ec-glass-frost"
                      style={{ position: 'relative', zIndex: 2, width: 'fit-content' }}
                    >
                      GNSS CORS
                    </span>
                    <div className="ec-nav-story-card__bottom">
                      <div className="ec-nav-story-card__metric">
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500 }}>
                          RTK 1–2 cm
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                          SATNET Live Albania
                        </div>
                      </div>
                      <span className="ec-nav-story-card__arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/projekte"
                    onClick={() => setMegaOpen(false)}
                    className="ec-nav-story-card"
                  >
                    <img src={MEDIA.civilEngineeringRoad} alt="Projekte inxhinierike Land & Co" />
                    <div className="ec-nav-story-card__scrim" />
                    <span
                      className="ec-glass-chip ec-glass-frost"
                      style={{ position: 'relative', zIndex: 2, width: 'fit-content' }}
                    >
                      2018 — ASIG
                    </span>
                    <div className="ec-nav-story-card__bottom">
                      <div className="ec-nav-story-card__metric">
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500 }}>
                          500 km² Gjeoid
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                          KRGJSH Tiranë–Durrës
                        </div>
                      </div>
                      <span className="ec-nav-story-card__arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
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
              <div className="ec-nav-drawer__scroll" data-lenis-prevent>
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
                            fontSize: 17,
                            fontWeight: 500,
                          }}
                        >
                          {item.label}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                          {item.subtitle}
                        </div>
                      </div>
                      {active && <span className="ec-nav-drawer__dot" />}
                    </Link>
                  );
                })}

                <Link
                  to="/produkte-topcon"
                  onClick={() => setOpenDrawerPath(null)}
                  className="ec-nav-drawer__link"
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 17,
                        fontWeight: 500,
                      }}
                    >
                      Topcon (Katalog shtesë)
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ec-muted)' }}>
                      Faqe e indeksuar jashtë menusë kryesore
                    </div>
                  </div>
                </Link>

                <div className="ec-nav-drawer__cta">
                  <PillButton
                    label="Akses SATNET"
                    to="/satnet"
                    variant="dark"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
