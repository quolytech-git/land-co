import { Compass, Cpu, Layers, Radio, Satellite, Wrench } from 'lucide-react';
import { HOME_BRANDS, HOME_SOFTWARE } from '../data/landcoData';
import { CharBlurReveal } from './TextAnimations';
import './OpenBriefSections.css';

const MARQUEE_ICONS = [Compass, Radio, Satellite, Wrench, Layers, Cpu];

export function TrustMarquee() {
  const combined = [...HOME_BRANDS, ...HOME_SOFTWARE, 'Erasmus Geobiz'];
  const doubled = [...combined, ...combined];

  return (
    <section className="ec-page-wrap ec-marquee-section">
      <div className="ec-marquee-bar">
        <CharBlurReveal
          as="p"
          text="Markat e lidhura, programet profesionale GIS/CAD dhe bashkëpunimet e publikuara në faqen zyrtare."
          className="ec-marquee-label"
          slideY={6}
          staggerMs={10}
        />

        <div
          className="ec-marquee-viewport"
          aria-label="Markat dhe programet e përdorura nga Land & Co"
        >
          <ul className="ec-marquee-track">
            {doubled.map((label, idx) => {
              const Icon = MARQUEE_ICONS[idx % MARQUEE_ICONS.length];
              return (
                <li key={`${label}-${idx}`} className="ec-marquee-pill">
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      backgroundColor: 'var(--ec-lime)',
                      color: 'var(--ec-ink)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={12} strokeWidth={2.4} />
                  </span>
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
