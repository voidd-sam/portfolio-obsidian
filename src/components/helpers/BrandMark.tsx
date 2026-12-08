interface Props {
  className?: string;
}

export default function BrandMark({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Frost Silver Gradient: White top -> Silver bottom */}
        <linearGradient id="brand-frost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e2e2e2" />
          <stop offset="100%" stopColor="#9ca3af" />
        </linearGradient>

        {/* Subtle Glow for the "burned" look */}
        <filter id="brand-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g
        stroke="url(#brand-frost)"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#brand-glow)"
      >
        {/* 1. The Vertical Spine (Top & Bottom segments) */}
        <path d="M12 2 L12 8" />
        <path d="M12 28 L12 34" />

        {/* 2. The Upper Horns (Curved outward sharply) */}
        <path d="M12 8 C 8 8, 5 5, 4 2" />
        <path d="M12 8 C 16 8, 19 5, 20 2" />

        {/* 3. The Central Diamond (The core of the brand) */}
        <path d="M12 8 L 5 18 L 12 28 L 19 18 Z" />

        {/* 4. Inner Detail (Optional: adds depth to the diamond) */}
        <path
          d="M12 12 L 8 18 L 12 24 L 16 18 Z"
          strokeWidth="0.8"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}
