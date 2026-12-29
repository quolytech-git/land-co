import { ExternalLink } from 'lucide-react';
import {
  EXTERNAL_LINKS,
  PARTNERS_CAVEAT,
  PARTNERS_LIST,
} from '../data/landcoData';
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

export function PartnersPage() {
  usePageMeta('Partnerë | Land & Co sh.p.k.', PARTNERS_CAVEAT);

  const mainPartners = PARTNERS_LIST.filter((p) => p.group === 'Partnerë');
  const homeLinks = PARTNERS_LIST.filter(
    (p) => p.group === 'Lidhje nga faqja kryesore'
  );

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.architectureModern}
            alt="Partnerët dhe lidhjet institucionale Land & Co"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="PARTNERË" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Organizata &amp; Marka Ndërkombëtare</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Partnerët dhe lidhjet"
              muted="institucionale"
              italicWord="institucionale"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Organizatat partnere, prodhuesit e instrumenteve dhe lidhjet e publikuara në faqen zyrtare të Land & Co."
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

      {/* 2. PARTNERËT E PUBLIKUAR (8 ORGANIZATIONS / BRANDS) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="FAQJA PARTNERË" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Organizata dhe"
                  muted="marka të publikuara"
                  italicWord="marka"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {mainPartners.map((partner, idx) => (
              <StaggerItem key={partner.name}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ec-benefit-card ec-benefit-card--stone"
                  style={{ minHeight: 190 }}
                >
                  <div className="ec-benefit-card__top">
                    <span className="ec-benefit-card__num">0{idx + 1}</span>
                    <ExternalLink size={16} color="var(--ec-ink)" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <h4 style={{ color: 'var(--ec-ink)' }}>{partner.name}</h4>
                    <span
                      style={{
                        fontSize: 12.5,
                        color: 'var(--ec-muted)',
                        wordBreak: 'break-all',
                      }}
                    >
                      {partner.url.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* 3. LIDHJE TË TJERA NGA FAQJA KRYESORE */}
          <Reveal>
            <div style={{ marginTop: 48, marginBottom: 22 }}>
              <EyebrowBadge
                label="LIDHJE TË TJERA NGA FAQJA KRYESORE"
                tone="light"
                dot="ink"
              />
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-3">
            {homeLinks.map((item) => (
              <StaggerItem key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ec-tone-card ec-tone-card--dark"
                  style={{ minHeight: 160, gap: 16 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'var(--ec-lime)',
                      }}
                    />
                    <ExternalLink size={16} color="#c8f169" />
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--ec-white)' }}>{item.name}</h4>
                    <div
                      style={{
                        fontSize: 13,
                        color: 'var(--ec-white-muted)',
                        marginTop: 6,
                      }}
                    >
                      {item.url.replace(/^https?:\/\//, '')}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.08}>
            <div
              style={{
                marginTop: 24,
                padding: '18px 22px',
                borderRadius: 18,
                backgroundColor: 'var(--ec-stone)',
                border: '1px solid var(--ec-border-light)',
                fontSize: 14,
                color: 'var(--ec-body)',
              }}
            >
              <strong>Shënim mbi lidhjet:</strong> {PARTNERS_CAVEAT}{' '}
              <a
                href={`${EXTERNAL_LINKS.officialSite}partner%C3%AB`}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline', color: 'var(--ec-ink)' }}
              >
                Burimi: landcoal.com/partnerë
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        image={MEDIA.civilEngineeringRoad}
        eyebrow="BASHKËPUNIME"
        headingLead="Keni pyetje për markat ose"
        headingMuted="bashkëpunimet teknike?"
        italicWord="markat"
        description="Kontaktoni Land & Co sh.p.k. për detaje mbi produktet e përfaqësuara dhe projektet."
        ctaLabel="Na kontaktoni"
        ctaTo="/kontakt"
      />
    </PageShell>
  );
}
