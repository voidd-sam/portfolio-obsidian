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
        {/* Frosted silver: bright near body, dimmer at tips */}
        <linearGradient id="spider-leg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9a9a9a" />
        </linearGradient>
        {/* Body: frost white core → soft silver edge */}
        <radialGradient id="spider-body" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="75%" stopColor="#dcdcdc" />
          <stop offset="100%" stopColor="#b8b8b8" />
        </radialGradient>
        {/* Soft frost glow around the body */}
        <filter id="spider-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Web strands — very faint, behind everything */}
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="0.4" fill="none">
        <path d="M32 32 L9 13 M32 32 L55 13 M32 32 L9 51 M32 32 L55 51" />
        <path d="M32 32 L6 32 M32 32 L58 32" />
        <circle cx="32" cy="32" r="20" strokeDasharray="1.5 5" />
      </g>

      {/* Legs — 8 sharp angular limbs, each with a bent joint + pointed tip */}
      <g
        stroke="url(#spider-leg)"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      >
        {/* Upper-left pair */}
        <path d="M27 27 L19 19 L15 13 L11 6" />
        <path d="M25 29 L16 24 L10 19 L4 13" />
        {/* Upper-right pair */}
        <path d="M37 27 L45 19 L49 13 L53 6" />
        <path d="M39 29 L48 24 L54 19 L60 13" />
        {/* Lower-left pair */}
        <path d="M27 37 L19 45 L15 51 L11 58" />
        <path d="M25 35 L16 40 L10 45 L4 51" />
        {/* Lower-right pair */}
        <path d="M37 37 L45 45 L49 51 L53 58" />
        <path d="M39 35 L48 40 L54 45 L60 51" />
      </g>

      {/* Joint spikes — tiny thorns at the bends for that bone/apostle look */}
      <g stroke="#cfcfcf" strokeWidth="0.9" strokeLinecap="round">
        <path d="M19 19 L17 17 M45 19 L47 17 M19 45 L17 47 M45 45 L47 47" />
      </g>

      {/* Body — frosted orb */}
      <circle
        cx="32"
        cy="32"
        r="9"
        fill="url(#spider-body)"
        filter="url(#spider-glow)"
      />

      {/* Fangs/pedipalps — two small silver spikes above the body */}
      <g stroke="#e0e0e0" strokeWidth="1.1" strokeLinecap="round">
        <path d="M29 24 L27.5 20.5" />
        <path d="M35 24 L36.5 20.5" />
      </g>
    </svg>
  );
}
