/*
 * "The six ideas behind every class" flower on /about (design-handoff/assets/illustrations/
 * ideas-flower.svg), converted to React so its text uses the site fonts.
 */
const hand = "var(--font-kalam), cursive";
const display = "var(--font-bricolage), sans-serif";

export function IdeasFlower({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Six ideas we teach by: conceptual clarity, fearless mathematics, curiosity-driven teaching, balanced development, brain discipline and experiential learning"
      focusable="false"
      className={className}
    >
      <ellipse cx="240.0" cy="112.0" rx="98" ry="68" fill="#FF8F66" stroke="#2A1744" strokeWidth="3" transform="rotate(-90 240.0 112.0)" />
      <ellipse cx="350.9" cy="176.0" rx="98" ry="68" fill="#B7A2F0" stroke="#2A1744" strokeWidth="3" transform="rotate(-30 350.9 176.0)" />
      <ellipse cx="350.9" cy="304.0" rx="98" ry="68" fill="#79CDB0" stroke="#2A1744" strokeWidth="3" transform="rotate(30 350.9 304.0)" />
      <ellipse cx="240.0" cy="368.0" rx="98" ry="68" fill="#FFD25E" stroke="#2A1744" strokeWidth="3" transform="rotate(90 240.0 368.0)" />
      <ellipse cx="129.1" cy="304.0" rx="98" ry="68" fill="#9CC3F2" stroke="#2A1744" strokeWidth="3" transform="rotate(150 129.1 304.0)" />
      <ellipse cx="129.1" cy="176.0" rx="98" ry="68" fill="#FFBFA6" stroke="#2A1744" strokeWidth="3" transform="rotate(210 129.1 176.0)" />
      <circle cx="240" cy="240" r="72" fill="#fff" stroke="#2A1744" strokeWidth="3.5" />
      <text x="240" y="236" fontFamily={hand} fontSize="28" fontWeight="700" fill="#2A1744" textAnchor="middle">Brain Yoga</text>
      <text x="240" y="262" fontFamily={hand} fontSize="20" fill="#D2552E" textAnchor="middle">way of teaching</text>
      <text x="240.0" y="91.0" fontFamily={display} fontSize="17" fontWeight="800" fill="#2A1744" textAnchor="middle">Conceptual</text>
      <text x="240.0" y="111.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">clarity</text>
      <text x="366.4" y="164.0" fontFamily={display} fontSize="17" fontWeight="800" fill="#2A1744" textAnchor="middle">Fearless</text>
      <text x="366.4" y="184.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">mathematics</text>
      <text x="366.4" y="310.0" fontFamily={display} fontSize="15" fontWeight="800" fill="#2A1744" textAnchor="middle">Curiosity-driven</text>
      <text x="366.4" y="330.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">teaching</text>
      <text x="240.0" y="383.0" fontFamily={display} fontSize="17" fontWeight="800" fill="#2A1744" textAnchor="middle">Balanced</text>
      <text x="240.0" y="403.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">development</text>
      <text x="113.6" y="310.0" fontFamily={display} fontSize="17" fontWeight="800" fill="#2A1744" textAnchor="middle">Brain</text>
      <text x="113.6" y="330.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">discipline</text>
      <text x="113.6" y="164.0" fontFamily={display} fontSize="17" fontWeight="800" fill="#2A1744" textAnchor="middle">Experiential</text>
      <text x="113.6" y="184.0" fontFamily={display} fontSize="17" fontWeight="500" fill="#2A1744" textAnchor="middle">learning</text>
    </svg>
  );
}
