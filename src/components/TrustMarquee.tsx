import { Award, BatteryCharging, Cpu, ShieldCheck, Sun, Zap } from 'lucide-react';
import { CharBlurReveal } from './TextAnimations';
import './OpenBriefSections.css';

const MARQUEE_ITEMS = [
  { label: 'NABCEP Aligned Design', icon: Award },
  { label: 'Tier-1 N-Type Modules', icon: Sun },
  { label: 'ERCOT Grid Compliant', icon: Zap },
  { label: 'LFP Battery Architecture', icon: BatteryCharging },
  { label: '25-Year Output Spec', icon: ShieldCheck },
  { label: 'Smart Load Telemetry', icon: Cpu },
];

export function TrustMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="ec-page-wrap ec-marquee-section">
      <div className="ec-marquee-bar">
        <CharBlurReveal
          as="p"
          text="Built around Texas solar standards, Tier-1 modules, and clear engineering benchmarks."
          className="ec-marquee-label"
          slideY={6}
          staggerMs={10}
        />

        <div className="ec-marquee-viewport" aria-label="Solar standards and certifications">
          <ul className="ec-marquee-track">
            {doubled.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={`${item.label}-${idx}`} className="ec-marquee-pill">
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      backgroundColor: 'var(--ec-lime)',
                      color: 'var(--ec-ink)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={12} strokeWidth={2.4} />
                  </span>
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
