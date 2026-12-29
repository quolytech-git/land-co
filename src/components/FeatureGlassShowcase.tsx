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
  id: 'satnet' | 'uav' | 'monitoring' | 'instruments';
  title: string;
  description: string;
  backdrop: string;
}

const FEATURE_POINTS: FeaturePoint[] = [
  {
    id: 'satnet',
    title: 'Rrjeti GNSS SATNET Live Albania',
    description:
      'Rrjet fleksibël në kohë reale për RTK (1–2 cm) dhe DGPS (20–50 cm), stacione të dedikuara GNSS dhe monitorim të strukturave strategjike.',
    backdrop: MEDIA.gnssRtkSurveyor,
  },
  {
    id: 'uav',
    title: 'UAV / Hartografi & Projekte 3D',
    description:
      'Imazhe ajrore me rezolucion 2–5 cm, ortofoto 3D dhe modele të terrenit, përfshirë projektin Net Castle në Gjirokastër.',
    backdrop: MEDIA.aerialFacility,
  },
  {
    id: 'monitoring',
    title: 'Projektim, Monitorim & Studime Gjeoteknike',
    description:
      'Inxhinieri civile, rrugë, hidroteknikë, instalime fotovoltaike, analiza sizmike e gjeoteknike dhe matja e lëvizjeve gjatë tërmeteve.',
    backdrop: MEDIA.civilEngineeringRoad,
  },
  {
    id: 'instruments',
    title: 'Instrumente LaserTech & Katalogu Topcon',
    description:
      'Distributor i Laser Technology në Shqipëri (TruPulse 200/360) dhe faqe e indeksuar me instrumente Topcon (GLS-2000, HiPer V, stacione totale).',
    backdrop: MEDIA.hardwareDetail,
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
              <EyebrowBadge label="FUSHAT TEKNIKE" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Aftësi inxhinierike,"
                muted="rrjet GNSS dhe instrumente"
                italicWord="instrumente"
              />
            </div>
            <div className="ec-section-head__right">
              <CharBlurReveal
                as="p"
                text="Zgjidhni një fushë më poshtë për të shqyrtuar përmbledhjen e parametrave të publikuar nga Land & Co."
                slideY={8}
                staggerMs={9}
              />
            </div>
          </div>
        </Reveal>

        <div className="ec-feature-glass-grid">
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
                  {active.id === 'satnet' && (
                    <>
                      <span
                        className="ec-glass-chip ec-glass-frost"
                        style={{ width: 'fit-content' }}
                      >
                        <span className="ec-pulse-dot" />
                        <span>SATNET CORS</span>
                      </span>

                      <div className="ec-grid-2" style={{ gap: 12 }}>
                        <div
                          className="ec-glass-frost"
                          style={{ borderRadius: 16, padding: 14 }}
                        >
                          <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                            Metoda RTK
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 26,
                              color: 'var(--ec-lime)',
                            }}
                          >
                            1–2 cm
                          </div>
                        </div>
                        <div
                          className="ec-glass-frost"
                          style={{ borderRadius: 16, padding: 14 }}
                        >
                          <div style={{ fontSize: 12, color: 'var(--ec-white-muted)' }}>
                            Metoda DGPS
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 26,
                              color: 'var(--ec-white)',
                            }}
                          >
                            20–50 cm
                          </div>
                        </div>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                        Protokollet: CMR, CMR+, DGPS, RTCM 2.3 dhe RTCM 3.0
                        (GPS + GLONASS).
                      </p>
                    </>
                  )}

                  {active.id === 'uav' && (
                    <>
                      <span
                        className="ec-glass-chip ec-glass-frost"
                        style={{ width: 'fit-content' }}
                      >
                        <span className="ec-pulse-dot" />
                        <span>UAV &amp; Modele 3D</span>
                      </span>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 32,
                          color: 'var(--ec-lime)',
                        }}
                      >
                        2–5 cm rezolucion
                      </div>
                      <p style={{ fontSize: 13.5, color: 'var(--ec-white-82)' }}>
                        Ortofoto 3D dhe modele të terrenit. Në projektin rajonal
                        Net Castle (2016) u realizua skanim me dron dhe vizita
                        virtuale 3D të kalave.
                      </p>
                    </>
                  )}

                  {active.id === 'monitoring' && (
                    <>
                      <span
                        className="ec-glass-chip ec-glass-frost"
                        style={{ width: 'fit-content' }}
                      >
                        <span className="ec-pulse-dot" />
                        <span>KRGJSH &amp; Gjeoteknikë</span>
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ fontSize: 16, fontWeight: 500 }}>
                          Referenca kombëtare me ASIG (2018)
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                          42 pika gravimetrike të rendit të parë, gjeoid
                          Tiranë–Durrës (~500 km²), 11 pika magnetike dhe 2
                          mareografë real-time në Shëngjin dhe Orikum.
                        </p>
                      </div>
                    </>
                  )}

                  {active.id === 'instruments' && (
                    <>
                      <span
                        className="ec-glass-chip ec-glass-frost"
                        style={{ width: 'fit-content' }}
                      >
                        <span className="ec-pulse-dot" />
                        <span>Distributor LaserTech &amp; Topcon</span>
                      </span>
                      <div style={{ fontSize: 16, fontWeight: 500 }}>
                        TruPulse 200 / 360 &amp; GLS-2000
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--ec-white-82)' }}>
                        Shitje, servis dhe garanci për Laser Technology (Missing
                        Line, TruVector 360°), plus katalog i indeksuar Topcon
                        (stoku aktual konfirmohet me kompaninë).
                      </p>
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
