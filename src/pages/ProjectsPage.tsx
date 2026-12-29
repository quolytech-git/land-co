import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../data/media';
import { PROJECTS } from '../data/siteData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import { SolarStoriesCarousel } from '../components/SolarStoriesCarousel';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

const PROJECT_CATEGORIES = [
  'ALL',
  'RESIDENTIAL',
  'COMMERCIAL',
  'SOLAR + STORAGE',
] as const;

export function ProjectsPage() {
  const [filter, setFilter] =
    useState<(typeof PROJECT_CATEGORIES)[number]>('ALL');

  const visibleProjects =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.technicianPanelHi}
            alt="Solar photovoltaic panel array installation"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="OUR PROJECTS" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>500+ Projects Planned</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Explore Solar"
              muted="Possibilities"
              italicWord="Possibilities"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="See how homes, commercial warehouses, and hybrid battery systems come together across varied roof types and open land."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Discuss Your Project"
                to="/contact"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT CATEGORIES (3-COL) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge
                  label="PROJECT CATEGORIES"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Every Property"
                  muted="Has Its Own Story"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--stone">
                <div className="ec-benefit-card__top">
                  <span className="ec-benefit-card__num">01</span>
                  <span
                    className="ec-benefit-card__dot"
                    style={{ backgroundColor: 'var(--ec-lime)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h4>Residential Rooftops</h4>
                  <p>
                    Clean, flush-mounted layouts designed around architectural
                    lines, shading, and household comfort.
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--dark">
                <div className="ec-benefit-card__top">
                  <span className="ec-benefit-card__num">02</span>
                  <span
                    className="ec-benefit-card__dot"
                    style={{ backgroundColor: 'var(--ec-lime)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h4>Commercial Buildings</h4>
                  <p style={{ color: 'var(--ec-white-muted)' }}>
                    Broad flat and low-slope roof arrays matched to daytime
                    operational power needs.
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--lime">
                <div className="ec-benefit-card__top">
                  <span className="ec-benefit-card__num">03</span>
                  <span
                    className="ec-benefit-card__dot"
                    style={{ backgroundColor: 'var(--ec-ink)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h4>Solar + Storage</h4>
                  <p style={{ color: 'rgba(14, 15, 12, 0.78)' }}>
                    Carports, ground mounts, and battery-backed homes built for
                    resilience and evening control.
                  </p>
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. PROJECT GALLERY (3x2 GRID = 6 CARDS) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="PROJECT GALLERY" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Projects That Show"
                  muted="What’s Possible"
                />
              </div>
            </div>

            <div className="ec-filter-row" role="tablist" aria-label="Filter projects by category">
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
                  {cat === 'ALL' ? 'All Projects' : cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="ec-grid-3">
            {visibleProjects.map((project) => (
              <Link
                key={project.id}
                to="/contact"
                className="ec-project-card"
              >
                <div className="ec-project-card__media">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="ec-project-card__img"
                    loading="lazy"
                  />
                  <div className="ec-project-card__badges">
                    <span className="ec-glass-chip ec-glass-dark">
                      {project.category}
                    </span>
                    <span
                      className="ec-glass-chip ec-glass-frost"
                      style={{ color: '#ffffff' }}
                    >
                      {project.capacity}
                    </span>
                  </div>
                  <span className="ec-project-card__hover-pill">
                    <span>View Project</span>
                    <span className="ec-project-card__hover-circle">
                      <span />
                    </span>
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    padding: '0 4px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ color: 'var(--ec-ink)' }}>{project.title}</h4>
                    <span style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                      {project.location}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.5 }}>
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOLAR STORIES CAROUSEL */}
      <SolarStoriesCarousel />

      {/* 5. YOUR PROJECT CTA BANNER */}
      <CtaBanner
        image={MEDIA.ctaEngineer}
        eyebrow="YOUR PROJECT"
        headingLead="Have a Property in Mind?"
        headingMuted="Let’s Map It Out"
        description="Share your property address and energy goals—we’ll help you explore what a tailored installation could look like."
        ctaLabel="Discuss Your Project"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
