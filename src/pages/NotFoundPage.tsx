import { MEDIA } from '../data/media';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { PageShell } from '../components/MotionPrimitives';
import './Subpages.css';

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
        <div className="ec-404-box">
          <img
            src={MEDIA.processBanner}
            alt="Solar array background"
            className="ec-subhero__bg"
            style={{ opacity: 0.36 }}
          />
          <div className="ec-subhero__scrim" />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <EyebrowBadge label="ERROR 404" tone="dark" dot="lime" />
          </div>

          <div className="ec-404-digits" aria-label="404">
            <span>4</span>
            <span className="ec-404-ring" aria-hidden="true" />
            <span>4</span>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: 560,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <TwoToneHeading
              as="h2"
              lead="Looks Like This Page"
              muted="Has Lost Its Power"
              tone="dark"
            />
            <p style={{ color: 'var(--ec-white-82)' }}>
              The page you’re looking for may have moved or no longer exists.
              Head back home or reach out to our team for guidance.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
                marginTop: 8,
              }}
            >
              <PillButton label="Back to Home" to="/" variant="light" />
              <PillButton
                label="Contact Ecovanta"
                to="/contact"
                variant="glass"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
