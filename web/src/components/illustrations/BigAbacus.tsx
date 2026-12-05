/*
 * The large bead abacus on the homepage Abacus card (Main.dc.html).
 * Bead x-positions per rod, copied from the design.
 */
const rods = [
  { y: 45, fill: "var(--coral)", xs: [38, 64, 90, 196, 222, 248, 274] },
  { y: 80, fill: "var(--butter)", xs: [38, 64, 90, 116, 142, 248, 274] },
  { y: 115, fill: "var(--mint)", xs: [38, 64, 170, 196, 222, 248, 274] },
  { y: 150, fill: "var(--lavender)", xs: [38, 64, 90, 116, 222, 248, 274] },
  { y: 185, fill: "var(--sky)", xs: [38, 144, 170, 196, 222, 248, 274] },
] as const;

export function BigAbacus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="A colourful bead abacus" className={className}>
      <rect x="10" y="10" width="300" height="200" rx="18" fill="#FBF8FF" stroke="var(--ink)" strokeWidth="6" />
      <path d="M13 45h294M13 80h294M13 115h294M13 150h294M13 185h294" stroke="var(--ink)" strokeWidth="3" />
      {rods.map((rod) => (
        <g key={rod.y} fill={rod.fill} stroke="var(--ink)" strokeWidth="2">
          {rod.xs.map((x) => (
            <circle key={x} cx={x} cy={rod.y} r="13" />
          ))}
        </g>
      ))}
    </svg>
  );
}
