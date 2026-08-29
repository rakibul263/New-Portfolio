"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowLeft, Filter, Eye, Sparkles } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProjectDetailModal } from "@/components/modals/ProjectDetailModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialLinksStrip } from "@/components/SocialLinksStrip";
import { ProjectItem } from "@/types/cms";

interface ProjectsPageViewProps {
  onNavigateHome?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onOpenContact?: () => void;
}

export const ProjectsPageView: React.FC<ProjectsPageViewProps> = ({
  onNavigateHome,
  onOpenContact,
}) => {
  const { data } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const allProjects = data.projects.filter((p) => p.published !== false);

  const categories = [
    { id: "all", label: "ALL BUILDS", count: allProjects.length },
    { id: "fullstack", label: "FULL-STACK", count: allProjects.filter((p) => p.category === "fullstack").length },
    { id: "ai", label: "AI & AGENTS", count: allProjects.filter((p) => p.category === "ai").length },
    { id: "backend", label: "BACKEND & APIS", count: allProjects.filter((p) => p.category === "backend").length },
    { id: "frontend", label: "FRONTEND & UI", count: allProjects.filter((p) => p.category === "frontend").length },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full flex flex-col space-y-8 sm:space-y-10 pb-8 pt-0 select-none transition-colors duration-300"
    >
      {/* 01. NAVIGATION BREADCRUMB & HEADER */}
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
            DIRECTORY // 03. PROJECTS ARCHIVE
          </span>
        </div>

        <div className="flex items-center space-x-2 text-[10.5px] font-mono font-bold text-[#6B655D] dark:text-[#9A9188]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
          <span className="text-[#121212] dark:text-[#FAF8F5]">{allProjects.length} PRODUCTION DEPLOYMENTS</span>
        </div>
      </div>

      {/* 02. HERO BANNER & STATS */}
      <section className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-7 relative shadow-xs transition-colors duration-300">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <div className="px-3 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
              03. PROJECTS ARCHIVE // FULL PORTFOLIO
            </span>
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-1 pb-4 border-b border-[#D5CEBE] dark:border-[#383530] transition-colors duration-300">
          <div className="max-w-2xl">
            <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#B8860B] dark:text-[#D4AF37] uppercase block mb-1">
              ENGINEERED SYSTEMS &amp; PRODUCTION APPS
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#121212] dark:text-[#FAF8F5] leading-tight tracking-tight">
              Software Architecture &amp; Project Catalog
            </h1>
            <p className="font-sans text-[13.5px] sm:text-[14px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed mt-2.5">
              A comprehensive showcase of production-ready REST APIs, full-stack marketplace systems, scalable backend architectures, and distributed services.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                if (onOpenContact) onOpenContact();
              }}
              className="px-4 py-2 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors cursor-pointer"
            >
              HIRE ME FOR A PROJECT
            </button>
          </div>
        </div>

        {/* 4 Stats Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          <div className="p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col transition-colors duration-300">
            <span className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5]">
              {String(allProjects.length).padStart(2, "0")}
            </span>
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#6B655D] dark:text-[#D4AF37] uppercase mt-0.5">
              Production Builds
            </span>
          </div>

          <div className="p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col transition-colors duration-300">
            <span className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5]">04</span>
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#6B655D] dark:text-[#D4AF37] uppercase mt-0.5">
              Core Tech Domains
            </span>
          </div>

          <div className="p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col transition-colors duration-300">
            <span className="font-serif text-2xl font-bold text-[#16A34A] dark:text-[#4ADE80]">99.9%</span>
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#6B655D] dark:text-[#9A9188] uppercase mt-0.5">
              Uptime Reliability
            </span>
          </div>

          <div className="p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] flex flex-col transition-colors duration-300">
            <span className="font-serif text-2xl font-bold text-[#B8860B] dark:text-[#D4AF37]">100%</span>
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#6B655D] dark:text-[#9A9188] uppercase mt-0.5">
              Clean Architecture
            </span>
          </div>
        </div>
      </section>

      {/* 03. CATEGORY FILTER TABS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#121212] dark:border-[#383530] pb-3 transition-colors duration-300">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="flex items-center space-x-1 font-mono text-[11px] font-bold tracking-[0.16em] text-[#6B655D] dark:text-[#D4AF37] uppercase mr-1 shrink-0">
            <Filter size={12} />
            <span>FILTER:</span>
          </span>

          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-all rounded-xs cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] shadow-xs"
                    : "bg-[#F5F0EE] dark:bg-[#141416] text-[#554F47] dark:text-[#C5BEB4] hover:bg-[#EAE4D9] dark:hover:bg-[#252528] hover:text-[#121212] dark:hover:text-[#FAF8F5] border border-[#121212]/10 dark:border-[#383530]"
                }`}
              >
                <span>{cat.label}</span>
                <span className="ml-1.5 text-[9.5px] opacity-75 font-normal">
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] shrink-0">
          SHOWING <strong>{filteredProjects.length}</strong> OF {allProjects.length} PROJECTS
        </span>
      </div>

      {/* 04. COMPREHENSIVE PROJECT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <ScrollReveal
            key={project.id}
            delay={(idx % 4) * 0.08}
            distance={30}
            className="h-full"
          >
            <div className="h-full border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-6 flex flex-col justify-between hover:shadow-xl dark:hover:shadow-[0_12px_40px_rgba(212,175,55,0.08)] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37]/60 transition-all relative group">
              <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#121212] dark:border-[#D4AF37]" />

              <div>
                {/* Optional Cover Banner if set */}
                {project.thumbnail && (
                  <Link
                    href={`/projects/${project.slug || project.id}`}
                    className="relative w-full aspect-[16/9] mb-4 overflow-hidden border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] cursor-pointer group/img block"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 500px"
                      className="object-cover group-hover/img:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1 bg-black/80 text-white font-mono text-[10.5px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                        <Eye size={12} />
                        <span>VIEW SYSTEM DETAILS</span>
                      </span>
                    </div>
                  </Link>
                )}

                <div className="flex items-center justify-between mb-2.5 flex-wrap gap-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#D4AF37]">
                    {project.category.toUpperCase()}
                  </span>

                  <div className="flex items-center space-x-2">
                    {project.featured && (
                      <span className="text-[9.5px] font-mono font-bold uppercase px-2 py-0.5 bg-[#B8860B]/10 border border-[#B8860B]/30 text-[#B8860B] dark:text-[#D4AF37]">
                        ★ FEATURED
                      </span>
                    )}
                    <span className="text-[10.5px] font-mono text-[#6B655D] dark:text-[#9A9188] font-bold">
                      {project.year}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/projects/${project.slug || project.id}`}
                  className="font-mono text-[14.5px] sm:text-[16px] font-bold tracking-[0.1em] text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] cursor-pointer transition-colors leading-snug block"
                >
                  {project.title}
                </Link>
                {project.subtitle && (
                  <p className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] font-semibold mt-0.5 mb-2.5">
                    {project.subtitle}
                  </p>
                )}

                <p className="text-[13px] sm:text-[13.5px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.6] mb-3.5 line-clamp-3">
                  {project.longDescription || project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="mb-4 bg-[#F5F0EE] dark:bg-[#141416] p-3 border border-[#121212]/15 dark:border-[#383530] space-y-1.5">
                    <span className="font-mono text-[9.5px] font-bold text-[#6B655D] dark:text-[#D4AF37] tracking-wider uppercase block mb-1">
                      CORE SYSTEM HIGHLIGHTS:
                    </span>
                    {project.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-start space-x-1.5 text-[11.5px] font-sans text-[#4A453E] dark:text-[#C5BEB4]">
                        <span className="text-[#16A34A] dark:text-[#4ADE80] font-bold shrink-0 mt-0.5">✓</span>
                        <span className="line-clamp-1">{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(project.stack || []).map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] sm:text-[10.5px] font-mono px-2 py-0.5 bg-[#EAE4D9] dark:bg-[#252528] text-[#121212] dark:text-[#FAF8F5] rounded-xs font-semibold border border-[#121212]/10 dark:border-[#383530]"
                    >
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3.5 border-t border-[#D5CEBE] dark:border-[#383530]">
                <div className="flex items-center space-x-3">
                  <Link
                    href={`/projects/${project.slug || project.id}`}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors cursor-pointer"
                  >
                    <Eye size={12} />
                    <span>VIEW DETAILS</span>
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#EAE4D9] dark:hover:bg-[#252528] transition-colors group/btn cursor-pointer"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>

                <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#9A9188] font-bold uppercase hidden sm:inline">
                  VERIFIED ARCHITECTURE
                </span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 05. FOOTER CTA & TRANSMISSION */}
      <div className="w-full flex flex-col items-center text-center pt-6 pb-4">
        <p className="text-[12px] sm:text-[13px] font-mono tracking-[0.28em] text-[#121212] dark:text-[#FAF8F5] uppercase font-bold mb-3.5">
          HAVE A SYSTEM TO ARCHITECT OR BUILD?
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
            className="px-6 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] font-mono text-[11.5px] font-bold tracking-[0.22em] uppercase transition-colors shadow-sm shrink-0 cursor-pointer"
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
            {data.profile.signatureText || data.profile.name || "Rakibul Hasan"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
