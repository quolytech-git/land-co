import { NETWORK_SERVICE_DATA } from '../data/landcoData';
import { MEDIA } from '../data/media';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { CtaBanner } from '../components/CtaBanner';
import { CharBlurReveal } from '../components/TextAnimations';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

export function NetworkServicePage() {
  usePageMeta(
    'Shërbim Rrjeti — Tarifat RTK / DGPS | Land & Co',
    NETWORK_SERVICE_DATA.subtitle
  );

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.opticalCellMacro}
            alt="Tarifat dhe shërbimet e rrjetit RTK DGPS"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="SHËRBIM RRJETI" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>RTK + DGPS • Pa TVSH</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Tarifat dhe shërbimet"
              muted="e rrjetit RTK / DGPS"
              italicWord="shërbimet"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text={NETWORK_SERVICE_DATA.subtitle}
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Kërko faturë me TVSH / Kontakt"
                to="/kontakt"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ÇMIMET E SHFAQURA */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="ÇMIMET E SHFAQURA" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Paketat e publikuara"
                  muted="për akses RTK + DGPS"
                  italicWord="publikuara"
                />
              </div>
              <div className="ec-section-head__right">
                <p>{NETWORK_SERVICE_DATA.vatNote}</p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-2">
            {NETWORK_SERVICE_DATA.packages.map((pkg, idx) => {
              const isDark = idx === 1;
              return (
                <StaggerItem key={pkg.duration}>
                  <article
                    className={`ec-plan-card ec-plan-card--${
                      isDark ? 'dark' : 'stone'
                    }`}
                    style={{ minHeight: 320 }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <EyebrowBadge
                        label={pkg.name}
                        tone={isDark ? 'dark' : 'light'}
                        dot={isDark ? 'lime' : 'ink'}
                      />
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 48,
                          fontWeight: 500,
                          lineHeight: 1,
                          letterSpacing: '-0.04em',
                          color: isDark ? 'var(--ec-lime)' : 'var(--ec-ink)',
                        }}
                      >
                        {pkg.price}
                      </div>
                      <h3
                        style={{
                          color: isDark ? 'var(--ec-white)' : 'var(--ec-ink)',
                        }}
                      >
                        Kohëzgjatja: {pkg.duration}
                      </h3>
                      <p
                        style={{
                          color: isDark
                            ? 'var(--ec-white-82)'
                            : 'var(--ec-body)',
                        }}
                      >
                        {pkg.note}
                      </p>
                    </div>

                    <div>
                      <PillButton
                        label="Regjistrim në SATNET"
                        to="/satnet"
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

      {/* 3. SHËRBIME TË TJERA & UDHËZIMI PËR PËRDORUESIN */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <div className="ec-grid-2">
            <Reveal>
              <article className="ec-tone-card ec-tone-card--stone" style={{ height: '100%' }}>
                <EyebrowBadge label="SHËRBIME TË TJERA" tone="light" dot="ink" />
                <h3 style={{ color: 'var(--ec-ink)' }}>
                  RINEX statike, përpunim dhe modelim gjeoidi
                </h3>
                <CheckList items={NETWORK_SERVICE_DATA.otherServices} tone="light" />
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="ec-tone-card ec-tone-card--dark" style={{ height: '100%' }}>
                <EyebrowBadge label="UDHËZIMI & VERIFIKIMI" tone="dark" dot="lime" />
                <h3 style={{ color: 'var(--ec-white)' }}>
                  Udhëzimi për përdoruesin dhe konfirmimi teknik
                </h3>
                <p style={{ color: 'var(--ec-white-82)' }}>
                  {NETWORK_SERVICE_DATA.userGuidance}
                </p>
                <div
                  style={{
                    padding: '16px 18px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(200, 241, 105, 0.12)',
                    border: '1px solid rgba(200, 241, 105, 0.3)',
                    color: 'var(--ec-white-82)',
                    fontSize: 13.5,
                    lineHeight: 1.55,
                  }}
                >
                  <strong style={{ color: 'var(--ec-lime)' }}>
                    Shënim verifikimi:
                  </strong>{' '}
                  {NETWORK_SERVICE_DATA.caveat}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <CtaBanner
        image={MEDIA.gnssRtkSurveyor}
        eyebrow="KONFIRMIM TARIFASH"
        headingLead="Kërkoni faturë me TVSH ose"
        headingMuted="konfigurime të posaçme rrjeti?"
        italicWord="posaçme"
        description="Kontaktoni Land & Co sh.p.k. për konfirmimin aktual të paketave, pagesave dhe disponueshmërisë."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
      />
    </PageShell>
  );
}
