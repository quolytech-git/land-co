import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { MEDIA } from '../data/media';
import { EXTERNAL_LINKS, PROJECTS_LIST } from '../data/landcoData';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import { SolarStoriesCarousel } from '../components/SolarStoriesCarousel';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

const PROJECT_CATEGORIES = [
  'Të gjitha',
  'Gjeodezi & ASIG',
  'UAV & 3D',
  'Kadastër & Prona',
  'Rrugë & Infrastrukturë',
] as const;

export function ProjectsPage() {
  usePageMeta(
    'Projekte | Land & Co sh.p.k.',
    'Referencat e kontratave të publikuara nga Land & Co (1996–2018): ASIG, Prefektura Gjirokastër, ALUIZNI, Tracasa, Albpetrol, Autoriteti Rrugor, BE, ARD Inc, OSBE dhe NMP / SRPP.'
  );

  const [filter, setFilter] =
    useState<(typeof PROJECT_CATEGORIES)[number]>('Të gjitha');

  const visibleProjects =
    filter === 'Të gjitha'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === filter);

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.civilEngineeringRoad}
            alt="Projekte infrastrukture dhe gjeodezie Land & Co"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="PROJEKTE" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>1996–2018 • 10 Referenca të Publikuara</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Projektet e"
              muted="publikuara ndër vite"
              italicWord="publikuara"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Referencat e kontratave sipas viteve dhe klientëve të përmendur në faqen zyrtare të Land & Co."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Na kontaktoni"
                to="/kontakt"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE PROJECTS LIST (ALL 10 FROM PDF P.5) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="REFERENCA KONTRATASH" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Kontrata gjeodezike,"
                  muted="kadastrale dhe rrugore"
                  italicWord="kadastrale"
                />
              </div>
            </div>

            <div
              className="ec-filter-row"
              role="tablist"
              aria-label="Filtro projektet sipas kategorisë"
            >
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`ec-filter-pill ${
                    filter === cat ? 'ec-filter-pill--active' : ''
                  }`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="ec-grid-2">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`ec-tone-card ${
                  idx === 0 && filter === 'Të gjitha'
                    ? 'ec-tone-card--dark'
                    : 'ec-tone-card--stone'
                }`}
                style={{ minHeight: 195, gap: 16 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: 100,
                      backgroundColor: 'var(--ec-lime)',
                      color: 'var(--ec-ink)',
                      fontFamily: 'var(--font-display)',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {project.year}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color:
                        idx === 0 && filter === 'Të gjitha'
                          ? 'var(--ec-white-muted)'
                          : 'var(--ec-muted)',
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 22,
                    color:
                      idx === 0 && filter === 'Të gjitha'
                        ? 'var(--ec-white)'
                        : 'var(--ec-ink)',
                  }}
                >
                  {project.client}
                </h3>

                <p
                  style={{
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    color:
                      idx === 0 && filter === 'Të gjitha'
                        ? 'var(--ec-white-82)'
                        : 'var(--ec-body)',
                  }}
                >
                  {project.work}
                </p>
              </article>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div
              style={{
                marginTop: 24,
                padding: '18px 22px',
                borderRadius: 18,
                backgroundColor: 'var(--ec-stone)',
                border: '1px solid var(--ec-border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
                fontSize: 14,
                color: 'var(--ec-body)',
              }}
            >
              <span>
                Faqja orienton vizitorët drejt portalit të kompanisë për
                material shtesë dhe modelet 3D (përmbajtja e portalit nuk është
                verifikuar në inventar).
              </span>
              <a
                href={EXTERNAL_LINKS.portal}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 600,
                  color: 'var(--ec-ink)',
                  textDecoration: 'underline',
                }}
              >
                <span>web2.landcoal.com</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. INTERACTIVE CAROUSEL */}
      <SolarStoriesCarousel />

      {/* 4. CTA BANNER */}
      <CtaBanner
        image={MEDIA.aerialFacility}
        eyebrow="PORTALI & KONTAKTI"
        headingLead="Kërkoni informacion shtesë"
        headingMuted="për kontratat e realizuara?"
        italicWord="kontratat"
        description="Kontaktoni Land & Co sh.p.k. për referenca teknike, harta kadastrale dhe modele 3D."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
      />
    </PageShell>
  );
}
