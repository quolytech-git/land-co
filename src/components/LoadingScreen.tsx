import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { EyebrowBadge } from './EyebrowBadge';
import { LogoMark } from './LogoMark';
import { lockScroll, unlockScroll } from '../utils/smoothScroll';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onComplete?: () => void;
}

const STAGES = [
  'Duke ngarkuar shërbimet e inxhinierisë',
  'Duke sinkronizuar rrjetin SATNET',
  'Land & Co gati',
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(0);

  // Progress lives in a motion value so the counter and bar update every
  // frame without re-rendering the whole loader.
  const progress = useMotionValue(prefersReduced ? 100 : 0);
  const percentText = useTransform(progress, (v) =>
    String(Math.round(v)).padStart(2, '0')
  );
  const fillScale = useTransform(progress, (v) => v / 100);

  useMotionValueEvent(progress, 'change', (v) => {
    const next = v < 42 ? 0 : v < 92 ? 1 : 2;
    setStage((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 220);
      return () => window.clearTimeout(t);
    }

    lockScroll();
    let hideTimer = 0;
    const controls = animate(progress, 100, {
      duration: 1.35,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        hideTimer = window.setTimeout(() => {
          unlockScroll();
          setVisible(false);
          onComplete?.();
        }, 180);
      },
    });

    return () => {
      controls.stop();
      window.clearTimeout(hideTimer);
      unlockScroll();
    };
  }, [prefersReduced, onComplete, progress]);

  const stageLabel = STAGES[stage];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ec-loader"
          role="status"
          aria-live="polite"
          aria-label="Duke ngarkuar Land & Co"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.08 },
          }}
        >
          <motion.div
            className="ec-loader__glow"
            animate={{ scale: [0.95, 1.08, 1], opacity: [0.75, 1, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse' }}
          />

          <svg className="ec-loader__watermark" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14H16V2Z"
              fill="#ffffff"
            />
            <path
              d="M18.2 2.18C24.32 3.04 28.96 7.68 29.82 13.8H18.2V2.18Z"
              fill="#c8f169"
            />
          </svg>

          <motion.div
            className="ec-loader__card ec-glass-dark"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.97,
              y: -14,
              transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ec-loader__top">
              <LogoMark variant="light" size={24} />
              <EyebrowBadge label="GJEODEZI & INXHINIERI" tone="dark" dot="lime" trigger="mount" />
            </div>

            <div className="ec-loader__ring-wrap">
              <div className="ec-loader__orbit">
                <motion.div
                  className="ec-loader__orbit-arc"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <LogoMark variant="light" size={30} showWordmark={false} />
              </div>

              <div className="ec-loader__percent">
                <motion.span className="ec-loader__percent-value">
                  {percentText}
                </motion.span>
                <span>%</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="ec-loader__status-row">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stageLabel}
                    className="ec-loader__stage"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    {stageLabel}
                  </motion.span>
                </AnimatePresence>
                <span>Tiranë • Shqipëri</span>
              </div>
              <div className="ec-loader__track">
                <motion.div
                  className="ec-loader__fill"
                  style={{ scaleX: fillScale }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
