import type { ElementType } from 'react';
import './ui.css';

interface TwoToneHeadingProps {
  as?: ElementType;
  lead: string;
  muted: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function TwoToneHeading({
  as: Tag = 'h2',
  lead,
  muted,
  tone = 'light',
  className = '',
}: TwoToneHeadingProps) {
  return (
    <Tag className={`ec-twotone ec-twotone--${tone} ${className}`.trim()}>
      <span className="ec-twotone__lead">{lead} </span>
      <span className="ec-twotone__muted">{muted}</span>
    </Tag>
  );
}
