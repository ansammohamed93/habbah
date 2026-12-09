export default function Cup({ label, fill = 0.74 }) {
  const level = Math.round((1 - fill) * 138);
  return (
    <svg viewBox="70 25 220 234" role="img" aria-label={label}>
      <defs>
        <clipPath id="cupInner">
          <path d="M120 70 L140 200 Q142 208 152 208 L208 208 Q218 208 220 200 L240 70 Z" />
        </clipPath>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g className="cup__saucer">
        <ellipse cx="180" cy="236" rx="78" ry="6" fill="#0d0806" opacity="0.55" filter="url(#soft)" />
        <ellipse cx="180" cy="227" rx="90" ry="9" fill="#b79c7d" />
        <ellipse cx="180" cy="223" rx="94" ry="9" fill="#f7eee1" />
        <ellipse cx="180" cy="223" rx="72" ry="6" fill="none" stroke="#dcc7ab" strokeWidth="1.5" />
      </g>

      <g className="cup__glass">
        <path d="M 246 96 C 292 100 290 172 234 172" fill="none" stroke="#d9c3a6" strokeWidth="15" strokeLinecap="round" />
        <path d="M 246 96 C 292 100 290 172 234 172" fill="none" stroke="#f7eee1" strokeWidth="11" strokeLinecap="round" />
        <path d="M 112 62 L 134 202 Q 137 214 150 214 L 210 214 Q 223 214 226 202 L 248 62 Z" fill="#f7eee1" />
        <path d="M 120 70 L 140 200 Q 142 208 152 208 L 208 208 Q 218 208 220 200 L 240 70 Z" fill="#e2cdb0" />
      </g>

      <path
        className="cup__stream"
        d="M 179 24 C 176 52 182 102 180 150"
        fill="none"
        stroke="var(--hero-brew)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <g clipPath="url(#cupInner)">
        <g className="cup__rise">
          <g className="cup__liquid" style={{ transform: `translateY(${level}px)` }}>
            <rect x="110" y="70" width="140" height="138" fill="var(--hero-brew)" />
            <ellipse cx="180" cy="70" rx="58" ry="4.5" fill="var(--crema-1)" />
          </g>
        </g>
      </g>

      <g>
        <path d="M 112 62 L 134 202 Q 137 214 150 214 L 210 214 Q 223 214 226 202 L 248 62" fill="none" stroke="#d9c3a6" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 112 62 L 248 62" fill="none" stroke="#d9c3a6" strokeWidth="2.4" />
      </g>
    </svg>
  );
}
