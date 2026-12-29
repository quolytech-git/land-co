import { MEDIA } from '../data/media';
import { ABOUT_VALUES } from '../data/siteData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import { PrinciplesAccordion } from '../components/PrinciplesAccordion';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

export function AboutPage() {
  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.aboutHero}
            alt="Modern timber and glass home powered by solar"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="ABOUT ECOVANTA" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Austin, Texas</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="A Clearer Path"
              muted="to Clean Energy"
              italicWord="Clearer"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Ecovanta brings thoughtful solar engineering, honest assessments, and attentive installation guidance to homeowners and businesses ready to take control of their energy future."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Talk to Our Team"
                to="/contact"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY + MISSION / VISION */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-approach-grid" style={{ marginBottom: 40 }}>
              <div>
                <EyebrowBadge label="OUR STORY" tone="light" dot="ink" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <TwoToneHeading
                  as="h2"
                  lead="Making Solar"
                  muted="Easier to Navigate"
                />
                <p style={{ maxWidth: 640 }}>
                  Too many property owners encounter confusing proposals,
                  inflated savings promises, and high-pressure timelines. We
                  founded Ecovanta to replace guesswork with plain-language
                  planning, careful site evaluation, and support that stays with
                  you well beyond commissioning.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-2">
            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--dark">
                <EyebrowBadge label="OUR MISSION" tone="dark" dot="lime" />
                <h3 style={{ color: 'var(--ec-white)' }}>
                  Informed decisions, clearly planned.
                </h3>
                <p style={{ color: 'var(--ec-white-muted)' }}>
                  Equip every homeowner and facility manager with transparent
                  modeling, realistic output numbers, and hardware built for
                  decades of reliable performance.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--lime">
                <EyebrowBadge label="OUR VISION" tone="light" dot="ink" />
                <h3 style={{ color: 'var(--ec-ink)' }}>
                  Clean energy that’s easier to access.
                </h3>
                <p style={{ color: 'rgba(14, 15, 12, 0.78)' }}>
                  Neighborhoods and workplaces powered by practical rooftop
                  solar and storage architectures tailored to real architecture
                  and everyday consumption.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. OUR VALUES */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="OUR VALUES" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="What Guides"
                  muted="Every Conversation"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {ABOUT_VALUES.map((val) => {
              const isDark = val.variant === 'dark';
              return (
                <StaggerItem key={val.number}>
                  <article
                    className={`ec-benefit-card ec-benefit-card--${val.variant}`}
                  >
                    <div className="ec-benefit-card__top">
                      <span className="ec-benefit-card__num">{val.number}</span>
                      <span
                        className="ec-benefit-card__dot"
                        style={{ backgroundColor: 'var(--ec-lime)' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <h4>{val.title}</h4>
                      <p
                        style={{
                          fontSize: 14,
                          lineHeight: 1.55,
                          color: isDark
                            ? 'var(--ec-white-muted)'
                            : 'var(--ec-body)',
                        }}
                      >
                        {val.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. WHAT YOU CAN EXPECT */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <Reveal>
          <div className="ec-split-card">
            <div className="ec-split-card__media">
              <img
                src={MEDIA.serviceResidential}
                alt="Residential solar array craftsmanship"
                className="ec-split-card__img"
                loading="lazy"
              />
              <div className="ec-split-card__pill ec-glass-dark">
                <span className="ec-pulse-dot" />
                <span>Dedicated Texas Engineering Review</span>
              </div>
            </div>

            <div className="ec-split-card__left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <EyebrowBadge
                  label="WHAT YOU CAN EXPECT"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Straightforward advice,"
                  muted="from day one."
                />
                <p>
                  Every step—from initial bill review to utility permission to
                  operate—follows clear milestones with one accountable point of
                  contact.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <CheckList
                  items={[
                    'Conservative, site-specific energy output modeling',
                    'Itemized equipment, permitting, and timeline breakdowns',
                    'Clean roof work and respectful on-site installation',
                    'Post-install monitoring walkthrough and ongoing care',
                  ]}
                />
                <div>
                  <PillButton
                    label="Contact Ecovanta"
                    to="/contact"
                    variant="dark"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. PRINCIPLES ACCORDION */}
      <PrinciplesAccordion />

      {/* 6. NEXT STEPS CTA BANNER */}
      <CtaBanner
        image={MEDIA.heroHome}
        eyebrow="NEXT STEPS"
        headingLead="Let’s Find the Right"
        headingMuted="Starting Point"
        description="Have questions about your roof, shading, or timeline? Start with a relaxed introductory conversation."
        ctaLabel="Contact Ecovanta"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
