import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { MEDIA } from '../data/media';
import {
  COMPANY_INFO,
  EXTERNAL_LINKS,
  HERO_METRICS,
  HOME_BRANDS,
  HOME_SERVICES,
  HOME_SOFTWARE,
} from '../data/landcoData';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { GlassMediaCard } from '../components/GlassCard';
import { CharBlurReveal } from '../components/TextAnimations';
import { TrustMarquee } from '../components/TrustMarquee';
import { ExpandingSplitCards } from '../components/ExpandingSplitCards';
import { ImpactShowcase } from '../components/ImpactShowcase';
import { FeatureGlassShowcase } from '../components/FeatureGlassShowcase';
import { StaircaseTimeline } from '../components/StaircaseTimeline';
import { PrinciplesAccordion } from '../components/PrinciplesAccordion';
import { SolarStoriesCarousel } from '../components/SolarStoriesCarousel';
import {
  PageShell,
  Reveal,
  ScaleUpReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import './HomePage.css';
// Shared card styles (.ec-tone-card, .ec-contact-info-row) used below.
import './Subpages.css';

const GLASS_HIGHLIGHTS = [
  {
    id: 'gnss-field',
    eyebrow: 'GNSS / SATNET',
    metric: 'RTK 1–2 cm',
    title: 'Rrjeti CORS SATNET',
    description:
      'Akses profesional në kohë reale për RTK (1–2 cm) dhe DGPS (20–50 cm) në zonat qendrore të Shqipërisë dhe pjesë të Kosovës e Maqedonisë së Veriut.',
    image: MEDIA.gnssRtkSurveyor,
    tag: 'SATNET Live Albania',
  },
  {
    id: 'uav-3d',
    eyebrow: 'UAV / HARTOGRAFI',
    metric: '2–5 cm / px',
    title: 'Ortofoto 3D & Modele Terreni',
    description:
      'Imazhe ajrore me rezolucion 2–5 cm, ortofoto 3D dhe modele të terrenit, përfshirë skanimet me dron për projektin Net Castle.',
    image: MEDIA.aerialFacility,
    tag: 'Fotogrametri',
  },
  {
    id: 'energy-pv',
    eyebrow: 'ENERGJI & PROJEKTIM',
    metric: 'Fotovoltaikë & Civil',
    title: 'Projektim, Ndërtim & Energji',
    description:
      'Inxhinieri civile, rrugë, hidroteknikë, kolaudim veprash, studime sizmike/gjeoteknike dhe montim i instalimeve fotovoltaike.',
    image: MEDIA.photovoltaicField,
    tag: 'Inxhinieri',
  },
];

export function HomePage() {
  usePageMeta(
    'Land & Co | Konsulencë, Projektim, Gjeodezi & SATNET',
    COMPANY_INFO.positioning
  );

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="ec-page-wrap">
        <div className="ec-hero">
          <motion.div
            className="ec-hero__bg-wrap"
            style={{ y: heroBgY, scale: heroBgScale }}
          >
            <img
              src={MEDIA.civilEngineeringRoad}
              alt="Infrastrukturë rrugore dhe vepra inxhinierike Land & Co"
              className="ec-hero__bg"
            />
          </motion.div>
          <div className="ec-hero__scrim" />

          <div className="ec-hero__top">
            <div className="ec-hero__top-row">
              <EyebrowBadge
                label="LAND & CO SH.P.K. • THEMELUAR 1996"
                tone="dark"
                dot="lime"
                trigger="mount"
              />
              <span className="ec-glass-chip ec-glass-frost">
                <span className="ec-pulse-dot" />
                <span>Tiranë • Shqipëri</span>
              </span>
            </div>

            <TwoToneHeading
              as="h1"
              lead="Mirësevini në Land&Co —"
              muted="Inxhinieri dhe Gjeodezi"
              italicWord="Gjeodezi"
              tone="dark"
              trigger="mount"
              delay={0.08}
            />
          </div>

          <motion.div
            className="ec-hero__bottom"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ec-hero__copy-col">
              <CharBlurReveal
                as="p"
                text={COMPANY_INFO.positioning}
                className="ec-hero__lead"
                trigger="mount"
                delay={0.28}
                slideY={8}
                staggerMs={8}
              />

              <div className="ec-hero__ctas">
                <PillButton
                  label="Akses SATNET"
                  to="/satnet"
                  variant="light"
                />
                <PillButton
                  label="Shiko Projektet"
                  to="/projekte"
                  variant="glass"
                />
              </div>

              <p className="ec-hero__caption">
                Konsulencë ndërtimi • Rrjeti GNSS CORS • Instrumente LaserTech &amp; Topcon
              </p>
            </div>

            <div className="ec-hero__right-stack">
              <div className="ec-hero__stats-card ec-glass-dark">
                <div className="ec-hero__stats-grid">
                  {HERO_METRICS.map((stat) => (
                    <div key={stat.label} className="ec-hero__stat">
                      <div className="ec-stat-number">{stat.value}</div>
                      <div className="ec-hero__stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="ec-hero__stats-foot">
                  <span>Sipas inventarit të faqes zyrtare landcoal.com</span>
                  <span
                    style={{
                      color: 'var(--ec-lime)',
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    ISO 9001 • 14001
                  </span>
                </div>
              </div>

              <div className="ec-availability-card ec-glass-dark">
                <div className="ec-availability-left">
                  <div className="ec-avatar-stack">
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        backgroundColor: 'var(--ec-lime)',
                        color: 'var(--ec-ink)',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      L&amp;C
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.07em',
                        color: 'var(--ec-lime)',
                      }}
                    >
                      <span className="ec-pulse-dot" />
                      <span>ERASMUS GEOBIZ &amp; BURIME</span>
                    </span>
                    <span style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                      Pjesëmarrje në Erasmus Geobiz • Portali &amp; Dyqani
                    </span>
                  </div>
                </div>

                <Link to="/kontakt" className="ec-availability-link">
                  <span>Na kontaktoni</span>
                  <span className="ec-availability-arrow" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST MARQUEE (BRANDS & SOFTWARE FROM PDF) */}
      <TrustMarquee />

      {/* 3. INVENTARI I SHËRBIMEVE (8 FUSHAT NGA PDF P.3) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="INVENTARI I SHËRBIMEVE" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Tetë fusha shërbimi"
                  muted="për inxhinieri, prona dhe GNSS"
                  italicWord="shërbimi"
                />
              </div>
              <div className="ec-section-head__right">
                <CharBlurReveal
                  as="p"
                  text="Fushat e prezantuara në faqen kryesore të Land & Co: nga projektimi civil e fotovoltaikët deri te SATNET dhe UAV."
                  slideY={8}
                  staggerMs={8}
                />
                <PillButton
                  label="Profili i Kompanisë"
                  to="/rreth-nesh"
                  variant="dark"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {HOME_SERVICES.map((srv) => (
              <StaggerItem key={srv.number}>
                <article
                  className="ec-benefit-card ec-benefit-card--stone"
                  style={{ minHeight: 230 }}
                >
                  <div className="ec-benefit-card__top">
                    <span className="ec-benefit-card__num">{srv.number}</span>
                    <span
                      className="ec-testimonial-card__tag"
                      style={{ fontSize: 11 }}
                    >
                      {srv.tag}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <h4 style={{ color: 'var(--ec-ink)' }}>{srv.field}</h4>
                    <p style={{ fontSize: 14, lineHeight: 1.55 }}>{srv.summary}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. DUAL EXPANDING SPLIT CARDS */}
      <ExpandingSplitCards />

      {/* 5. GLASS MEDIA HIGHLIGHTS */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="SEKTORËT NË PRAKTIKË" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Teknologji matjeje,"
                  muted="hartografi 3D dhe energji"
                  italicWord="hartografi"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {GLASS_HIGHLIGHTS.map((card) => (
              <StaggerItem key={card.id}>
                <GlassMediaCard item={card} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. IMPACT SHOWCASE (VERIFIED TECHNICAL SPECS) */}
      <ImpactShowcase />

      {/* 7. MARKAT, SOFTWARE & NJOFTIMI ERASMUS GEOBIZ */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <ScaleUpReveal>
          <div className="ec-split-card">
            <div className="ec-split-card__left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <EyebrowBadge label="MARKA & SOFTWARE" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Markat e lidhura dhe"
                  muted="programet e përmendura"
                  italicWord="programet"
                />
                <p>
                  Faqja kryesore e Land &amp; Co liston markat e instrumenteve
                  profesionale dhe suitat e softuerëve të përdorura në projektim
                  dhe GIS.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: 'var(--ec-muted)',
                      marginBottom: 10,
                    }}
                  >
                    Markat e lidhura
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {HOME_BRANDS.map((brand) => (
                      <span
                        key={brand}
                        className="ec-testimonial-card__tag"
                        style={{ color: 'var(--ec-ink)' }}
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: 'var(--ec-muted)',
                      marginBottom: 10,
                    }}
                  >
                    Programet (Software)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {HOME_SOFTWARE.map((sw) => (
                      <span
                        key={sw}
                        className="ec-testimonial-card__tag"
                        style={{ color: 'var(--ec-ink)' }}
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="ec-tone-card ec-tone-card--dark"
              style={{ justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <EyebrowBadge
                  label="ERASMUS GEOBIZ & PORTALET"
                  tone="dark"
                  dot="lime"
                />
                <h3 style={{ color: 'var(--ec-white)' }}>
                  Pjesëmarrja në projektin Erasmus Geobiz &amp; lidhjet e jashtme
                </h3>
                <p style={{ color: 'var(--ec-white-82)' }}>
                  Faqja përmban një njoftim për pjesëmarrjen në projektin{' '}
                  <strong>Erasmus Geobiz</strong>, si dhe lidhje drejt rrjetit
                  SATNET, portalit të kompanisë, dyqanit dhe faqes në Facebook.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a
                  href="https://geobiz.eu/"
                  target="_blank"
                  rel="noreferrer"
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <ExternalLink size={16} color="#c8f169" />
                  <span>Geobiz Erasmus (geobiz.eu)</span>
                </a>
                <a
                  href={EXTERNAL_LINKS.portal}
                  target="_blank"
                  rel="noreferrer"
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <ExternalLink size={16} color="#c8f169" />
                  <span>Portali web2.landcoal.com (përmbajtja nuk u verifikua)</span>
                </a>
                <a
                  href={EXTERNAL_LINKS.shop}
                  target="_blank"
                  rel="noreferrer"
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <ExternalLink size={16} color="#c8f169" />
                  <span>Dyqani shop.landcoal.com (përmbajtja nuk u hap)</span>
                </a>
              </div>
            </div>
          </div>
        </ScaleUpReveal>
      </section>

      {/* 8. FEATURE GLASS SHOWCASE */}
      <FeatureGlassShowcase />

      {/* 9. SATNET REGISTRATION STAIRCASE WORKFLOW */}
      <StaircaseTimeline />

      {/* 10. PRINCIPLES ACCORDION */}
      <PrinciplesAccordion />

      {/* 11. PROJECTS CAROUSEL (1996-2018) */}
      <SolarStoriesCarousel />

      {/* 12. CTA BANNER */}
      <CtaBanner
        image={MEDIA.engineerClipboard}
        eyebrow="KONTAKT & SATNET"
        headingLead="Keni nevojë për akses SATNET"
        headingMuted="ose instrumente gjeodezike?"
        italicWord="instrumente"
        description="Kontaktoni Land & Co sh.p.k. për konfirmimin e tarifave, stokut aktual të instrumenteve dhe adresës operative."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
        secondaryLabel="Tarifat e Rrjetit"
        secondaryTo="/sherbim-rrjeti"
      />
    </PageShell>
  );
}
