import { Link } from 'react-router-dom';
import './ui.css';

export type PillVariant = 'dark' | 'light' | 'glass' | 'stone';

interface PillButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: PillVariant;
  className?: string;
}

export function PillButton({
  label,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'dark',
  className = '',
}: PillButtonProps) {
  const classes = `ec-pill ec-pill--${variant} ${className}`.trim();

  const inner = (
    <>
      <span className="ec-pill__slot">
        <span className="ec-pill__text ec-pill__text--primary">{label}</span>
        <span
          className="ec-pill__text ec-pill__text--clone"
          aria-hidden="true"
        >
          {label}
        </span>
      </span>
      <span className="ec-pill__circle" aria-hidden="true">
        <span className="ec-pill__dot" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }

  // In-page anchors go through the router so ScrollManager animates them,
  // instead of the browser jumping there first.
  if (href?.startsWith('#')) {
    return (
      <Link to={href} className={classes}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
