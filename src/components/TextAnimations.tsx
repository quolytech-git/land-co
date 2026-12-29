import type { ElementType } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useIntroReady } from '../utils/introReady';

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CharBlurRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  trigger?: 'mount' | 'inView';
  delay?: number;
  slideY?: number;
  staggerMs?: number;
}

/**
 * Reveals text word by word, each word rising and fading into place
 * left-to-right. Words (not single letters) are animated, using only
 * transform and opacity, so long paragraphs stay smooth while scrolling.
 */
export function CharBlurReveal({
  text,
  as: Tag = 'span',
  className = '',
  trigger = 'inView',
  delay = 0,
  slideY = 7,
  staggerMs = 14,
}: CharBlurRevealProps) {
  const prefersReduced = useReducedMotion();
  const introReady = useIntroReady();

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');
  // Keep the old pacing: the whole line used to take about as long as
  // revealing every letter, capped at 0.55s.
  const totalChars = text.replace(/\s+/g, '').length || 1;
  const charStep = Math.min(staggerMs / 1000, 0.55 / totalChars);
  // Number of letters before each word, used to stagger the words.
  const charsBefore = words.map((_, i) =>
    words.slice(0, i).reduce((sum, w) => sum + Array.from(w).length, 0)
  );

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordDelay = delay + charsBefore[wordIdx] * charStep;
        return (
          <span key={`${word}-${wordIdx}`} aria-hidden="true">
            <motion.span
              style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
              initial={{ opacity: 0.001, y: slideY }}
              {...(trigger === 'mount'
                ? { animate: introReady ? { opacity: 1, y: 0 } : undefined }
                : {
                    whileInView: introReady ? { opacity: 1, y: 0 } : undefined,
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: 0.5,
                delay: wordDelay,
                ease: EXPO_EASE,
              }}
            >
              {word}
            </motion.span>
            {wordIdx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

interface WordSplitHeadingProps {
  as?: ElementType;
  lead: string;
  muted?: string;
  italicWord?: string;
  tone?: 'light' | 'dark';
  trigger?: 'mount' | 'inView';
  delay?: number;
  className?: string;
}

/**
 * Splits headings into individual animated word spans with optional
 * two-tone contrast and Instrument Serif italic emphasis word.
 */
export function WordSplitHeading({
  as: Tag = 'h2',
  lead,
  muted = '',
  italicWord,
  tone = 'light',
  trigger = 'inView',
  delay = 0,
  className = '',
}: WordSplitHeadingProps) {
  const prefersReduced = useReducedMotion();
  const introReady = useIntroReady();
  const leadWords = lead.trim() ? lead.trim().split(/\s+/) : [];
  const mutedWords = muted.trim() ? muted.trim().split(/\s+/) : [];
  const allTokens = [
    ...leadWords.map((w) => ({ word: w, isMuted: false })),
    ...mutedWords.map((w) => ({ word: w, isMuted: true })),
  ];

  const isItalicTarget = (word: string) => {
    if (!italicWord) return false;
    const clean = word.replace(/[.,!?;:'"()]/g, '').toLowerCase();
    return clean === italicWord.toLowerCase();
  };

  if (prefersReduced) {
    return (
      <Tag className={`ec-twotone ec-twotone--${tone} ${className}`.trim()}>
        <span className="ec-twotone__lead">{lead} </span>
        {muted && <span className="ec-twotone__muted">{muted}</span>}
      </Tag>
    );
  }

  return (
    <Tag
      className={`ec-twotone ec-twotone--${tone} ${className}`.trim()}
      aria-label={`${lead} ${muted}`.trim()}
    >
      {allTokens.map((token, idx) => {
        const useSerif = isItalicTarget(token.word);
        return (
          <span key={`${token.word}-${idx}`} aria-hidden="true">
            <motion.span
              className={`${
                token.isMuted ? 'ec-twotone__muted' : 'ec-twotone__lead'
              } ${useSerif ? 'ec-serif-italic' : ''}`.trim()}
              style={{ display: 'inline-block' }}
              initial={{ opacity: 0.001, y: 24 }}
              {...(trigger === 'mount'
                ? {
                    animate: introReady ? { opacity: 1, y: 0 } : undefined,
                  }
                : {
                    whileInView: introReady ? { opacity: 1, y: 0 } : undefined,
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: 0.56,
                delay: delay + idx * 0.045,
                ease: EXPO_EASE,
              }}
            >
              {token.word}
            </motion.span>
            {idx < allTokens.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
