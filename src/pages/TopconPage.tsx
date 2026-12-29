import { TOPCON_DATA } from '../data/landcoData';
import { MEDIA } from '../data/media';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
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

export function TopconPage() {
  usePageMeta(
    'Topcon Positioning System | Land & Co',
    TOPCON_DATA.subtitle
  );

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.gnssRtkSurveyor}
            alt="Topcon Positioning System"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="PRODUKTE TOPCON" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Gjeodezi &amp; Ndërtim</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Topcon Positioning"
              muted="System"
              italicWord="Positioning"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text={TOPCON_DATA.subtitle}
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Produkte LaserTech"
                to="/produkte-lasertech"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. KATEGORITË DHE MODELET (8 CATEGORIES FROM PDF P.10) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="KATEGORITË" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Tetë kategori"
                  muted="instrumentesh Topcon"
                  italicWord="instrumentesh"
                />
              </div>
              <div className="ec-section-head__right">
                <p>{TOPCON_DATA.contentsNote}</p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {TOPCON_DATA.categories.map((item, idx) => (
              <StaggerItem key={item.category}>
                <article
                  className={`ec-benefit-card ec-benefit-card--${
                    idx === 1 ? 'dark' : 'stone'
                  }`}
                  style={{ minHeight: 210 }}
                >
                  <div className="ec-benefit-card__top">
                    <span className="ec-benefit-card__num">0{idx + 1}</span>
                    <span
                      className="ec-benefit-card__dot"
                      style={{ backgroundColor: 'var(--ec-lime)' }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <h4>{item.category}</h4>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.55,
                        color:
                          idx === 1 ? 'var(--ec-white-82)' : 'var(--ec-body)',
                      }}
                    >
                      {item.models}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CtaBanner
        image={MEDIA.civilEngineeringRoad}
        eyebrow="STOK & ÇMIME"
        headingLead="Pyesni për disponueshmërinë"
        headingMuted="dhe çmimet me Land & Co"
        italicWord="disponueshmërinë"
        description="Na kontaktoni për stokun, çmimet dhe broshurat e modeleve Topcon."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
      />
    </PageShell>
  );
}
