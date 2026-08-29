"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code, Layers, Sparkles } from "lucide-react";
import { CornerFlourish } from "../CornerFlourish";

import { usePortfolioData } from "@/context/PortfolioDataContext";

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({ isOpen, onClose }) => {
  const { data } = usePortfolioData();
  const [filter, setFilter] = useState<string>("all");

  const projects = data.projects.filter((p) => p.published !== false);

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#121212]/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] shadow-2xl overflow-hidden flex flex-col transition-colors duration-300"
        >
          {/* Corner Flourishes */}
          <div className="absolute -top-[1px] -left-[1px] z-20 pointer-events-none">
            <CornerFlourish position="top-left" size={36} />
          </div>
          <div className="absolute -top-[1px] -right-[1px] z-20 pointer-events-none">
            <CornerFlourish position="top-right" size={36} />
          </div>
          <div className="absolute -bottom-[1px] -left-[1px] z-20 pointer-events-none">
            <CornerFlourish position="bottom-left" size={36} />
          </div>
          <div className="absolute -bottom-[1px] -right-[1px] z-20 pointer-events-none">
            <CornerFlourish position="bottom-right" size={36} />
          </div>

          {/* Modal Header */}
          <div className="w-full border-b border-[#121212] dark:border-[#383530] px-6 py-4 flex items-center justify-between bg-[#FAF8F5] dark:bg-[#18181A] transition-colors duration-300">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                03. WORK // FEATURED PROJECTS
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] hover:bg-[#121212] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          {/* Category Filter Bar */}
          <div className="px-6 py-3 border-b border-[#D5CEBE] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] flex items-center space-x-2 sm:space-x-4 overflow-x-auto text-[10.5px] font-mono font-bold tracking-[0.16em]">
            {(["all", "fullstack", "frontend", "backend"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 uppercase rounded-xs transition-colors cursor-pointer ${
                  filter === cat
                    ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212]"
                    : "text-[#6B655D] dark:text-[#C5BEB4] hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#EAE4D9] dark:hover:bg-[#252528]"
                }`}
              >
                {cat === "all" ? "ALL PROJECTS" : cat}
              </button>
            ))}
          </div>

          {/* Modal Body / Project Grid */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 flex flex-col justify-between hover:shadow-md dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all relative group"
                >
                  {/* Decorative corner tick */}
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#121212] dark:border-[#D4AF37]" />

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-mono text-[12px] sm:text-[13px] font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5]">
                        {project.title}
                      </h4>
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#D4AF37]">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-[11.5px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.5] mb-4">
                      {project.description}
                    </p>

                    <div className="text-[9.5px] font-mono text-[#6B655D] dark:text-[#D4AF37] mb-3 border-l-2 border-[#121212] dark:border-[#D4AF37] pl-2">
                      {project.metrics}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.stack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-[9px] font-mono px-2 py-0.5 bg-[#EAE4D9] dark:bg-[#252528] text-[#121212] dark:text-[#FAF8F5] rounded-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 pt-3 border-t border-[#D5CEBE] dark:border-[#383530]">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-[10.5px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] transition-colors"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink size={11} />
                    </a>
                    <span className="text-[#6B655D] dark:text-[#9A9188]">/</span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-[10.5px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      <span>SOURCE</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3 border-t border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-between text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188]">
            <span>ENGINEERED FOR SCALE &amp; IMPACT</span>
            <span>SHUVO.PORTFOLIO // v2.0</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
