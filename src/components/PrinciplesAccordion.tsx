import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { PillButton } from './PillButton';
import { CharBlurReveal } from './TextAnimations';
import { Reveal } from './MotionPrimitives';
import './OpenBriefSections.css';

interface PrincipleItem {
  index: string;
  label: string;
  title: string;
  statBadge: string;
  statValue: string;
  statCaption: string;
  kpi: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    label: 'HISTORIA & CERTIFIKIMET',
    title: 'Land&Co sh.p.k. — krijuar në vitin 1996 me ISO të deklaruara',
    statBadge: 'Deklaruar në website',
    statValue: '1996',
    statCaption:
      'Teksti historik përmend "24 vjet eksperiencë" (formulim i faqes origjinale).',
    kpi: 'ISO 9001 & 14001',
    description:
      'Standardet ISO 9001:2015 (menaxhimi i cilësisë) dhe ISO 14001:2015 (menaxhimi mjedisor) raportohen sipas faqes; dokumentet nuk janë kontrolluar në regjistra të pavarur.',
    ctaLabel: 'Rreth Nesh',
    ctaTo: '/rreth-nesh',
  },
  {
    index: '02',
    label: 'RRJETI SATNET CORS',
    title: 'Mbulimi në Shqipëri, Kosovë e Maqedoni të Veriut & prova 3-ditore',
    statBadge: 'Kërkon konfirmim me kompaninë',
    statValue: '1–2 cm',
    statCaption:
      'Saktësia e deklaruar RTK në plan dhe lartësi (DGPS: 20–50 cm).',
    kpi: '3 ditë provë',
    description:
      'Faqja publikon periudhë prove 3-ditore për regjistrime të reja dhe akses falas 1-vjeçar me blerjen e GPS nga Land & Co. Oferta aktuale duhet konfirmuar me kompaninë.',
    ctaLabel: 'Shiko SATNET',
    ctaTo: '/satnet',
  },
  {
    index: '03',
    label: 'TARIFAT E RRJETIT',
    title: 'Paketat RTK + DGPS (1 ditë / 1 muaj) & të dhënat statike RINEX',
    statBadge: 'Çmime pa TVSH',
    statValue: '10 USD',
    statCaption:
      'Paketa 1-ditore RTK + DGPS; paketa 1-mujore publikohet me 100.00 USD.',
    kpi: '100 USD / muaj',
    description:
      'Çmimet janë shifra të publikuara në faqe (jo ofertë e verifikuar aktualisht). Përfshihen edhe të dhëna statike RINEX dhe konfigurime të posaçme sipas projektit.',
    ctaLabel: 'Shërbim Rrjeti',
    ctaTo: '/sherbim-rrjeti',
  },
];

export function PrinciplesAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <div className="ec-inner">
        <Reveal>
          <div className="ec-section-head">
            <div className="ec-section-head__left">
              <EyebrowBadge label="PËRMBLEDHJE E VERIFIKUAR" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Tre shtylla kryesore"
                muted="sipas dokumentacionit të faqes"
                italicWord="shtylla"
              />
            </div>
            <div className="ec-section-head__right">
              <CharBlurReveal
                as="p"
                text="Klikoni çdo rresht për të parë të dhënat e publikuara dhe shënimet e verifikimit për çdo shërbim."
                slideY={8}
                staggerMs={10}
              />
            </div>
          </div>
        </Reveal>

        <div className="ec-principles-list">
          {PRINCIPLES.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={item.index}
                className={`ec-principle-row ${
                  isOpen ? 'ec-principle-row--active' : ''
                }`}
              >
                <button
                  type="button"
                  className="ec-principle-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="ec-principle-trigger__left">
                    <span className="ec-principle-index">{item.index}</span>
                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          color: 'var(--ec-muted)',
                          marginBottom: 4,
                        }}
                      >
                        {item.label}
                      </div>
                      <h4 style={{ color: 'var(--ec-ink)' }}>{item.title}</h4>
                    </div>
                  </div>

                  <span
                    className="ec-faq-toggle"
                    style={{
                      backgroundColor: isOpen
                        ? 'var(--ec-lime)'
                        : 'var(--ec-stone)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                    aria-hidden="true"
                  >
                    <Plus size={16} strokeWidth={2.2} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.34,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="ec-principle-card">
                        <div className="ec-principle-stat-subcard">
                          <span
                            className="ec-glass-chip"
                            style={{
                              backgroundColor: 'var(--ec-stone)',
                              color: 'var(--ec-ink)',
                              border: '1px solid var(--ec-border-light)',
                              width: 'fit-content',
                            }}
                          >
                            <span
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: '50%',
                                backgroundColor: 'var(--ec-lime)',
                              }}
                            />
                            <span>{item.statBadge}</span>
                          </span>

                          <div>
                            <div className="ec-principle-kpi">
                              {item.statValue}
                            </div>
                            <p style={{ fontSize: 14, marginTop: 8 }}>
                              {item.statCaption}
                            </p>
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: 20,
                            padding: '8px 6px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 10,
                            }}
                          >
                            <div className="ec-principle-kpi">{item.kpi}</div>
                            <p style={{ fontSize: 15, maxWidth: 500 }}>
                              {item.description}
                            </p>
                          </div>

                          <div>
                            <PillButton
                              label={item.ctaLabel}
                              to={item.ctaTo}
                              variant="dark"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
