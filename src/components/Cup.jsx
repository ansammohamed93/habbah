export default function Cup({ label, fill = 0.74 }) {
  const level = Math.round((1 - fill) * 116);
  return (
    <svg viewBox="20 16 208 212" role="img" aria-label={label}>
      <defs>
        <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fbf0dd" stopOpacity="0.2" />
          <stop offset="0.26" stopColor="#fbf0dd" stopOpacity="0.06" />
          <stop offset="0.7" stopColor="#fbf0dd" stopOpacity="0.05" />
          <stop offset="0.9" stopColor="#fbf0dd" stopOpacity="0.11" />
          <stop offset="1" stopColor="#fbf0dd" stopOpacity="0.17" />
        </linearGradient>
        <linearGradient id="brewG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hero-brew)" />
          <stop offset="0.55" stopColor="var(--hero-brew)" />
          <stop offset="1" stopColor="#1c0e06" />
        </linearGradient>
        <linearGradient id="pourG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hero-brew)" stopOpacity="0.12" />
          <stop offset="0.35" stopColor="var(--hero-brew)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--hero-brew)" />
        </linearGradient>
        <linearGradient id="saucerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf4e8" />
          <stop offset="0.62" stopColor="#efe2cd" />
          <stop offset="1" stopColor="#d3ba99" />
        </linearGradient>
        <linearGradient id="shineG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fbf0dd" stopOpacity="0.34" />
          <stop offset="1" stopColor="#fbf0dd" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="castG" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0d0806" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0d0806" stopOpacity="0" />
        </radialGradient>
        <clipPath id="cupInner">
          <path d="M62 78 C 63 116 69 158 75 184 Q 77 192 86 192 L 154 192 Q 163 192 165 184 C 171 158 177 116 178 78 Z" />
        </clipPath>
        <linearGradient id="handleG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf0dd" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#fbf0dd" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fbf0dd" stopOpacity="0.26" />
        </linearGradient>
        <filter id="blurSoft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <mask id="handleMask">
          <ellipse cx="181" cy="120" rx="34" ry="29" fill="#fbf0dd" />
          <ellipse cx="181" cy="120" rx="19" ry="14" fill="#000000" />
          <rect x="0" y="0" width="168" height="240" fill="#000000" />
        </mask>
      </defs>

      <g className="cup__saucer">
        <ellipse cx="122" cy="211" rx="86" ry="9" fill="url(#castG)" />
        <path d="M 28 203 A 92 14 0 0 0 212 203 L 212 209 A 92 14 0 0 1 28 209 Z" fill="#c6ab89" />
        <ellipse cx="120" cy="203" rx="92" ry="14" fill="url(#saucerG)" />
        <ellipse cx="120" cy="203" rx="92" ry="14" fill="none" stroke="#b99c78" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M 46 198 A 76 11 0 0 1 194 198" fill="none" stroke="#fdf6ea" strokeOpacity="0.55" strokeWidth="1.6" />
      </g>

      <ellipse cx="120" cy="202" rx="40" ry="5" fill="#0d0806" opacity="0.55" filter="url(#blurSoft)" />

      <ellipse cx="181" cy="120" rx="34" ry="29" fill="url(#handleG)" mask="url(#handleMask)" />
      <ellipse cx="181" cy="120" rx="34" ry="29" fill="none" stroke="#fbf0dd" strokeOpacity="0.34" strokeWidth="1.6" mask="url(#handleMask)" />
      <ellipse cx="181" cy="120" rx="19" ry="14" fill="none" stroke="#fbf0dd" strokeOpacity="0.28" strokeWidth="1.2" mask="url(#handleMask)" />

      <path d="M 56 74 C 57 116 63 162 70 186 Q 72 196 84 196 L 156 196 Q 168 196 170 186 C 177 162 183 116 184 74 Z" fill="url(#glassG)" />

      <path
        className="cup__stream"
        d="M 119 16 C 116 44 122 92 120 138"
        fill="none"
        stroke="url(#pourG)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <g clipPath="url(#cupInner)">
        <g className="cup__rise">
          <g className="cup__liquid" style={{ transform: `translateY(${level}px)` }}>
            <path d="M 46 76 Q 120 86 194 76 L 194 200 L 46 200 Z" fill="url(#brewG)" />
            <path d="M 46 77 Q 120 87 194 77" fill="none" stroke="var(--crema-1)" strokeWidth="5" strokeLinecap="round" />
            <path d="M 46 75.4 Q 120 85.4 194 75.4" fill="none" stroke="#fbf0dd" strokeOpacity="0.26" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="150" cy="126" rx="3.4" ry="2" fill="#fbf0dd" opacity="0.09" />
            <ellipse cx="102" cy="148" rx="2.4" ry="1.4" fill="#fbf0dd" opacity="0.07" />
          </g>
        </g>
        <rect x="46" y="76" width="148" height="120" fill="#fbf0dd" opacity="0.05" />
      </g>

      <ellipse cx="120" cy="74" rx="64" ry="9" fill="none" stroke="#fbf0dd" strokeOpacity="0.6" strokeWidth="2.6" />
      <ellipse cx="120" cy="74" rx="58" ry="6.6" fill="none" stroke="#fbf0dd" strokeOpacity="0.22" strokeWidth="1.2" />

      <path d="M 61 88 C 62 124 68 160 74 182 L 82 180 C 76 158 70 122 69 88 Z" fill="url(#shineG)" opacity="0.85" />
      <path d="M 170 92 C 169 128 163 162 157 182 L 151 180 C 157 160 163 126 164 92 Z" fill="#fbf0dd" opacity="0.09" />

      <path d="M 84 196 Q 84 203 120 203 Q 156 203 156 196 Z" fill="url(#glassG)" />
      <path d="M 84 196 Q 84 203 120 203 Q 156 203 156 196" fill="none" stroke="#fbf0dd" strokeOpacity="0.34" strokeWidth="2.4" />
      <ellipse cx="120" cy="203" rx="36" ry="4.6" fill="#fbf0dd" opacity="0.05" />
      <ellipse cx="120" cy="203" rx="36" ry="4.6" fill="none" stroke="#fbf0dd" strokeOpacity="0.4" strokeWidth="1.2" />
    </svg>
  );
}
