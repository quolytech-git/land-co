import { motion } from 'framer-motion';
import { SATNET_DATA } from '../data/landcoData';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { ScaleUpReveal } from './MotionPrimitives';
import './OpenBriefSections.css';

const STEPS = [
  {
    index: '01',
    tag: 'KËRKESA',
    title: 'Plotësimi i kërkesës',
    description: SATNET_DATA.formWorkflow[0],
  },
  {
    index: '02',
    tag: 'KONFIRMIMI',
    title: 'Informacioni i aksesit',
    description: SATNET_DATA.formWorkflow[1],
  },
  {
    index: '03',
    tag: 'KONFIGURIMI',
    title: 'Marrësi GNSS',
    description: SATNET_DATA.formWorkflow[2],
  },
  {
    index: '04',
    tag: 'PËRDORIMI',
    title: 'Testim & Shërbim',
    description: SATNET_DATA.formWorkflow[3],
  },
];

export function StaircaseTimeline() {
  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <ScaleUpReveal>
        <div className="ec-stair-box">
          <div className="ec-stair-glow" />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              maxWidth: 660,
            }}
          >
            <EyebrowBadge
              label="RRJEDHA E REGJISTRIMIT SATNET"
              tone="dark"
              dot="lime"
            />
            <TwoToneHeading
              as="h2"
              lead="Katër hapa për akses"
              muted="në rrjetin SATNET GNSS"
              italicWord="akses"
              tone="dark"
            />
            <CharBlurReveal
              as="p"
              text="Rrjedha e përshkruar nga faqja publike e SATNET Live Albania — nga kërkesa te konfigurimi i marrësit GNSS."
              slideY={8}
              staggerMs={10}
            />
          </div>

          <div className="ec-stair-grid">
            {STEPS.map((step, i) => (
              <motion.article
                key={step.index}
                initial={{ opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.58,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`ec-stair-col ec-stair-col--step-${i}`}
              >
                <div className="ec-stair-meta">
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: 'var(--ec-lime)',
                    }}
                  />
                  <span>
                    {step.index} — {step.tag}
                  </span>
                </div>
                <h4 style={{ color: 'var(--ec-white)' }}>{step.title}</h4>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.58,
                    color: 'var(--ec-white-82)',
                  }}
                >
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </ScaleUpReveal>
    </section>
  );
}
