import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { ScaleUpReveal } from './MotionPrimitives';
import './OpenBriefSections.css';

const IMPACT_METRICS = [
  {
    id: 'savings',
    number: '$14.2M',
    label: 'Projected Customer Value',
    tag: '25-Year Lifecycle Model',
    detail:
      'Cumulative electricity cost offset modeled conservatively across Texas residential and commercial solar arrays.',
  },
  {
    id: 'efficiency',
    number: '97%',
    label: 'Daytime Peak Alignment',
    tag: 'Smart Orientation',
    detail:
      'South-west and dual-plane layouts calibrated to match afternoon air-conditioning and commercial facility demand.',
  },
  {
    id: 'horizon',
    number: '25 yrs',
    label: 'Linear Output Warranty',
    tag: 'Tier-1 N-Type Hardware',
    detail:
      'Every module is backed by verified manufacturer linear performance specs and clean roof-penetration workmanship.',
  },
];

export function ImpactShowcase() {
  const [activeId, setActiveId] = useState(IMPACT_METRICS[0].id);
  const active =
    IMPACT_METRICS.find((item) => item.id === activeId) ?? IMPACT_METRICS[0];

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <ScaleUpReveal>
        <div className="ec-impact-box">
          <img
            src={MEDIA.smartHomeSolar}
            alt="Architectural Texas home with integrated matte black solar panels"
            className="ec-impact-box__bg"
            loading="lazy"
          />
          <div className="ec-impact-box__scrim" />

          <div className="ec-impact-top">
            <div className="ec-impact-top__left">
              <EyebrowBadge label="MEASURABLE IMPACT" tone="dark" dot="lime" />
              <TwoToneHeading
                as="h2"
                lead="Solar performance with"
                muted="lasting architectural impact"
                italicWord="impact"
                tone="dark"
              />
              <CharBlurReveal
                as="p"
                text="Select a metric below to inspect how Ecovanta models lifecycle savings, daytime offset, and panel longevity."
                slideY={8}
                staggerMs={10}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="ec-impact-detail-glass ec-glass-dark"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="ec-pulse-dot" />
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: 'var(--ec-lime)',
                    }}
                  >
                    {active.tag}
                  </span>
                </div>
                <h4 style={{ color: 'var(--ec-white)' }}>{active.label}</h4>
                <p
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: 'var(--ec-white-82)',
                  }}
                >
                  {active.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="ec-impact-metrics"
            role="tablist"
            aria-label="Impact metrics"
          >
            {IMPACT_METRICS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`ec-impact-col ${
                    isActive ? 'ec-impact-col--active' : ''
                  }`}
                >
                  <span
                    className="ec-impact-col__num"
                    style={{
                      transform: isActive ? 'translateY(-8px)' : 'translateY(0)',
                      opacity: isActive ? 1 : 0.5,
                    }}
                  >
                    {item.number}
                  </span>

                  <div className="ec-impact-col__foot">
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: isActive
                          ? 'var(--ec-white)'
                          : 'var(--ec-white-muted)',
                      }}
                    >
                      {item.label}
                    </span>
                    <span className="ec-impact-col__arrow" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ScaleUpReveal>
    </section>
  );
}
