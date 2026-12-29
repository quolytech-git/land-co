import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { ScaleUpReveal } from './MotionPrimitives';
import './OpenBriefSections.css';

const TECHNICAL_SPECS = [
  {
    id: 'rtk',
    number: '1–2 cm',
    label: 'Saktësia RTK (SATNET)',
    tag: 'SATNET LIVE ALBANIA',
    detail:
      'Pozicionim në kohë reale RTK me saktësi të deklaruar 1–2 cm në plan dhe lartësi (DGPS: 20–50 cm), protokollet CMR, CMR+, DGPS, RTCM 2.3 dhe RTCM 3.0.',
  },
  {
    id: 'uav',
    number: '2–5 cm',
    label: 'Rezolucion UAV / Ortofoto',
    tag: 'UAV / HARTOGRAFI',
    detail:
      'Imazhe ajrore me rezolucion 2–5 cm, ortofoto 3D dhe modele të terrenit, përfshirë skanimin me dron dhe vizitat virtuale 3D (Net Castle 2016).',
  },
  {
    id: 'geoid',
    number: '0.2–0.3 mm/km',
    label: 'Modelim lokal i gjeoidit',
    tag: 'SHËRBIM RRJETI (HISTORIK)',
    detail:
      'Faqja Shërbim Rrjeti përmend modelim lokal të gjeoidit me nivelim me precizion 0.2–0.3 mm/km. Informacioni historik nuk duhet marrë si gjendje aktuale pa konfirmim teknik.',
  },
];

export function ImpactShowcase() {
  const [activeId, setActiveId] = useState(TECHNICAL_SPECS[0].id);
  const active =
    TECHNICAL_SPECS.find((item) => item.id === activeId) ?? TECHNICAL_SPECS[0];

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <ScaleUpReveal>
        <div className="ec-impact-box">
          <img
            src={MEDIA.gnssRtkSurveyor}
            alt="Matje gjeodezike GNSS RTK në terren"
            className="ec-impact-box__bg"
            loading="lazy"
          />
          <div className="ec-impact-box__scrim" />

          <div className="ec-impact-top">
            <div className="ec-impact-top__left">
              <EyebrowBadge label="SPECIFIKIME TEKNIKE" tone="dark" dot="lime" />
              <TwoToneHeading
                as="h2"
                lead="Parametra të deklaruar"
                muted="në gjeodezi dhe hartografi"
                italicWord="deklaruar"
                tone="dark"
              />
              <CharBlurReveal
                as="p"
                text="Zgjidhni një parametër më poshtë për të parë detajet e deklaruara në faqet publike të Land & Co."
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
            aria-label="Specifikimet teknike të deklaruara"
          >
            {TECHNICAL_SPECS.map((item) => {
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
