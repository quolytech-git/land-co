import { MEDIA } from '../data/media';
import { SERVICES } from '../data/servicesData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import { StaircaseTimeline } from '../components/StaircaseTimeline';
import { ExpandingSplitCards } from '../components/ExpandingSplitCards';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

export function ServicesPage() {
  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.servicesHero}
            alt="Solar panels under crisp daylight"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="OUR SERVICES" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Residential · Commercial · Storage</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Solar Services for Homes,"
              muted="Businesses, and Growing Energy Needs"
              italicWord="Growing"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Whether you are exploring rooftop solar for the first time, upgrading commercial facilities, or adding battery backup, we tailor every plan to your property."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Request a Consultation"
                to="/contact"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE OFFER (4 STACKED 2-COL FEATURE ROWS) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="WHAT WE OFFER" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Four Ways to Start"
                  muted="Your Solar Journey"
                />
              </div>
            </div>
          </Reveal>

          <div className="ec-service-rows">
            {SERVICES.map((service) => (
              <Reveal key={service.slug}>
                <article className="ec-service-row">
                  <div className="ec-service-row__media">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                    <div className="ec-service-row__glass-bar ec-glass-dark">
                      {service.metrics.map((m) => (
                        <div key={m.label}>
                          <div
                            style={{
                              fontSize: 11,
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                              color: 'var(--ec-white-muted)',
                            }}
                          >
                            {m.label}
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontWeight: 500,
                              fontSize: 15,
                              color: 'var(--ec-lime)',
                            }}
                          >
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="ec-service-row__card">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 14,
                            fontWeight: 600,
                            color: 'var(--ec-muted)',
                          }}
                        >
                          {service.number}
                        </span>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: 'var(--ec-lime)',
                          }}
                        />
                      </div>

                      <h3 style={{ color: 'var(--ec-ink)' }}>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>

                    <CheckList items={service.bullets} />

                    <div>
                      <PillButton
                        label="Discuss This Service"
                        to={`/services/${service.slug}`}
                        variant="dark"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DUAL EXPANDING PROPERTY PATHS */}
      <ExpandingSplitCards />

      {/* 4. THIRTY-DAY STAIRCASE TIMELINE */}
      <StaircaseTimeline />

      {/* 4. NOT SURE YET CTA BANNER */}
      <CtaBanner
        image={MEDIA.smartHomeSolar}
        eyebrow="NOT SURE YET"
        headingLead="Not Sure Which"
        headingMuted="Solar Option Fits?"
        description="Tell us a little about your home or commercial property and we’ll help map out practical starting points."
        ctaLabel="Get a Free Quote"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
