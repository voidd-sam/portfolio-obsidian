import { useId } from "react";

interface Props {
  className?: string;
  /** Turn off for favicons and sizes under about 48px */
  web?: boolean;
}

type Point = [number, number];

// Left-side legs only; the right side is mirrored
const LEGS: Point[][] = [
  [
    [60, 50],
    [45, 35],
    [41, 17],
    [49, 5],
  ],
  [
    [58, 53],
    [35, 43],
    [20, 29],
    [15, 13],
  ],
  [
    [58, 57],
    [33, 61],
    [16, 74],
    [11, 93],
  ],
  [
    [60, 60],
    [43, 75],
    [35, 98],
    [40, 120],
  ],
];
const WIDTHS = [4.6, 3.4, 2.2, 0.2];

// A tapered, solid leg segment with a small gap at each joint
function segment(a: Point, b: Point, wa: number, wb: number) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len,
    uy = dy / len;
  const at = (p: Point, along: number, side: number) =>
    `${(p[0] + ux * along - uy * side).toFixed(2)},${(p[1] + uy * along + ux * side).toFixed(2)}`;
  return [
    at(a, 0.8, 0),
    at(a, 2.6, wa / 2),
    at(b, -2, wb / 2),
    at(b, -0.6, 0),
    at(b, -2, -wb / 2),
    at(a, 2.6, -wa / 2),
  ].join(" ");
}

// Point on the web: spoke index and radius
function polar(i: number, r: number) {
  const t = ((22.5 + i * 45) * Math.PI) / 180;
  return `${(64 + r * Math.cos(t)).toFixed(2)} ${(64 + r * Math.sin(t)).toFixed(2)}`;
}

// Rings that sag toward the centre, like real silk
const ring = (r: number) =>
  `M${polar(0, r)}` +
  Array.from(
    { length: 8 },
    (_, i) => ` Q${polar(i + 0.5, r * 0.82)} ${polar(i + 1, r)}`,
  ).join("");

export default function BrandMark({ className, web = true }: Props) {
  const id = useId().replace(/:/g, "");
  const url = (name: string) => `url(#${name}-${id})`;

  const legs = LEGS.map((joints, l) => (
    <g key={l}>
      {joints.slice(0, -1).map((p, i) => (
        <polygon
          key={i}
          points={segment(p, joints[i + 1], WIDTHS[i], WIDTHS[i + 1])}
        />
      ))}
      {joints.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.35 - i * 0.35} />
      ))}
    </g>
  ));

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`silver-${id}`}
          gradientUnits="userSpaceOnUse"
          x1="20"
          y1="0"
          x2="80"
          y2="128"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.35" stopColor="#b9bec6" />
          <stop offset="0.6" stopColor="#f4f6f8" />
          <stop offset="1" stopColor="#7d828b" />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#c9ced6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.4" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="1.4"
            floodColor="#fff"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      <rect width="128" height="128" rx="28" fill="#000" />

      {web && (
        <g stroke="#cfd4dc" strokeWidth="0.45" opacity="0.4">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M64 64 L${polar(i, 62)}`} />
          ))}
          {[24, 40, 56].map((r) => (
            <path key={r} d={ring(r)} />
          ))}
        </g>
      )}

      {/* Silk line from the spinneret */}
      <path d="M64 101 V128" stroke="#e8ebef" strokeWidth="0.6" />

      <g fill={url("silver")} filter={url("glow")}>
        {legs}
        <g transform="matrix(-1 0 0 1 128 0)">{legs}</g>

        {/* Head, palps and fangs */}
        <path d="M64 42 C70 43 73 51 71 57 C69 63 59 63 57 57 C55 51 58 43 64 42Z" />
        <path d="M61 44 L56 37 L58 33 L59 37 L63 42Z M67 44 L72 37 L70 33 L69 37 L65 42Z" />
      </g>

      {/* Eyes */}
      <g fill="#000">
        <circle cx="62" cy="47" r="1.1" />
        <circle cx="66" cy="47" r="1.1" />
        <circle cx="59.8" cy="49.5" r="0.7" />
        <circle cx="68.2" cy="49.5" r="0.7" />
      </g>

      {/* Glass abdomen */}
      <path
        d="M64 61 C75 62 82 73 80 83 C78 93 70 98 64 102 C58 98 50 93 48 83 C46 73 53 62 64 61Z"
        fill={url("glass")}
        stroke={url("silver")}
        strokeWidth="1"
      />
      {/* Reflections */}
      <path
        d="M53 80 C52 72 56 67 61 65"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M75 86 C73 91 70 93 67 95"
        stroke="#fff"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Silver marking */}
      <path
        d="M64 70 L68 77 L64 81 L60 77Z M64 83 L68 87 L64 94 L60 87Z"
        fill={url("silver")}
      />
    </svg>
  );
}
