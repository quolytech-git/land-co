import type { ElementType } from 'react';
import { WordSplitHeading } from './TextAnimations';
import './ui.css';

interface TwoToneHeadingProps {
  as?: ElementType;
  lead: string;
  muted: string;
  italicWord?: string;
  tone?: 'light' | 'dark';
  trigger?: 'mount' | 'inView';
  delay?: number;
  className?: string;
}

export function TwoToneHeading({
  as = 'h2',
  lead,
  muted,
  italicWord,
  tone = 'light',
  trigger = 'inView',
  delay = 0,
  className = '',
}: TwoToneHeadingProps) {
  return (
    <WordSplitHeading
      as={as}
      lead={lead}
      muted={muted}
      italicWord={italicWord}
      tone={tone}
      trigger={trigger}
      delay={delay}
      className={className}
    />
  );
}
