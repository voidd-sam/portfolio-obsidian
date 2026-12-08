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
        {/* Frost silver gradient for legs */}
        <linearGradient id="leg-frost" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#a8a8a8" />
        </linearGradient>
        {/* Radial frost for body orb */}
        <radialGradient id="body-frost" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#d4d4d4" />
          <stop offset="100%" stopColor="#8a8a8a" />
        </radialGradient>
        {/* Soft outer glow */}
        <filter id="spider-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Web strands - very subtle, behind everything */}
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="0.4" fill="none">
        <path d="M32 32 L10 14 M32 32 L54 14 M32 32 L10 50 M32 32 L54 50" />
        <path d="M32 32 L14 32 M32 32 L50 32" />
        <circle cx="32" cy="32" r="20" strokeDasharray="1.5 3.5" />
      </g>

      {/* LEGS - sharp angular bone segments with clawed tips */}
      <g
        stroke="url(#leg-frost)"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      >
        {/* Top-left leg 1 (outermost) */}
        <path d="M27 27 L19 20 L13 11 L11 7" />
        {/* Top-left leg 2 */}
        <path d="M25 29 L16 24 L9 17 L6 13" />
        {/* Top-right leg 1 */}
        <path d="M37 27 L45 20 L51 11 L53 7" />
        {/* Top-right leg 2 */}
        <path d="M39 29 L48 24 L55 17 L58 13" />
        {/* Bottom-left leg 1 */}
        <path d="M27 37 L19 44 L13 53 L11 57" />
        {/* Bottom-left leg 2 */}
        <path d="M25 35 L16 40 L9 47 L6 51" />
        {/* Bottom-right leg 1 */}
        <path d="M37 37 L45 44 L51 53 L53 57" />
        {/* Bottom-right leg 2 */}
        <path d="M39 35 L48 40 L55 47 L58 51" />
      </g>

      {/* Claw tips - tiny sharp hooks at each leg end */}
      <g stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" fill="none">
        <path d="M11 7 L9 5 M11 7 L13 6" />
        <path d="M6 13 L4 12 M6 13 L7 11" />
        <path d="M53 7 L55 5 M53 7 L51 6" />
        <path d="M58 13 L60 12 M58 13 L57 11" />
        <path d="M11 57 L9 59 M11 57 L13 58" />
        <path d="M6 51 L4 52 M6 51 L7 53" />
        <path d="M53 57 L55 59 M53 57 L51 58" />
        <path d="M58 51 L60 52 M58 51 L57 53" />
      </g>

      {/* Body - frost orb with gradient + glow */}
      <circle
        cx="32"
        cy="32"
        r="9"
        fill="url(#body-frost)"
        filter="url(#spider-glow)"
      />

      {/* Inner body detail - subtle ring */}
      <circle
        cx="32"
        cy="32"
        r="6"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
        fill="none"
      />

      {/* Crown spikes - small sharp points around top of body */}
      <g stroke="#e8e8e8" strokeWidth="0.9" strokeLinecap="round">
        <path d="M32 23 L32 20" />
        <path d="M28 24 L26 21" />
        <path d="M36 24 L38 21" />
      </g>
    </svg>
  );
}
