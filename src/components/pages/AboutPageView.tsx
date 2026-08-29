"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FileDown,
  Code2,
  Database,
  Cloud,
  Zap,
  Target,
  ShieldCheck,
  Cpu,
  Layers,
  Server,
  Sparkles,
  CheckCircle2,
  GitCommit,
  Award,
  Terminal,
  Clock,
  ExternalLink,
  BookOpen,
  ArrowLeft,
} from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialLinksStrip } from "@/components/SocialLinksStrip";

interface AboutPageViewProps {
  onNavigateHome: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onOpenContact?: () => void;
}

const SkillLogos: Record<string, React.ReactNode> = {
  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#F7DF1E] shrink-0" role="img">
      <path d="M0 0h24v24H0z" fill="#F7DF1E" />
      <path d="M6.3 17.7c.3.5.7.8 1.4.8.7 0 1.2-.4 1.2-1.2v-6.6h1.9v6.6c0 1.9-1.1 2.8-2.9 2.8-1.5 0-2.5-.8-2.9-1.8l1.3-.6zm7.2-.2c.4.6 1 1 1.9 1 1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.7-.7-2.8-1.6-2.8-3.4 0-1.7 1.3-3 3.3-3 1.4 0 2.4.5 3.1 1.7l-1.4.9c-.3-.6-.8-.9-1.6-.9-.8 0-1.4.5-1.4 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2 .9 3.1 1.7 3.1 3.6 0 2.1-1.6 3.2-3.7 3.2-2.1 0-3.3-1-3.9-2.3l1.5-.8z" fill="#000000" />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" role="img">
      <rect width="24" height="24" rx="2" fill="#3178C6" />
      <path d="M4 8h8v2.2H9.2v9.3H6.8v-9.3H4V8zm9.5 7.1c.4.7 1.2 1.2 2.2 1.2 1.1 0 1.8-.5 1.8-1.3 0-.9-.8-1.2-2-1.7l-.6-.2c-1.8-.7-2.9-1.6-2.9-3.4 0-1.8 1.4-3.2 3.5-3.2 1.5 0 2.6.5 3.3 1.7l-1.5 1c-.3-.6-.9-.9-1.7-.9-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.7 1.6l.6.2c2.1.8 3.2 1.7 3.2 3.6 0 2.2-1.7 3.3-3.9 3.3-2.3 0-3.6-1.1-4.2-2.4l1.8-.9z" fill="#FFFFFF" />
    </svg>
  ),
  Cpp: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" role="img">
      <path d="M22.3 11.2h-1.6v-1.6h-1.1v1.6H18v1.1h1.6v1.6h1.1v-1.6h1.6v-1.1zm-4.7 0H16v-1.6h-1.1v1.6h-1.6v1.1h1.6v1.6H16v-1.6h1.6v-1.1zM11.5 16.8c-3.1 0-5.3-2.1-5.3-4.8s2.2-4.8 5.3-4.8c1.9 0 3.3.8 4.2 2l-1.9 1.3c-.6-.7-1.3-1.1-2.3-1.1-1.7 0-2.9 1.2-2.9 2.6s1.2 2.6 2.9 2.6c1 0 1.7-.4 2.3-1.1l1.9 1.3c-.9 1.2-2.3 2-4.2 2z" fill="#00599C" />
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" role="img">
      <path d="M2.5 1l1.8 20.2L12 24l7.7-2.8L21.5 1H2.5zm15.4 6.7H8l.2 2.2h9.5l-.7 7.8-5 1.4-5-1.4-.3-3.6h2.2l.2 1.8 2.9.8 2.9-.8.4-4H5.9L5.3 5.5h13l-.4 2.2z" fill="#E34F26" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" role="img">
      <path d="M2.5 1l1.8 20.2L12 24l7.7-2.8L21.5 1H2.5zm15.4 6.7H8l.2 2.2h9.5l-.7 7.8-5 1.4-5-1.4-.3-3.6h2.2l.2 1.8 2.9.8 2.9-.8.4-4H5.9L5.3 5.5h13l-.4 2.2z" fill="#1572B6" />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" role="img">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  Nextjs: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" role="img">
      <circle cx="12" cy="12" r="11" fill="#000000" />
      <path d="M15.5 17.5L8.5 7.5h2.2l5.7 8.3v-8.3H18v10h-2.5zm-5.7-4.2l-1.8-2.6v6.8H6.5V7.5h1.5l1.8 2.6v3.2z" fill="#FFFFFF" />
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#38BDF8] shrink-0" role="img">
      <path d="M12 6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 7.4 14.9 6 12 6zM6 13.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6z" fill="#38BDF8" />
    </svg>
  ),
  Vite: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" role="img">
      <path d="M21.5 3.5L12.7 23c-.3.7-1.3.7-1.6 0L2.3 3.5c-.4-.8.3-1.6 1.1-1.4l8.3 1.7c.2 0 .4 0 .6 0l8.1-1.7c.8-.2 1.5.6 1.1 1.4z" fill="#41D1FF" />
      <path d="M14.7 1.8L9.2 14.4l3.5-.8-1.2 7.6 6.8-11.8-3.6.8z" fill="#FFD62E" />
    </svg>
  ),
  Nodejs: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#5FA04E] shrink-0" role="img">
      <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.9 8.4v7.2L12 19.7l7.1-4.1V8.4L12 4.3z" fill="#5FA04E" />
    </svg>
  ),
  Expressjs: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#121212] dark:text-[#FAF8F5] shrink-0" role="img">
      <path d="M19.7 13.8c-.2-1.1-.9-2.7-2.8-2.7-2.1 0-3.3 1.7-3.3 3.8 0 2.2 1.3 3.8 3.5 3.8 1.7 0 2.6-.9 3-1.8h-1.8c-.2.4-.6.7-1.2.7-1 0-1.6-.7-1.7-1.6h4.8c.1-.5.1-.9.1-1.2v-1zm-4.3-.6c.1-.8.6-1.5 1.5-1.5.8 0 1.3.6 1.4 1.5h-2.9zM2.8 18.5l3.2-5-3-4.8h2.3l1.9 3.2 1.9-3.2h2.3l-3 4.8 3.2 5h-2.4l-2-3.4-2 3.4H2.8z" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" role="img">
      <path d="M12 1.5s-4.5 5-4.5 10.5c0 4.5 3.5 7.5 4.5 8.5 1-1 4.5-4 4.5-8.5 0-5.5-4.5-10.5-4.5-10.5z" fill="#47A248" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" role="img">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 3.8 2.2 7.1 5.3 8.7-.1-.7-.1-1.6.2-2.3l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.5 2.2-.8 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2.1-1.4-3.6-4-3.6-2.9 0-4.7 2.2-4.7 4.6 0 .8.3 1.7.7 2.1.1.1.1.2.1.3-.1.3-.2 1-.3 1.1 0 .1-.1.2-.3.1-1.3-.6-1.9-2.2-1.9-3.6 0-2.7 2.3-5.9 6.8-5.9 3.6 0 6 2.6 6 5.5 0 3.8-2.1 6.5-5.2 6.5-1 0-2-.5-2.3-1.1l-.6 2.5c-.2.9-.8 2-1.2 2.7 1.1.3 2.3.5 3.5.5 5.5 0 10-4.5 10-10S17.5 2 12 2z" fill="#4169E1" />
    </svg>
  ),
  Prisma: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#2D3748] shrink-0" role="img">
      <path d="M21.7 19.3L13.6 2.6c-.3-.7-1.3-.9-1.8-.3L2.3 15.8c-.4.5-.1 1.3.6 1.5l17.4 3.7c.7.1 1.3-.6.9-1.2l.5-.5zM12.7 5.7l5.8 11.9-11.4-2.4 5.6-9.5z" fill="#2D3748" />
    </svg>
  ),
  Supabase: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" role="img">
      <path d="M13.4 22.8c-.6.8-1.9.4-1.9-.6v-8.7h8.2c1.2 0 1.9 1.4 1.1 2.3l-7.4 7z" fill="#3ECF8E" />
    </svg>
  ),
  OpenAI: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#10A37F] shrink-0" role="img">
      <path d="M22.28 10.15a5.52 5.52 0 0 0-.48-4.54 5.6 5.6 0 0 0-5.74-2.73 5.5 5.5 0 0 0-4.22-1.88 5.6 5.6 0 0 0-5.32 3.86 5.53 5.53 0 0 0-3.77 2.74 5.6 5.6 0 0 0 .68 6.27 5.52 5.52 0 0 0 .48 4.54 5.6 5.6 0 0 0 5.74 2.73 5.5 5.5 0 0 0 4.22 1.88 5.6 5.6 0 0 0 5.32-3.86 5.53 5.53 0 0 0 3.77-2.74 5.6 5.6 0 0 0-.68-6.27z" />
    </svg>
  ),
};

const getSkillIcon = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes("typescript")) return SkillLogos.TypeScript;
  if (lower.includes("javascript")) return SkillLogos.JavaScript;
  if (lower.includes("next")) return SkillLogos.Nextjs;
  if (lower.includes("react")) return SkillLogos.React;
  if (lower.includes("c++")) return SkillLogos.Cpp;
  if (lower.includes("html")) return SkillLogos.HTML5;
  if (lower.includes("tailwind")) return SkillLogos.Tailwind;
  if (lower.includes("vite")) return SkillLogos.Vite;
  if (lower.includes("node")) return SkillLogos.Nodejs;
  if (lower.includes("express")) return SkillLogos.Expressjs;
  if (lower.includes("postgre")) return SkillLogos.PostgreSQL;
  if (lower.includes("mongo")) return SkillLogos.MongoDB;
  if (lower.includes("prisma")) return SkillLogos.Prisma;
  if (lower.includes("supabase")) return SkillLogos.Supabase;
  if (lower.includes("openai")) return SkillLogos.OpenAI;
  return <Code2 size={14} className="text-[#121212] dark:text-[#D4AF37]" />;
};

export const AboutPageView: React.FC<AboutPageViewProps> = ({
  onNavigateHome,
  onOpenContact,
}) => {
  const { data } = usePortfolioData();
  const { profile, about, skills, skillCategories, codingProfiles, education, certifications } = data;
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>("all");

  const totalProblemsSolved = codingProfiles.reduce((acc, p) => acc + (p.solved || 0), 0);

  const storyParagraphs =
    about.storyParagraphs && about.storyParagraphs.length >= 3
      ? about.storyParagraphs
      : [
          "I started my software development journey in 2023 with problem solving, building a strong foundation in programming and logical thinking. In 2024, I shifted my focus toward web development and began learning through Programming Hero’s Level 1 & Level 2 programs, Udemy, and continuous hands-on development.",
          "Today, I’m a Full Stack Developer and a final-year CSE student at Daffodil International University, graduating in December 2026. I work primarily with JavaScript, TypeScript, React, Next.js, Node.js, Express.js, PostgreSQL, MongoDB, and Prisma.",
          "While building applications, I’ve also been gradually moving deeper into the engineering side of development—exploring backend architecture, System Design, Linux, APIs, databases, authentication, performance, and scalability.",
          "I’m particularly interested in understanding what happens beyond the UI: how systems communicate, how data flows, how backends are structured, and how applications can evolve from a simple project into a reliable production system.",
        ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full flex flex-col space-y-8 sm:space-y-10 pb-8 pt-0 select-none transition-colors duration-300"
    >
      {/* 00. NAVIGATION BREADCRUMB & HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#121212] dark:border-[#383530] pb-3.5 transition-colors duration-300">
        <div className="flex items-center space-x-2.5">
          <button
            onClick={onNavigateHome}
            className="flex items-center space-x-1.5 px-3 py-1 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors cursor-pointer rounded-xs"
          >
            <ArrowLeft size={13} />
            <span>BACK TO HOME</span>
          </button>

          <span className="text-[#121212]/30 dark:text-[#FAF8F5]/30 text-xs">•</span>

          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
            DIRECTORY // 01. ABOUT &amp; BIOGRAPHY
          </span>
        </div>

        <div className="flex items-center space-x-2 text-[10.5px] font-mono font-bold text-[#6B655D] dark:text-[#9A9188]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
          <span className="text-[#121212] dark:text-[#FAF8F5]">ACTIVE &amp; AVAILABLE FOR ENGAGEMENTS</span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          01. HERO / INTRODUCTION VIEWPORT
          ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-8 pt-0">
        <div className="w-full md:w-[55%] flex flex-col justify-center space-y-3.5">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase">
              {about.sectionTitle || "01. ABOUT ME // BIOGRAPHY"}
            </span>
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight leading-[1.15]">
            {about.subtitle && about.subtitle !== "Crafting Digital Experiences That Make an Impact."
              ? about.subtitle
              : "Engineering Scalable Systems & Resilient Web Architecture."}
          </h1>

          <p className="font-sans text-[13.5px] sm:text-[14px] text-[#554F47] dark:text-[#C5BEB4] leading-[1.75] max-w-xl">
            {profile.aboutDescription || "Full Stack Developer & final-year CSE student at Daffodil International University (graduating in December 2026). Dedicated to mastering backend architecture, distributed systems design, and building reliable, scalable software solutions."}
          </p>

          <div className="pt-2 flex items-center space-x-3">
            <a
              href={profile.resumeUrl || "/Rakibul_Hasan_CV.pdf"}
              download="Rakibul_Hasan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] hover:shadow-md transition-all font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase rounded-xs cursor-pointer group"
            >
              <span>DOWNLOAD CV</span>
              <div className="p-0.5 border-l border-white/20 dark:border-[#121212]/20 pl-2">
                <FileDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
              </div>
            </a>
          </div>
        </div>

        <div className="w-full md:w-[45%] flex justify-center md:justify-end">
          <motion.div
            layoutId="hero-portrait-shared"
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 26,
              mass: 0.8,
            }}
            className="relative w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[400px] aspect-[4/5] select-none"
            style={{
              maskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
            }}
          >
            <Image
              src={profile.profileImage || "/Hero_Photo.png"}
              alt={`${profile.name} - ${profile.professionalTitle}`}
              fill
              priority
              sizes="(max-width: 768px) 300px, 400px"
              className="object-contain object-bottom drop-shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          02. MY STORY & WHAT I DO BEST
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
                02. MY STORY &amp; SPECIALIZATIONS
              </span>
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-9 pt-2">
            {/* Left: Story */}
            <div className="flex flex-col justify-between space-y-4 md:border-r md:border-[#121212]/15 dark:md:border-[#383530] md:pr-7">
              <div>
                <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase mb-1 block">
                  ORIGIN &amp; PURPOSE
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide mb-3">
                  {about.originHeading || "Code. Solve. Elevate."}
                </h2>
                <div className="space-y-3.5 font-sans text-[13px] sm:text-[13.5px] text-[#4A453E] dark:text-[#C5BEB4] leading-[1.75]">
                  {storyParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#121212]/15 dark:border-[#383530]">
                <span className="font-script text-3xl sm:text-4xl text-[#B8860B] dark:text-[#D4AF37] block -rotate-1 font-bold">
                  {profile.signatureText || profile.name}
                </span>
                <span className="font-mono text-[9.5px] sm:text-[10px] font-bold tracking-[0.25em] text-[#8A8178] dark:text-[#9A9188] uppercase mt-0.5 block">
                  {profile.professionalTitle?.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Right: Specializations */}
            <div className="flex flex-col space-y-3.5">
              <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                CORE SPECIALIZATIONS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {about.specializations.map((spec, idx) => (
                  <div
                    key={spec.id || idx}
                    className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col justify-between space-y-2 hover:border-[#121212]/40 dark:hover:border-[#D4AF37] transition-colors"
                  >
                    <div className="flex items-center space-x-2 text-[#121212] dark:text-[#FAF8F5]">
                      <Code2 size={16} className="text-[#121212] dark:text-[#D4AF37]" />
                      <h3 className="font-mono text-[11.5px] font-bold tracking-wide">
                        {spec.title}
                      </h3>
                    </div>
                    <p className="font-sans text-[11.5px] text-[#6B655D] dark:text-[#C5BEB4] leading-relaxed">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Mindset & Goal Callout Cards */}
          <div className="mt-6 pt-5 border-t border-[#121212]/15 dark:border-[#383530] grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col justify-between space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                  CURRENT ITERATIVE LOOP
                </span>
              </div>
              <p className="font-mono text-[11.5px] sm:text-[12px] font-semibold text-[#121212] dark:text-[#FAF8F5] leading-relaxed">
                Building <span className="text-[#B8860B] dark:text-[#D4AF37]">→</span> Learning <span className="text-[#B8860B] dark:text-[#D4AF37]">→</span> Breaking things <span className="text-[#B8860B] dark:text-[#D4AF37]">→</span> Fixing them <span className="text-[#B8860B] dark:text-[#D4AF37]">→</span> Getting better.
              </p>
            </div>

            <div className="p-4 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col justify-between space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#B8860B] dark:bg-[#D4AF37]" />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#B8860B] dark:text-[#D4AF37] uppercase">
                  NORTH STAR GOAL
                </span>
              </div>
              <p className="font-sans text-[12.5px] sm:text-[13px] font-medium text-[#2D2A26] dark:text-[#EDE6DE] leading-relaxed">
                Become a stronger software engineer who can design and build reliable, scalable systems.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          03. TECHNICAL ARSENAL
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
                03. TECHNICAL ARSENAL // CORE MATRIX
              </span>
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-5 border-b border-[#D5CEBE] dark:border-[#383530] pt-1">
            <div>
              <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                STACK ARCHITECTURE
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide">
                Engineering Skills &amp; Frameworks
              </h2>
            </div>

            <div className="flex items-center flex-wrap gap-1.5 mt-3 sm:mt-0 text-[10.5px] font-mono font-bold">
              <button
                onClick={() => setActiveCategoryTab("all")}
                className={`px-3 py-1 uppercase rounded-xs transition-colors cursor-pointer border ${
                  activeCategoryTab === "all"
                    ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] border-[#121212] dark:border-[#FAF8F5]"
                    : "bg-[#F5F0EE] dark:bg-[#141416] text-[#6B655D] dark:text-[#C5BEB4] border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/50 hover:text-[#121212] dark:hover:text-[#FAF8F5]"
                }`}
              >
                ALL
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryTab(cat.id)}
                  className={`px-3 py-1 uppercase rounded-xs transition-colors cursor-pointer border ${
                    activeCategoryTab === cat.id
                      ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] border-[#121212] dark:border-[#FAF8F5]"
                      : "bg-[#F5F0EE] dark:bg-[#141416] text-[#6B655D] dark:text-[#C5BEB4] border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/50 hover:text-[#121212] dark:hover:text-[#FAF8F5]"
                  }`}
                >
                  {cat.title.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillCategories
              .filter((cat) => activeCategoryTab === "all" || activeCategoryTab === cat.id)
              .map((category) => {
                const categorySkills = skills.filter(
                  (s) => s.categoryId === category.id && s.enabled !== false
                );

                return (
                  <div
                    key={category.id}
                    className="p-4 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-[#121212]/10 dark:border-[#383530]">
                      <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] uppercase">
                        {category.title}
                      </span>
                      <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#D4AF37]">
                        {categorySkills.length} TOOLS
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {categorySkills.map((skill) => (
                        <div
                          key={skill.id || skill.name}
                          className="flex items-center justify-between p-2 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/15 dark:border-[#383530] hover:border-[#121212]/40 dark:hover:border-[#D4AF37] transition-colors"
                        >
                          <div className="flex items-center space-x-2 min-w-0">
                            {getSkillIcon(skill.name)}
                            <span className="font-mono text-[11px] font-semibold text-[#121212] dark:text-[#FAF8F5] truncate">
                              {skill.name}
                            </span>
                          </div>

                          <span className="text-[8.5px] font-mono font-medium text-[#6B655D] dark:text-[#D4AF37] bg-[#121212]/5 dark:bg-[#252528] px-1.5 py-0.5 border border-[#121212]/10 dark:border-[#383530] shrink-0">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          04. COMPETITIVE PROGRAMMING
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
                04. COMPETITIVE PROGRAMMING // {totalProblemsSolved}+ SOLVED
              </span>
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-4 border-b border-[#D5CEBE] dark:border-[#383530] pt-1 gap-2">
            <div className="flex items-center space-x-2">
              <GitCommit size={15} className="text-[#121212] dark:text-[#D4AF37]" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                ALGORITHMIC TELEMETRY // {codingProfiles.length} PROFILES
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1.5 px-2.5 py-1 border border-[#121212]/25 dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[10px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span>{totalProblemsSolved}+ TOTAL PROBLEMS SOLVED</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {codingProfiles.map((cp) => (
              <a
                key={cp.id}
                href={cp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col justify-between space-y-3 hover:border-[#121212]/40 dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-xs bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/15 dark:border-[#383530] flex items-center justify-center shrink-0">
                      <Code2 size={16} className="text-[#121212] dark:text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-mono text-[12px] font-bold text-[#121212] dark:text-[#FAF8F5] group-hover:underline">
                        {cp.platform}
                      </h3>
                      <span className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] block">
                        @{cp.handle}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#D4AF37] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5]">
                    ↗
                  </span>
                </div>

                <div className="pt-2 border-t border-[#121212]/10 dark:border-[#383530] flex flex-col space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-lg font-bold text-[#121212] dark:text-[#FAF8F5]">
                      {cp.solved} <span className="font-mono text-[9.5px] font-bold text-green-600 dark:text-green-400 uppercase">Solved</span>
                    </span>
                    <span className="text-[9px] font-mono font-bold text-[#6B655D] dark:text-[#FAF8F5] bg-[#121212]/5 dark:bg-[#252528] px-1.5 py-0.5 border border-[#121212]/10 dark:border-[#383530]">
                      {cp.rank}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188]">
                    {cp.rating} {cp.contests > 0 && `• ${cp.contests} Contests`}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          05. ACADEMIC JOURNEY
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
                05. ACADEMIC BACKGROUND // EDUCATION
              </span>
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-5 border-b border-[#D5CEBE] dark:border-[#383530] pt-1">
            <div>
              <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                QUALIFICATIONS &amp; CREDENTIALS
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide">
                Education &amp; Academic Milestones
              </h2>
            </div>

            <div className="flex items-center space-x-2 mt-2 sm:mt-0">
              <span className="px-2.5 py-1 border border-[#121212]/25 dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[10px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5]">
                {education.length} MILESTONES
              </span>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-7 pt-1">
            <div className="absolute left-[3.5px] top-2 bottom-2 w-[1.5px] bg-[#121212]/20 dark:bg-[#383530]" />

            {education.map((edu) => (
              <div key={edu.id} className="relative flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 group">
                <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#121212] dark:bg-[#D4AF37] ring-4 ring-[#FAF8F5] dark:ring-[#18181A] group-hover:scale-125 transition-all" />
                </div>

                <div className="w-28 sm:w-32 shrink-0 pt-0.5">
                  <span className="font-mono text-[11px] sm:text-[11.5px] font-bold text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#141416] px-2.5 py-1 border border-[#121212]/15 dark:border-[#383530] inline-block tracking-wider">
                    {edu.period}
                  </span>
                </div>

                <div className="flex-1 space-y-1">
                  <h3 className="font-serif text-[16px] sm:text-[17px] font-bold text-[#121212] dark:text-[#FAF8F5] leading-snug group-hover:text-[#B8860B] dark:group-hover:text-[#D4AF37] transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="font-sans text-[12.5px] sm:text-[13px] text-[#4A453E] dark:text-[#C5BEB4] font-medium">
                    {edu.institution}
                  </p>
                  <p className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188]">
                    {edu.resultGpa ? edu.resultGpa : edu.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          06. CERTIFICATIONS & ACCREDITATIONS
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
                06. CERTIFICATIONS // VERIFIED CREDENTIALS
              </span>
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-5 border-b border-[#D5CEBE] dark:border-[#383530] pt-1">
            <div>
              <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                INDUSTRY ACCREDITATIONS
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide">
                Official Skill Certifications
              </h2>
            </div>

            <div className="flex items-center space-x-2 mt-2 sm:mt-0">
              <span className="flex items-center space-x-1.5 px-2.5 py-1 border border-[#16A34A]/30 bg-[#16A34A]/10 text-[10px] font-mono font-bold text-[#16A34A] dark:text-[#4ADE80]">
                <CheckCircle2 size={12} />
                <span>{certifications.length} VERIFIED CREDENTIALS</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="p-4 sm:p-5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col md:flex-row items-stretch gap-6 hover:border-[#121212]/35 dark:hover:border-[#D4AF37] transition-all"
              >
                <div className="w-full md:w-[42%] lg:w-[38%] flex flex-col justify-between shrink-0">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-xs border-2 border-[#121212]/20 dark:border-[#383530] overflow-hidden bg-white group cursor-pointer shadow-sm block"
                  >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 350px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#121212]/0 group-hover:bg-[#121212]/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 bg-[#121212] text-[#FAF8F5] font-mono text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow-md">
                      <span>VIEW CREDENTIAL</span>
                      <span>↗</span>
                    </span>
                  </div>
                </a>
              </div>

              <div className="flex-1 flex flex-col justify-between space-y-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                    <div className={`flex items-center space-x-1.5 px-2 py-0.5 rounded-xs border ${cert.badgeClass || "text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#18181A] border-[#121212]/30 dark:border-[#383530]"}`}>
                      <Award size={12} className="text-[#B8860B] dark:text-[#D4AF37]" />
                      <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
                        {cert.badge}
                      </span>
                    </div>
                    {cert.credentialId && (
                      <span className="font-mono text-[10px] font-bold text-[#6B655D] dark:text-[#9A9188]">
                        ID: {cert.credentialId}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#121212] dark:text-[#FAF8F5] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="font-sans text-[12px] text-[#554F47] dark:text-[#C5BEB4] mt-0.5">
                    Authorized by <strong className="text-[#121212] dark:text-[#FAF8F5]">{cert.issuer}</strong> • Issued on <strong>{cert.date}</strong>
                  </p>

                  <p className="font-sans text-[12px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed mt-2">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2.5">
                    {(cert.skills || []).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono font-medium text-[#4A453E] dark:text-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#252528] px-2 py-0.5 border border-[#121212]/15 dark:border-[#383530]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#121212]/10 dark:border-[#383530] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#9A9188]">
                    ISSUED BY {cert.platform?.toUpperCase() || cert.issuer.toUpperCase()} • VERIFIED ONLINE
                  </span>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 px-3.5 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors font-mono text-[10px] font-bold tracking-[0.14em] uppercase cursor-pointer group w-fit shadow-xs"
                    >
                      <span>VERIFY CERTIFICATE</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          07. FOOTER CTA & TRANSMISSION
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={25}>
        <div className="w-full flex flex-col items-center text-center pt-4 pb-4">
          <p className="text-[12px] sm:text-[13px] font-mono tracking-[0.28em] text-[#121212] dark:text-[#FAF8F5] uppercase font-bold mb-3.5">
            LET&apos;S BUILD SOMETHING AMAZING TOGETHER
          </p>

          <div className="w-full max-w-[580px] flex items-center justify-center space-x-3 my-1">
            <div className="flex-1 flex items-center h-[2px]">
              <div className="w-2 h-2 rounded-full bg-[#121212] dark:bg-[#D4AF37] shrink-0" />
              <div className="w-full h-[1.5px] bg-[#121212] dark:bg-[#383530]" />
            </div>

            <button
              onClick={() => {
                if (onOpenContact) onOpenContact();
              }}
              className="px-6 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11.5px] font-bold tracking-[0.22em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              INITIATE TRANSMISSION
            </button>

            <div className="flex-1 flex items-center h-[2px]">
              <div className="w-full h-[1.5px] bg-[#121212] dark:bg-[#383530]" />
              <div className="w-2 h-2 rounded-full bg-[#121212] dark:bg-[#D4AF37] shrink-0" />
            </div>
          </div>

          <div className="w-full max-w-4xl mt-6 pt-5 border-t border-[#121212]/15 dark:border-[#383530]">
            <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block mb-3 text-center">
              VERIFIED DIRECT CHANNELS &amp; PROFILES
            </span>
            <SocialLinksStrip variant="full" />
          </div>

          <div className="flex items-center space-x-4 mt-6 text-[#121212] dark:text-[#FAF8F5]">
            <span className="font-script text-2xl text-[#B8860B] dark:text-[#D4AF37] font-bold">
              {profile.signatureText || profile.name}
            </span>
          </div>
        </div>
      </ScrollReveal>
    </motion.div>
  );
};
