import { MEDIA } from '../data/media';
import {
  PRICING_FACTORS,
  PRICING_FAQS,
  PRICING_PLANS,
} from '../data/siteData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { AccordionList } from '../components/AccordionList';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import { ImpactShowcase } from '../components/ImpactShowcase';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

export function PricingPage() {
  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.projectLogistics}
            alt="Commercial and residential solar system planning"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="SOLAR PLANNING" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Itemized, Transparent Proposals</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Understand the Investment"
              muted="Before You Commit"
              italicWord="Investment"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Every property is different. We break down equipment, electrical work, permitting, and optional storage so you can compare clear numbers comfortably."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Request a Quote"
                to="/contact"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. YOUR QUOTE (2-COL SPLIT) */}
      <section className="ec-page-wrap ec-section">
        <Reveal>
          <div className="ec-split-card">
            <div className="ec-split-card__left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <EyebrowBadge label="YOUR QUOTE" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="What Influences"
                  muted="Your Quote?"
                />
                <p>
                  Instead of generic per-panel guesswork, your quote reflects the
                  actual geometry, electrical condition, and energy usage of
                  your site.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <CheckList items={PRICING_FACTORS} />
                <div>
                  <PillButton
                    label="Request a Quote"
                    to="/contact"
                    variant="dark"
                  />
                </div>
              </div>
            </div>

            <div className="ec-split-card__media">
              <img
                src={MEDIA.pricingQuoteSide}
                alt="Solar panels with clear architectural framing"
                className="ec-split-card__img"
                loading="lazy"
              />
              <div
                className="ec-glass-dark"
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  bottom: 20,
                  borderRadius: 20,
                  padding: '20px 22px',
                  color: 'var(--ec-white)',
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--ec-lime)',
                    marginBottom: 6,
                  }}
                >
                  NO HIDDEN DEALER FEES
                </div>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: 'var(--ec-white-82)',
                  }}
                >
                  Every proposal lists baseline cash scope separately from any
                  third-party financing structure so comparisons stay honest.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. PLANNING OPTIONS (3-COL PLAN CARDS) */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge
                  label="PLANNING OPTIONS"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Choose a Starting Point"
                  muted="That Fits You"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {PRICING_PLANS.map((plan) => {
              const isDark = plan.variant === 'dark';
              return (
                <StaggerItem key={plan.title}>
                  <article
                    className={`ec-plan-card ec-plan-card--${plan.variant}`}
                    style={{ height: '100%' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                      }}
                    >
                      <EyebrowBadge
                        label={plan.eyebrow}
                        tone={isDark ? 'dark' : 'light'}
                        dot={isDark ? 'lime' : 'ink'}
                      />
                      <h3
                        style={{
                          color: isDark ? 'var(--ec-white)' : 'var(--ec-ink)',
                        }}
                      >
                        {plan.title}
                      </h3>
                      <span
                        className="ec-plan-card__badge"
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(200, 241, 105, 0.14)'
                            : 'var(--ec-white)',
                          color: isDark ? 'var(--ec-lime)' : 'var(--ec-ink)',
                          border: isDark
                            ? '1px solid rgba(200, 241, 105, 0.3)'
                            : '1px solid var(--ec-border-light)',
                        }}
                      >
                        {plan.badge}
                      </span>
                      <p
                        style={{
                          color: isDark
                            ? 'var(--ec-white-muted)'
                            : 'var(--ec-body)',
                          fontSize: 14,
                          lineHeight: 1.55,
                        }}
                      >
                        {plan.description}
                      </p>
                      <CheckList
                        items={plan.highlights}
                        tone={isDark ? 'dark' : 'light'}
                      />
                    </div>

                    <div>
                      <PillButton
                        label="Request My Quote"
                        to="/contact"
                        variant={isDark ? 'light' : 'dark'}
                      />
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. PRICING FAQ */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <div className="ec-faq-layout">
            <Reveal>
              <div className="ec-faq-sticky">
                <EyebrowBadge label="PRICING FAQ" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Common Planning"
                  muted="Questions"
                />
                <p>
                  Clear answers about consultations, financing availability, and
                  incentives before you request a site review.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <AccordionList items={PRICING_FAQS} defaultOpenIndex={0} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE IMPACT SHOWCASE */}
      <ImpactShowcase />

      {/* 6. GET YOUR QUOTE CTA BANNER */}
      <CtaBanner
        image={MEDIA.solarInsightCard}
        eyebrow="GET YOUR QUOTE"
        headingLead="Ready for Clear Numbers"
        headingMuted="Tailored to Your Roof?"
        description="Share your property details and receive a pressure-free introductory review and transparent quote."
        ctaLabel="Request a Quote"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
