import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteData';
import { LogoMark } from './LogoMark';
import { PillButton } from './PillButton';
import { TwoToneHeading } from './TwoToneHeading';
import './LayoutSections.css';

export function Footer() {
  return (
    <footer className="ec-page-wrap ec-footer-wrap">
      <div className="ec-footer-box">
        {/* Large subtle geometric watermark of Ecovanta pie mark */}
        <svg
          className="ec-footer-watermark"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14H16V2Z"
            fill="#1c1d1a"
          />
          <path
            d="M18.2 2.18C24.32 3.04 28.96 7.68 29.82 13.8H18.2V2.18Z"
            fill="#23261d"
          />
        </svg>

        <div className="ec-footer-top">
          <div className="ec-footer-brand">
            <Link to="/" aria-label="Ecovanta Home" style={{ width: 'fit-content' }}>
              <LogoMark variant="light" size={26} />
            </Link>

            <TwoToneHeading
              as="h3"
              lead="Clear guidance for"
              muted="a brighter energy future."
              tone="dark"
            />

            <div className="ec-footer-contact-list">
              <a
                href={CONTACT_INFO.emailHref}
                className="ec-footer-contact-link"
              >
                <Mail size={15} color="#c8f169" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="ec-footer-contact-link"
              >
                <Phone size={15} color="#c8f169" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <span className="ec-footer-contact-link">
                <MapPin size={15} color="#c8f169" />
                <span>{CONTACT_INFO.address}</span>
              </span>
            </div>
          </div>

          <div className="ec-footer-right">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <TwoToneHeading
                as="h2"
                lead="Switch to solar with confidence."
                muted="Clean energy, clearly planned."
                tone="dark"
              />
              <p className="ec-footer-right__sub">
                Explore tailored solar and battery options for your home or
                commercial property with clear advice from day one.
              </p>
            </div>

            <div className="ec-footer-right__actions">
              <PillButton
                label="Get a Free Solar Quote"
                to="/contact"
                variant="light"
              />
              <PillButton
                label="Explore Our Services"
                to="/services"
                variant="glass"
              />
            </div>
          </div>
        </div>

        <div className="ec-footer-mid">
          <ul className="ec-footer-nav">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
          </ul>

          <div className="ec-footer-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              aria-label="Ecovanta on Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              aria-label="Ecovanta on LinkedIn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              aria-label="Ecovanta on X"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              aria-label="Ecovanta on YouTube"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="ec-subfooter">
        <span>© 2026 Ecovanta. All rights reserved.</span>
        <div className="ec-subfooter__legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
