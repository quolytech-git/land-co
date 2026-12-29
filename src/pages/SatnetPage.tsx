import { type FormEvent, useState } from 'react';
import { SATNET_DATA } from '../data/landcoData';
import { MEDIA } from '../data/media';
import { usePageMeta } from '../utils/usePageMeta';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CheckList } from '../components/CheckList';
import { CharBlurReveal } from '../components/TextAnimations';
import { StaircaseTimeline } from '../components/StaircaseTimeline';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

interface SatnetFormState {
  emri: string;
  mbiemri: string;
  kompania: string;
  nipt: string;
  adresa1: string;
  adresa2: string;
  qyteti: string;
  shteti: string;
  email: string;
  website: string;
  telefon: string;
  sherbimi: string;
  gpsModel: string;
  dataFillimit: string;
  dataMbarimit: string;
  username: string;
  password: string;
  udhezime: string;
}

const INITIAL_FORM: SatnetFormState = {
  emri: '',
  mbiemri: '',
  kompania: '',
  nipt: '',
  adresa1: '',
  adresa2: '',
  qyteti: '',
  shteti: 'Shqipëri',
  email: '',
  website: '',
  telefon: '',
  sherbimi: 'RTK + DGPS',
  gpsModel: '',
  dataFillimit: '',
  dataMbarimit: '',
  username: '',
  password: '',
  udhezime: '',
};

export function SatnetPage() {
  usePageMeta(
    'SATNET Live RTK CORS Network | Land & Co',
    SATNET_DATA.overview
  );

  const [form, setForm] = useState<SatnetFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key: keyof SatnetFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !form.emri.trim() ||
      !form.mbiemri.trim() ||
      !form.email.trim() ||
      !form.telefon.trim() ||
      !form.gpsModel.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.gnssRtkSurveyor}
            alt="SATNET Live Albania GNSS RTK CORS"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge label="SATNET LIVE ALBANIA" tone="dark" dot="lime" trigger="mount" />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>RTK 1–2 cm • DGPS 20–50 cm</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="SATNET Live RTK"
              muted="CORS Network"
              italicWord="CORS"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text={SATNET_DATA.overview}
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Formulari i Regjistrimit"
                href="#satnet-form"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SAKTËSIA, PËRDORIMI, PROTOKOLLET & MBULIMI */}
      <section className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <StaggerGrid className="ec-grid-2">
            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--dark" style={{ height: '100%' }}>
                <EyebrowBadge label="SAKTËSIA E DEKLARUAR" tone="dark" dot="lime" />
                <div className="ec-grid-2" style={{ gap: 12 }}>
                  {SATNET_DATA.accuracyRows.map((row) => (
                    <div
                      key={row.method}
                      className="ec-glass-frost"
                      style={{ borderRadius: 18, padding: 18 }}
                    >
                      <div style={{ fontSize: 12, color: 'var(--ec-lime)', fontWeight: 600 }}>
                        {row.method}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 500, marginTop: 6 }}>
                        {row.accuracy}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ fontSize: 12, color: 'var(--ec-white-muted)', marginBottom: 8 }}>
                    PROTOKOLLET E SHËNUARA
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {SATNET_DATA.protocols.map((p) => (
                      <span
                        key={p}
                        className="ec-glass-chip ec-glass-dark"
                        style={{ fontSize: 12 }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--ec-white-82)', marginTop: 12 }}>
                    {SATNET_DATA.protocolNote}
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="ec-tone-card ec-tone-card--stone" style={{ height: '100%' }}>
                <EyebrowBadge label="TRE MËNYRAT E PËRDORIMIT" tone="light" dot="ink" />
                <CheckList items={SATNET_DATA.usageModes} tone="light" />
                <div
                  style={{
                    paddingTop: 14,
                    borderTop: '1px solid var(--ec-border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.07em' }}>
                    MBULIMI DHE OFERTA
                  </div>
                  <p style={{ fontSize: 14 }}>{SATNET_DATA.coverage}</p>
                  <p style={{ fontSize: 14, color: 'var(--ec-ink)', fontWeight: 500 }}>
                    {SATNET_DATA.offer}
                  </p>
                  <span style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                    Aplikacion i referuar: {SATNET_DATA.mobileApp}
                  </span>
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. WORKFLOW STAIRCASE */}
      <StaircaseTimeline />

      {/* 4. FORMULARI I REGJISTRIMIT (ALL 8 GROUPS FROM PDF P.7) */}
      <section id="satnet-form" className="ec-page-wrap" style={{ paddingBottom: 40 }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-contact-form-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <EyebrowBadge label="FORMULARI I REGJISTRIMIT" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="Kërkesë për akses"
                  muted="në rrjetin SATNET"
                  italicWord="akses"
                />
                <p style={{ fontSize: 13.5, color: 'var(--ec-muted)' }}>
                  Fushat e shënuara me * janë të detyrueshme sipas formularit
                  të publikuar në faqen zyrtare.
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
                  <EyebrowBadge label="KËRKESA U REGJISTRUA LOKALISHT" tone="light" dot="ink" />
                  <h4 style={{ color: 'var(--ec-ink)' }}>
                    Faleminderit, {form.emri} {form.mbiemri}. Kërkesa për{' '}
                    {form.sherbimi} ({form.gpsModel}) u përgatit.
                  </h4>
                  <p style={{ fontSize: 14 }}>{SATNET_DATA.formCaveat}</p>
                  <p style={{ fontSize: 14 }}>
                    Për aktivizim zyrtar, mund të kontaktoni direkt në{' '}
                    <strong>info@landcoal.com</strong> ose{' '}
                    <strong>+355 68 203 5522</strong>.
                  </p>
                  <div>
                    <PillButton
                      label="Fshi / Plotëso përsëri"
                      onClick={handleReset}
                      variant="dark"
                    />
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  {/* 1. Identifikim */}
                  <div className="ec-form-grid">
                    <div className="ec-field">
                      <label htmlFor="sat-emri">Emri *</label>
                      <input
                        id="sat-emri"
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
                      <label htmlFor="sat-mbiemri">Mbiemri *</label>
                      <input
                        id="sat-mbiemri"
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
                      <label htmlFor="sat-kompania">Kompania</label>
                      <input
                        id="sat-kompania"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={form.kompania}
                        onChange={(e) => updateField('kompania', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-nipt">NIPT</label>
                      <input
                        id="sat-nipt"
                        type="text"
                        value={form.nipt}
                        onChange={(e) => updateField('nipt', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    {/* 2. Adresa */}
                    <div className="ec-field">
                      <label htmlFor="sat-adresa1">Adresa 1</label>
                      <input
                        id="sat-adresa1"
                        type="text"
                        value={form.adresa1}
                        onChange={(e) => updateField('adresa1', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-adresa2">Adresa 2</label>
                      <input
                        id="sat-adresa2"
                        type="text"
                        value={form.adresa2}
                        onChange={(e) => updateField('adresa2', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-qyteti">Qyteti</label>
                      <input
                        id="sat-qyteti"
                        type="text"
                        value={form.qyteti}
                        onChange={(e) => updateField('qyteti', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-shteti">Shteti</label>
                      <select
                        id="sat-shteti"
                        value={form.shteti}
                        onChange={(e) => updateField('shteti', e.target.value)}
                        className="ec-select"
                      >
                        <option value="Shqipëri">Shqipëri</option>
                        <option value="Kosovë">Kosovë</option>
                        <option value="Maqedoni e Veriut">Maqedoni e Veriut</option>
                        <option value="Tjetër">Tjetër</option>
                      </select>
                    </div>

                    {/* 3. Kontakt */}
                    <div className="ec-field">
                      <label htmlFor="sat-email">Email *</label>
                      <input
                        id="sat-email"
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
                      <label htmlFor="sat-website">Website</label>
                      <input
                        id="sat-website"
                        name="url"
                        type="url"
                        autoComplete="url"
                        value={form.website}
                        onChange={(e) => updateField('website', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-tel">Telefoni celular *</label>
                      <input
                        id="sat-tel"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={form.telefon}
                        onChange={(e) => updateField('telefon', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    {/* 4. Shërbimi */}
                    <div className="ec-field">
                      <label htmlFor="sat-sherbimi">Lloji i shërbimit</label>
                      <select
                        id="sat-sherbimi"
                        value={form.sherbimi}
                        onChange={(e) => updateField('sherbimi', e.target.value)}
                        className="ec-select"
                      >
                        <option value="RTK + DGPS">RTK + DGPS</option>
                        <option value="RTK">RTK</option>
                        <option value="DGPS">DGPS</option>
                        <option value="Stacion i dedikuar GNSS">
                          Stacion i dedikuar GNSS
                        </option>
                        <option value="Monitorim strukturash">
                          Monitorim në kohë reale
                        </option>
                      </select>
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-gps">Marka/Modeli i GPS *</label>
                      <input
                        id="sat-gps"
                        type="text"
                        required
                        value={form.gpsModel}
                        onChange={(e) => updateField('gpsModel', e.target.value)}
                        className="ec-input"
                      />
                    </div>

                    {/* 5. Periudha */}
                    <div className="ec-field">
                      <label htmlFor="sat-fillim">Data e fillimit</label>
                      <input
                        id="sat-fillim"
                        type="date"
                        value={form.dataFillimit}
                        onChange={(e) =>
                          updateField('dataFillimit', e.target.value)
                        }
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-mbarim">Data e mbarimit</label>
                      <input
                        id="sat-mbarim"
                        type="date"
                        value={form.dataMbarimit}
                        onChange={(e) =>
                          updateField('dataMbarimit', e.target.value)
                        }
                        className="ec-input"
                      />
                    </div>

                    {/* 6. Akses */}
                    <div className="ec-field">
                      <label htmlFor="sat-user">
                        Emri i preferuar i përdoruesit
                      </label>
                      <input
                        id="sat-user"
                        name="username"
                        type="text"
                        autoComplete="username"
                        value={form.username}
                        onChange={(e) => updateField('username', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                    <div className="ec-field">
                      <label htmlFor="sat-pass">Fjalëkalimi i preferuar</label>
                      <input
                        id="sat-pass"
                        name="new-password"
                        type="password"
                        autoComplete="new-password"
                        value={form.password}
                        onChange={(e) => updateField('password', e.target.value)}
                        className="ec-input"
                      />
                    </div>
                  </div>

                  {/* 7. Instruksione */}
                  <div className="ec-field">
                    <label htmlFor="sat-udhezime">Udhëzime të shërbimit</label>
                    <textarea
                      id="sat-udhezime"
                      value={form.udhezime}
                      onChange={(e) => updateField('udhezime', e.target.value)}
                      className="ec-textarea"
                    />
                  </div>

                  {/* 8. Veprime */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <PillButton
                      label="Regjistrohu"
                      type="submit"
                      variant="dark"
                    />
                    <PillButton
                      label="Fshi"
                      onClick={handleReset}
                      variant="stone"
                    />
                  </div>

                  <p style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                    {SATNET_DATA.formCaveat}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
