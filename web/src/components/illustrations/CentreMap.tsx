/*
 * Drawn map of the centre (design-handoff/assets/illustrations/centre-map.svg).
 * Used on the homepage visit card, and on Contact as the fallback when the
 * Google Maps embed can't load. Decorative: the address is always shown as text.
 */
const font = "var(--font-bricolage), sans-serif";

export function CentreMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 300"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      aria-hidden="true"
      className={className}
    >
      <rect width="520" height="300" fill="#F1EEE7" />
      <path d="M-10 252C80 222 150 292 262 262S432 212 530 238V310H-10Z" fill="#BFD9F2" />
      <rect x="336" y="26" width="140" height="84" rx="16" fill="#CFE8D6" />
      <g fill="#E5E0D6">
        <rect x="28" y="92" width="58" height="42" rx="6" />
        <rect x="96" y="96" width="34" height="38" rx="6" />
        <rect x="216" y="22" width="62" height="34" rx="6" />
        <rect x="40" y="190" width="70" height="34" rx="6" />
        <rect x="224" y="194" width="46" height="36" rx="6" />
        <rect x="332" y="176" width="80" height="34" rx="6" />
        <rect x="430" y="168" width="56" height="40" rx="6" />
        <rect x="26" y="18" width="88" height="34" rx="6" />
      </g>
      <g fill="none" strokeLinecap="round">
        <g stroke="#DCD5C8">
          <path d="M-10 162C120 146 262 172 530 136" strokeWidth="24" />
          <path d="M158 -10L194 310" strokeWidth="15" />
          <path d="M306 -10C296 80 316 160 296 310" strokeWidth="13" />
          <path d="M-10 72L530 94" strokeWidth="11" />
        </g>
        <g stroke="#FFFFFF">
          <path d="M158 -10L194 310" strokeWidth="10" />
          <path d="M306 -10C296 80 316 160 296 310" strokeWidth="8" />
          <path d="M-10 72L530 94" strokeWidth="7" />
        </g>
        <path id="centre-map-road" d="M-10 162C120 146 262 172 530 136" stroke="#FFE7A3" strokeWidth="18" />
      </g>
      <text fontFamily={font} fontSize="12.5" fontWeight="600" fill="#8C7E5E" letterSpacing=".3">
        <textPath href="#centre-map-road" startOffset="8%" dy="4">
          River Heights Road
        </textPath>
      </text>
      <text x="350" y="60" fontFamily={font} fontSize="12" fill="#5E8A6C">
        Park
      </text>
      <text x="30" y="276" fontFamily={font} fontSize="13" fontWeight="600" fill="#7E776B">
        Raj Nagar Extension
      </text>
      <ellipse cx="246" cy="152" rx="15" ry="5" fill="#2A1744" opacity=".18" />
      <circle cx="246" cy="150" r="30" fill="#FF8F66" opacity=".22" />
      <path
        d="M246 150C240 136 226 128 226 112A20 20 0 1 1 266 112C266 128 252 136 246 150Z"
        fill="#D2552E"
        stroke="#2A1744"
        strokeWidth="2.5"
      />
      <circle cx="246" cy="112" r="7.5" fill="#FFFFFF" />
      <g transform="translate(272 74)">
        <rect width="204" height="50" rx="12" fill="#FFFFFF" stroke="#2A1744" strokeWidth="2" />
        <text x="14" y="21" fontFamily={font} fontSize="14.5" fontWeight="700" fill="#2A1744">
          Brain Yoga Classes
        </text>
        <text x="14" y="38" fontFamily={font} fontSize="12" fill="#6E6382">
          River Heights Society, Tower 3
        </text>
      </g>
      <g transform="translate(482 196)">
        <rect width="26" height="52" rx="8" fill="#FFFFFF" stroke="#DCD5C8" strokeWidth="1.5" />
        <path d="M8 14h10M13 9v10M8 39h10" stroke="#6E6382" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 26h18" stroke="#ECE7DE" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
