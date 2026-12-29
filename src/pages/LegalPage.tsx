import { EyebrowBadge } from '../components/EyebrowBadge';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you request a solar consultation, subscribe to our journal, or reach out by email, we collect the contact details and property information you voluntarily provide—such as your name, email address, phone number, ZIP code, and energy goals.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your information strictly to evaluate solar feasibility for your property, answer your questions, prepare requested quotes, and send journal updates if you explicitly opt in. We never sell personal contact details to third-party lead brokers.',
  },
  {
    title: '3. Data Retention & Security',
    body: 'Enquiry records are retained only as long as needed to support your consultation or fulfill legal obligations. Access is restricted to authorized Ecovanta planning staff.',
  },
  {
    title: '4. Your Rights & Contact',
    body: 'You may request access, correction, or deletion of your enquiry details at any time by writing to hello@ecovanta.com.',
  },
];

const TERMS_SECTIONS = [
  {
    title: '1. Informational Scope',
    body: 'Content published on the Ecovanta website—including journal articles, service overviews, and planning guides—is provided for general informational purposes and does not constitute a binding engineering specification or financial guarantee.',
  },
  {
    title: '2. Estimates & Site Verification',
    body: 'All system output projections, pricing estimates, and installation timelines remain subject to physical site inspection, structural roof review, local permitting requirements, and utility interconnection approval.',
  },
  {
    title: '3. Incentives & Tax Eligibility',
    body: 'Federal, state, and local solar incentives depend on current legislation and individual eligibility. Customers should verify tax implications with a qualified tax professional.',
  },
  {
    title: '4. Intellectual Property',
    body: 'All Ecovanta branding, copy, photography, and interface designs are the property of Ecovanta and may not be reproduced commercially without prior written permission.',
  },
];

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <PageShell>
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <div className="ec-legal-grid">
            <Reveal>
              <div className="ec-faq-sticky">
                <EyebrowBadge label="LEGAL" tone="light" dot="ink" />
                <h1 style={{ color: 'var(--ec-ink)', fontSize: 52 }}>
                  {title}
                </h1>
                <p style={{ fontSize: 14, color: 'var(--ec-muted)' }}>
                  Last updated: October 27, 2026
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                {sections.map((section) => (
                  <article key={section.title} className="ec-legal-section">
                    <h3 style={{ color: 'var(--ec-ink)' }}>{section.title}</h3>
                    <p style={{ fontSize: 15, lineHeight: 1.7 }}>
                      {section.body}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
