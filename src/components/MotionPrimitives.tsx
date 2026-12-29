import { useRef, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';
import { useIntroReady } from '../utils/introReady';

const FRAMER_EASE: [number, number, number, number] = [0.44, 0, 0.56, 1];
const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
  ...rest
}: RevealProps) {
  const introReady = useIntroReady();
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={introReady ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: EXPO_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Exact OpenBrief card entrance: translateY(64px) + scale(0.95) -> crisp settle.
 */
export function ScaleUpReveal({
  children,
  delay = 0,
  className = '',
  ...rest
}: RevealProps) {
  const introReady = useIntroReady();
  return (
    <motion.div
      initial={{ opacity: 0, y: 64, scale: 0.95 }}
      whileInView={
        introReady ? { opacity: 1, y: 0, scale: 1 } : undefined
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EXPO_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.09,
}: StaggerGridProps) {
  const introReady = useIntroReady();
  return (
    <motion.div
      initial="hidden"
      whileInView={introReady ? 'visible' : undefined}
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 54, scale: 0.95 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.62, ease: EXPO_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxBox({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
      <motion.div style={{ y, height: '100%', width: '100%' }}>
        {children}
      </motion.div>
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: FRAMER_EASE }}
    >
      {children}
    </motion.div>
  );
}
