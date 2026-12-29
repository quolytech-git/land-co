import { motion } from 'framer-motion';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { ScaleUpReveal } from './MotionPrimitives';
import './OpenBriefSections.css';

const STAIRCASE_STEPS = [
  {
    index: '01',
    days: 'DAYS 0–5',
    title: 'Survey & Shade Audit',
    description:
      'Review historical utility bills, inspect roof framing, and model seasonal sun paths for your property.',
  },
  {
    index: '02',
    days: 'DAYS 6–15',
    title: 'Engineering & Permits',
    description:
      'Finalize structural drawings, submit municipal permits, and prepare HOA or utility review packages.',
  },
  {
    index: '03',
    days: 'DAYS 16–20',
    title: 'Clean Installation',
    description:
      'Certified crews mount matte-black panels, tidy conduit routing, and optional LFP battery hardware.',
  },
  {
    index: '04',
    days: 'DAYS 21–30',
    title: 'PTO & Smart Monitoring',
    description:
      'Complete final inspection, utility Permission to Operate, and a clear live monitoring handover.',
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
              label="THE FIRST THIRTY DAYS"
              tone="dark"
              dot="lime"
            />
            <TwoToneHeading
              as="h2"
              lead="The first thirty days"
              muted="from survey to switch-on"
              italicWord="thirty"
              tone="dark"
            />
            <CharBlurReveal
              as="p"
              text="A structured staircase roadmap keeps every engineering review, permit filing, and installation milestone predictable."
              slideY={8}
              staggerMs={10}
            />
          </div>

          <div className="ec-stair-grid">
            {STAIRCASE_STEPS.map((step, i) => (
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
                    {step.index} — {step.days}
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
