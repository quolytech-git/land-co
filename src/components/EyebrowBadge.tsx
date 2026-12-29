import './ui.css';

interface EyebrowBadgeProps {
  label: string;
  tone?: 'light' | 'dark' | 'muted';
  dot?: 'lime' | 'ink';
}

export function EyebrowBadge({
  label,
  tone = 'light',
  dot = tone === 'dark' ? 'lime' : 'ink',
}: EyebrowBadgeProps) {
  return (
    <span className={`ec-eyebrow ec-eyebrow--${tone}`}>
      <span className={`ec-eyebrow__dot ec-eyebrow__dot--${dot}`} />
      <span>( {label} )</span>
    </span>
  );
}
