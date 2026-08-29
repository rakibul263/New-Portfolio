"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  FolderGit2,
  Calendar,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Share2,
  Check,
  Cpu,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { ProjectItem } from "@/types/cms";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CornerFlourish } from "@/components/CornerFlourish";
import { SocialLinksStrip } from "@/components/SocialLinksStrip";
import { usePortfolioData } from "@/context/PortfolioDataContext";

interface ProjectDetailPageViewProps {
  project: ProjectItem;
  onOpenContact?: () => void;
}

export const ProjectDetailPageView: React.FC<ProjectDetailPageViewProps> = ({
  project,
  onOpenContact,
}) => {
  const { data } = usePortfolioData();
  const allProjects = data.projects.filter((p) => p.published !== false);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Combine cover thumbnail + gallery screenshots
  const allImages = [
    ...(project.thumbnail ? [project.thumbnail] : []),
    ...(project.gallery || []),
  ];

  // If no images exist, fallback
  const displayImages =
    allImages.length > 0
      ? allImages
      : ["/Hero_Section_Photo_Solid.png"];

  // Find next and previous projects
  const currentIndex = allProjects.findIndex((p) => (p.slug || p.id) === (project.slug || project.id));
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full flex flex-col space-y-8 sm:space-y-10 pb-12 pt-0 select-none transition-colors duration-300"
    >
      {/* ─────────────────────────────────────────────────────────────
          TOP NAVIGATION & BREADCRUMBS
          ───────────────────────────────────────────────────────────── */}
      <div className="w-full flex items-center justify-between border-b border-[#121212]/15 dark:border-[#383530] pb-4 pt-1 flex-wrap gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center space-x-2 text-[11px] sm:text-[11.5px] font-mono font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] transition-colors uppercase group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO PROJECTS ARCHIVE</span>
        </Link>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] font-mono text-[10.5px] font-bold tracking-wider hover:bg-[#EAE4D9] dark:hover:bg-[#252528] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check size={12} className="text-green-500" />
                <span>COPIED LINK</span>
              </>
            ) : (
              <>
                <Share2 size={12} />
                <span>SHARE SYSTEM</span>
              </>
            )}
          </button>

          <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] uppercase">
            REF: #{project.slug || project.id}
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          01. PROJECT HEADER & HERO BANNER
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal distance={25}>
        <section className="relative border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-8 shadow-xs transition-colors duration-300">
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#121212] dark:border-[#D4AF37]" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#121212] dark:border-[#D4AF37]" />

          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2 flex-wrap gap-2">
              <span className="px-2.5 py-0.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 border border-[#121212]/20 dark:border-[#383530] text-[#6B655D] dark:text-[#D4AF37] font-mono text-[10px] font-bold tracking-wider uppercase">
                YEAR: {project.year || "2025"}
              </span>
              {project.featured && (
                <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/30 text-[#8B5A2B] dark:text-[#D4AF37] font-mono text-[9.5px] font-bold tracking-widest uppercase">
                  ★ FEATURED SYSTEM
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight leading-[1.15]">
              {project.title}
            </h1>

            {project.subtitle && (
              <p className="font-mono text-[13px] sm:text-[14px] text-[#8B5A2B] dark:text-[#D4AF37] font-semibold tracking-wide">
                {project.subtitle}
              </p>
            )}

            <p className="font-sans text-[14px] sm:text-[15px] text-[#4A453E] dark:text-[#C5BEB4] leading-relaxed max-w-3xl">
              {project.description}
            </p>

            {/* Action Buttons */}
            <div className="pt-3 flex items-center space-x-3 flex-wrap gap-y-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-all font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase shadow-xs group"
                >
                  <span>LIVE PRODUCTION SYSTEM</span>
                  <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] hover:bg-[#EAE4D9] dark:hover:bg-[#252528] transition-all font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase group"
                >
                  <FolderGit2 size={14} />
                  <span>SOURCE REPOSITORY</span>
                </a>
              )}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          02. SCREENSHOTS & COVER PHOTO GALLERY CAROUSEL
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.05} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-4 sm:p-6 shadow-xs relative transition-colors duration-300">
          <div className="flex items-center justify-between mb-3.5 pb-2 border-b border-[#121212]/15 dark:border-[#383530]">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[10.5px] sm:text-[11px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                SYSTEM INTERFACE &amp; SCREENSHOT TELEMETRY ({activeImageIndex + 1}/{displayImages.length})
              </span>
            </div>

            <button
              onClick={() => setLightboxOpen(true)}
              className="p-1.5 border border-[#121212]/20 dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] hover:bg-[#121212] hover:text-white dark:hover:bg-white dark:hover:text-black text-[#121212] dark:text-[#FAF8F5] transition-colors cursor-pointer"
              title="Expand Fullscreen Lightbox"
            >
              <Maximize2 size={14} />
            </button>
          </div>

          {/* Main Display Image */}
          <div className="relative w-full aspect-[16/9] bg-black/5 dark:bg-black/40 border border-[#121212]/20 dark:border-[#383530] overflow-hidden group">
            <Image
              src={displayImages[activeImageIndex]}
              alt={`${project.title} screenshot ${activeImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1000px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01] cursor-pointer"
              onClick={() => setLightboxOpen(true)}
            />

            {/* Nav Arrows */}
            {displayImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex((prev) =>
                      prev === 0 ? displayImages.length - 1 : prev - 1
                    );
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#121212]/80 hover:bg-[#121212] text-white backdrop-blur-xs border border-white/20 transition-all cursor-pointer"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex((prev) =>
                      prev === displayImages.length - 1 ? 0 : prev + 1
                    );
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#121212]/80 hover:bg-[#121212] text-white backdrop-blur-xs border border-white/20 transition-all cursor-pointer"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails Row */}
          {displayImages.length > 1 && (
            <div className="flex items-center space-x-2.5 overflow-x-auto pt-3 pb-1 scrollbar-thin">
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 sm:w-24 aspect-[16/9] shrink-0 border-2 overflow-hidden transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "border-[#121212] dark:border-[#D4AF37] opacity-100 ring-2 ring-[#D4AF37]/30"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumb ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          03. TECH STACK & ARCHITECTURAL SPECS
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.08} distance={30}>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Key Technologies */}
          <div className="md:col-span-2 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-6 shadow-xs">
            <div className="flex items-center space-x-2 mb-3">
              <Cpu size={16} className="text-[#121212] dark:text-[#D4AF37]" />
              <h2 className="font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                KEY TECHNOLOGIES &amp; ARSENAL
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(project.stack || []).map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] font-mono text-[11.5px] font-semibold text-[#121212] dark:text-[#FAF8F5] rounded-xs shadow-2xs hover:border-[#D4AF37] transition-colors"
                >
                  #{tech}
                </span>
              ))}
            </div>
          </div>

          {/* Performance & Status */}
          <div className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Activity size={15} className="text-[#16A34A] dark:text-[#4ADE80] animate-pulse" />
                <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                  SYSTEM TELEMETRY
                </h3>
              </div>
              <p className="font-mono text-[12px] font-semibold text-[#121212] dark:text-[#FAF8F5] border-l-2 border-[#121212] dark:border-[#D4AF37] pl-2.5 py-0.5">
                {project.metrics || "99.99% Uptime • High-Throughput Production Ready"}
              </p>
            </div>

            <div className="pt-2 border-t border-[#121212]/15 dark:border-[#383530] flex items-center justify-between text-[10.5px] font-mono text-[#6B655D] dark:text-[#9A9188]">
              <span>STATUS: LIVE &amp; ACTIVE</span>
              <ShieldCheck size={14} className="text-[#16A34A] dark:text-[#4ADE80]" />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          04. ABOUT THE PROJECT & ARCHITECTURAL OVERVIEW
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.1} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 shadow-xs relative">
          <div className="flex items-center space-x-2 mb-3">
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            <h2 className="font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
              PROJECT OVERVIEW &amp; SYSTEM ARCHITECTURE
            </h2>
          </div>

          <div className="font-sans text-[13.5px] sm:text-[14px] text-[#4A453E] dark:text-[#C5BEB4] leading-[1.8] space-y-3.5">
            <p>{project.longDescription || project.description}</p>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          05. KEY FEATURES & CAPABILITIES
          ───────────────────────────────────────────────────────────── */}
      {project.highlights && project.highlights.length > 0 && (
        <ScrollReveal delay={0.12} distance={30}>
          <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 shadow-xs">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles size={16} className="text-[#B8860B] dark:text-[#D4AF37]" />
              <h2 className="font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                KEY FEATURES &amp; SYSTEM HIGHLIGHTS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {project.highlights.map((feat, i) => (
                <div
                  key={i}
                  className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex items-start space-x-3 hover:border-[#121212]/40 dark:hover:border-[#D4AF37] transition-colors"
                >
                  <CheckCircle2 size={16} className="text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                  <span className="font-sans text-[12.5px] sm:text-[13px] text-[#2D2A26] dark:text-[#EDE6DE] font-medium leading-relaxed">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ─────────────────────────────────────────────────────────────
          06. ENGINEERING CHALLENGES & SOLUTIONS
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.14} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 shadow-xs">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle size={16} className="text-[#B8860B] dark:text-[#D4AF37]" />
            <h2 className="font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
              ENGINEERING CHALLENGES &amp; ARCHITECTURAL SOLUTIONS
            </h2>
          </div>

          <div className="p-4 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530]">
            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#3D3934] dark:text-[#C5BEB4] leading-[1.8]">
              {project.challenges ||
                "Designing high-concurrency microservices and real-time state synchronization required granular caching invalidation rules, distributed database transactions, and resilient error recovery protocols."}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          07. FUTURE ROADMAP & TECHNICAL IMPROVEMENTS
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.16} distance={30}>
        <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 shadow-xs">
          <div className="flex items-center space-x-2 mb-3">
            <Terminal size={16} className="text-[#121212] dark:text-[#FAF8F5]" />
            <h2 className="font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
              FUTURE ROADMAP &amp; PLANNED IMPROVEMENTS
            </h2>
          </div>

          <div className="p-4 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530]">
            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#3D3934] dark:text-[#C5BEB4] leading-[1.8]">
              {project.futureImprovements ||
                "Upcoming milestones include edge-caching layer integration, multi-region distributed read replicas, automated end-to-end stress testing, and real-time analytics streaming."}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          08. NEXT & PREVIOUS PROJECT NAVIGATION
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal delay={0.18} distance={30}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {prevProject && (
            <Link
              href={`/projects/${prevProject.slug || prevProject.id}`}
              className="p-4 border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:border-[#121212] dark:hover:border-[#D4AF37] transition-all group flex flex-col justify-between space-y-1"
            >
              <div className="flex items-center space-x-1.5 text-[#6B655D] dark:text-[#9A9188] text-[10px] font-mono uppercase">
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS PROJECT</span>
              </div>
              <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#121212] dark:text-[#FAF8F5] group-hover:text-[#B8860B] dark:group-hover:text-[#D4AF37] transition-colors truncate">
                {prevProject.title}
              </span>
            </Link>
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug || nextProject.id}`}
              className="p-4 border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:border-[#121212] dark:hover:border-[#D4AF37] transition-all group flex flex-col justify-between space-y-1 text-right sm:items-end"
            >
              <div className="flex items-center space-x-1.5 text-[#6B655D] dark:text-[#9A9188] text-[10px] font-mono uppercase">
                <span>NEXT PROJECT</span>
                <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#121212] dark:text-[#FAF8F5] group-hover:text-[#B8860B] dark:group-hover:text-[#D4AF37] transition-colors truncate">
                {nextProject.title}
              </span>
            </Link>
          )}
        </div>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          09. FOOTER TRANSMISSION CALLOUT
          ───────────────────────────────────────────────────────────── */}
      <div className="w-full flex flex-col items-center text-center pt-4 pb-2">
        <p className="text-[12px] sm:text-[13px] font-mono tracking-[0.28em] text-[#121212] dark:text-[#FAF8F5] uppercase font-bold mb-3.5">
          INTERESTED IN COLLABORATING ON A SIMILAR SYSTEM?
        </p>

        <div className="w-full max-w-[580px] flex items-center justify-center space-x-3 my-1">
          <div className="flex-1 flex items-center h-[2px]">
            <div className="w-2 h-2 rounded-full bg-[#121212] dark:bg-[#D4AF37] shrink-0" />
            <div className="w-full h-[1.5px] bg-[#121212] dark:bg-[#383530]" />
          </div>

          <button
            onClick={onOpenContact}
            className="px-6 sm:px-8 py-3 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] hover:shadow-lg transition-all font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.2em] uppercase rounded-xs cursor-pointer"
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
      </div>

      {/* ─────────────────────────────────────────────────────────────
          LIGHTBOX FULLSCREEN MODAL
          ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl max-h-[92vh] flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute -top-10 right-0 p-2 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
                title="Close Fullscreen View"
              >
                <X size={24} />
              </button>

              <div className="relative w-full aspect-[16/9] max-h-[80vh] bg-black border border-white/20 overflow-hidden">
                <Image
                  src={displayImages[activeImageIndex]}
                  alt="Fullscreen screenshot"
                  fill
                  sizes="1200px"
                  className="object-contain"
                />
              </div>

              {displayImages.length > 1 && (
                <div className="flex items-center space-x-4 mt-4">
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? displayImages.length - 1 : prev - 1
                      )
                    }
                    className="p-2 border border-white/30 text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="font-mono text-white text-[12px] tracking-widest">
                    {activeImageIndex + 1} / {displayImages.length}
                  </span>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === displayImages.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="p-2 border border-white/30 text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
