"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePortfolioData } from "@/context/PortfolioDataContext";

export const HeroHeader: React.FC = () => {
  const { data } = usePortfolioData();
  const hero = data.hero;

  return (
    <div className="w-full flex flex-col items-center text-center mt-0 mb-1 sm:mt-0 sm:mb-1 select-none">
      {/* Eyebrow Label */}
      <motion.p
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-[10px] sm:text-[11px] font-mono tracking-[0.32em] text-[#2E2B27] dark:text-[#D4AF37] uppercase font-bold mb-0.5 transition-colors duration-300"
      >
        {hero.eyebrow || "BUILDING DIGITAL EXPERIENCES"}
      </motion.p>

      {/* Main Massive Headline */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="font-serif-title font-normal tracking-[0.14em] sm:tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] leading-[1.0] text-2xl sm:text-3xl md:text-[36px] lg:text-[40px] uppercase select-none transition-colors duration-300"
      >
        <span className="block">{hero.headlineLine1 || "FULL STACK"}</span>
        <span className="block mt-0.5">{hero.headlineLine2 || "DEVELOPER"}</span>
      </motion.h1>

      {/* Sub-tagline */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-[9px] sm:text-[10px] font-mono tracking-[0.28em] text-[#2E2B27] dark:text-[#C5BEB4] uppercase font-bold mt-1 mb-0.5 transition-colors duration-300"
      >
        {hero.subTagline || "CRAFT. CODE. DEPLOY. IMPACT."}
      </motion.p>

      {/* Center Diamond & Connecting Hairline */}
      <div className="flex flex-col items-center mt-0.5">
        <div className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rotate-45 border border-[#121212] dark:border-[#D4AF37] transition-colors duration-300" />
        <div className="w-[1px] h-1.5 bg-[#121212] dark:bg-[#D4AF37] transition-colors duration-300" />
      </div>
    </div>
  );
};
