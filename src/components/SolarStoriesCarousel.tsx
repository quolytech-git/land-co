import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { PROJECTS_LIST } from '../data/landcoData';
import { EyebrowBadge } from './EyebrowBadge';
import { TwoToneHeading } from './TwoToneHeading';
import { Reveal } from './MotionPrimitives';
import './EvermindCards.css';

// Same order as PROJECTS_LIST.
const PROJECT_IMAGES = [
  MEDIA.gnssRtkSurveyor,
  MEDIA.industrialWarehouse,
  MEDIA.architectureModern,
  MEDIA.gnssRtkSurveyor,
  MEDIA.industrialWarehouse,
  MEDIA.civilEngineeringRoad,
  MEDIA.gnssRtkSurveyor,
  MEDIA.industrialWarehouse,
  MEDIA.civilEngineeringRoad,
  MEDIA.architectureModern,
];

const INSTITUTIONAL_PILLS = ['ASIG', 'BE', 'OSBE', 'ARRSH'];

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
              <EyebrowBadge label="PROJEKTET TONA" tone="light" dot="ink" />
              <TwoToneHeading
                as="h2"
                lead="Referenca kontratash"
                muted="ndër vite (1996–2018)"
                italicWord="kontratash"
              />

              {/* Fanned Institutional Client Stack */}
              <div ref={fanRef} className="ec-avatar-fan-wrap">
                <div
                  className="ec-avatar-fan"
                  aria-label="Klientë institucionalë"
                >
                  {INSTITUTIONAL_PILLS.slice(0, 3).map((label, idx) => (
                    <motion.div
                      key={label}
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
                      style={{
                        zIndex: idx + 1,
                        backgroundColor: 'var(--ec-dark)',
                        color: 'var(--ec-white)',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {label}
                    </motion.div>
                  ))}

                  <div
                    className="ec-avatar-fan__pill ec-avatar-fan__star"
                    style={{ left: 132, width: 82, zIndex: 5 }}
                  >
                    <span>10 Projekte</span>
                  </div>
                </div>

                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: 'var(--ec-body)',
                  }}
                >
                  Klientë institucionalë dhe ndërkombëtarë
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
                aria-label="Projekti i mëparshëm"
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
                aria-label="Projekti tjetër"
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
            {PROJECTS_LIST.map((project, idx) => (
              <article key={project.id} className="ec-story-slide">
                <div className="ec-story-slide__media">
                  <img
                    src={PROJECT_IMAGES[idx % PROJECT_IMAGES.length]}
                    alt={`${project.year} — ${project.client}`}
                  />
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
                      {project.year}
                    </span>
                    <span className="ec-glass-chip ec-glass-frost">
                      {project.category}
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
                    Klienti / Institucioni
                  </span>
                  <h4 style={{ color: 'var(--ec-ink)' }}>{project.client}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {project.work}
                  </p>
                </div>

                <div className="ec-story-slide__foot">
                  <Link to="/projekte" className="ec-story-link">
                    <span>Shiko në Projekte</span>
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
