import { MEDIA } from '../data/media';
import { ABOUT_CONTENT, EXTERNAL_LINKS } from '../data/landcoData';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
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
  usePageMeta('Rreth nesh | Land & Co sh.p.k.', ABOUT_CONTENT.history);

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.architectureModern}
            alt="Land & Co konsulencë dhe teknologji gjeodezike"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="RRETH NESH" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Themeluar në 1996</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Profili i kompanisë"
              muted="Land&Co sh.p.k."
              italicWord="kompanisë"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text={ABOUT_CONTENT.history}
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Shiko Projektet"
                to="/projekte"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HISTORIA DHE EKSPERIENCA INSTITUCIONALE */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-approach-grid" style={{ marginBottom: 40 }}>
              <div>
                <EyebrowBadge label="HISTORIA DHE AKTIVITETI" tone="light" dot="ink" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <TwoToneHeading
                  as="h2"
                  lead="Konsulencë ndërtimi dhe"
                  muted="teknologji gjeopozicionimi"
                  italicWord="gjeopozicionimi"
                />
                <p style={{ maxWidth: 680 }}>{ABOUT_CONTENT.history}</p>
                <div
                  style={{
                    padding: '16px 20px',
                    borderRadius: 16,
                    backgroundColor: 'var(--ec-stone)',
                    borderLeft: '3px solid var(--ec-lime)',
                    fontSize: 14,
                    color: 'var(--ec-body)',
                  }}
                >
                  <strong>Shënim mbi formulimin historik:</strong>{' '}
                  {ABOUT_CONTENT.historicalNote}
                </div>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-2">
            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--dark" style={{ height: '100%' }}>
                <EyebrowBadge label="EKSPERIENCA INSTITUCIONALE" tone="dark" dot="lime" />
                <h3 style={{ color: 'var(--ec-white)' }}>
                  Projekte kombëtare dhe ndërkombëtare
                </h3>
                <p style={{ color: 'var(--ec-white-82)' }}>
                  {ABOUT_CONTENT.institutionalExperience}
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--lime" style={{ height: '100%' }}>
                <EyebrowBadge label="INSTITUCIONE DHE KLIENTË" tone="light" dot="ink" />
                <h3 style={{ color: 'var(--ec-ink)' }}>
                  Ente publike, GIS dhe infrastrukturë rrugore
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {ABOUT_CONTENT.institutionalPartners.map((partner) => (
                    <span
                      key={partner}
                      style={{
                        padding: '8px 14px',
                        borderRadius: 100,
                        backgroundColor: 'rgba(14, 15, 12, 0.08)',
                        fontWeight: 600,
                        fontSize: 13,
                        color: 'var(--ec-ink)',
                      }}
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. CERTIFIKIMET E DEKLARUARA NË WEBSITE */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="CERTIFIKIMET E DEKLARUARA" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Standardet ISO dhe"
                  muted="aktivitetet e mbuluara"
                  italicWord="aktivitetet"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {ABOUT_CONTENT.certifications.map((cert, idx) => (
              <StaggerItem key={cert.standard}>
                <article
                  className={`ec-benefit-card ec-benefit-card--${
                    idx === 1 ? 'dark' : 'stone'
                  }`}
                  style={{ height: '100%', minHeight: 220 }}
                >
                  <div className="ec-benefit-card__top">
                    <span className="ec-benefit-card__num">0{idx + 1}</span>
                    <span
                      className="ec-benefit-card__dot"
                      style={{ backgroundColor: 'var(--ec-lime)' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h4>{cert.standard}</h4>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.6,
                        color:
                          idx === 1
                            ? 'var(--ec-white-82)'
                            : 'var(--ec-body)',
                      }}
                    >
                      {cert.scope}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.1}>
            <div
              style={{
                marginTop: 20,
                padding: '18px 22px',
                borderRadius: 18,
                backgroundColor: 'var(--ec-stone)',
                border: '1px solid var(--ec-border-light)',
                fontSize: 14,
                color: 'var(--ec-body)',
              }}
            >
              <strong>Shënim verifikimi:</strong>{' '}
              {ABOUT_CONTENT.certificationsCaveat}{' '}
              <a
                href={`${EXTERNAL_LINKS.officialSite}rreth_nesh`}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline', color: 'var(--ec-ink)' }}
              >
                Burimi: landcoal.com/rreth_nesh
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. PRINCIPLES ACCORDION */}
      <PrinciplesAccordion />

      {/* 5. CTA BANNER */}
      <CtaBanner
        image={MEDIA.civilEngineeringRoad}
        eyebrow="KONTAKT"
        headingLead="Keni pyetje për projekte"
        headingMuted="ose certifikimet tona?"
        italicWord="projekte"
        description="Kontaktoni ekipin e Land & Co sh.p.k. për konfirmimin e dokumentacionit dhe shërbimeve."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
      />
    </PageShell>
  );
}
