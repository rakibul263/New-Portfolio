"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Eye } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProjectDetailModal } from "@/components/modals/ProjectDetailModal";
import { ProjectItem } from "@/types/cms";

interface ProjectsSectionProps {
  onViewMore?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onViewMore }) => {
  const { data } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const allProjects = data.projects.filter((p) => p.published !== false);

  // On the home page preview, display only top 2 featured projects
  const previewProjects = allProjects.slice(0, 2);

  return (
    <section id="projects" className="w-full py-4 sm:py-6 select-none">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-3 border-b border-[#121212] dark:border-[#383530] transition-colors duration-300">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-[11.5px] sm:text-[13px] font-bold tracking-[0.25em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
              03. PORTFOLIO PROJECTS
            </span>
            <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[9.5px] font-mono font-bold text-[#B8860B] dark:text-[#D4AF37]">
              FEATURED PREVIEW (2 OF {allProjects.length})
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#121212] dark:text-[#FAF8F5] tracking-wide mt-1">
            FEATURED PROJECTS
          </h2>
        </div>

        <Link
          href="/projects"
          className="mt-3 sm:mt-0 flex items-center space-x-2 text-[12px] sm:text-[13px] font-mono font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] transition-colors self-start sm:self-auto cursor-pointer group"
        >
          <span>EXPLORE ALL ({allProjects.length})</span>
          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      {/* Projects Grid (2 Featured Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {previewProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 18,
              mass: 0.8,
              delay: idx * 0.12,
            }}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-6 flex flex-col justify-between hover:shadow-xl dark:hover:shadow-[0_12px_40px_rgba(212,175,55,0.08)] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37]/60 transition-colors relative group"
          >
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#121212] dark:border-[#D4AF37]" />

            <div>
              {/* Cover Banner if available */}
              {project.thumbnail && (
                <Link
                  href={`/projects/${project.slug || project.id}`}
                  className="relative w-full aspect-[16/9] mb-4 overflow-hidden border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] cursor-pointer group/thumb block"
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover group-hover/thumb:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3 py-1 bg-black/80 text-white font-mono text-[10.5px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                      <Eye size={12} />
                      <span>VIEW PROJECT PAGE</span>
                    </span>
                  </div>
                </Link>
              )}

              <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
                <Link
                  href={`/projects/${project.slug || project.id}`}
                  className="font-mono text-[13.5px] sm:text-[15px] font-bold tracking-[0.12em] text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] cursor-pointer transition-colors"
                >
                  {project.title}
                </Link>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#D4AF37] font-bold">
                  {project.category}
                </span>
              </div>

              <p className="text-[13px] sm:text-[13.5px] md:text-[14px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.6] mb-3.5">
                {project.description}
              </p>

              {project.metrics && (
                <div className="text-[11px] sm:text-[11.5px] font-mono text-[#6B655D] dark:text-[#D4AF37] mb-3.5 border-l-2 border-[#121212] dark:border-[#D4AF37] pl-2.5">
                  {project.metrics}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mb-5">
                {(project.stack || []).map((t, i) => (
                  <span
                    key={i}
                    className="text-[10.5px] sm:text-[11px] font-mono px-2.5 py-1 bg-[#EAE4D9] dark:bg-[#252528] text-[#121212] dark:text-[#FAF8F5] rounded-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3.5 border-t border-[#D5CEBE] dark:border-[#383530] flex-wrap gap-2">
              <div className="flex items-center space-x-2.5">
                <Link
                  href={`/projects/${project.slug || project.id}`}
                  className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.14em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] hover:shadow-md transition-all cursor-pointer group/btn"
                >
                  <Eye size={12} className="group-hover/btn:scale-110 transition-transform" />
                  <span>VIEW DETAILS</span>
                  <span className="group-hover/btn:translate-x-0.5 transition-transform text-[12px]">→</span>
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#EAE4D9] dark:hover:bg-[#252528] transition-colors group/btn"
                  >
                    <span>LIVE</span>
                    <ExternalLink size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                )}
              </div>

              <span className="text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188] font-bold">
                YEAR: {project.year}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Prominent View More Action Footer */}
      <div className="mt-8 pt-4 flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-[640px] flex items-center justify-center space-x-3 mb-3">
          <div className="flex-1 flex items-center h-[1px] bg-[#121212]/20 dark:bg-[#FAF8F5]/20">
            <div className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-[#D4AF37] shrink-0" />
            <div className="w-full h-[1px] bg-[#121212] dark:bg-[#FAF8F5]/40" />
          </div>

          <Link
            href="/projects"
            onClick={() => {
              if (onViewMore) onViewMore();
            }}
            className="px-6 sm:px-8 py-3 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] hover:shadow-xl transition-all font-mono text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.2em] uppercase cursor-pointer shadow-md flex items-center space-x-2.5 group"
          >
            <span className="text-[#FAF8F5] dark:text-[#121212]">VIEW ALL {allProjects.length} PROJECTS IN CATALOG</span>
            <span className="text-[#FAF8F5] dark:text-[#121212] group-hover:translate-x-1.5 transition-transform text-[14px]">→</span>
          </Link>

          <div className="flex-1 flex items-center h-[1px] bg-[#121212]/20 dark:bg-[#FAF8F5]/20">
            <div className="w-full h-[1px] bg-[#121212] dark:bg-[#FAF8F5]/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-[#D4AF37] shrink-0" />
          </div>
        </div>

        <p className="text-[11px] font-mono text-[#6B655D] dark:text-[#C5BEB4]">
          Full-stack platforms • Cloud logistics • Healthcare booking • E-Commerce • APIs
        </p>
      </div>
    </section>
  );
};
