import { ExternalLink, FileText } from 'lucide-react';
import { EXTERNAL_LINKS, LASERTECH_DATA } from '../data/landcoData';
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

export function LaserTechPage() {
  usePageMeta('Produkte LaserTech | Land & Co sh.p.k.', LASERTECH_DATA.intro);

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.hardwareDetail}
            alt="Instrumente matjeje me lazer Laser Technology"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="PRODUKTE LASERTECH" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Distributor në Shqipëri</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Laser Technology —"
              muted="Instrumente matjeje dhe broshura"
              italicWord="Instrumente"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text={LASERTECH_DATA.intro}
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <PillButton
                  label="Kontrollo Stokun / Kontakt"
                  to="/kontakt"
                  variant="light"
                />
                <PillButton
                  label="Katalogu Topcon"
                  to="/produkte-topcon"
                  variant="glass"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MODELET / SERITË */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="MODELET E PREZANTUARA" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Seria TruPulse"
                  muted="dhe funksionet kryesore"
                  italicWord="TruPulse"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {LASERTECH_DATA.models.map((item, idx) => (
              <StaggerItem key={item.model}>
                <article
                  className={`ec-benefit-card ec-benefit-card--${
                    idx === 2 ? 'dark' : idx === 0 ? 'lime' : 'stone'
                  }`}
                  style={{ minHeight: 230 }}
                >
                  <div className="ec-benefit-card__top">
                    <span className="ec-benefit-card__num">0{idx + 1}</span>
                    <span
                      className="ec-benefit-card__dot"
                      style={{
                        backgroundColor:
                          idx === 0 ? 'var(--ec-ink)' : 'var(--ec-lime)',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h4>{item.model}</h4>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.55,
                        color:
                          idx === 2
                            ? 'var(--ec-white-82)'
                            : idx === 0
                            ? 'rgba(14, 15, 12, 0.8)'
                            : 'var(--ec-body)',
                      }}
                    >
                      {item.summary}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. BROSHURAT, TEKNOLOGJIA & SHËNIM VERIFIKIMI */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <div className="ec-grid-2">
            <Reveal>
              <article className="ec-tone-card ec-tone-card--stone" style={{ height: '100%' }}>
                <EyebrowBadge label="BROSHURAT & LIDHJET" tone="light" dot="ink" />
                <h3 style={{ color: 'var(--ec-ink)' }}>
                  Broshura dhe teknologji të përmendura
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {LASERTECH_DATA.brochures.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: 14.5,
                        color: 'var(--ec-ink)',
                        fontWeight: 500,
                      }}
                    >
                      <FileText size={16} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {LASERTECH_DATA.techNotes}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                  <a
                    href={LASERTECH_DATA.officialManufacturerUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: 'underline',
                    }}
                  >
                    <span>Faqja e prodhuesit (lasertech.com)</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={`${EXTERNAL_LINKS.officialSite}produkte_lasertech`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: 'underline',
                    }}
                  >
                    <span>Faqja burimore Land &amp; Co</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="ec-tone-card ec-tone-card--dark" style={{ height: '100%' }}>
                <EyebrowBadge label="SHËNIM VERIFIKIMI" tone="dark" dot="lime" />
                <h3 style={{ color: 'var(--ec-white)' }}>
                  Kontrolli i çmimeve, stokut dhe kompatibilitetit
                </h3>
                <p style={{ color: 'var(--ec-white-82)', lineHeight: 1.65 }}>
                  {LASERTECH_DATA.caveat}
                </p>
                <div>
                  <PillButton
                    label="Kontakto Land & Co"
                    to="/kontakt"
                    variant="light"
                  />
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        image={MEDIA.precisionMounting}
        eyebrow="SHITJE, SERVIS & GARANCI"
        headingLead="Kërkoni informacion aktual për"
        headingMuted="instrumentet LaserTech ose Topcon?"
        italicWord="instrumentet"
        description="Kontaktoni Land & Co për disponueshmërinë aktuale, broshurat dhe asistencën teknike."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
        secondaryLabel="Katalogu Topcon"
        secondaryTo="/produkte-topcon"
      />
    </PageShell>
  );
}
