import { type FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { MEDIA } from '../data/media';
import {
  COMPANY_INFO,
  EXTERNAL_LINKS,
  GOOGLE_MAPS_HOURS,
} from '../data/landcoData';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import './Subpages.css';

interface ContactFormState {
  emri: string;
  mbiemri: string;
  email: string;
  telefon: string;
  kompania: string;
  komente: string;
}

const INITIAL_CONTACT: ContactFormState = {
  emri: '',
  mbiemri: '',
  email: '',
  telefon: '',
  kompania: '',
  komente: '',
};

export function ContactPage() {
  usePageMeta(
    'Kontakt & Vendndodhja | Land & Co sh.p.k.',
    `${COMPANY_INFO.mapsAddress} • Tel: ${COMPANY_INFO.phone} • Email: ${COMPANY_INFO.email}`
  );

  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !form.emri.trim() ||
      !form.mbiemri.trim() ||
      !form.email.trim() ||
      !form.telefon.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_CONTACT);
    setSubmitted(false);
  };

  return (
    <PageShell>
      <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
        <div className="ec-contact-grid">
          {/* LEFT DARK CARD — ALL VERIFIED CONTACT & GOOGLE MAPS DATA */}
          <Reveal>
            <div className="ec-contact-info-card">
              <img
                src={MEDIA.fieldConsultation}
                alt="Land & Co kontakt dhe vendndodhje në Tiranë"
                className="ec-subhero__bg"
              />
              <div className="ec-subhero__scrim" />

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <EyebrowBadge label="KONTAKT DHE GOOGLE MAPS" tone="dark" dot="lime" trigger="mount" />
                <TwoToneHeading
                  as="h1"
                  lead="Kontaktet dhe"
                  muted="vendndodhja zyrtare"
                  italicWord="vendndodhja"
                  tone="dark"
                  trigger="mount"
                />
                <p style={{ color: 'var(--ec-white-82)', maxWidth: 460 }}>
                  {COMPANY_INFO.legalName} &bull; {COMPANY_INFO.mapsCategory}
                </p>
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <span className="ec-contact-info-icon">
                    <Phone size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Telefon
                    </div>
                    <div style={{ fontWeight: 500 }}>{COMPANY_INFO.phone}</div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="ec-contact-info-row ec-glass-dark"
                >
                  <span className="ec-contact-info-icon">
                    <Mail size={17} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Email
                    </div>
                    <div style={{ fontWeight: 500 }}>{COMPANY_INFO.email}</div>
                  </div>
                </a>

                <div className="ec-contact-info-row ec-glass-dark" style={{ alignItems: 'flex-start' }}>
                  <span className="ec-contact-info-icon">
                    <MapPin size={17} />
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5 }}>
                    <div>
                      <strong style={{ color: 'var(--ec-lime)' }}>Google Maps:</strong>{' '}
                      {COMPANY_INFO.mapsAddress}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ec-white-muted)' }}>Faqja Kontakt:</strong>{' '}
                      {COMPANY_INFO.contactPageAddress}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ec-white-muted)' }}>Footer:</strong>{' '}
                      {COMPANY_INFO.footerAddress}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Koordinatat: {COMPANY_INFO.coordinates} • Plus Code:{' '}
                      {COMPANY_INFO.plusCode}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 4 }}>
                      <a
                        href={EXTERNAL_LINKS.googleMapsFull}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          color: 'var(--ec-lime)',
                          textDecoration: 'underline',
                          fontSize: 13,
                        }}
                      >
                        <span>Hap Google Maps (Lidhja e plotë)</span>
                        <ExternalLink size={12} />
                      </a>
                      <a
                        href={EXTERNAL_LINKS.googleMapsShort}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          color: 'var(--ec-white-82)',
                          textDecoration: 'underline',
                          fontSize: 13,
                        }}
                      >
                        <span>goo.gl/maps</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Orari i listimit Google Maps */}
                <div className="ec-contact-info-row ec-glass-dark" style={{ alignItems: 'flex-start' }}>
                  <span className="ec-contact-info-icon">
                    <Clock size={17} />
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13.5 }}>
                    <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                      Orari i listimit Google Maps
                    </div>
                    {GOOGLE_MAPS_HOURS.map((row) => (
                      <div
                        key={row.day}
                        style={{
                          color: row.flagged
                            ? 'var(--ec-lime)'
                            : 'var(--ec-white)',
                        }}
                      >
                        <strong>{row.day}:</strong> {row.hours}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Address Conflict Flag */}
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(200, 241, 105, 0.14)',
                    border: '1px solid rgba(200, 241, 105, 0.34)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontSize: 13,
                    lineHeight: 1.5,
                    color: 'var(--ec-white)',
                  }}
                >
                  <AlertTriangle size={17} color="#c8f169" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    {COMPANY_INFO.addressConflictNote} {COMPANY_INFO.mapsRatingNote}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT FORM CARD — PDF P.12 EXACT FIELDS */}
          <Reveal delay={0.08}>
            <div className="ec-contact-form-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <EyebrowBadge label="FORMULARI I KONTAKTIT" tone="light" dot="ink" />
                <h3 style={{ color: 'var(--ec-ink)' }}>Dërgoni mesazhin tuaj</h3>
                <p style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                  Fushat e detyrueshme sipas faqes Kontakt: Emri*, Mbiemri*,
                  Email*, Telefon*.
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
                    gap: 14,
                  }}
                >
                  <EyebrowBadge label="MESAZHI U PËRGATIT" tone="light" dot="ink" />
                  <h4 style={{ color: 'var(--ec-ink)' }}>
                    Faleminderit, {form.emri} {form.mbiemri}.
                  </h4>
                  <p style={{ fontSize: 14 }}>
                    Të dhënat e kontaktit ({form.email} • {form.telefon}) u
                    regjistruan në ndërfaqe. Për konfirmim të menjëhershëm me
                    kompaninë përdorni{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    ose{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    .
                  </p>
                  <div>
                    <PillButton
                      label="Fshi / Dërgo përsëri"
                      onClick={handleReset}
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
                      <label htmlFor="contact-emri">Emri *</label>
                      <input
                        id="contact-emri"
                        name="given-name"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={form.emri}
                        onChange={(e) => updateField('emri', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="contact-mbiemri">Mbiemri *</label>
                      <input
                        id="contact-mbiemri"
                        name="family-name"
                        type="text"
                        autoComplete="family-name"
                        required
                        value={form.mbiemri}
                        onChange={(e) => updateField('mbiemri', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="contact-email">Email *</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    <div className="ec-field">
                      <label htmlFor="contact-telefon">Telefon *</label>
                      <input
                        id="contact-telefon"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={form.telefon}
                        onChange={(e) => updateField('telefon', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                  </div>

                  <div className="ec-field">
                    <label htmlFor="contact-kompania">Kompania</label>
                    <input
                      id="contact-kompania"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      value={form.kompania}
                      onChange={(e) => updateField('kompania', e.target.value)}
                      className="ec-input"
                    />
                  </div>

                  <div className="ec-field">
                    <label htmlFor="contact-komente">Komente</label>
                    <textarea
                      id="contact-komente"
                      name="comments"
                      value={form.komente}
                      onChange={(e) => updateField('komente', e.target.value)}
                      className="ec-textarea"
                    />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <PillButton label="Dërgo" type="submit" variant="dark" />
                    <PillButton
                      label="Fshi"
                      onClick={handleReset}
                      variant="stone"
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
