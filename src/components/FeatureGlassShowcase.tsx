import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MEDIA } from '../data/media';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { Reveal, ScaleUpReveal } from './MotionPrimitives';
import './EvermindCards.css';

interface FeaturePoint {
  id: 'shading' | 'gauge' | 'battery' | 'clarity';
  title: string;
  description: string;
  backdrop: string;
}

const FEATURE_POINTS: FeaturePoint[] = [
  {
    id: 'shading',
    title: 'Site-Specific Shading Analysis',
    description:
      'Every roof plane is modeled against Texas sun angles, oak canopies, and dormer shadows before a single panel is ordered.',
    backdrop: MEDIA.solarInsightCard,
  },
  {
    id: 'gauge',
    title: 'Conservative Output Modeling',
    description:
      'We target realistic annual offset backed by 12 months of historical kWh consumption rather than inflated headline promises.',
    backdrop: MEDIA.smartHomeSolar,
  },
  {
    id: 'battery',
    title: 'LFP Storage & EV Readiness',
    description:
      'Configure essential-circuit backup and evening discharge schedules with safe lithium-iron-phosphate battery packs.',
    backdrop: MEDIA.serviceBattery,
  },
  {
    id: 'clarity',
    title: 'Plain-English Proposal Review',
    description:
      'Compare baseline cash costs, inverter architectures, and warranty terms transparently before signing any agreement.',
    backdrop: MEDIA.projectGroundMount,
  },
];

export function FeatureGlassShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = FEATURE_POINTS[activeIdx];

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <div className="ec-inner">
        <Reveal>
          <div className="ec-section-head">
            <div className="ec-section-head__left">
              <EyebrowBadge label="WHY ECOVANTA" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Thoughtful engineering,"
                muted="verified before installation"
                italicWord="verified"
              />
            </div>
            <div className="ec-section-head__right">
              <CharBlurReveal
                as="p"
                text="Select any discipline below to inspect the live telemetry and planning model behind our proposals."
                slideY={8}
                staggerMs={9}
              />
            </div>
          </div>
        </Reveal>

        <div className="ec-feature-glass-grid">
          {/* Left Accordion */}
          <div className="ec-feature-acc-list">
            {FEATURE_POINTS.map((item, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  className={`ec-feature-acc-row ${
                    isOpen ? 'ec-feature-acc-row--active' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="ec-feature-acc-btn"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="ec-feature-acc-title">{item.title}</span>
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
                      <Plus size={15} strokeWidth={2.2} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="ec-feature-acc-body">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Blurred Stage + Swapping Frosted Glass Widget */}
          <ScaleUpReveal>
            <div className="ec-feature-stage">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.backdrop}
                  src={active.backdrop}
                  alt={active.title}
                  className="ec-feature-stage__bg"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 0.78, scale: 1.02 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              </AnimatePresence>
              <div className="ec-feature-stage__scrim" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="ec-feature-widget ec-glass-dark"
                >
                  {active.id === 'shading' && (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span className="ec-glass-chip ec-glass-frost">
                          <span className="ec-pulse-dot" />
                          <span>Solar Roof Exposure</span>
                        </span>
                        <span style={{ color: 'var(--ec-lime)', fontSize: 13 }}>
                          3D Shade Map
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {[
                          { label: 'South-West Plane', pct: '96%' },
                          { label: 'Due South Array', pct: '92%' },
                          { label: 'East-West Split', pct: '84%' },
                        ].map((bar) => (
                          <div key={bar.label} className="ec-bar-row">
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: 13,
                              }}
                            >
                              <span>{bar.label}</span>
                              <span style={{ color: 'var(--ec-lime)' }}>
                                {bar.pct}
                              </span>
                            </div>
                            <div className="ec-bar-track">
                              <motion.div
                                className="ec-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: bar.pct }}
                                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {active.id === 'gauge' && (
                    <>
                      <span className="ec-glass-chip ec-glass-frost" style={{ width: 'fit-content' }}>
                        <span className="ec-pulse-dot" />
                        <span>Annual Production Target</span>
                      </span>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 20,
                        }}
                      >
                        <svg width="96" height="96" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="9"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="#c8f169"
                            strokeWidth="9"
                            strokeLinecap="round"
                            strokeDasharray="251.2"
                            initial={{ strokeDashoffset: 251.2 }}
                            animate={{ strokeDashoffset: 251.2 * 0.16 }}
                            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                            transform="rotate(-90 50 50)"
                          />
                          <text
                            x="50"
                            y="55"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="20"
                            fontWeight="600"
                          >
                            84%
                          </text>
                        </svg>

                        <div>
                          <div style={{ fontSize: 18, fontWeight: 500 }}>
                            14,200 kWh / yr
                          </div>
                          <p
                            style={{
                              fontSize: 13,
                              color: 'var(--ec-white-82)',
                              marginTop: 4,
                            }}
                          >
                            Conservative irradiance projection calibrated to
                            actual utility meter intervals.
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {active.id === 'battery' && (
                    <>
                      <span className="ec-glass-chip ec-glass-frost" style={{ width: 'fit-content' }}>
                        <span className="ec-pulse-dot" />
                        <span>Storage Telemetry</span>
                      </span>

                      <div className="ec-grid-2" style={{ gap: 12 }}>
                        <div
                          className="ec-glass-frost"
                          style={{ borderRadius: 16, padding: 16 }}
                        >
                          <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                            Capacity
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 28,
                              color: 'var(--ec-lime)',
                            }}
                          >
                            13.5 kWh
                          </div>
                        </div>
                        <div
                          className="ec-glass-frost"
                          style={{ borderRadius: 16, padding: 16 }}
                        >
                          <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                            Transfer
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 28,
                              color: 'var(--ec-white)',
                            }}
                          >
                            Sub-1s
                          </div>
                        </div>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                        Automatic evening discharge and storm reserve protection
                        configured cleanly for essential circuits.
                      </p>
                    </>
                  )}

                  {active.id === 'clarity' && (
                    <>
                      <span className="ec-glass-chip ec-glass-frost" style={{ width: 'fit-content' }}>
                        <span className="ec-pulse-dot" />
                        <span>Verified Homeowner Feedback</span>
                      </span>
                      <p
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 19,
                          lineHeight: 1.4,
                          color: 'var(--ec-white)',
                        }}
                      >
                        “Every line of our cash scope, inverter warranty, and
                        utility timeline was explained clearly before we
                        committed.”
                      </p>
                      <div style={{ fontSize: 13, color: 'var(--ec-lime)' }}>
                        Sarah Whitman · Austin, TX
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </ScaleUpReveal>
        </div>
      </div>
    </section>
  );
}
