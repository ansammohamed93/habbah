export default function Cup({ label }) {
  return (
    <svg viewBox="0 0 260 280" role="img" aria-label={label}>
      <defs>
        <linearGradient id="bodyG" x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0" stopColor="#fdf7ec" />
          <stop offset="0.3" stopColor="#f7eddd" />
          <stop offset="0.72" stopColor="#ecdfcb" />
          <stop offset="1" stopColor="#d6c2a8" />
        </linearGradient>
        <linearGradient id="innerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b193" />
          <stop offset="0.45" stopColor="#e8d8c0" />
          <stop offset="1" stopColor="#f6ecdc" />
        </linearGradient>
        <linearGradient id="saucerG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdf8ef" />
          <stop offset="0.6" stopColor="#f1e5d2" />
          <stop offset="1" stopColor="#ddcab0" />
        </linearGradient>
        <linearGradient id="handleG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf3e6" />
          <stop offset="0.55" stopColor="#eee0cb" />
          <stop offset="1" stopColor="#cfb99d" />
        </linearGradient>
        <radialGradient id="coffeeG" cx="42%" cy="34%" r="76%">
          <stop offset="0" stopColor="var(--hero-crema-1)" />
          <stop offset="0.58" stopColor="var(--hero-crema-2)" />
          <stop offset="1" stopColor="var(--hero-brew)" />
        </radialGradient>
        <radialGradient id="castG" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#120b07" stopOpacity="0.6" />
          <stop offset="1" stopColor="#120b07" stopOpacity="0" />
        </radialGradient>
        <filter id="blurSoft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="blurSteam" x="-60%" y="-40%" width="220%" height="180%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <mask id="handleMask">
          <ellipse cx="208" cy="155" rx="26" ry="35" fill="#ffffff" />
          <ellipse cx="208" cy="155" rx="12.5" ry="21" fill="#000000" />
          <rect x="0" y="0" width="190" height="300" fill="#000000" />
        </mask>
      </defs>

      <g className="cup__saucer">
        <ellipse cx="134" cy="248" rx="94" ry="24" fill="url(#castG)" />
        <ellipse cx="130" cy="238" rx="98" ry="28" fill="#d5c0a6" />
        <ellipse cx="130" cy="233" rx="98" ry="28" fill="url(#saucerG)" />
        <ellipse cx="130" cy="233" rx="98" ry="28" fill="none" stroke="#c9b294" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="130" cy="233" rx="72" ry="21" fill="none" stroke="#c4ad90" strokeOpacity="0.28" strokeWidth="1.6" />
        <path d="M 40 227 A 92 24 0 0 1 220 227" fill="none" stroke="#fffaf0" strokeOpacity="0.6" strokeWidth="2" />
      </g>

      <ellipse cx="130" cy="234" rx="68" ry="19" fill="url(#castG)" opacity="0.55" />

      <g className="cup__body">
        <ellipse cx="208" cy="155" rx="26" ry="35" fill="url(#handleG)" mask="url(#handleMask)" />
        <ellipse cx="208" cy="155" rx="26" ry="35" fill="none" stroke="#c7b096" strokeOpacity="0.32" strokeWidth="1.2" mask="url(#handleMask)" />

        <path d="M 58 128 C 59 170 66 210 72 233 A 58 17 0 0 0 188 233 C 194 210 201 170 202 128 Z" fill="url(#bodyG)" />
        <path d="M 58 128 C 59 170 66 210 72 233 A 58 17 0 0 0 188 233 C 194 210 201 170 202 128" fill="none" stroke="#c7b096" strokeOpacity="0.26" strokeWidth="1.4" />
        <path d="M 69 142 C 71 180 76 212 80 228" fill="none" stroke="#fffaf0" strokeOpacity="0.4" strokeWidth="7" strokeLinecap="round" filter="url(#blurSteam)" />
        <path d="M 191 144 C 189 180 186 212 182 228" fill="none" stroke="#b79d80" strokeOpacity="0.18" strokeWidth="8" strokeLinecap="round" filter="url(#blurSteam)" />

        <ellipse cx="130" cy="128" rx="72" ry="21" fill="url(#innerG)" />
        <ellipse cx="130" cy="133" rx="63" ry="17.5" fill="url(#coffeeG)" />
        <ellipse cx="130" cy="133" rx="63" ry="17.5" fill="none" stroke="var(--hero-crema-1)" strokeOpacity="0.85" strokeWidth="2.2" />
        <ellipse cx="130" cy="133" rx="63" ry="17.5" fill="none" stroke="#3a2113" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="108" cy="126" rx="26" ry="7" fill="#fff6e6" opacity="0.1" />

        <path d="M 58 128 A 72 21 0 0 1 202 128" fill="none" stroke="#fffdf7" strokeOpacity="0.92" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 58 128 A 72 21 0 0 0 202 128" fill="none" stroke="#e3d2ba" strokeOpacity="0.9" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <g className="cup__steam" filter="url(#blurSteam)" aria-hidden="true">
        <path d="M 112 118 C 100 100 122 88 110 70 C 100 54 118 44 112 26" />
        <path d="M 132 116 C 142 98 126 86 136 68 C 144 54 130 44 136 28" />
        <path d="M 152 120 C 146 104 160 92 150 74 C 142 58 156 48 150 32" />
      </g>
    </svg>
  );
}
