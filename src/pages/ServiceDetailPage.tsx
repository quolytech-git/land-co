import { useParams } from 'react-router-dom';
import { MEDIA } from '../data/media';
import {
  getServiceBySlug,
  SERVICE_FAQS,
  SERVICE_HOW_IT_WORKS,
} from '../data/servicesData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { AccordionList } from '../components/AccordionList';
import { CtaBanner } from '../components/CtaBanner';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { NotFoundPage } from './NotFoundPage';
import './HomePage.css';
import './Subpages.css';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={service.image}
            alt={service.title}
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="OUR SERVICES" tone="dark" dot="lime" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {service.metrics.map((m) => (
                <span key={m.label} className="ec-glass-chip ec-glass-dark">
                  <span style={{ color: 'var(--ec-white-muted)' }}>{m.label}:</span>
                  <span style={{ color: 'var(--ec-lime)' }}>{m.value}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead={service.heroHeadingLead}
              muted={service.heroHeadingAccent}
              tone="dark"
            />
            <div className="ec-subhero__right">
              <p className="ec-subhero__desc">{service.description}</p>
              <PillButton
                label="Request a Consultation"
                to="/contact"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE OVERVIEW (2-COL CARDS) */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge
                  label="SERVICE OVERVIEW"
                  tone="light"
                  dot="ink"
                />
                <TwoToneHeading
                  as="h2"
                  lead="Understand Your Options"
                  muted="Before You Decide"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-2">
            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--stone" style={{ height: '100%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <EyebrowBadge
                    label="SCOPE"
                    tone="light"
                    dot="ink"
                  />
                  <h3 style={{ color: 'var(--ec-ink)' }}>
                    What this service includes
                  </h3>
                </div>
                <CheckList items={service.includes} tone="light" />
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--dark" style={{ height: '100%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <EyebrowBadge
                    label="PLANNING CHECKLIST"
                    tone="dark"
                    dot="lime"
                  />
                  <h3 style={{ color: 'var(--ec-white)' }}>
                    Key considerations
                  </h3>
                </div>
                <CheckList items={service.considerations} tone="dark" />
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="HOW IT WORKS" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Four Clear Steps"
                  muted="from Enquiry to Decision"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="ec-grid-4">
            {SERVICE_HOW_IT_WORKS.map((step) => (
              <StaggerItem key={step.number}>
                <article className="ec-benefit-card ec-benefit-card--stone">
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 42,
                      fontWeight: 500,
                      lineHeight: 1,
                      letterSpacing: '-0.035em',
                      color: 'var(--ec-muted)',
                    }}
                  >
                    {step.number}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h4 style={{ color: 'var(--ec-ink)' }}>{step.title}</h4>
                    <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                      {step.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. SERVICE FAQS */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <div className="ec-faq-layout">
            <Reveal>
              <div className="ec-faq-sticky">
                <EyebrowBadge label="SERVICE FAQS" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Good Questions"
                  muted="to Ask First"
                />
                <p>
                  Clear expectations help you compare options comfortably and
                  prepare for your introductory consultation.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <AccordionList items={SERVICE_FAQS} defaultOpenIndex={0} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. NEXT STEPS */}
      <CtaBanner
        image={MEDIA.ctaEngineer}
        eyebrow="NEXT STEPS"
        headingLead={`Ready to Plan ${service.shortTitle}`}
        headingMuted="Around Your Property?"
        description="Book a free, no-obligation conversation to review roof readiness, utility usage, and tailored options."
        ctaLabel="Get a Free Solar Quote"
        ctaTo="/contact"
        secondaryLabel="All Services"
        secondaryTo="/services"
      />
    </PageShell>
  );
}
