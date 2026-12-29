import { MEDIA } from '../data/media';
import { ALL_FAQS } from '../data/siteData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { AccordionList } from '../components/AccordionList';
import { CtaBanner } from '../components/CtaBanner';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './HomePage.css';

export function FaqPage() {
  return (
    <PageShell>
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <div className="ec-faq-layout">
            <Reveal>
              <div className="ec-faq-sticky">
                <EyebrowBadge label="FAQ" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h1"
                  lead="Frequently Asked"
                  muted="Questions"
                />
                <p>
                  Practical answers covering property suitability, system
                  pricing, utility bills, battery backup, and installation
                  timelines.
                </p>
                <div style={{ marginTop: 8 }}>
                  <PillButton
                    label="Contact Ecovanta"
                    to="/contact"
                    variant="dark"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <AccordionList items={ALL_FAQS} defaultOpenIndex={0} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        image={MEDIA.faqBanner}
        eyebrow="STILL HAVE QUESTIONS?"
        headingLead="Speak Directly with"
        headingMuted="Our Solar Team"
        description="Every roof and utility plan has nuances. Reach out for clear, property-specific answers."
        ctaLabel="Contact Ecovanta"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
