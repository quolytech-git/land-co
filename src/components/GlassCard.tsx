import type { ReactNode } from 'react';
import { EyebrowBadge } from './EyebrowBadge';
import './ui.css';

export interface GlassFeatureHighlight {
  id: string;
  eyebrow: string;
  metric: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}

interface GlassCardProps {
  children: ReactNode;
  variant?: 'dark' | 'frost' | 'light' | 'lime';
  className?: string;
}

export function GlassCard({
  children,
  variant = 'dark',
  className = '',
}: GlassCardProps) {
  return (
    <div className={`ec-glass-card ec-glass-${variant} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function GlassMediaCard({ item }: { item: GlassFeatureHighlight }) {
  return (
    <article className="ec-glass-media-card ec-glass-card">
      <img
        src={item.image}
        alt={item.title}
        className="ec-glass-media-card__img"
        loading="lazy"
      />
      <div className="ec-glass-media-card__scrim" />

      <div className="ec-glass-media-card__top">
        <span className="ec-glass-chip ec-glass-frost">
          <span className="ec-pulse-dot" />
          <span>{item.tag}</span>
        </span>
        <span
          className="ec-glass-chip ec-glass-dark"
          style={{ color: 'var(--ec-lime)' }}
        >
          {item.metric}
        </span>
      </div>

      <div className="ec-glass-media-card__panel ec-glass-dark">
        <div style={{ marginBottom: 10 }}>
          <EyebrowBadge label={item.eyebrow} tone="dark" dot="lime" />
        </div>
        <h4
          style={{
            color: 'var(--ec-white)',
            marginBottom: 8,
          }}
        >
          {item.title}
        </h4>
        <p
          style={{
            color: 'var(--ec-white-82)',
            fontSize: 14,
            lineHeight: 1.55,
          }}
        >
          {item.description}
        </p>
      </div>
    </article>
  );
}
