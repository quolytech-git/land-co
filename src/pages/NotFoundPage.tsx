import { MEDIA } from '../data/media';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { PageShell } from '../components/MotionPrimitives';
import './Subpages.css';

export function NotFoundPage() {
  usePageMeta(
    'Faqja nuk u gjet (404) | Land & Co sh.p.k.',
    'Faqja e kërkuar nuk u gjet në Land & Co sh.p.k.'
  );

  return (
    <PageShell>
      <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
        <div className="ec-404-box">
          <img
            src={MEDIA.precisionMounting}
            alt="Land & Co sfond"
            className="ec-subhero__bg"
            style={{ opacity: 0.36 }}
          />
          <div className="ec-subhero__scrim" />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <EyebrowBadge label="ERROR 404" tone="dark" dot="lime" trigger="mount" />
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
              lead="Kjo faqe nuk u gjet"
              muted="në strukturën e website-it"
              italicWord="gjet"
              tone="dark"
              trigger="mount"
            />
            <p style={{ color: 'var(--ec-white-82)' }}>
              Adresa e kërkuar nuk ekziston ose është zhvendosur. Kthehuni në
              faqen kryesore ose na kontaktoni direkt.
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
              <PillButton label="Kthehu në Shtëpi" to="/" variant="light" />
              <PillButton
                label="Na kontaktoni"
                to="/kontakt"
                variant="glass"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
