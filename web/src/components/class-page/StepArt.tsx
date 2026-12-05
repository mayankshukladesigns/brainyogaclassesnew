import type { CSSProperties, ReactNode } from "react";
import type { ClassKey } from "@/content/classes";

/*
 * The drawings above each "how it works" step on the class pages, from
 * ProgramAbacus.dc.html and design-handoff/generators/classpage.py (STEPS).
 * Decorative: the step's heading and text carry the meaning, so every panel
 * is aria-hidden. The small helpers mirror the generator's wbox / kal /
 * bubble / ruled / PEOPLE / MIC.
 */

function Panel({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative grid h-[180px] place-items-center overflow-hidden rounded-md ${dark ? "bg-ink" : "bg-white"}`}
    >
      {children}
    </div>
  );
}

/** Kalam text, bold, centred. */
function Kal({
  children,
  size,
  colour = "text-ink",
  className = "",
  style,
}: {
  children: ReactNode;
  size: number;
  colour?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`text-center font-hand leading-[1.15] font-bold ${colour} ${className}`} style={{ fontSize: size, ...style }}>
      {children}
    </span>
  );
}

/** Speech bubble with a square tail, drawn in the design's 3px plum outline. */
function Bubble({
  children,
  size,
  bg = "bg-white",
  rotate = -2,
  tail = "left",
  className = "",
}: {
  children: ReactNode;
  size: number;
  bg?: string;
  rotate?: number;
  tail?: "left" | "right";
  /** Extra classes, e.g. a smaller !important size on phones. */
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block rounded-[20px] border-3 border-ink px-[18px] py-2.5 font-hand leading-[1.2] ${bg} ${className}`}
      style={{ fontSize: size, rotate: `${rotate}deg` }}
    >
      {children}
      <span
        className={`absolute -bottom-3 size-[18px] rotate-45 border-r-3 border-b-3 border-ink ${bg} ${tail === "left" ? "left-[26px]" : "right-[26px]"}`}
      />
    </span>
  );
}

/** A torn-off strip of ruled notebook paper with a red margin line. */
function Ruled({ children, w, h }: { children: ReactNode; w: number; h: number }) {
  return (
    <span
      className="relative block max-w-[calc(100%-24px)] rounded-[6px] bg-paper pt-1 pr-3.5 pl-10 shadow-[0_1px_0_#E8E1F2,0_14px_30px_-22px_rgba(42,23,68,.4)]"
      style={{
        width: w,
        height: h,
        backgroundImage: "repeating-linear-gradient(var(--paper) 0 33px, var(--rule-blue) 33px 34px)",
      }}
    >
      <span className="absolute inset-y-0 left-7 w-0.5 bg-margin-red" />
      {children}
    </span>
  );
}

const ruledLine = "block text-left leading-[34px]";

function People({ colours }: { colours: readonly string[] }) {
  return (
    <>
      {colours.map((c, i) => (
        <span key={i} className={`size-11 rounded-pill border-2 border-ink shadow-bead ${c}`} />
      ))}
    </>
  );
}

function Mic() {
  return (
    <svg width="70" height="96" viewBox="0 0 24 33" fill="none" stroke="#FFD25E" strokeWidth="1.8" strokeLinecap="round">
      <rect x="8" y="2" width="8" height="14" rx="4" fill="var(--coral)" stroke="#fff" />
      <path d="M4 12c0 5 3.6 8 8 8s8-3 8-8M12 20v6M7 31h10" stroke="#fff" />
    </svg>
  );
}

const S = {
  fill: "none",
  stroke: "var(--ink)",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const Tick = ({ colour = "text-whatsapp" }: { colour?: string }) => <span className={colour}>✓</span>;

const art: Record<ClassKey, readonly [ReactNode, ReactNode, ReactNode]> = {
  abacus: [
    <Panel key="1">
      <svg viewBox="0 0 160 110" width="170" height="117">
        <rect x="5" y="5" width="150" height="100" rx="12" fill="#FBF8FF" stroke="var(--ink)" strokeWidth="4" />
        <g stroke="var(--ink)" strokeWidth="2">
          <path d="M7 30h146M7 55h146M7 80h146" />
        </g>
        <g fill="var(--coral)" stroke="var(--ink)" strokeWidth="1.5">
          <circle cx="24" cy="30" r="9" />
          <circle cx="42" cy="30" r="9" />
          <circle cx="118" cy="30" r="9" />
          <circle cx="136" cy="30" r="9" />
        </g>
        <g fill="var(--butter)" stroke="var(--ink)" strokeWidth="1.5">
          <circle cx="24" cy="55" r="9" />
          <circle cx="100" cy="55" r="9" />
          <circle cx="118" cy="55" r="9" />
          <circle cx="136" cy="55" r="9" />
        </g>
        <g fill="var(--mint)" stroke="var(--ink)" strokeWidth="1.5">
          <circle cx="24" cy="80" r="9" />
          <circle cx="42" cy="80" r="9" />
          <circle cx="60" cy="80" r="9" />
          <circle cx="136" cy="80" r="9" />
        </g>
      </svg>
    </Panel>,
    <Panel key="2">
      <svg viewBox="0 0 200 130" width="200" height="130">
        <path
          d="M30 92c-18 0-24-22-8-30-6-20 18-32 32-20 6-18 36-20 44-4 14-12 40-4 40 14 20 0 26 26 8 34 4 18-18 26-30 16-10 14-36 14-46 2-14 8-36 2-40-12z"
          fill="#FBF8FF"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeDasharray="7 6"
        />
        <g opacity=".75">
          <path d="M48 58h104M48 80h104" stroke="var(--focus)" strokeWidth="2" strokeDasharray="5 4" />
          <g fill="none" stroke="var(--focus)" strokeWidth="2" strokeDasharray="4 3">
            <circle cx="62" cy="58" r="8" />
            <circle cx="80" cy="58" r="8" />
            <circle cx="138" cy="58" r="8" />
            <circle cx="62" cy="80" r="8" />
            <circle cx="120" cy="80" r="8" />
            <circle cx="138" cy="80" r="8" />
          </g>
        </g>
        <circle cx="22" cy="114" r="6" fill="#FBF8FF" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="10" cy="124" r="3.5" fill="#FBF8FF" stroke="var(--ink)" strokeWidth="2" />
      </svg>
    </Panel>,
    <Panel key="3" dark>
      <Kal size={46} colour="text-butter" className="leading-none">
        36 + 48
        <br />
        <span className="text-white">
          = 84 <Tick colour="text-mint" />
        </span>
      </Kal>
    </Panel>,
  ],

  vedic: [
    <Panel key="1">
      <Kal size={32}>
        98 → 100 − 2
        <br />
        97 → 100 − 3
      </Kal>
    </Panel>,
    <Panel key="2">
      <Ruled w={270} h={104}>
        <Kal size={24} className={ruledLine}>
          96 × 98 = 9408 <Tick />
          <br />
          99 × 97 = 9603 <Tick />
        </Kal>
      </Ruled>
    </Panel>,
    <Panel key="3" dark>
      <Kal size={46} colour="text-butter">
        98 × 97
        <br />
        <span className="text-white">
          = 9506 <Tick colour="text-mint" />
        </span>
      </Kal>
    </Panel>,
  ],

  hindi: [
    <Panel key="1">
      <Bubble size={34}>
        <span lang="hi">नमस्ते, दीदी!</span>
      </Bubble>
    </Panel>,
    <Panel key="2">
      <Kal size={46}>
        <span lang="hi">क ख ग घ</span>
        <br />
        <span lang="hi" className="text-[30px] text-red-ink">
          क से कमल
        </span>
      </Kal>
    </Panel>,
    <Panel key="3" dark>
      <Kal size={38} colour="text-butter">
        <span lang="hi">मेरा भारत महान</span> <Tick colour="text-mint" />
      </Kal>
    </Panel>,
  ],

  handwriting: [
    <Panel key="1">
      <span className="flex items-center gap-1.5">
        <Kal size={36}>
          <span className="text-[44px]">a</span>
          <span className="align-[8px] text-[26px]">p</span>
          <span className="text-[38px] tracking-[10px]">pl</span>
          <span className="text-[22px]">e</span>
        </Kal>
        <svg width="70" height="70" viewBox="0 0 70 70" {...S}>
          <circle cx="28" cy="28" r="20" fill="var(--lavender-tint)" />
          <path d="M43 43l20 20" strokeWidth="6" />
        </svg>
      </span>
    </Panel>,
    <Panel key="2">
      <Ruled w={260} h={104}>
        <Kal size={34} className={`${ruledLine} tracking-[4px]`}>
          a&nbsp;&nbsp;d&nbsp;&nbsp;g&nbsp;&nbsp;b
        </Kal>
        <span className="absolute top-11 right-3.5 rotate-[-4deg] font-hand text-[17px] text-red-ink">sits on the line!</span>
      </Ruled>
    </Panel>,
    <Panel key="3" dark>
      <Ruled w={270} h={120}>
        <Kal size={22} className={`${ruledLine} font-normal`}>
          My school notebook
          <br />
          is neat and clear.
        </Kal>
        <span className="absolute right-2.5 bottom-1.5 rotate-[-6deg] font-hand text-[22px] text-red-ink">Very neat!</span>
      </Ruled>
    </Panel>,
  ],

  speaking: [
    <Panel key="1">
      <Bubble size={32}>I like cricket!</Bubble>
    </Panel>,
    <Panel key="2">
      <span className="flex items-center gap-2.5 max-sm:gap-2">
        <People colours={["bg-coral", "bg-lavender"]} />
        <span className="w-[26px] max-sm:w-3" />
        <People colours={["bg-mint", "bg-butter", "bg-sky"]} />
      </span>
    </Panel>,
    <Panel key="3" dark>
      <span className="flex items-center gap-3.5">
        <Mic />
        <Kal size={32} colour="text-butter">
          Good morning,
          <br />
          everyone!
        </Kal>
      </span>
    </Panel>,
  ],

  tuition: [
    <Panel key="1">
      <span className="block rounded-[10px] border-[6px] border-[#A9774A] bg-[#2F5D4E] px-[22px] py-3">
        <Kal size={30} colour="text-white">
          Fractions
          <br />½ + ¼ = ¾
        </Kal>
      </span>
    </Panel>,
    <Panel key="2">
      <span className="grid justify-items-start gap-3.5">
        <Bubble size={22} bg="bg-coral-tint">
          Ma’am, I have a doubt!
        </Bubble>
        <span className="justify-self-end">
          <Bubble size={22} rotate={2} tail="right">
            Let’s solve it together.
          </Bubble>
        </span>
      </span>
    </Panel>,
    <Panel key="3" dark>
      <Ruled w={230} h={104}>
        <Kal size={24} className={ruledLine}>
          Weekly test
          <br />1 ✓&nbsp; 2 ✓&nbsp; 3 ✓
        </Kal>
      </Ruled>
    </Panel>,
  ],

  english: [
    <Panel key="1">
      <Bubble size={30} className="max-sm:text-[26px]!">
        Good morning, ma’am!
      </Bubble>
    </Panel>,
    <Panel key="2">
      <span className="grid justify-items-start gap-3.5">
        <Bubble size={24} bg="bg-mint-tint">
          May I come in?
        </Bubble>
        <span className="justify-self-end">
          <Bubble size={24} rotate={2} tail="right">
            Yes, please come in.
          </Bubble>
        </span>
      </span>
    </Panel>,
    <Panel key="3" dark>
      <Kal size={40} colour="text-butter">
        “I’ll answer, ma’am!”
      </Kal>
    </Panel>,
  ],

  art: [
    <Panel key="1">
      <svg width="200" height="130" viewBox="0 0 200 130" {...S}>
        <circle cx="160" cy="34" r="18" strokeDasharray="6 5" />
        <path d="M40 70l40-36 40 36" strokeDasharray="6 5" />
        <rect x="48" y="70" width="64" height="48" strokeDasharray="6 5" />
        <rect x="72" y="90" width="16" height="28" />
      </svg>
    </Panel>,
    <Panel key="2">
      <svg width="230" height="120" viewBox="0 0 230 120" fill="none" stroke="var(--ink)" strokeWidth="2.5">
        <rect x="10" y="20" width="40" height="80" rx="8" fill="var(--coral-tint)" />
        <rect x="60" y="20" width="40" height="80" rx="8" fill="var(--peach)" />
        <rect x="110" y="20" width="40" height="80" rx="8" fill="var(--coral)" />
        <rect x="160" y="20" width="40" height="80" rx="8" fill="var(--red-ink)" />
        <path d="M210 30l12 60" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </Panel>,
    <Panel key="3" dark>
      <svg width="200" height="140" viewBox="0 0 200 140" fill="none">
        <rect x="10" y="10" width="180" height="120" rx="6" fill="#fff" stroke="var(--butter)" strokeWidth="8" />
        <circle cx="140" cy="54" r="18" fill="var(--butter)" />
        <path d="M14 112c30-34 52-40 80-14 22-24 44-30 92-4v32H14z" fill="var(--mint)" />
        <path d="M14 120c40-16 80-16 172 0v6H14z" fill="var(--sky)" />
      </svg>
    </Panel>,
  ],

  personality: [
    <Panel key="1">
      <Bubble size={32}>Namaste, uncle!</Bubble>
    </Panel>,
    <Panel key="2">
      <span className="grid grid-cols-[repeat(3,44px)] gap-3">
        <People colours={["bg-coral", "bg-lavender", "bg-mint", "bg-butter", "bg-sky", "bg-peach"]} />
      </span>
    </Panel>,
    <Panel key="3" dark>
      <Kal size={34} colour="text-butter" className="max-sm:text-[28px]!">
        Listen → Think → Speak
      </Kal>
    </Panel>,
  ],

  calligraphy: [
    <Panel key="1">
      <svg width="120" height="140" viewBox="0 0 120 140" {...S}>
        <g transform="rotate(35 60 70)">
          <path d="M48 10h24v70l-12 30-12-30z" fill="var(--butter)" />
          <path d="M60 80v26" />
          <circle cx="60" cy="78" r="4" fill="var(--ink)" />
        </g>
        <path d="M10 128h100" stroke="var(--lavender)" />
      </svg>
    </Panel>,
    <Panel key="2">
      <svg width="240" height="120" viewBox="0 0 240 120" {...S}>
        <path d="M14 40l14-24M38 40l14-24M62 40l14-24M86 40l14-24M110 40l14-24" />
        <path d="M14 64c6 14 14 14 20 0s14-14 20 0 14 14 20 0 14-14 20 0 14 14 20 0" />
        <path d="M14 98c10-18 30-18 30 0s20 18 30 0 20-18 30 0 20 18 30 0" />
      </svg>
    </Panel>,
    <Panel key="3" dark>
      <span className="grid justify-items-center gap-1">
        <svg width="200" height="46" viewBox="0 0 200 46" fill="none" stroke="var(--lavender)" strokeWidth="4" strokeLinecap="round">
          <path d="M6 36c26-34 54-34 54-8s-20 18-12 2c10-20 46-28 70-8 18 16 40 8 74-12" />
        </svg>
        <Kal size={40} colour="text-butter">
          Aa Bb Cc
        </Kal>
      </span>
    </Panel>,
  ],
};

export function StepArt({ k, step }: { k: ClassKey; step: 0 | 1 | 2 }) {
  return art[k][step];
}
