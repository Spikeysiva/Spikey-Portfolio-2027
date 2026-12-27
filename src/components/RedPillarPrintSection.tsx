import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface PrintStripItem {
  id: string;
  label: string;
  kickerTop: string;
  railSide: "left" | "right";
  caption: string;
  image?: string;
  ctaLabel?: string;
  accentBg?: string;
}

interface RedPillarPrintSectionProps {
  /** Small Signal Red kicker above the header title */
  kicker?: string;
  /** First muted gunmetal word of the header */
  headingMuted?: string;
  /** Second crisp white word of the header */
  headingBright?: string;
  /** Supporting descriptor beside the red vertical pillar block */
  description?: string;
  /** Alternating showcase rows */
  items?: PrintStripItem[];
  /** Optional click handler for inspecting an item */
  onInspect?: (item: PrintStripItem) => void;
}

const DEFAULT_ITEMS: PrintStripItem[] = [
  {
    id: "posters",
    label: "Posters",
    kickerTop: "01 · PRINT",
    railSide: "right",
    caption: "Launch & typographic poster series for print and digital",
    accentBg: "bg-[#050505]",
  },
  {
    id: "billboard",
    label: "Billboard",
    kickerTop: "02 · OOH",
    railSide: "left",
    caption: "Large-format outdoor campaign & launch visuals",
    accentBg: "bg-[#0B0B0A]",
  },
  {
    id: "standee",
    label: "Standee",
    kickerTop: "03 · POS",
    railSide: "right",
    caption: "Retail display standees & exhibition signage",
    accentBg: "bg-[#050505]",
  },
  {
    id: "window",
    label: "Window",
    kickerTop: "04 · VINYL",
    railSide: "left",
    caption: "Storefront vinyl graphics & campaign window wraps",
    accentBg: "bg-[#0B0B0A]",
  },
  {
    id: "invitation",
    label: "Invitation",
    kickerTop: "05 · FOIL",
    railSide: "right",
    caption: "Gold-foil invitations & tactile event stationery",
    accentBg: "bg-[#050505]",
  },
  {
    id: "flyers",
    label: "Flyers",
    kickerTop: "06 · GSM",
    railSide: "left",
    caption: "Multi-fold brochures, pamphlets & campaign flyers",
    accentBg: "bg-[#0B0B0A]",
  },
];

/**
 * Minimal Swiss vertical spine:
 * Stark black background → tight bold Signal Red horizontal kicker →
 * rotated gunmetal gray display word (white on hover) → flush solid red vertical pillar bar.
 */
export const RedPillarSpine: React.FC<{
  kickerTop: string;
  label: string;
  isLeft: boolean;
}> = ({ kickerTop, label, isLeft }) => (
  <motion.div
    initial={{ opacity: 0.35, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative z-20 shrink-0 w-[56px] sm:w-[78px] bg-[#050505] flex flex-col items-center pt-10 sm:pt-14 select-none ${
      isLeft ? "border-r border-white/[0.08]" : "border-l border-white/[0.08]"
    }`}
  >
    {/* Tiny tight bold red horizontal kicker */}
    <span className="font-display text-[9px] sm:text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#FF0808] leading-none whitespace-nowrap">
      {kickerTop}
    </span>

    {/* Sideways rotated gunmetal gray vertical display word */}
    <div className="mt-2 sm:mt-3 mb-2 sm:mb-3 flex items-center justify-center w-full overflow-hidden">
      <span
        className="font-display text-[28px] sm:text-[42px] font-extrabold uppercase tracking-[-0.04em] leading-none text-[#50504E] group-hover:text-white transition-colors duration-300 whitespace-nowrap"
        style={{ writingMode: "vertical-rl" }}
      >
        {label}
      </span>
    </div>

    {/* Solid flush Signal Red vertical pillar bar extending straight to bottom edge */}
    <motion.div
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top center" }}
      className="w-[34px] sm:w-[46px] flex-1 min-h-[72px] bg-[#FF0808]"
      aria-hidden="true"
    />
  </motion.div>
);

export const RedPillarPrintSection: React.FC<RedPillarPrintSectionProps> = ({
  kicker = "Spikey Print Lab",
  headingMuted = "Printing",
  headingBright = "work",
  description = "Posters, billboards, standees, window wraps, invitations and flyers — crafted press-ready for physical brands.",
  items = DEFAULT_ITEMS,
  onInspect,
}) => {
  return (
    <>
      {/* Minimal Black, Gunmetal & Signal Red Header Band */}
      <section
        id="print"
        className="relative w-full py-28 sm:py-36 overflow-hidden bg-[#050505] border-y border-white/10"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#FF0808] mb-3">
              {kicker}
            </p>
            <h2 className="font-display font-extrabold uppercase text-[clamp(3.6rem,11vw,9.2rem)] leading-[0.82] tracking-[-0.04em] text-[#50504E]">
              {headingMuted}
              <br />
              <span className="text-white">{headingBright}</span>
            </h2>
          </motion.div>

          {/* Right Red Vertical Pillar Accent + Descriptor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="flex flex-col items-start md:items-end gap-5 max-w-xs md:text-right"
          >
            <div className="w-10 sm:w-12 h-24 sm:h-28 bg-[#FF0808]" aria-hidden="true" />
            <p className="text-[13.5px] leading-[1.6] text-white/70">{description}</p>
          </motion.div>
        </div>
      </section>

      {/* Alternating Black / Gunmetal / Red Pillar Strips */}
      <section className="w-full bg-[#050505] divide-y divide-white/[0.08]">
        {items.map((strip) => {
          const isLeft = strip.railSide === "left";
          return (
            <div
              key={strip.id}
              className={`relative w-full flex items-stretch min-h-[380px] sm:min-h-[460px] ${
                strip.accentBg ?? "bg-[#050505]"
              }`}
            >
              {isLeft && (
                <RedPillarSpine kickerTop={strip.kickerTop} label={strip.label} isLeft />
              )}

              <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-12 py-12 sm:py-16">
                <motion.button
                  type="button"
                  onClick={() => onInspect?.(strip)}
                  initial={{ opacity: 0, scale: 0.95, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative w-full max-w-[780px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/12 hover:border-[#FF0808] bg-[#141412] shadow-[0_22px_52px_rgba(0,0,0,0.55)] cursor-pointer transition-colors"
                >
                  {strip.image ? (
                    <img
                      src={strip.image}
                      alt={strip.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#0E0E0D] text-[#50504E] group-hover:text-white transition-colors">
                      <span className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em]">
                        {strip.label}
                      </span>
                      <span className="mt-2 font-mono-ui text-[10px] uppercase tracking-[0.18em] text-[#FF0808]">
                        Replace with project image
                      </span>
                    </div>
                  )}

                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#FF0808] text-white px-4 py-2 text-[12px] font-bold uppercase tracking-[0.06em] shadow-[0_8px_20px_rgba(0,0,0,0.45)] group-hover:bg-white group-hover:text-[#050505] transition-colors">
                    <span>{strip.ctaLabel ?? `Inspect ${strip.label}`}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
                <p className="mt-4 font-mono-ui text-[10.5px] uppercase tracking-[0.14em] text-[#8E8E8A] text-center">
                  {strip.caption}
                </p>
              </div>

              {!isLeft && (
                <RedPillarSpine
                  kickerTop={strip.kickerTop}
                  label={strip.label}
                  isLeft={false}
                />
              )}
            </div>
          );
        })}
      </section>
    </>
  );
};
