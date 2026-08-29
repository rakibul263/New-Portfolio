"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Globe, Smartphone, Cloud, Shield, Zap } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { useTheme } from "@/context/ThemeContext";

const CapabilityIcons: Record<string, React.ReactNode> = {
  Globe: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  Smartphone: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <line x1="10" y1="18" x2="14" y2="18" />
    </svg>
  ),
  Cloud: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  Shield: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M10 8h2v8" />
      <path d="M9 13h4" />
    </svg>
  ),
  Zap: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
};

export const LeftColumn: React.FC = () => {
  const { data } = usePortfolioData();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { hero, profile } = data;

  const [activeTab, setActiveTab] = useState<"code" | "metrics">("code");
  const [copied, setCopied] = useState(false);

  // Live Typewriter Effect on website open
  const [typedCharCount, setTypedCharCount] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const codeLines = hero.codeLines || [];
  const metrics = hero.metrics || [];
  const capabilities = hero.capabilities || [];

  const rawCode = useMemo(
    () => codeLines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
    [codeLines]
  );

  const totalCharacters = useMemo(
    () =>
      codeLines.reduce(
        (sum, line) => sum + line.tokens.reduce((acc, t) => acc + t.text.length, 0),
        0
      ),
    [codeLines]
  );

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const startDelay = setTimeout(() => {
      timer = setInterval(() => {
        setTypedCharCount((prev) => {
          if (prev >= totalCharacters) {
            clearInterval(timer);
            setIsTypingComplete(true);
            return totalCharacters;
          }
          return prev + 1;
        });
      }, 14);
    }, 350);

    return () => {
      clearTimeout(startDelay);
      clearInterval(timer);
    };
  }, [totalCharacters]);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  let runningCharTotal = 0;

  return (
    <div className="w-full max-w-full sm:max-w-[440px] lg:max-w-none flex flex-col justify-between h-full space-y-3 sm:space-y-4 pr-0 lg:pr-1 select-none">
      {/* ── 1. ARCHITECTURAL DRAFTING SCHEMATIC (Live Typewriter Code) ─ */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative w-full"
      >
        {/* Top Technical Metadata Header */}
        <div className="flex items-center justify-between border-b border-[#121212]/20 dark:border-[#383530] pb-1.5 mb-2 select-none transition-colors duration-300">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#121212] dark:text-[#D4AF37] font-mono">✦</span>
            <span className="text-[9.5px] sm:text-[10.5px] font-mono font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
              SPECIFICATION
            </span>
          </div>

          {/* Interactive Mode Switcher */}
          <div className="flex items-center gap-1 font-mono text-[9.5px]">
            <button
              onClick={() => setActiveTab("code")}
              className={`px-2 py-0.5 transition-all cursor-pointer rounded-xs ${
                activeTab === "code"
                  ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold shadow-2xs"
                  : "text-[#2D2A26] dark:text-[#C5BEB4] font-semibold hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/10 dark:hover:bg-[#FAF8F5]/10"
              }`}
            >
              <span className={activeTab === "code" ? "text-[#FAF8F5] dark:text-[#121212]" : "text-inherit"}>[ CODE ]</span>
            </button>
            <button
              onClick={() => setActiveTab("metrics")}
              className={`px-2 py-0.5 transition-all cursor-pointer rounded-xs ${
                activeTab === "metrics"
                  ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold shadow-2xs"
                  : "text-[#2D2A26] dark:text-[#C5BEB4] font-semibold hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/10 dark:hover:bg-[#FAF8F5]/10"
              }`}
            >
              <span className={activeTab === "metrics" ? "text-[#FAF8F5] dark:text-[#121212]" : "text-inherit"}>[ STATS ]</span>
            </button>
          </div>
        </div>

        {/* Blueprint Content Canvas */}
        <div className="relative py-1 px-1">
          <span className="absolute top-0 left-0 text-[9px] font-mono text-[#121212]/30 dark:text-[#FAF8F5]/30 select-none">+</span>
          <span className="absolute top-0 right-0 text-[9px] font-mono text-[#121212]/30 dark:text-[#FAF8F5]/30 select-none">+</span>
          <span className="absolute bottom-0 left-0 text-[9px] font-mono text-[#121212]/30 dark:text-[#FAF8F5]/30 select-none">+</span>
          <span className="absolute bottom-0 right-0 text-[9px] font-mono text-[#121212]/30 dark:text-[#FAF8F5]/30 select-none">+</span>

          <AnimatePresence mode="wait">
            {activeTab === "code" ? (
              <motion.div
                key="code"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="font-mono text-[9.5px] sm:text-[10.5px] leading-[1.65]"
              >
                {/* File identifier + copy row */}
                <div className="flex items-center justify-between pb-1 mb-1 border-b border-dotted border-[#121212]/15 dark:border-[#383530] text-[8.5px] text-[#8A8178] dark:text-[#9A9188]">
                  <span className="tracking-[0.16em]">FILE: architect.config.ts</span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[#6B655D] dark:text-[#C5BEB4] hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={10} className="text-green-500" />
                        <span className="text-green-500 font-bold">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Animated typing code lines */}
                {codeLines.map((line) => {
                  const lineTotalChars = line.tokens.reduce(
                    (acc, t) => acc + t.text.length,
                    0
                  );
                  const isLineStarted = typedCharCount > runningCharTotal;
                  const isLineActiveTyping =
                    typedCharCount >= runningCharTotal &&
                    typedCharCount < runningCharTotal + lineTotalChars;

                  const lineTokensToRender = [];
                  let lineTokenCharCount = 0;

                  for (let i = 0; i < line.tokens.length; i++) {
                    const tok = line.tokens[i];
                    const tokStart = runningCharTotal + lineTokenCharCount;
                    const tokEnd = tokStart + tok.text.length;

                    let tokenColor = tok.color;
                    if (isDark) {
                      if (tok.color === "#121212") tokenColor = "#FAF8F5";
                      else if (tok.color === "#2D7A4F") tokenColor = "#4ADE80";
                      else if (tok.color === "#7B5EA7") tokenColor = "#C084FC";
                      else if (tok.color === "#B85D19") tokenColor = "#FBBF24";
                      else if (tok.color === "#5A5450") tokenColor = "#A8A29E";
                    }

                    if (typedCharCount >= tokEnd) {
                      lineTokensToRender.push(
                        <span key={i} style={{ color: tokenColor }}>
                          {tok.text}
                        </span>
                      );
                    } else if (typedCharCount > tokStart && typedCharCount < tokEnd) {
                      const sliceLen = typedCharCount - tokStart;
                      lineTokensToRender.push(
                        <span key={i} style={{ color: tokenColor }}>
                          {tok.text.slice(0, sliceLen)}
                        </span>
                      );
                    }
                    lineTokenCharCount += tok.text.length;
                  }

                  runningCharTotal += lineTotalChars;

                  return (
                    <div
                      key={line.id || line.num}
                      className="flex items-start hover:bg-[#121212]/[0.03] dark:hover:bg-[#FAF8F5]/[0.05] px-1 transition-colors rounded-xs min-h-[19px]"
                    >
                      <span className="w-4 shrink-0 text-right text-[8.5px] text-[#B0A898] dark:text-[#7A756D] mr-2.5 select-none leading-[1.65]">
                        {isLineStarted || line.num === 1 ? `0${line.num}` : ""}
                      </span>

                      <span className="flex-1 truncate">
                        {lineTokensToRender}
                        {isLineActiveTyping && !isTypingComplete && (
                          <span className="inline-block w-[4.5px] h-[9.5px] bg-[#121212] dark:bg-[#D4AF37] ml-0.5 align-middle animate-pulse" />
                        )}
                      </span>
                    </div>
                  );
                })}

                {/* Blinking prompt */}
                <div className="flex items-center px-1 mt-0.5 text-[#121212] dark:text-[#FAF8F5] font-bold text-[10px] min-h-[19px]">
                  {isTypingComplete && (
                    <>
                      <span className="text-[#A8A196] dark:text-[#7A756D] mr-2.5 w-4 text-right select-none text-[8.5px]">08</span>
                      <span className="text-[#121212] dark:text-[#FAF8F5]">&gt;_ ready</span>
                      <span className="w-[5px] h-[10px] bg-[#121212] dark:bg-[#D4AF37] ml-1 inline-block animate-cursor-blink" />
                    </>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="metrics"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 gap-2 py-1"
              >
                {metrics.map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className="flex flex-col justify-between p-2 border-b border-l border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] transition-colors"
                  >
                    <span className="text-[8px] font-mono tracking-[0.18em] text-[#8A8178] dark:text-[#D4AF37] uppercase">
                      {m.label}
                    </span>
                    <span className="text-base font-serif font-bold text-[#121212] dark:text-[#FAF8F5] my-0.5 tracking-tight">
                      {m.val}
                    </span>
                    <span className="text-[8.5px] font-mono text-[#5A5450] dark:text-[#C5BEB4] leading-tight">
                      {m.detail}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── 2. CORE CAPABILITIES LIST (Unified Clean Blueprint) ─ */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col w-full py-0.5"
      >
        <div className="flex items-center justify-between border-b border-[#121212]/20 dark:border-[#383530] pb-1 mb-1 transition-colors duration-300">
          <span className="text-[9.5px] sm:text-[10.5px] font-mono tracking-[0.2em] text-[#8A8178] dark:text-[#D4AF37] uppercase font-semibold">
            CAPABILITIES
          </span>
          <span className="text-[8.5px] font-mono text-[#8A8178] dark:text-[#9A9188] tracking-widest">
            [ 05_SPECS ]
          </span>
        </div>

        <div className="flex flex-col divide-y divide-[#121212]/10 dark:divide-[#FAF8F5]/10">
          {capabilities.map((item, idx) => {
            const Icon = CapabilityIcons[item.iconName || "Globe"] || CapabilityIcons.Globe;

            return (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                className="group flex items-center justify-between py-1.5 px-1 hover:bg-[#121212]/[0.03] dark:hover:bg-[#FAF8F5]/[0.04] transition-all duration-200 cursor-default"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[8.5px] font-mono text-[#A8A196] dark:text-[#7A756D] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] transition-colors select-none w-3.5">
                    {item.num}
                  </span>

                  <div className="shrink-0 text-[#121212]/75 dark:text-[#D4AF37] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] group-hover:scale-110 transition-transform duration-200">
                    {Icon}
                  </div>

                  <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.08em] text-[#121212] dark:text-[#FAF8F5] truncate group-hover:translate-x-0.5 transition-transform duration-200">
                    {item.label}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <span className="text-[8.5px] font-mono font-semibold tracking-[0.12em] text-[#6B655D] dark:text-[#C5BEB4] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] transition-colors">
                    // {item.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── 3. PHILOSOPHY QUOTE & METRICS ─────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative border-l-2 border-[#121212] dark:border-[#D4AF37] pl-3 py-1.5 transition-colors duration-300"
      >
        <blockquote className="text-[10.5px] sm:text-[11.5px] font-sans text-[#2D2A26] dark:text-[#EDE6DE] font-medium leading-[1.45]">
          &ldquo;{profile.philosophyQuote || "I don't just write code — I build solutions that solve real problems."}&rdquo;
        </blockquote>
        <div className="flex items-center justify-between mt-1 text-[8.5px] font-mono tracking-[0.16em] text-[#8A8178] dark:text-[#D4AF37] uppercase">
          <span>— {profile.name?.toUpperCase() || "RAKIBUL SHUVO"}</span>
          <span className="flex items-center gap-1 text-[#2D7A4F] dark:text-[#4ADE80] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A4F] dark:bg-[#4ADE80] animate-pulse" />
            {profile.availabilityStatus === "available" ? "AVAILABLE" : "CONTRACT ONLY"}
          </span>
        </div>
      </motion.div>
    </div>
  );
};
