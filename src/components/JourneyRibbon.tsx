import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

interface JourneyRibbonProps {
  /** Words repeated along the flowing upright ribbon */
  segments?: string[];
  /** Accent color for the star separators and scroll marker bead */
  accentColor?: string;
  /** Container ref to track scroll progress against; falls back to the ribbon wrapper */
  targetHeightClass?: string;
  children?: React.ReactNode;
}

// Starts dead-center beneath the flat bottom stem of Y in JOURNEY (right edge of 1040px col inside 1200px SVG = 1120; Y stem center ≈ 1064, y=0)
const RIBBON_PATH =
  "M 1064,0 L 1064,34 C 1064,125 935,155 810,205 C 675,260 725,385 845,350 C 945,320 900,220 775,265 C 590,330 420,435 270,555 C 145,655 205,795 335,755 C 435,725 395,615 290,660 C 165,715 185,885 340,965 C 520,1055 725,1105 885,1205 C 975,1260 1015,1325 1040,1375";

// Exact geometric reverse so SVG textPath renders upright left-to-right instead of upside-down along the curve
const RIBBON_TEXT_PATH =
  "M 1040,1375 C 1015,1325 975,1260 885,1205 C 725,1105 520,1055 340,965 C 185,885 165,715 290,660 C 395,615 435,725 335,755 C 205,795 145,655 270,555 C 420,435 590,330 775,265 C 900,220 945,320 845,350 C 725,385 675,260 810,205 C 935,155 1064,125 1064,34 L 1064,0";

const DEFAULT_SEGMENTS = [
  "SPIKEY STUDIO",
  "FREELANCING",
  "BRAND IDENTITY",
  "PACKAGING",
  "VISUAL CAMPAIGNS",
  "PRINT DIRECTION",
  "2D MOTION",
  "DESIGN THAT CLICKS",
];

/**
 * Background-free flowing upright typographic thread ribbon.
 * Place directly beneath your JOURNEY heading (with pb-0 on heading and pt-0 on section)
 * so the ribbon stem begins flush beneath the Y stem.
 */
export const JourneyRibbon: React.FC<JourneyRibbonProps> = ({
  segments = DEFAULT_SEGMENTS,
  accentColor = "#D40201",
  targetHeightClass = "lg:min-h-[1380px]",
  children,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathMeasureRef = useRef<SVGPathElement>(null);
  const [headPt, setHeadPt] = useState<{ x: number; y: number }>({ x: 1064, y: 0 });

  const repeated = [...segments, ...segments, ...segments, ...segments];

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 82%", "end 62%"],
  });

  const smoothRoadLength = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateDot = (v: number) => {
      const path = pathMeasureRef.current;
      if (!path) return;
      const total = path.getTotalLength();
      const pt = path.getPointAtLength(Math.max(0, Math.min(1, v)) * total);
      setHeadPt({ x: pt.x, y: pt.y });
    };
    updateDot(smoothRoadLength.get());
    const unsub = smoothRoadLength.on("change", updateDot);
    return () => unsub();
  }, [smoothRoadLength]);

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* Compact Mobile/Tablet Background-Free Moving Ribbon Strip */}
      <div
        aria-hidden="true"
        className="lg:hidden relative mb-8 border-y border-[#0E0E0D]/10 dark:border-white/12 py-2.5 overflow-hidden text-[#0E0E0D] dark:text-[#F5F4F0]"
      >
        <div className="flex whitespace-nowrap animate-marquee-slow font-display font-extrabold text-[13px] tracking-[0.14em] uppercase">
          <span className="inline-flex items-center gap-4 pr-4">
            {repeated.map((label, i) => (
              <React.Fragment key={`m1-${label}-${i}`}>
                <span>{label}</span>
                <span style={{ color: accentColor }}>✦</span>
              </React.Fragment>
            ))}
          </span>
          <span className="inline-flex items-center gap-4 pr-4">
            {repeated.map((label, i) => (
              <React.Fragment key={`m2-${label}-${i}`}>
                <span>{label}</span>
                <span style={{ color: accentColor }}>✦</span>
              </React.Fragment>
            ))}
          </span>
        </div>
      </div>

      <div className={`relative pt-14 lg:pt-28 pb-6 lg:pb-16 ${targetHeightClass}`}>
        {/* Desktop Flowing Background-Free Text Ribbon Anchored Flush at y=0 Beneath Y Stem */}
        <svg
          viewBox="0 0 1200 1380"
          preserveAspectRatio="xMidYMin meet"
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] max-w-none h-[1380px] z-0 overflow-hidden text-[#0E0E0D] dark:text-[#F5F4F0]"
        >
          <defs>
            <path id="journeyRibbonPath" ref={pathMeasureRef} d={RIBBON_PATH} fill="none" />
            <path id="journeyRibbonTextPath" d={RIBBON_TEXT_PATH} fill="none" />
            <mask
              id="journeyRibbonRevealMask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1200"
              height="1380"
            >
              <rect x="0" y="0" width="1200" height="1380" fill="#000000" />
              <motion.path
                d={RIBBON_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="56"
                strokeLinecap="butt"
                style={{ pathLength: smoothRoadLength }}
              />
            </mask>
          </defs>

          {/* Subtle delicate hairline curve only — no black ribbon background */}
          <motion.path
            d={RIBBON_PATH}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="4 8"
            style={{ pathLength: smoothRoadLength }}
          />

          {/* Continuously Moving Bold Upright Ink Typography Flowing Downward from Y */}
          <g mask="url(#journeyRibbonRevealMask)">
            <text
              fill="currentColor"
              fontFamily="Bricolage Grotesque, system-ui, sans-serif"
              fontWeight="800"
              fontSize="20"
              letterSpacing="2.4"
              dominantBaseline="central"
            >
              <textPath href="#journeyRibbonTextPath" startOffset="-50%">
                {repeated.map((label, i) => (
                  <React.Fragment key={`d-${label}-${i}`}>
                    {label}
                    {"   "}
                    <tspan fill={accentColor}>✦</tspan>
                    {"   "}
                  </React.Fragment>
                ))}
                <animate
                  attributeName="startOffset"
                  from="-50%"
                  to="0%"
                  dur="36s"
                  repeatCount="indefinite"
                />
              </textPath>
            </text>
          </g>

          {/* Crisp Signal Red Leading Marker Bead riding scroll tip */}
          <g transform={`translate(${headPt.x}, ${headPt.y})`}>
            <circle r="18" fill={accentColor} fillOpacity="0.18" />
            <circle r="7.5" fill={accentColor} stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </svg>

        {/* Your journey cards render on top of the flowing ribbon */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
};
