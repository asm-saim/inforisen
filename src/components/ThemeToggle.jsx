/*
  Desert-scene theme switch.
  Dark theme  = camel desert scene, sun knob on the right.
  Light theme = bright blue sky with clouds and hills, sun knob on the left.
  Pure inline SVG/CSS, no image files.
*/
const Camel = ({ color }) => (
  <g transform="translate(24 41) scale(.95)" fill={color} stroke={color} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12Q3 7 8 7Q10 3 12 7Q14 3 16 7Q20 8 20 12Z" strokeWidth=".6" />
    <path d="M19 9Q23 6 23 2L26 3L25 5Q24 9 21 12" strokeWidth="1.6" fill="none" />
    <path d="M4 12V21M7 12V21M16 12V21M19 12V21" strokeWidth="1.3" fill="none" />
  </g>
);

const Bird = ({ x, y, s = 1, color = "#c4631b" }) => (
  <path d="M0 3Q3 0 6 3Q9 0 12 3" transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
);

const Cloud = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
    <ellipse cx="14" cy="10" rx="14" ry="6" />
    <circle cx="10" cy="6" r="6" />
    <circle cx="20" cy="5" r="7" />
  </g>
);

/* Dark theme: camel desert */
const Day = () => (
  <svg className="tt__scene tt__scene--day" viewBox="0 0 152 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ttDaySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9c25e" /><stop offset="1" stopColor="#fbe3a8" /></linearGradient>
    </defs>
    <rect width="152" height="72" fill="url(#ttDaySky)" />
    <circle cx="70" cy="30" r="46" fill="#fff" opacity=".12" />
    <circle cx="70" cy="30" r="32" fill="#fff" opacity=".14" />
    <circle cx="70" cy="30" r="19" fill="#fff6d8" opacity=".5" />
    <path d="M0 46Q22 30 46 40T92 36T152 44V72H0Z" fill="#f2a73c" />
    <path d="M0 54Q30 40 62 52T120 46T152 54V72H0Z" fill="#e8902a" />
    <path d="M0 62Q40 52 80 62T152 60V72H0Z" fill="#d97a1f" />
    <Bird x={84} y={14} s={1.1} /><Bird x={96} y={10} s={.8} />
    <Camel color="#7a3d12" />
  </svg>
);

/* Light theme: blue sky */
const SkyScene = () => (
  <svg className="tt__scene tt__scene--sky" viewBox="0 0 152 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ttSkyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4aa8f5" /><stop offset="1" stopColor="#bfe6ff" /></linearGradient>
    </defs>
    <rect width="152" height="72" fill="url(#ttSkyGrad)" />
    <circle cx="112" cy="26" r="40" fill="#fff" opacity=".12" />
    <circle cx="112" cy="26" r="24" fill="#fff" opacity=".16" />
    <Cloud x={20} y={14} s={1} />
    <Cloud x={62} y={26} s={.7} />
    <Cloud x={96} y={8} s={.8} />
    <path d="M0 50L26 34L50 50L78 30L108 50L132 38L152 50V72H0Z" fill="#8fc2e8" />
    <path d="M0 56Q30 44 64 54T152 52V72H0Z" fill="#5cc27a" />
    <path d="M0 64Q40 54 84 64T152 62V72H0Z" fill="#3ea35f" />
    <Bird x={30} y={30} s={.9} color="#2b4b6b" /><Bird x={42} y={26} s={.7} color="#2b4b6b" />
  </svg>
);

const SunKnob = () => (
  <svg className="tt__icon tt__icon--sun" viewBox="0 0 60 60" aria-hidden="true">
    <circle cx="30" cy="30" r="13" fill="#efa91f" />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1="30" y1="6" x2="30" y2="12" stroke="#f6b93b" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${i * 30} 30 30)`} />
    ))}
  </svg>
);

export default function ThemeToggle({ theme, onToggle }) {
  const light = theme === "light";
  return (
    <button
      type="button"
      className={`tt ${light ? "" : "is-light"}`}
      onClick={onToggle}
      role="switch"
      aria-checked={light}
      aria-label="Toggle light mode"
      title={light ? "Switch to dark mode" : "Switch to light mode"}
    >
      <Day />
      <SkyScene />
      <span className="tt__knob"><SunKnob /></span>
    </button>
  );
}
