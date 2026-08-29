"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePortfolioData } from "@/context/PortfolioDataContext";

const DEFAULT_ICONS: Record<string, React.ReactNode> = {
  0: (
    <svg viewBox="0 0 36 32" className="w-6 h-5.5 text-[#121212]" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="2" y="2" width="32" height="22" rx="1.5" />
      <path d="M12 9l-4 4 4 4" />
      <path d="M24 9l4 4-4 4" />
      <path d="M19 8l-3 10" />
      <path d="M18 24v4" />
      <path d="M12 28h12" />
    </svg>
  ),
  1: (
    <svg viewBox="0 0 36 32" className="w-6 h-5.5 text-[#121212]" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M5 8h6a3 3 0 0 1 6 0h6v6a3 3 0 0 0 0 6v6h-6a3 3 0 0 1-6 0H5v-6a3 3 0 0 0 0-6V8z" />
      <circle cx="18" cy="17" r="1.5" fill="currentColor" />
    </svg>
  ),
  2: (
    <svg viewBox="0 0 36 32" className="w-6 h-5.5 text-[#121212]" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="5" y="4" width="26" height="24" rx="1" />
      <line x1="9" y1="10" x2="21" y2="10" />
      <line x1="9" y1="16" x2="21" y2="16" />
      <line x1="9" y1="22" x2="21" y2="22" />
      <circle cx="26" cy="10" r="1.2" fill="currentColor" />
      <circle cx="26" cy="16" r="1.2" fill="currentColor" />
      <circle cx="26" cy="22" r="1.2" fill="currentColor" />
    </svg>
  ),
  3: (
    <svg viewBox="0 0 36 32" className="w-6 h-5.5 text-[#121212]" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M26 4c-6 0-13 7-15 13l-4 2 2 2 3-1c0 2 1 3 3 3l-1 3 2 2 2-4c6-2 13-9 13-15 0-1-1-2-2-2z" />
      <circle cx="21" cy="9" r="2" />
      <path d="M7 23l-3 4 4-3" />
    </svg>
  ),
};

export const PillarsSection: React.FC = () => {
  const { data } = usePortfolioData();
  const pillars = data.services.filter((s) => s.published !== false);

  return (
    <div className="w-full my-1.5 sm:my-2 select-none">
      {/* Top Technical Hairline */}
      <div className="relative w-full flex items-center justify-center mb-3 sm:mb-4">
        <div className="w-full h-[1px] bg-[#121212]/25 dark:bg-[#FAF8F5]/20 transition-colors duration-300" />
        <div className="absolute flex items-center justify-center bg-[#F5F0EE] dark:bg-[#141416] px-2 text-[9px] font-mono tracking-[0.25em] text-[#8A8178] dark:text-[#D4AF37] uppercase font-semibold transition-colors duration-300">
          MEMO · ARCHITECTURE
        </div>
      </div>

      {/* 4 Sticky Notes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 px-1 pt-1.5 pb-2">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.id || idx}
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 18,
              mass: 0.8,
              delay: idx * 0.08,
            }}
            className={`group relative flex flex-col justify-between p-2.5 sm:p-3 border border-[#121212]/30 dark:border-[#383530] bg-[#FAF7F0] dark:bg-[#18181A] shadow-[2px_3px_0px_#12121220] dark:shadow-[2px_3px_0px_rgba(0,0,0,0.6)] hover:shadow-[3px_5px_0px_#12121235] dark:hover:shadow-[3px_5px_0px_rgba(212,175,55,0.25)] hover:scale-[1.03] hover:rotate-0 transition-all duration-300 cursor-pointer ${pillar.cardTilt || "rotate-0"}`}
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(18,18,18,0.025) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(18,18,18,0.025) 1px, transparent 1px)
              `,
              backgroundSize: "14px 14px",
            }}
          >
            {/* Top Drafting / Washi Tape Strip */}
            <div
              className={`absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-[#EAE2D0]/90 dark:bg-[#2E2A22]/90 backdrop-blur-xs border-y border-dashed border-[#121212]/25 dark:border-[#D4AF37]/35 shadow-xs z-10 select-none ${pillar.tapeAngle || "rotate-1"}`}
            />

            {/* Note Header (Number + Memo Code) */}
            <div className="flex items-center justify-between border-b border-[#121212]/15 dark:border-[#383530] pb-1 mb-1.5 text-[8.5px] font-mono text-[#8A8178] dark:text-[#9A9188]">
              <span className="font-bold text-[#121212] dark:text-[#D4AF37] tracking-wider">
                MEMO_{pillar.num}
              </span>
              <span className="tracking-widest uppercase">
                [{pillar.code}]
              </span>
            </div>

            {/* Icon + Title */}
            <div className="flex flex-col items-center text-center my-0.5">
              <div className="w-8 h-7 flex items-center justify-center mb-1 text-[#121212] dark:text-[#D4AF37] transition-transform duration-200 group-hover:scale-110">
                {DEFAULT_ICONS[idx % 4]}
              </div>
              <h3 className="text-[10.5px] sm:text-[11px] font-mono font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5] uppercase mb-0.5">
                {pillar.title}
              </h3>
              <p className="text-[9.5px] sm:text-[10px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-tight text-center">
                {pillar.description}
              </p>
            </div>

            {/* Bottom Note Footer Pin / Corner Fold */}
            <div className="flex items-center justify-between pt-1 mt-1.5 border-t border-dotted border-[#121212]/15 dark:border-[#383530] text-[7.5px] font-mono text-[#A8A196] dark:text-[#7A756D]">
              <span>SYS_CORE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#121212]/30 dark:bg-[#D4AF37]/40" />
            </div>

            {/* Bottom-right Dog-ear fold */}
            <div
              className="absolute bottom-0 right-0 w-0 h-0 border-t-[8px] border-t-[#DCD5C8] dark:border-t-[#28282B] border-l-[8px] border-l-transparent border-r-[8px] border-r-[#F5F0EE] dark:border-r-[#141416] border-b-[8px] border-b-[#F5F0EE] dark:border-b-[#141416] pointer-events-none"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
