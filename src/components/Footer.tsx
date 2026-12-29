import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, EXTERNAL_LINKS, NAV_LINKS } from '../data/landcoData';
import { LogoMark } from './LogoMark';
import { PillButton } from './PillButton';
import { TwoToneHeading } from './TwoToneHeading';
import './LayoutSections.css';

export function Footer() {
  return (
    <footer className="ec-page-wrap ec-footer-wrap">
      <div className="ec-footer-box">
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
            <Link
              to="/"
              aria-label="Land & Co Shtëpi"
              style={{ width: 'fit-content' }}
            >
              <LogoMark variant="light" size={26} />
            </Link>

            <TwoToneHeading
              as="h3"
              lead="Konsulencë, projektim dhe"
              muted="teknologji gjeodezike që nga 1996."
              tone="dark"
            />

            <div className="ec-footer-contact-list">
              <a
                href={COMPANY_INFO.emailHref}
                className="ec-footer-contact-link"
              >
                <Mail size={15} color="#c8f169" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="ec-footer-contact-link"
              >
                <Phone size={15} color="#c8f169" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <span className="ec-footer-contact-link">
                <MapPin size={15} color="#c8f169" style={{ flexShrink: 0 }} />
                <span>Adresa (footer): {COMPANY_INFO.footerAddress}</span>
              </span>
              <a
                href={EXTERNAL_LINKS.googleMapsFull}
                target="_blank"
                rel="noreferrer"
                className="ec-footer-contact-link"
              >
                <Globe size={15} color="#c8f169" style={{ flexShrink: 0 }} />
                <span>
                  Google Maps: {COMPANY_INFO.mapsAddress} (shih shënimin te{' '}
                  <strong style={{ color: 'var(--ec-lime)' }}>Kontakt</strong>)
                </span>
              </a>
            </div>
          </div>

          <div className="ec-footer-right">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <TwoToneHeading
                as="h2"
                lead="Rrjeti SATNET, projekte dhe"
                muted="instrumente profesionale."
                tone="dark"
              />
              <p className="ec-footer-right__sub">
                Referenca të kontratave publike 1996–2018, shërbime GNSS në
                kohë reale dhe katalogu i instrumenteve LaserTech e Topcon.
              </p>
            </div>

            <div className="ec-footer-right__actions">
              <PillButton
                label="Regjistrim SATNET"
                to="/satnet"
                variant="light"
              />
              <PillButton
                label="Shiko Projektet"
                to="/projekte"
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
              <Link to="/produkte-topcon">Topcon (Katalog shtesë)</Link>
            </li>
          </ul>

          <div className="ec-footer-socials">
            <a
              href={EXTERNAL_LINKS.portal}
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              title="Portali web2.landcoal.com (përmbajtja nuk u verifikua)"
              aria-label="Portali i kompanisë"
            >
              <ExternalLink size={15} />
            </a>
            <a
              href={EXTERNAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              aria-label="Land & Co në Facebook"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5Z" />
              </svg>
            </a>
            <a
              href={EXTERNAL_LINKS.googleMapsShort}
              target="_blank"
              rel="noreferrer"
              className="ec-social-btn"
              title="Vendndodhja në Google Maps"
              aria-label="Land & Co në Google Maps"
            >
              <MapPin size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="ec-subfooter">
        <span>
          {COMPANY_INFO.legalName} &bull; Faqja zyrtare:{' '}
          <a
            href={EXTERNAL_LINKS.officialSite}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'underline' }}
          >
            landcoal.com
          </a>
        </span>
        <div className="ec-subfooter__legal">
          <a
            href={EXTERNAL_LINKS.shop}
            target="_blank"
            rel="noreferrer"
            title="Përmbajtja e dyqanit nuk ishte e aksesueshme gjatë dokumentimit"
          >
            Dyqani (shop.landcoal.com)
          </a>
          <a
            href={EXTERNAL_LINKS.portal}
            target="_blank"
            rel="noreferrer"
            title="Përmbajtja e portalit nuk u verifikua"
          >
            Portali (web2.landcoal.com)
          </a>
          <Link to="/kontakt">Kontakt &amp; Adresa</Link>
        </div>
      </div>
    </footer>
  );
}
