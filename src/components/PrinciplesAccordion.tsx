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
    label: 'ACCOUNTABLE CRAFT',
    title: 'Certified in-house engineering & installation oversight',
    statBadge: '4.9/5 Homeowner Rating',
    statValue: '100%',
    statCaption: 'Advisor & engineering continuity from site check to PTO.',
    kpi: '500+',
    description:
      'You work with one accountable planning and installation team—never handed off to anonymous third-party call centers after signing.',
    ctaLabel: 'Meet Our Team',
    ctaTo: '/about',
  },
  {
    index: '02',
    label: 'PROVEN HARDWARE',
    title: 'Tier-1 N-type solar modules built for Texas heat',
    statBadge: '25-Year Linear Warranty',
    statValue: '22.4%',
    statCaption: 'High-yield monocrystalline efficiency with low thermal loss.',
    kpi: '87.4%',
    description:
      'We specify matte-black architectural modules and microinverter or hybrid string options vetted for sustained afternoon heat.',
    ctaLabel: 'Explore Solar Services',
    ctaTo: '/services',
  },
  {
    index: '03',
    label: 'FUTURE READINESS',
    title: 'Storage, backup & EV charging planned from day one',
    statBadge: 'LFP Safe Chemistry',
    statValue: '37.2%',
    statCaption: 'Average evening self-consumption lift with paired storage.',
    kpi: 'Sub-1s',
    description:
      'Even if you start with rooftop solar alone, we design panel and inverter headroom so adding batteries later stays effortless.',
    ctaLabel: 'See Battery Storage',
    ctaTo: '/services/battery-storage',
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
              <EyebrowBadge label="PRINCIPLES" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Three guiding principles"
                muted="behind every system we build"
                italicWord="principles"
              />
            </div>
            <div className="ec-section-head__right">
              <CharBlurReveal
                as="p"
                text="Expand any principle below to inspect the engineering benchmarks behind our installations."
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
