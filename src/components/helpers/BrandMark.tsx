import { useId } from "react";

interface Props {
  className?: string;
  /** Turn off for favicons and sizes under about 48px */
  web?: boolean;
  animated?: boolean;
}

type Point = [number, number];

// Left-side legs only; the right side is mirrored
const LEGS: Point[][] = [
  [
    [60, 50],
    [45, 35],
    [41, 18],
    [45, 10],
    [50, 5],
  ],
  [
    [58, 53],
    [36, 42],
    [22, 30],
    [18, 21],
    [15, 12],
  ],
  [
    [58, 57],
    [34, 60],
    [19, 72],
    [14, 82],
    [11, 93],
  ],
  [
    [60, 60],
    [43, 74],
    [36, 95],
    [36, 108],
    [41, 120],
  ],
];
const WIDTHS = [5, 3.6, 2.5, 1.5, 0.2];
const n = (v: number) => v.toFixed(2);

// Swollen, tapered segment, like a real leg joint
function segment([ax, ay]: Point, [bx, by]: Point, wa: number, wb: number) {
  const len = Math.hypot(bx - ax, by - ay);
  const px = -(by - ay) / len,
    py = (bx - ax) / len;
  const at = (t: number, w: number) =>
    `${n(ax + (bx - ax) * t + px * w)} ${n(ay + (by - ay) * t + py * w)}`;
  return `M${at(0, wa * 0.25)} Q${at(0.3, wa * 0.75)} ${at(1, wb * 0.35)} L${at(1, -wb * 0.35)} Q${at(0.3, -wa * 0.75)} ${at(0, -wa * 0.25)}Z`;
}

// Fine bristles along both sides, angled toward the tip
function hairs([ax, ay]: Point, [bx, by]: Point, w: number) {
  const len = Math.hypot(bx - ax, by - ay);
  const ux = (bx - ax) / len,
    uy = (by - ay) / len;
  let d = "";
  for (let s = 2, i = 0; s < len - 1; s += 1.7, i++) {
    const side = i % 2 ? 1 : -1;
    const x = ax + ux * s - uy * side * w * 0.35;
    const y = ay + uy * s + ux * side * w * 0.35;
    const h = 1 + (i % 3) * 0.5;
    d += `M${n(x)} ${n(y)}l${n((ux * 0.7 - uy * side) * h)} ${n((uy * 0.7 + ux * side) * h)}`;
  }
  return d;
}

function polar(i: number, r: number) {
  const t = ((22.5 + i * 45) * Math.PI) / 180;
  return `${n(64 + r * Math.cos(t))} ${n(64 + r * Math.sin(t))}`;
}
const ring = (r: number) =>
  `M${polar(0, r)}` +
  Array.from(
    { length: 8 },
    (_, i) => ` Q${polar(i + 0.5, r * 0.82)} ${polar(i + 1, r)}`,
  ).join("");

// Dew drops sitting on spoke / ring crossings: [spoke, radius, size]
const DEW = [
  [0, 40, 1.3],
  [2, 56, 0.9],
  [3, 40, 1],
  [4, 24, 0.7],
  [5, 56, 1.4],
  [6, 40, 0.8],
  [7, 56, 1],
];

export default function BrandMark({
  className,
  web = true,
  animated = true,
}: Props) {
  const id = useId().replace(/:/g, "");
  const url = (name: string) => `url(#${name}-${id})`;
  const c = (name: string) => `${name}-${id}`;

  const legs = LEGS.map((j, l) => (
    <g
      key={l}
      className={c("leg")}
      style={{
        transformOrigin: `${j[0][0]}px ${j[0][1]}px`,
        animationDelay: `${l * -1.9}s`,
        animationDuration: `${6 + l * 0.7}s`,
      }}
    >
      {j.slice(0, -1).map((a, i) => {
        const b = j[i + 1];
        const d = segment(a, b, WIDTHS[i], WIDTHS[i + 1]);
        return (
          <g key={i}>
            <path
              d={hairs(a, b, WIDTHS[i])}
              stroke="#cdd2da"
              strokeWidth="0.22"
              opacity="0.75"
            />
            <path
              d={d}
              fill={url("chrome")}
              stroke="#30343a"
              strokeWidth="0.25"
            />
            <path
              d={`M${a} L${b}`}
              stroke="#fff"
              strokeWidth={WIDTHS[i] * 0.14}
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        );
      })}
      {j.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.5 - i * 0.35} fill={url("orb")} />
      ))}
    </g>
  ));

  const abdomen =
    "M64 60 C76 60 84 72 82 83 C80 95 71 102 64 103 C57 102 48 95 46 83 C44 72 52 60 64 60Z";

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {animated && (
        <style>{`
          .${c("sway")}{transform-origin:64px 0;animation:${c("s")} 7s ease-in-out infinite}
          .${c("leg")}{animation:${c("t")} 6s ease-in-out infinite}
          .${c("breathe")}{transform-origin:64px 62px;animation:${c("b")} 3.6s ease-in-out infinite}
          .${c("dew")}{animation:${c("d")} 4s ease-in-out infinite}
          .${c("glint")}{animation:${c("g")} 5.5s ease-in-out infinite}
          @keyframes ${c("s")}{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
          @keyframes ${c("t")}{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(3deg)}81%{transform:rotate(-1.5deg)}87%{transform:rotate(1deg)}}
          @keyframes ${c("b")}{0%,100%{transform:scale(1)}50%{transform:scale(1.035,1.02)}}
          @keyframes ${c("d")}{0%,100%{opacity:.45}50%{opacity:1}}
          @keyframes ${c("g")}{0%,55%{transform:translateX(-50px)}100%{transform:translateX(55px)}}
          @media (prefers-reduced-motion:reduce){[class$="-${id}"]{animation:none!important}.${c("glint")}{opacity:0}}
        `}</style>
      )}
      <defs>
        <linearGradient
          id={c("chrome")}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="34"
          y2="46"
          spreadMethod="reflect"
        >
          <stop offset="0" stopColor="#f7f9fb" />
          <stop offset="0.4" stopColor="#7b818b" />
          <stop offset="0.65" stopColor="#2c3036" />
          <stop offset="1" stopColor="#c5cad2" />
        </linearGradient>
        <radialGradient id={c("orb")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.35" stopColor="#9aa0aa" />
          <stop offset="1" stopColor="#15171a" />
        </radialGradient>
        <radialGradient id={c("glass")} cx="0.38" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#e9edf2" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="#727883" stopOpacity="0.85" />
          <stop offset="0.75" stopColor="#0c0d10" stopOpacity="0.92" />
          <stop offset="1" stopColor="#9ca2ad" />
        </radialGradient>
        <linearGradient id={c("band")}>
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={c("clip")}>
          <path d={abdomen} />
        </clipPath>
        <filter id={c("shadow")} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="3"
            dy="5"
            stdDeviation="2.5"
            floodColor="#000"
            floodOpacity="0.9"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="1.2"
            floodColor="#dfe6f0"
            floodOpacity="0.35"
          />
        </filter>
      </defs>

      <rect width="128" height="128" rx="28" fill="#000" />

      {web && (
        <g>
          <g stroke="#cfd6e0" strokeWidth="0.35" opacity="0.42">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M64 64L${polar(i, 63)}`} />
            ))}
            {[16, 24, 32, 40, 48, 56].map((r) => (
              <path key={r} d={ring(r)} />
            ))}
          </g>
          {DEW.map(([s, r, size], i) => {
            const [x, y] = polar(s, r).split(" ").map(Number);
            return (
              <g
                key={i}
                className={c("dew")}
                style={{ animationDelay: `${i * -0.7}s` }}
              >
                <circle cx={x} cy={y} r={size} fill={url("orb")} />
                <circle
                  cx={x - size * 0.3}
                  cy={y - size * 0.3}
                  r={size * 0.25}
                  fill="#fff"
                />
              </g>
            );
          })}
        </g>
      )}

      <g className={c("sway")}>
        <path d="M64 0V50" stroke="#e8ebef" strokeWidth="0.45" opacity="0.8" />
        <g filter={url("shadow")}>
          {legs}
          <g transform="matrix(-1 0 0 1 128 0)">{legs}</g>

          <path
            d="M64 41C71 42 74 51 72 57C69 65 59 65 56 57C54 51 57 42 64 41Z"
            fill={url("orb")}
          />
          <path
            d="M61 44Q55 40 57 32Q58 39 63 42ZM67 44Q73 40 71 32Q70 39 65 42Z"
            fill={url("chrome")}
          />
          {[
            [62, 46, 1.4],
            [66, 46, 1.4],
            [59.5, 48.5, 0.9],
            [68.5, 48.5, 0.9],
          ].map(([x, y, r]) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r={r}
                fill="#000"
                stroke="#aab0ba"
                strokeWidth="0.25"
              />
              <circle
                className={c("dew")}
                cx={x - r * 0.35}
                cy={y - r * 0.35}
                r={r * 0.3}
                fill="#fff"
              />
            </g>
          ))}

          <g className={c("breathe")}>
            <path
              d={abdomen}
              fill={url("glass")}
              stroke="#dfe3e9"
              strokeWidth="0.5"
            />
            <g clipPath={url("clip")}>
              <path
                d="M64 69L69 77L64 82L59 77ZM64 84L69 89L64 98L59 89Z"
                fill={url("chrome")}
                opacity="0.9"
              />
              {animated && (
                <g className={c("glint")}>
                  <rect
                    x="56"
                    y="50"
                    width="14"
                    height="65"
                    fill={url("band")}
                    transform="rotate(20 64 82)"
                  />
                </g>
              )}
            </g>
            <ellipse
              cx="55"
              cy="72"
              rx="3.5"
              ry="7"
              fill="#fff"
              opacity="0.6"
              transform="rotate(35 55 72)"
            />
            <circle cx="58" cy="66" r="1.1" fill="#fff" />
            <path
              d="M77 88Q73 97 66 100"
              stroke="#fff"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
