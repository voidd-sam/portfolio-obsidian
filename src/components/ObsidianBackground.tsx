// Liquid chrome ribbons: each curve is drawn in 4 layers (soft body, chrome, shine, hairline)
const PATHS = [
  "M1500 20 C1330 60 1150 150 1190 290 C1230 430 1410 400 1360 540", // upper-right
  "M1500 110 C1360 140 1230 200 1260 310 C1290 410 1420 420 1400 500",
  "M1500 540 C1390 570 1270 630 1305 725 C1335 805 1440 790 1500 850", // middle-right
  "M-60 420 C90 440 175 520 130 625 C85 725 -20 700 -60 790", // left
  "M-60 500 C60 520 120 580 90 660 C65 725 0 730 -60 770",
  "M-40 900 C130 850 320 890 450 980", // bottom-left
  "M980 960 C1130 890 1300 930 1480 870", // bottom-right
];

const LAYERS = [
  { w: 46, o: 0.35, stroke: "url(#obs-body)", filter: "url(#obs-soft)" },
  { w: 18, o: 0.7, stroke: "url(#obs-chrome)", filter: undefined },
  { w: 5, o: 0.5, stroke: "url(#obs-shine)", filter: undefined },
  { w: 1, o: 0.7, stroke: "#ffffff", filter: undefined },
];

export default function ObsidianBackground() {
  return (
    <div className="obs-bg hidden dark:block" aria-hidden="true">
      <div className="obs-ambient" />
      <svg
        className="obs-ribbons"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="obs-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#050505" />
            <stop offset="0.5" stopColor="#5a5a5a" />
            <stop offset="1" stopColor="#050505" />
          </linearGradient>
          <linearGradient id="obs-chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0a0a0a" />
            <stop offset="0.3" stopColor="#4a4a4a" />
            <stop offset="0.5" stopColor="#c6c6c6" />
            <stop offset="0.7" stopColor="#3a3a3a" />
            <stop offset="1" stopColor="#0a0a0a" />
          </linearGradient>
          <linearGradient id="obs-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter
            id="obs-soft"
            filterUnits="userSpaceOnUse"
            x="-300"
            y="-300"
            width="2100"
            height="1500"
          >
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        {PATHS.map((d, i) => (
          <g key={i} className={i % 2 ? "obs-drift-b" : "obs-drift-a"}>
            {LAYERS.map((l, j) => (
              <path
                key={j}
                d={d}
                fill="none"
                stroke={l.stroke}
                strokeWidth={l.w}
                strokeLinecap="round"
                opacity={l.o}
                filter={l.filter}
              />
            ))}
          </g>
        ))}
      </svg>
      <div className="obs-vignette" />
    </div>
  );
}
