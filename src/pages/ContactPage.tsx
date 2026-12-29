import { type FormEvent, useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { MEDIA } from '../data/media';
import { CONTACT_INFO } from '../data/siteData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './Subpages.css';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Home');
  const [service, setService] = useState('Residential Solar');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim() || !consent) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <PageShell>
      <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
        <div className="ec-contact-grid">
          {/* LEFT DARK CARD */}
          <Reveal>
            <div className="ec-contact-info-card">
              <img
                src={MEDIA.contactHero}
                alt="Solar consultation architectural backdrop"
                className="ec-subhero__bg"
              />
              <div className="ec-subhero__scrim" />

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                }}
              >
                <EyebrowBadge label="LET'S TALK" tone="dark" dot="lime" />
                <TwoToneHeading
                  as="h1"
                  lead="Start Your Solar"
                  muted="Conversation"
                  tone="dark"
                />
                <p style={{ color: 'var(--ec-white-82)', maxWidth: 440 }}>
                  Share a few details about your home or commercial property and
                  we’ll respond with clear next steps—never pushy follow-ups.
                </p>
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <a
                  href={CONTACT_INFO.emailHref}
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <span className="ec-contact-info-icon">
                    <Mail size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Email
                    </div>
                    <div style={{ fontWeight: 500 }}>{CONTACT_INFO.email}</div>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <span className="ec-contact-info-icon">
                    <Phone size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Phone
                    </div>
                    <div style={{ fontWeight: 500 }}>{CONTACT_INFO.phone}</div>
                  </div>
                </a>

                <div className="ec-contact-info-row ec-glass-dark">
                  <span className="ec-contact-info-icon">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Address
                    </div>
                    <div style={{ fontWeight: 500 }}>{CONTACT_INFO.address}</div>
                  </div>
                </div>

                <div className="ec-contact-info-row ec-glass-dark">
                  <span className="ec-contact-info-icon">
                    <Clock size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Hours
                    </div>
                    <div style={{ fontWeight: 500 }}>{CONTACT_INFO.hours}</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT FORM CARD */}
          <Reveal delay={0.08}>
            <div className="ec-contact-form-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <h3 style={{ color: 'var(--ec-ink)' }}>
                  Tell us about your property
                </h3>
                <p style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                  Fields marked * are required.
                </p>
              </div>

              {submitted ? (
                <div
                  className="ec-glass-light"
                  style={{
                    borderRadius: 22,
                    padding: 28,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  <EyebrowBadge
                    label="ENQUIRY RECEIVED"
                    tone="light"
                    dot="ink"
                  />
                  <h4 style={{ color: 'var(--ec-ink)' }}>
                    Thank you, {fullName}. Your solar enquiry is on our desk.
                  </h4>
                  <p>
                    We’ll review your {propertyType.toLowerCase()} inquiry for{' '}
                    <strong>{service}</strong> and reply to{' '}
                    <strong>{email}</strong> within one business day.
                  </p>
                  <div>
                    <PillButton
                      label="Send Another Enquiry"
                      onClick={() => setSubmitted(false)}
                      variant="dark"
                    />
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                >
                  <div className="ec-form-grid">
                    <div className="ec-field">
                      <label htmlFor="ec-name">Full name *</label>
                      <input
                        id="ec-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Doe"
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="ec-email">Email *</label>
                      <input
                        id="ec-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@mail.com"
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="ec-phone">Phone (optional)</label>
                      <input
                        id="ec-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="ec-city">City or ZIP/postal code</label>
                      <input
                        id="ec-city"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Austin, 78701"
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="ec-property">Property type</label>
                      <select
                        id="ec-property"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="ec-select"
                      >
                        <option value="Home">Home</option>
                        <option value="Business">Business</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="ec-field">
                      <label htmlFor="ec-service">Service of interest</label>
                      <select
                        id="ec-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="ec-select"
                      >
                        <option value="Residential Solar">
                          Residential Solar
                        </option>
                        <option value="Commercial Solar">
                          Commercial Solar
                        </option>
                        <option value="Battery Storage">Battery Storage</option>
                        <option value="Consultation">Consultation</option>
                        <option value="Not Sure">Not Sure</option>
                      </select>
                    </div>
                  </div>

                  <div className="ec-field">
                    <label htmlFor="ec-message">Message *</label>
                    <textarea
                      id="ec-message"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your property and goals..."
                      className="ec-textarea"
                    />
                  </div>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 13,
                      color: 'var(--ec-body)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      style={{ width: 16, height: 16, accentColor: '#0e0f0c' }}
                    />
                    <span>
                      I agree that Ecovanta may contact me about this enquiry.
                    </span>
                  </label>

                  <div style={{ marginTop: 4 }}>
                    <PillButton
                      label="Send My Enquiry"
                      type="submit"
                      variant="dark"
                    />
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
