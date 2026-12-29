import { EyebrowBadge } from './EyebrowBadge';
import { PillButton } from './PillButton';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { Reveal } from './MotionPrimitives';
import { COMPANY_INFO } from '../data/landcoData';
import './LayoutSections.css';

interface CtaBannerProps {
  image: string;
  eyebrow: string;
  headingLead: string;
  headingMuted: string;
  italicWord?: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  disclaimer?: string;
  glassBadgeTitle?: string;
  glassBadgeValue?: string;
  glassBadgeNote?: string;
}

export function CtaBanner({
  image,
  eyebrow,
  headingLead,
  headingMuted,
  italicWord,
  description,
  ctaLabel = 'Na kontaktoni',
  ctaTo = '/kontakt',
  secondaryLabel,
  secondaryTo,
  disclaimer = 'Për konfirmimin e ofertave, tarifave, adresës dhe stokut të produkteve, kontaktoni drejtpërdrejt Land & Co sh.p.k.',
  glassBadgeTitle = 'Kontakti Zyrtar',
  glassBadgeValue = COMPANY_INFO.phone,
  glassBadgeNote = `${COMPANY_INFO.email} • Tiranë, Shqipëri`,
}: CtaBannerProps) {
  return (
    <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
      <Reveal>
        <div className="ec-cta-banner">
          <img
            src={image}
            alt={headingLead}
            className="ec-cta-banner__bg"
            loading="lazy"
          />
          <div className="ec-cta-banner__overlay" />

          <div className="ec-cta-banner__content">
            <EyebrowBadge label={eyebrow} tone="dark" dot="lime" />
            <TwoToneHeading
              as="h2"
              lead={headingLead}
              muted={headingMuted}
              italicWord={italicWord}
              tone="dark"
            />
            <CharBlurReveal
              as="p"
              text={description}
              className="ec-cta-banner__desc"
              slideY={8}
              staggerMs={9}
            />
            <div className="ec-cta-banner__actions">
              <PillButton label={ctaLabel} to={ctaTo} variant="light" />
              {secondaryLabel && secondaryTo && (
                <PillButton
                  label={secondaryLabel}
                  to={secondaryTo}
                  variant="glass"
                />
              )}
            </div>
            {disclaimer && (
              <p className="ec-cta-banner__disclaimer">{disclaimer}</p>
            )}
          </div>

          <div className="ec-cta-banner__glass ec-glass-dark">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="ec-pulse-dot" />
              <span
                style={{
                  fontSize: 12,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--ec-white-muted)',
                }}
              >
                {glassBadgeTitle}
              </span>
            </div>
            <div className="ec-cta-banner__glass-val">{glassBadgeValue}</div>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.5,
                color: 'var(--ec-white-82)',
              }}
            >
              {glassBadgeNote}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
