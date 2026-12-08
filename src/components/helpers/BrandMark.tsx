interface Props {
  className?: string;
}

export default function BrandMark({ className }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Red core → frost white edges */}
        <radialGradient id="spider-body-gradient" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ff2a2a" />
          <stop offset="70%" stopColor="#ff6b6b" />
          <stop offset="100%" stopColor="#e8e8e8" />
        </radialGradient>
        {/* Leg gradient: darker at tips, lighter near body */}
        <linearGradient
          id="spider-leg-gradient"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#c6c6c6" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        {/* Outer glow for the body */}
        <filter id="spider-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Web strands - subtle, behind everything */}
      <g stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none">
        <path d="M32 32 L8 12 M32 32 L56 12 M32 32 L8 52 M32 32 L56 52" />
        <path d="M32 32 L12 32 M32 32 L52 32" />
        <circle cx="32" cy="32" r="18" strokeDasharray="2 4" />
      </g>

      {/* Legs - 8 sharp angular limbs */}
      <g
        stroke="url(#spider-leg-gradient)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Top-left pair */}
        <path d="M28 28 L18 18 L12 8" />
        <path d="M26 30 L14 22 L6 14" />
        {/* Top-right pair */}
        <path d="M36 28 L46 18 L52 8" />
        <path d="M38 30 L50 22 L58 14" />
        {/* Bottom-left pair */}
        <path d="M28 36 L18 46 L12 56" />
        <path d="M26 34 L14 42 L6 50" />
        {/* Bottom-right pair */}
        <path d="M36 36 L46 46 L52 56" />
        <path d="M38 34 L50 42 L58 50" />
      </g>

      {/* Body - glowing orb with gradient */}
      <circle
        cx="32"
        cy="32"
        r="10"
        fill="url(#spider-body-gradient)"
        filter="url(#spider-glow)"
      />

      {/* Inner detail - small spikes around the body top */}
      <g stroke="#ff4444" strokeWidth="1" strokeLinecap="round">
        <path d="M32 22 L32 19" />
        <path d="M28 23 L26 20" />
        <path d="M36 23 L38 20" />
      </g>
    </svg>
  );
}
