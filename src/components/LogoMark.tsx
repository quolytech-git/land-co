interface LogoMarkProps {
  variant?: 'dark' | 'light';
  size?: number;
  showWordmark?: boolean;
}

export function LogoMark({
  variant = 'dark',
  size = 24,
  showWordmark = true,
}: LogoMarkProps) {
  const baseFill = variant === 'dark' ? '#0e0f0c' : '#ffffff';
  const textColor = variant === 'dark' ? 'var(--ec-ink)' : 'var(--ec-white)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.42),
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14H16V2Z"
          fill={baseFill}
        />
        <path
          d="M18.2 2.18C24.32 3.04 28.96 7.68 29.82 13.8H18.2V2.18Z"
          fill="#c8f169"
        />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: Math.round(size * 0.68),
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: textColor,
            lineHeight: 1,
          }}
        >
          LAND &amp; CO
        </span>
      )}
    </span>
  );
}
