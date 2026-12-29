import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { MEDIA } from '../data/media';
import {
  BENEFITS,
  GLASS_SOLAR_CARDS,
  HERO_STATS,
  HOME_FAQS,
  PROCESS_STEPS,
  PROJECTS,
  TESTIMONIALS,
} from '../data/siteData';
import { SERVICES } from '../data/servicesData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AccordionList } from '../components/AccordionList';
import { GlassMediaCard } from '../components/GlassCard';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import './HomePage.css';

export function HomePage() {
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
              src={MEDIA.heroHome}
              alt="Solar installer working on a modern Texas residential roof"
              className="ec-hero__bg"
            />
          </motion.div>
          <div className="ec-hero__scrim" />

          <motion.div
            className="ec-hero__top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ec-hero__top-row">
              <EyebrowBadge
                label="POWER YOUR HOME WITH CLEAN ENERGY"
                tone="dark"
                dot="lime"
              />
              <span className="ec-glass-chip ec-glass-frost">
                <span className="ec-pulse-dot" />
                <span>Texas Solar Advisory</span>
              </span>
            </div>

            <TwoToneHeading
              as="h1"
              lead="Make the Switch to"
              muted="Smarter Solar Energy"
              tone="dark"
            />
          </motion.div>

          <motion.div
            className="ec-hero__bottom"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ec-hero__copy-col">
              <p className="ec-hero__lead">
                Take control of your energy future with thoughtfully designed
                solar solutions for homes and businesses. Ecovanta helps you
                explore your options, understand the process, and move toward
                cleaner power with confidence.
              </p>

              <div className="ec-hero__ctas">
                <PillButton
                  label="Get a Free Solar Quote"
                  to="/contact"
                  variant="light"
                />
                <PillButton
                  label="Explore Our Services"
                  to="/services"
                  variant="glass"
                />
              </div>

              <p className="ec-hero__caption">
                Personal guidance. Professional installation. Energy built
                around your needs.
              </p>
            </div>

            <div className="ec-hero__stats-card ec-glass-dark">
              <div className="ec-hero__stats-grid">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="ec-hero__stat">
                    <div className="ec-stat-number">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.decimals}
                      />
                    </div>
                    <div className="ec-hero__stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="ec-hero__stats-foot">
                <span>Across homes and businesses in Texas</span>
                <span
                  style={{
                    color: 'var(--ec-lime)',
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  AUSTIN · STATEWIDE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR APPROACH */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-approach-grid">
              <div>
                <EyebrowBadge label="OUR APPROACH" tone="light" dot="ink" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <TwoToneHeading
                  as="h2"
                  lead="A Better Energy Journey"
                  muted="Starts with the Right Team"
                />
                <p style={{ maxWidth: 620 }}>
                  From the first conversation to system handover, our approach
                  is built around clear communication, careful planning, and
                  solutions that fit your property.
                </p>
                <div>
                  <PillButton
                    label="Learn About Ecovanta"
                    to="/about"
                    variant="stone"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. GET TO KNOW ECOVANTA */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <Reveal>
          <div className="ec-split-card">
            <div className="ec-split-card__left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <EyebrowBadge
                  label="GET TO KNOW ECOVANTA"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Practical Solar Solutions."
                  muted="A Brighter Energy Future."
                />
                <p>
                  Switching to solar shouldn’t feel rushed or complicated. We
                  evaluate roof architecture, electrical capacity, and long-term
                  consumption so every recommendation makes practical sense.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <CheckList
                  items={[
                    'Guidance at Every Step',
                    'Solutions for Homes and Businesses',
                    'A Focus on Long-Term Value',
                  ]}
                />
                <div>
                  <PillButton
                    label="Learn About Ecovanta"
                    to="/about"
                    variant="dark"
                  />
                </div>
              </div>
            </div>

            <div className="ec-split-card__media">
              <img
                src={MEDIA.technicianPanel}
                alt="Technician adjusting dark solar panel array"
                className="ec-split-card__img"
                loading="lazy"
              />
              <span className="ec-split-card__top-pill ec-glass-dark">
                <span className="ec-pulse-dot" />
                <span>Site-First Planning</span>
              </span>
              <div className="ec-split-card__pill ec-glass-dark">
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: 'var(--ec-lime)',
                  }}
                />
                <span>Personal guidance, start to finish</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. WHAT WE DO (SERVICES 4-CARD GRID) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="WHAT WE DO" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Solar Solutions"
                  muted="Designed Around You"
                />
              </div>
              <div className="ec-section-head__right">
                <p>
                  Explore residential solar, commercial installations, battery
                  storage, and pressure-free advisory tailored to your roof and
                  energy habits.
                </p>
                <PillButton
                  label="View All Services"
                  to="/services"
                  variant="dark"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="ec-service-card"
                >
                  <div className="ec-service-card__thumb">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                    <span className="ec-service-card__num-pill ec-glass-dark">
                      {service.number}
                    </span>
                  </div>

                  <div className="ec-service-card__body">
                    <h4 style={{ color: 'var(--ec-ink)' }}>{service.title}</h4>
                    <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                      {service.tagline}
                    </p>
                  </div>

                  <div className="ec-service-card__foot">
                    <span>Explore Service</span>
                    <span
                      className="ec-service-card__dot-btn"
                      aria-hidden="true"
                    >
                      <span />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. ADDED GLASS MEDIA CARDS SHOWCASE */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge
                  label="ARCHITECTURAL CLARITY"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Clean Glass Systems."
                  muted="Built for Real Properties."
                />
              </div>
              <div className="ec-section-head__right">
                <p>
                  Every array pairs high-efficiency photovoltaic glass with
                  architectural mounting and transparent performance specs.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {GLASS_SOLAR_CARDS.map((card) => (
              <StaggerItem key={card.id}>
                <GlassMediaCard item={card} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. THE BENEFITS (4-COLUMN COLOR-CODED GRID) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="THE BENEFITS" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Turn Everyday Sunlight"
                  muted="into Useful Energy"
                />
              </div>
              <div className="ec-section-head__right">
                <p>
                  Thoughtfully planned solar gives homeowners and businesses
                  predictability, cleaner generation, and readiness for future
                  storage.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {BENEFITS.map((item) => {
              const isDark = item.variant === 'dark';
              const isLime = item.variant === 'lime';
              return (
                <StaggerItem key={item.number}>
                  <article
                    className={`ec-benefit-card ec-benefit-card--${item.variant}`}
                  >
                    <div className="ec-benefit-card__top">
                      <span className="ec-benefit-card__num">
                        {item.number}
                      </span>
                      <span
                        className="ec-benefit-card__dot"
                        style={{
                          backgroundColor: isLime
                            ? 'var(--ec-ink)'
                            : 'var(--ec-lime)',
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <h4>{item.title}</h4>
                      <p
                        style={{
                          fontSize: 14,
                          lineHeight: 1.55,
                          color: isDark
                            ? 'var(--ec-white-muted)'
                            : isLime
                            ? 'rgba(14, 15, 12, 0.78)'
                            : 'var(--ec-body)',
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. OUR PROCESS (DARK PHOTO BANNER + 4 GLASS CARDS) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <Reveal>
          <div className="ec-process-banner">
            <img
              src={MEDIA.processBanner}
              alt="Solar engineer mounting photovoltaic frame"
              className="ec-process-banner__bg"
              loading="lazy"
            />
            <div className="ec-process-banner__scrim" />

            <div className="ec-process-banner__inner">
              <div className="ec-section-head">
                <div className="ec-section-head__left">
                  <EyebrowBadge label="OUR PROCESS" tone="dark" dot="lime" />
                  <TwoToneHeading
                    as="h2"
                    lead="From First Conversation"
                    muted="to Solar-Ready"
                    tone="dark"
                  />
                </div>
                <div className="ec-section-head__right">
                  <p style={{ color: 'var(--ec-white-82)' }}>
                    Four structured steps keep every inspection, design choice,
                    and permit milestone transparent.
                  </p>
                </div>
              </div>

              <StaggerGrid className="ec-grid-4">
                {PROCESS_STEPS.map((step) => (
                  <StaggerItem key={step.number}>
                    <article className="ec-process-card ec-glass-dark">
                      <div className="ec-process-card__top">
                        <span className="ec-process-card__num">
                          {step.number}
                        </span>
                        <span className="ec-process-card__meta">
                          {step.meta}
                        </span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <h4>{step.title}</h4>
                        <p
                          style={{
                            color: 'var(--ec-white-82)',
                            fontSize: 14,
                            lineHeight: 1.55,
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. RECENT WORK (3-COLUMN PROJECT GRID) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="RECENT WORK" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Solar Ideas for"
                  muted="Real-World Properties"
                />
              </div>
              <div className="ec-section-head__right">
                <PillButton
                  label="Explore Projects"
                  to="/projects"
                  variant="dark"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <StaggerItem key={project.id}>
                <Link to="/projects" className="ec-project-card">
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
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '0 4px',
                    }}
                  >
                    <h4 style={{ color: 'var(--ec-ink)' }}>{project.title}</h4>
                    <span style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                      {project.location}
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="TESTIMONIALS" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Helpful Guidance"
                  muted="Makes a Difference"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.name}>
                <article className="ec-testimonial-card">
                  <div className="ec-testimonial-card__top">
                    <div className="ec-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          fill="#0e0f0c"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <span className="ec-testimonial-card__tag">
                      {item.systemTag}
                    </span>
                  </div>

                  <h4 style={{ color: 'var(--ec-ink)', lineHeight: 1.4 }}>
                    “{item.quote}”
                  </h4>

                  <div className="ec-testimonial-card__author">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="ec-testimonial-card__avatar"
                      loading="lazy"
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: 'var(--ec-ink)',
                          fontSize: 15,
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                        {item.role}
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <div className="ec-faq-layout">
            <Reveal>
              <div className="ec-faq-sticky">
                <EyebrowBadge label="FAQ" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Questions"
                  muted="Worth Asking"
                />
                <p>
                  Clear answers on property suitability, utility bills, battery
                  readiness, and realistic installation timelines.
                </p>
                <div style={{ marginTop: 6 }}>
                  <PillButton
                    label="View All FAQs"
                    to="/faq"
                    variant="dark"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <AccordionList items={HOME_FAQS} defaultOpenIndex={0} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. GET STARTED CTA BANNER */}
      <CtaBanner
        image={MEDIA.ctaEngineer}
        eyebrow="GET STARTED"
        headingLead="Ready to Explore Solar"
        headingMuted="for Your Property?"
        description="Start with an honest, tailored evaluation of your roof, electricity usage, and clean energy goals—with zero sales pressure."
        ctaLabel="Get a Free Solar Quote"
        ctaTo="/contact"
        secondaryLabel="Explore Pricing"
        secondaryTo="/pricing"
      />
    </PageShell>
  );
}
