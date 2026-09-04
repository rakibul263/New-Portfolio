"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Quote, Layers, Cpu } from "lucide-react";

const ROTATING_MESSAGES = [
  "DECODING PROJECT SCHEMATICS & BLUEPRINTS...",
  "VERIFYING REPOSITORY TELEMETRY...",
  "ASSEMBLING TECH STACK BADGES & ARCHITECTURE FLOW...",
  "INITIALIZING HIGH-RESOLUTION GALLERY...",
];

const PROJECT_QUOTES = [
  {
    text: "“Good software, like wine, takes time.”",
    author: "Joel Spolsky",
    category: "Software Craft",
  },
  {
    text: "“Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.”",
    author: "Antoine de Saint-Exupéry",
    category: "System Design",
  },
  {
    text: "“Talk is cheap. Show me the code.”",
    author: "Linus Torvalds",
    category: "Engineering",
  },
];

interface ProjectLoadingSkeletonProps {
  slug?: string;
}

export const ProjectLoadingSkeleton: React.FC<ProjectLoadingSkeletonProps> = ({
  slug,
}) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ROTATING_MESSAGES.length);
    }, 1400);
    return () => clearInterval(msgInterval);
  }, []);

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % PROJECT_QUOTES.length);
    }, 2800);
    return () => clearInterval(quoteInterval);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(45), 250);
    const t2 = setTimeout(() => setProgress(72), 650);
    const t3 = setTimeout(() => setProgress(91), 1100);
    const t4 = setTimeout(() => setProgress(97), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const currentQuote = PROJECT_QUOTES[quoteIndex];

  return (
    <div className="w-full min-h-full pb-16 px-3 sm:px-6 md:px-10 lg:px-14 pt-4 md:pt-6 font-sans select-none animate-fadeIn">
      {/* Top HUD */}
      <div className="relative mb-8 p-3 sm:p-4 rounded-xs border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5]/80 dark:bg-[#1C1C1F]/80 backdrop-blur-xs shadow-xs overflow-hidden">
        <motion.div
          className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-[#D4AF37]/15 dark:via-[#D4AF37]/25 to-transparent pointer-events-none"
          animate={{ x: ["-100%", "900%"] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8860B] dark:bg-[#D4AF37] animate-ping opacity-75" />
              <span className="absolute w-2 h-2 rounded-full bg-[#B8860B] dark:bg-[#D4AF37]" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#B8860B] dark:text-[#D4AF37]">
                  BLUEPRINT DISPATCH // SCHEMATIC DECODER
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 border border-[#B8860B]/30 dark:border-[#D4AF37]/30 text-[#B8860B] dark:text-[#D4AF37] rounded-xs">
                  FAST PIPELINE
                </span>
              </div>

              <div className="h-5 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={msgIndex}
                    initial={{ opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -7 }}
                    transition={{ duration: 0.22 }}
                    className="font-mono text-[11px] sm:text-[12px] text-[#121212] dark:text-[#FAF8F5] tracking-wider truncate flex items-center space-x-1.5"
                  >
                    <Terminal size={12} className="inline text-[#B8860B] dark:text-[#D4AF37]" />
                    <span>{ROTATING_MESSAGES[msgIndex]}</span>
                    {slug && (
                      <span className="text-[#6B655D] dark:text-[#9E978E] text-[10px] hidden md:inline">
                        [#{slug}]
                      </span>
                    )}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-48 self-end sm:self-center">
            <div className="flex-1 bg-[#121212]/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] h-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>
            <span className="font-mono text-[10.5px] font-bold text-[#121212] dark:text-[#FAF8F5] min-w-[34px] text-right">
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Quote Banner */}
      <div className="mb-8 p-3 sm:p-4 rounded-xs border-l-2 border-l-[#B8860B] dark:border-l-[#D4AF37] border-y border-r border-[#121212]/10 dark:border-[#383530] bg-[#FAF8F5]/50 dark:bg-[#18181B]/50">
        <div className="flex items-start space-x-3">
          <Quote size={18} className="text-[#B8860B] dark:text-[#D4AF37] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-1"
              >
                <p className="font-serif italic text-[13px] sm:text-[14px] text-[#121212] dark:text-[#FAF8F5]">
                  {currentQuote.text}
                </p>
                <div className="flex items-center space-x-2 text-[10.5px] font-mono text-[#6B655D] dark:text-[#9E978E]">
                  <span>— {currentQuote.author}</span>
                  <span>•</span>
                  <span className="text-[#B8860B] dark:text-[#D4AF37] uppercase">
                    [{currentQuote.category}]
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Skeleton Frame */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-4 w-32 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-6 w-24 bg-[#B8860B]/15 dark:bg-[#D4AF37]/15 rounded-xs animate-pulse" />
        </div>

        <div className="space-y-3">
          <div className="h-9 md:h-11 w-3/4 bg-[#121212]/15 dark:bg-white/15 rounded-xs animate-pulse" />
          <div className="h-4 w-1/2 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
        </div>

        <div className="w-full aspect-[16/8.5] max-h-[360px] rounded-xs border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181B] flex items-center justify-center relative overflow-hidden">
          <Layers size={36} className="text-[#B8860B]/30 dark:text-[#D4AF37]/30 animate-pulse" />
        </div>

        <div className="space-y-3 pt-2">
          <div className="h-4 w-full bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[90%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[75%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
        </div>
      </div>
    </div>
  );
};
