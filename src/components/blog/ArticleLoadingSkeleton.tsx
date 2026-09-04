"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Terminal,
  Radio,
  BookOpen,
  Cpu,
  ArrowLeft,
  Quote,
  Layers,
} from "lucide-react";
import { CornerFlourish } from "@/components/CornerFlourish";

const ROTATING_MESSAGES = [
  "INITIALIZING ARCHIVAL READER PROTOCOL...",
  "VERIFYING CRYPTOGRAPHIC MANIFEST...",
  "DECODING MARKDOWN TYPOGRAPHY & CODE MATRIX...",
  "CALIBRATING SYNTAX & HIGH-FIDELITY ASSETS...",
];

const ENGAGING_QUOTES = [
  {
    text: "“Simplicity is prerequisite for reliability.”",
    author: "Edsger W. Dijkstra",
    category: "Architecture",
  },
  {
    text: "“Code is like humor. When you have to explain it, it’s bad.”",
    author: "Cory House",
    category: "Clean Code",
  },
  {
    text: "“Make it work, make it right, make it fast.”",
    author: "Kent Beck",
    category: "Philosophy",
  },
  {
    text: "“First, solve the problem. Then, write the code.”",
    author: "John Johnson",
    category: "Engineering",
  },
  {
    text: "“Tip: Interactive Table of Contents & Code Copying are assembling...”",
    author: "Editorial System",
    category: "Feature Notice",
  },
];

interface ArticleLoadingSkeletonProps {
  slug?: string;
  onBack?: () => void;
}

export const ArticleLoadingSkeleton: React.FC<ArticleLoadingSkeletonProps> = ({
  slug,
  onBack,
}) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [progress, setProgress] = useState(18);

  // Status message rotation
  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ROTATING_MESSAGES.length);
    }, 1400);
    return () => clearInterval(msgInterval);
  }, []);

  // Quote rotation
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % ENGAGING_QUOTES.length);
    }, 2800);
    return () => clearInterval(quoteInterval);
  }, []);

  // Smooth realistic progress bar progression
  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(42), 250);
    const timer2 = setTimeout(() => setProgress(68), 650);
    const timer3 = setTimeout(() => setProgress(89), 1100);
    const timer4 = setTimeout(() => setProgress(96), 1800);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const currentQuote = ENGAGING_QUOTES[quoteIndex];

  return (
    <div className="w-full min-h-full pb-16 px-3 sm:px-6 md:px-10 lg:px-14 pt-4 md:pt-6 font-sans select-none animate-fadeIn">
      {/* 1. TOP TELEMETRY & STATUS CONSOLE (NON-BORING LIVE HUD) */}
      <div className="relative mb-8 p-3 sm:p-4 rounded-xs border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5]/80 dark:bg-[#1C1C1F]/80 backdrop-blur-xs shadow-xs overflow-hidden">
        {/* Animated Laser Scanning Beam */}
        <motion.div
          className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-[#D4AF37]/15 dark:via-[#D4AF37]/25 to-transparent pointer-events-none"
          animate={{ x: ["-100%", "900%"] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          {/* Beacon + Terminal Message */}
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8860B] dark:bg-[#D4AF37] animate-ping opacity-75" />
              <span className="absolute w-2 h-2 rounded-full bg-[#B8860B] dark:bg-[#D4AF37]" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#B8860B] dark:text-[#D4AF37]">
                  SYSTEM DISPATCH HUD // TELEMETRY LINK
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 border border-[#B8860B]/30 dark:border-[#D4AF37]/30 text-[#B8860B] dark:text-[#D4AF37] rounded-xs">
                  FAST FETCH ACTIVE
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
                        [{slug}]
                      </span>
                    )}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Real-time Loading Meter */}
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

      {/* 2. ENGAGING QUOTE / TRIVIA CAROUSEL (KEEPS USER ENTERTAINED) */}
      <div className="mb-8 p-3 sm:p-4 rounded-xs border-l-2 border-l-[#B8860B] dark:border-l-[#D4AF37] border-y border-r border-[#121212]/10 dark:border-[#383530] bg-[#FAF8F5]/50 dark:bg-[#18181B]/50 transition-colors">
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
                <p className="font-serif italic text-[13px] sm:text-[14px] text-[#121212] dark:text-[#FAF8F5] leading-relaxed">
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

      {/* 3. HIGH-FIDELITY ARTICLE SKELETON LAYOUT */}
      <div className="space-y-6">
        {/* Navigation & Breadcrumb Placeholder */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-xs bg-[#121212]/10 dark:bg-white/10 animate-pulse" />
            <div className="h-3.5 w-36 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          </div>
          <div className="h-5 w-24 bg-[#B8860B]/15 dark:bg-[#D4AF37]/15 border border-[#B8860B]/20 dark:border-[#D4AF37]/20 rounded-xs animate-pulse" />
        </div>

        {/* Big Article Headline Shimmer */}
        <div className="space-y-3 pt-2">
          <div className="h-8 sm:h-10 md:h-12 w-[88%] bg-gradient-to-r from-[#121212]/15 via-[#121212]/5 to-[#121212]/15 dark:from-white/15 dark:via-white/5 dark:to-white/15 rounded-xs animate-pulse" />
          <div className="h-8 sm:h-10 md:h-12 w-[62%] bg-gradient-to-r from-[#121212]/15 via-[#121212]/5 to-[#121212]/15 dark:from-white/15 dark:via-white/5 dark:to-white/15 rounded-xs animate-pulse" />
        </div>

        {/* Author Bio & Timestamp Metadata Bar */}
        <div className="py-3 border-y border-[#121212]/10 dark:border-[#383530] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#121212]/15 dark:bg-white/15 animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-28 bg-[#121212]/15 dark:bg-white/15 rounded-xs animate-pulse" />
              <div className="h-2.5 w-20 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="h-3 w-24 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
            <div className="h-3 w-20 bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          </div>
        </div>

        {/* Cover Image Framing Container */}
        <div className="relative w-full aspect-[16/8.5] max-h-[360px] rounded-xs border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181B] overflow-hidden flex items-center justify-center">
          {/* Subtle Vintage Grid in Frame */}
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:16px_16px]" />

          {/* Corner Crosshairs */}
          <div className="absolute top-2 left-2 text-[#6B655D] dark:text-[#9E978E] text-[10px] font-mono">
            + CORNER_TL
          </div>
          <div className="absolute bottom-2 right-2 text-[#6B655D] dark:text-[#9E978E] text-[10px] font-mono">
            + CORNER_BR
          </div>

          <div className="flex flex-col items-center space-y-2 text-center p-4">
            <BookOpen size={32} className="text-[#B8860B]/40 dark:text-[#D4AF37]/40 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B655D] dark:text-[#9E978E]">
              RETRIEVING ARCHIVAL MEDIA & SCHEMATICS
            </span>
          </div>

          {/* Continuous Shimmer Sweep */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent pointer-events-none"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
          />
        </div>

        {/* Article Body Paragraph Shimmers */}
        <div className="space-y-4 pt-4 max-w-3xl">
          <div className="h-4 w-full bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[94%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[88%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[60%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />

          {/* Blockquote Skeleton */}
          <div className="my-6 pl-4 border-l-2 border-[#B8860B]/40 dark:border-[#D4AF37]/40 space-y-2 py-1">
            <div className="h-4 w-[85%] bg-[#B8860B]/10 dark:bg-[#D4AF37]/10 rounded-xs animate-pulse" />
            <div className="h-4 w-[70%] bg-[#B8860B]/10 dark:bg-[#D4AF37]/10 rounded-xs animate-pulse" />
          </div>

          <div className="h-4 w-[98%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[91%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
          <div className="h-4 w-[75%] bg-[#121212]/10 dark:bg-white/10 rounded-xs animate-pulse" />
        </div>
      </div>
    </div>
  );
};
