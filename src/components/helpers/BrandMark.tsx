interface Props {
  className?: string;
}

export default function BrandMark({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Red core → frost white edges */}
        <linearGradient id="brand-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff3b3b" />
          <stop offset="50%" stopColor="#ff6b6b" />
          <stop offset="100%" stopColor="#e8e8e8" />
        </linearGradient>
        {/* Subtle outer glow */}
        <filter id="brand-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g
        stroke="url(#brand-gradient)"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#brand-glow)"
      >
        {/* Vertical spine */}
        <path d="M12 2 L12 30" />
        {/* Upper horns — sharper angle */}
        <path d="M12 7 L5 2 M12 7 L19 2" />
        {/* Diamond body — tighter proportions */}
        <path d="M12 7 L4.5 16 L12 25 L19.5 16 Z" />
        {/* Inner cross detail — adds depth */}
        <path d="M8 16 L16 16 M12 11 L12 21" opacity="0.6" />
      </g>
    </svg>
  );
}
