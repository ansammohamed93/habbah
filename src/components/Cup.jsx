export default function Cup({ label, fill = 1 }) {
  return (
    <svg viewBox="0 0 440 440" role="img" aria-label={label}>
      <defs>
        <radialGradient id="saucerG" cx="42%" cy="36%" r="72%">
          <stop offset="0" stopColor="#f8f1e6" />
          <stop offset="0.66" stopColor="#e8d9c6" />
          <stop offset="1" stopColor="#cbb79f" />
        </radialGradient>
        <radialGradient id="cupG" cx="40%" cy="34%" r="70%">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset="0.78" stopColor="#f3e9da" />
          <stop offset="1" stopColor="#dfd0bb" />
        </radialGradient>
        <radialGradient id="foamG" cx="46%" cy="42%" r="60%">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="1" stopColor="#f0e2cf" />
        </radialGradient>
        <radialGradient id="cremaG" cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor="var(--crema-1)" />
          <stop offset="0.62" stopColor="var(--crema-2)" />
          <stop offset="1" stopColor="#4a2a16" />
        </radialGradient>
        <linearGradient id="handleG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2e7d8" />
          <stop offset="1" stopColor="#d3bfa4" />
        </linearGradient>
        <filter id="wobble" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="handleShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="4" dy="10" stdDeviation="10" floodColor="#120b07" floodOpacity="0.42" />
        </filter>
        <filter id="cupShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#120b07" floodOpacity="0.5" />
        </filter>
      </defs>

      <g className="cup__saucer">
        <ellipse cx="222" cy="300" rx="196" ry="150" fill="#120b07" opacity="0.55" filter="url(#soft)" />
        <circle cx="220" cy="220" r="200" fill="url(#saucerG)" />
        <circle cx="220" cy="220" r="196" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="220" cy="220" r="152" fill="none" stroke="#8d7256" strokeOpacity="0.16" strokeWidth="2" />
      </g>

      <g className="cup__body">
        <ellipse cx="356" cy="220" rx="50" ry="78" fill="none" stroke="url(#handleG)" strokeWidth="32" filter="url(#handleShadow)" />
        <ellipse cx="356" cy="220" rx="50" ry="78" fill="none" stroke="#7d6247" strokeOpacity="0.2" strokeWidth="1.6" />
        <g filter="url(#cupShadow)">
          <circle cx="220" cy="220" r="150" fill="url(#cupG)" />
        </g>
        <circle cx="220" cy="220" r="146" fill="none" stroke="#8d7256" strokeOpacity="0.14" strokeWidth="2" />
      </g>

      <g className="cup__fill">
        <g
          className="cup__coffee"
          style={{ transform: `scale(${fill})`, transformOrigin: "220px 220px" }}
        >
          <g filter="url(#wobble)">
            <circle cx="220" cy="220" r="134" fill="url(#foamG)" />
            <circle cx="220" cy="220" r="114" fill="url(#cremaG)" />
          </g>
          <ellipse cx="188" cy="176" rx="46" ry="30" fill="#ffffff" opacity="0.14" filter="url(#soft)" />
          <path d="M 196 258 A 52 52 0 0 1 258 200" fill="none" stroke="#ffffff" strokeOpacity="0.13" strokeWidth="7" strokeLinecap="round" />
          <circle cx="252" cy="268" r="4" fill="#ffffff" opacity="0.18" />
          <circle cx="264" cy="252" r="2.6" fill="#ffffff" opacity="0.14" />
          <circle cx="176" cy="252" r="3" fill="#ffffff" opacity="0.12" />
        </g>
      </g>
    </svg>
  );
}
