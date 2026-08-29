"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";

export const RightColumn: React.FC = () => {
  const { data } = usePortfolioData();
  const { profile, skills } = data;

  // Take top 6 active skills for the hero badge matrix
  const topSkills = skills.filter((s) => s.enabled).slice(0, 6);

  const getTechIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("next")) return "▲";
    if (lower.includes("type")) return "TS";
    if (lower.includes("react")) return "⚛";
    if (lower.includes("node")) return "⬡";
    if (lower.includes("mongo") || lower.includes("sql")) return "◉";
    if (lower.includes("tailwind")) return "✦";
    return "⚡";
  };

  return (
    <div className="w-full max-w-full sm:max-w-[440px] lg:max-w-none flex flex-col justify-between h-full space-y-3 sm:space-y-4 pl-0 lg:pl-1 items-center lg:items-end select-none">
      {/* ── 1. Tech Stack Badges ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-full sm:max-w-[320px] lg:max-w-[260px]"
      >
        {/* Section label */}
        <p className="text-[9.5px] sm:text-[10.5px] font-mono tracking-[0.22em] text-[#8A8178] dark:text-[#D4AF37] uppercase mb-1.5 text-center lg:text-right font-semibold transition-colors duration-300">
          TECH · STACK
        </p>

        {/* Badge grid — 2 columns */}
        <div className="grid grid-cols-2 gap-1.5">
          {topSkills.map((tech, idx) => (
            <motion.div
              key={tech.id || idx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25 + idx * 0.06 }}
              className="group flex items-center gap-1.5 px-2 py-1 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5]/80 dark:bg-[#1C1C1F]/80 hover:bg-[#FAF8F5] dark:hover:bg-[#252528] hover:border-[#121212]/60 dark:hover:border-[#D4AF37] hover:shadow-[2px_2px_0px_#12121225] dark:hover:shadow-[2px_2px_0px_rgba(212,175,55,0.2)] transition-all duration-200 cursor-default"
            >
              {/* Icon glyph */}
              <span className="text-[12px] font-mono font-bold text-[#121212] dark:text-[#D4AF37] shrink-0 leading-none">
                {getTechIcon(tech.name)}
              </span>
              {/* Name */}
              <span className="text-[10px] sm:text-[10.5px] font-mono font-bold tracking-[0.06em] text-[#121212] dark:text-[#FAF8F5] leading-tight truncate">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── 2. Full Stack Architecture Flow ───────────────── */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-full max-w-full sm:max-w-[320px] lg:max-w-[260px] flex flex-col items-center my-0.5"
      >
        {/* Step 1: FRONTEND */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] mb-1">
            FRONTEND
          </span>
          <div className="w-[56px] h-[30px] border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#1C1C1F] flex flex-col items-center justify-between p-1 shadow-xs hover:scale-105 transition-transform">
            <div className="flex space-x-1.5 w-full justify-start">
              <div className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-[#FAF8F5]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-[#FAF8F5]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-[#FAF8F5]" />
            </div>
            <span className="text-[11px] font-mono font-bold leading-none text-[#121212] dark:text-[#FAF8F5]">
              &lt;/&gt;
            </span>
          </div>
        </div>

        {/* Down Arrow 1 */}
        <div className="flex flex-col items-center py-0.5">
          <div className="w-[1.2px] h-2.5 bg-[#121212] dark:bg-[#D4AF37]" />
          <svg className="w-2.5 h-2.5 text-[#121212] dark:text-[#D4AF37] -mt-0.5" viewBox="0 0 10 10" fill="currentColor">
            <polygon points="5,9 0,2 10,2" />
          </svg>
        </div>

        {/* Step 2: BACKEND */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] mb-1">
            BACKEND
          </span>
          <div className="w-[56px] h-[30px] border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#1C1C1F] flex flex-col justify-around p-1 shadow-xs hover:scale-105 transition-transform">
            <div className="w-full flex items-center justify-between px-0.5">
              <span className="text-[8px] font-mono leading-none text-[#121212] dark:text-[#FAF8F5]">•••</span>
              <div className="w-4.5 h-[1.2px] bg-[#121212] dark:bg-[#FAF8F5]" />
            </div>
            <div className="w-full flex items-center justify-between px-0.5">
              <span className="text-[8px] font-mono leading-none text-[#121212] dark:text-[#FAF8F5]">•••</span>
              <div className="w-4.5 h-[1.2px] bg-[#121212] dark:bg-[#FAF8F5]" />
            </div>
          </div>
        </div>

        {/* Down Arrow 2 */}
        <div className="flex flex-col items-center py-0.5">
          <div className="w-[1.2px] h-2.5 bg-[#121212] dark:bg-[#D4AF37]" />
          <svg className="w-2.5 h-2.5 text-[#121212] dark:text-[#D4AF37] -mt-0.5" viewBox="0 0 10 10" fill="currentColor">
            <polygon points="5,9 0,2 10,2" />
          </svg>
        </div>

        {/* Step 3: DATABASE */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] mb-1">
            DATABASE
          </span>
          <div className="w-[42px] h-[30px] flex flex-col items-center justify-center hover:scale-105 transition-transform">
            <svg viewBox="0 0 38 32" className="w-full h-full text-[#121212] dark:text-[#FAF8F5]" fill="none" stroke="currentColor" strokeWidth="1.35">
              <ellipse cx="19" cy="6" rx="16" ry="4" />
              <path d="M3 6v9c0 2.2 7.2 4 16 4s16-1.8 16-4V6" />
              <path d="M3 15v9c0 2.2 7.2 4 16 4s16-1.8 16-4V15" />
            </svg>
          </div>
        </div>

        {/* Down Arrow 3 */}
        <div className="flex flex-col items-center py-0.5">
          <div className="w-[1.2px] h-2.5 bg-[#121212] dark:bg-[#D4AF37]" />
          <svg className="w-2.5 h-2.5 text-[#121212] dark:text-[#D4AF37] -mt-0.5" viewBox="0 0 10 10" fill="currentColor">
            <polygon points="5,9 0,2 10,2" />
          </svg>
        </div>

        {/* Step 4: DEVOPS */}
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] mb-1">
            DEVOPS
          </span>
          <div className="w-[44px] h-[24px] flex items-center justify-center hover:scale-105 transition-transform">
            <svg viewBox="0 0 42 22" className="w-full h-full text-[#121212] dark:text-[#FAF8F5]" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 11c0-3 3-6 6-6 4.5 0 8 12 12 12 3 0 6-3 6-6s-3-6-6-6c-4.5 0-8 12-12 12-3 0-6-3-6-6z" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* ── 3. Editorial Download CV Button ───────────────────── */}
      <motion.a
        href={profile.resumeUrl || "/Rakibul_Hasan_CV.pdf"}
        download="Rakibul_Hasan_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="group relative w-full max-w-[260px] flex items-center justify-between px-3.5 py-2.5 border border-[#121212] dark:border-[#D4AF37] bg-[#121212] dark:bg-[#FAF8F5] hover:bg-[#FAF8F5] dark:hover:bg-[#121212] text-[#FAF8F5] dark:text-[#121212] hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-all duration-200 cursor-pointer shadow-[2px_2px_0px_#12121240] dark:shadow-[2px_2px_0px_#D4AF3740] hover:shadow-none select-none"
      >
        {/* Left icon + label */}
        <div className="flex items-center gap-2.5 text-[#FAF8F5] dark:text-[#121212] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] transition-colors">
          <FileDown className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-y-0.5" />
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] uppercase">
            Download CV
          </span>
        </div>

        {/* Right metadata pill */}
        <span className="text-[8px] font-mono font-bold tracking-[0.14em] border border-[#FAF8F5] dark:border-[#121212] group-hover:border-[#121212] dark:group-hover:border-[#FAF8F5] px-1.5 py-0.5 text-[#FAF8F5] dark:text-[#121212] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] group-hover:bg-[#121212]/5 transition-colors">
          PDF · RESUME
        </span>
      </motion.a>
    </div>
  );
};
