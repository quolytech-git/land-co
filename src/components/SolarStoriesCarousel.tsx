import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { MEDIA } from '../data/media';
import { PROJECTS } from '../data/siteData';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { Reveal } from './MotionPrimitives';
import './EvermindCards.css';

const FAN_AVATARS = [
  { src: MEDIA.avatarSarah, alt: 'Sarah Whitman' },
  { src: MEDIA.avatarDaniel, alt: 'Daniel Okafor' },
  { src: MEDIA.avatarPriya, alt: 'Priya Nair' },
];

export function SolarStoriesCarousel() {
  const [offsetX, setOffsetX] = useState(0);
  const [maxTravel, setMaxTravel] = useState(0);
  const [stepSize, setStepSize] = useState(360);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fanRef = useRef<HTMLDivElement | null>(null);
  const fanInView = useInView(fanRef, { once: true, amount: 0.4 });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const firstSlide = track.querySelector('.ec-story-slide') as HTMLElement | null;
      const slideWidth = firstSlide ? firstSlide.offsetWidth + 16 : 360;
      setMaxTravel(nextMax);
      setStepSize(slideWidth);
      setOffsetX((prev) => Math.min(prev, nextMax));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  const canPrev = offsetX > 2;
  const canNext = offsetX < maxTravel - 2;

  const handlePrev = () => {
    setOffsetX((prev) => Math.max(0, prev - stepSize));
  };

  const handleNext = () => {
    setOffsetX((prev) => Math.min(maxTravel, prev + stepSize));
  };

  return (
    <section
      className="ec-page-wrap"
      style={{ paddingBottom: 'var(--section-space)' }}
    >
      <div className="ec-inner">
        <Reveal>
          <div className="ec-carousel-head">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <EyebrowBadge label="CUSTOMER STORIES" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Real installations,"
                muted="built for lasting output"
                italicWord="lasting"
              />

              {/* Evermind Fanned Overlapping Social Proof Stack */}
              <div ref={fanRef} className="ec-avatar-fan-wrap">
                <div
                  className="ec-avatar-fan"
                  aria-label="4.9 out of 5 customer rating"
                >
                  {FAN_AVATARS.map((av, idx) => (
                    <motion.div
                      key={av.alt}
                      className="ec-avatar-fan__pill"
                      initial={{ left: 132, opacity: 0.7 }}
                      animate={
                        fanInView
                          ? { left: idx * 44, opacity: 1 }
                          : { left: 132, opacity: 0.7 }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 150,
                        damping: 22,
                        delay: idx * 0.06,
                      }}
                      style={{ zIndex: idx + 1 }}
                    >
                      <img src={av.src} alt={av.alt} loading="lazy" />
                    </motion.div>
                  ))}

                  <div
                    className="ec-avatar-fan__pill ec-avatar-fan__star"
                    style={{ left: 132, width: 74, zIndex: 5 }}
                  >
                    <Star size={13} fill="#0e0f0c" strokeWidth={1.6} />
                    <span>4.9/5</span>
                  </div>
                </div>

                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: 'var(--ec-body)',
                  }}
                >
                  Trusted across 500+ planned Texas homes &amp; commercial sites
                </span>
              </div>
            </div>

            <div className="ec-carousel-controls">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handlePrev}
                disabled={!canPrev}
                className="ec-carousel-btn"
                aria-label="Previous project story"
                style={{ opacity: canPrev ? 1 : 0.45 }}
              >
                <ArrowLeft size={17} />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                disabled={!canNext}
                className="ec-carousel-btn"
                aria-label="Next project story"
                style={{ opacity: canNext ? 1 : 0.45 }}
              >
                <ArrowRight size={17} />
              </motion.button>
            </div>
          </div>
        </Reveal>

        <div ref={viewportRef} className="ec-carousel-viewport">
          <motion.div
            ref={trackRef}
            className="ec-carousel-track"
            drag="x"
            dragConstraints={{ left: -maxTravel, right: 0 }}
            dragElastic={0.1}
            onDragEnd={(_, info) => {
              const projected = Math.min(
                maxTravel,
                Math.max(0, offsetX - info.offset.x)
              );
              setOffsetX(projected);
            }}
            animate={{ x: -offsetX }}
            transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          >
            {PROJECTS.map((project) => (
              <article key={project.id} className="ec-story-slide">
                <div className="ec-story-slide__media">
                  <img src={project.image} alt={project.title} />
                  <div className="ec-story-slide__scrim" />
                  <div
                    style={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      right: 14,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="ec-glass-chip ec-glass-dark">
                      {project.category}
                    </span>
                    <span className="ec-glass-chip ec-glass-frost">
                      {project.capacity}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '0 6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: 'var(--ec-muted)',
                    }}
                  >
                    {project.location}
                  </span>
                  <h4 style={{ color: 'var(--ec-ink)' }}>{project.title}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {project.summary}
                  </p>
                </div>

                <div className="ec-story-slide__foot">
                  <Link to="/projects" className="ec-story-link">
                    <span>Explore project</span>
                    <span className="ec-story-link__circle" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
