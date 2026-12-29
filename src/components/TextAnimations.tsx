import type { ElementType } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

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
 * Splits text into non-breaking words and individual characters that animate
 * from blurred + shifted down into sharp focus left-to-right (OpenBrief style).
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

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');
  const totalChars = text.replace(/\s+/g, '').length || 1;
  const effectiveStep = Math.min(staggerMs / 1000, 0.55 / totalChars);
  let runningIndex = 0;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <span key={`${word}-${wordIdx}`} aria-hidden="true">
            <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              {chars.map((char, charIdx) => {
                const charDelay = delay + runningIndex * effectiveStep;
                runningIndex += 1;
                return (
                  <motion.span
                    key={`${char}-${charIdx}`}
                    style={{
                      display: 'inline-block',
                      willChange: 'transform, opacity, filter',
                    }}
                    initial={{
                      opacity: 0.001,
                      filter: 'blur(4px)',
                      y: slideY,
                    }}
                    {...(trigger === 'mount'
                      ? {
                          animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
                        }
                      : {
                          whileInView: { opacity: 1, filter: 'blur(0px)', y: 0 },
                          viewport: { once: true, amount: 0.2 },
                        })}
                    transition={{
                      duration: 0.42,
                      delay: charDelay,
                      ease: EXPO_EASE,
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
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
              style={{
                display: 'inline-block',
                willChange: 'transform, opacity, filter',
              }}
              initial={{ opacity: 0.001, y: 24, filter: 'blur(4px)' }}
              {...(trigger === 'mount'
                ? {
                    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
                  }
                : {
                    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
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
