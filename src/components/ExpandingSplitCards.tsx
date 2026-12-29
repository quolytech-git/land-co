import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { CharBlurReveal } from './TextAnimations';
import { Reveal } from './MotionPrimitives';
import './EvermindCards.css';

const SPLIT_CARDS = [
  {
    id: 'residential',
    eyebrow: 'FOR HOMEOWNERS',
    title: 'Residential Rooftop Solar',
    metric: '6 – 14 kW Arrays',
    summary:
      'Low-profile matte black panels mapped to your roof pitch, tree shade, and evening usage.',
    image: MEDIA.serviceResidential,
    to: '/services/residential-solar',
  },
  {
    id: 'commercial',
    eyebrow: 'FOR BUSINESSES',
    title: 'Commercial & Storage Systems',
    metric: '25 – 250+ kW Scale',
    summary:
      'Engineered warehouse and facility arrays built around daytime operational load profiles.',
    image: MEDIA.serviceCommercial,
    to: '/services/commercial-solar',
  },
];

export function ExpandingSplitCards() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <div className="ec-inner">
        <Reveal>
          <div className="ec-section-head">
            <div className="ec-section-head__left">
              <EyebrowBadge label="PROPERTY PATHS" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Built for Homes"
                muted="and Commercial Scale"
                italicWord="Commercial"
              />
            </div>
            <div className="ec-section-head__right">
              <CharBlurReveal
                as="p"
                text="Hover either path to inspect how Ecovanta adapts architectural design from family roofs to commercial facilities."
                slideY={8}
                staggerMs={9}
              />
            </div>
          </div>
        </Reveal>

        <div
          className="ec-split-expand-row"
          onMouseLeave={() => setHoveredId(null)}
        >
          {SPLIT_CARDS.map((card) => {
            const isHovered = hoveredId === card.id;
            const otherHovered = hoveredId !== null && !isHovered;
            const flexGrow = isHovered ? 1.55 : otherHovered ? 0.85 : 1;

            return (
              <motion.div
                key={card.id}
                layout
                animate={{ flexGrow }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                }}
                onMouseEnter={() => setHoveredId(card.id)}
                style={{ flexBasis: 0, display: 'flex' }}
              >
                <Link
                  to={card.to}
                  className="ec-split-expand-card"
                  style={{ width: '100%' }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="ec-split-expand-card__bg"
                    loading="lazy"
                  />
                  <div className="ec-split-expand-card__scrim" />

                  <div className="ec-split-expand-card__top">
                    <EyebrowBadge label={card.eyebrow} tone="dark" dot="lime" />
                    <h3 style={{ color: 'var(--ec-white)' }}>{card.title}</h3>
                    <p
                      style={{
                        color: 'var(--ec-white-82)',
                        fontSize: 14,
                        lineHeight: 1.55,
                      }}
                    >
                      {card.summary}
                    </p>
                  </div>

                  <div className="ec-split-expand-card__bottom">
                    <span className="ec-glass-chip ec-glass-frost">
                      <span className="ec-pulse-dot" />
                      <span>{card.metric}</span>
                    </span>

                    <span
                      className="ec-split-expand-card__arrow ec-glass-frost"
                      aria-hidden="true"
                    >
                      <ArrowRight size={17} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
