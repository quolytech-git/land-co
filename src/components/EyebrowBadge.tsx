import { CharBlurReveal } from './TextAnimations';
import './ui.css';

interface EyebrowBadgeProps {
  label: string;
  tone?: 'light' | 'dark' | 'muted';
  dot?: 'lime' | 'ink';
  trigger?: 'mount' | 'inView';
}

export function EyebrowBadge({
  label,
  tone = 'light',
  dot = tone === 'dark' ? 'lime' : 'ink',
  trigger = 'inView',
}: EyebrowBadgeProps) {
  return (
    <span className={`ec-eyebrow ec-eyebrow--${tone}`}>
      <span className={`ec-eyebrow__dot ec-eyebrow__dot--${dot}`} />
      <CharBlurReveal
        text={`( ${label} )`}
        trigger={trigger}
        slideY={6}
        staggerMs={16}
      />
    </span>
  );
}
