"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Code,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  Activity,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { CornerFlourish } from "../CornerFlourish";
import { ProjectItem } from "@/types/cms";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!isOpen || !project) return null;

  // Combine cover image and gallery screenshots into one viewable collection
  const allImages: string[] = [];
  if (project.thumbnail) allImages.push(project.thumbnail);
  if (project.gallery && Array.isArray(project.gallery)) {
    project.gallery.forEach((img) => {
      if (img && !allImages.includes(img)) allImages.push(img);
    });
  }

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#121212]/80 dark:bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-4xl max-h-[96vh] sm:max-h-[92vh] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] shadow-2xl overflow-hidden flex flex-col transition-colors duration-300"
        >
          {/* Corner Flourishes (Desktop only) */}
          <div className="absolute -top-[1px] -left-[1px] z-30 pointer-events-none hidden sm:block">
            <CornerFlourish position="top-left" size={32} />
          </div>
          <div className="absolute -top-[1px] -right-[1px] z-30 pointer-events-none hidden sm:block">
            <CornerFlourish position="top-right" size={32} />
          </div>
          <div className="absolute -bottom-[1px] -left-[1px] z-30 pointer-events-none hidden sm:block">
            <CornerFlourish position="bottom-left" size={32} />
          </div>
          <div className="absolute -bottom-[1px] -right-[1px] z-30 pointer-events-none hidden sm:block">
            <CornerFlourish position="bottom-right" size={32} />
          </div>

          {/* Modal Header */}
          <div className="w-full border-b border-[#121212] dark:border-[#383530] px-3.5 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between bg-[#FAF8F5] dark:bg-[#18181A] transition-colors duration-300 shrink-0 z-20">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-[#121212] dark:bg-[#D4AF37]" />
              <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                SPECIFICATION // {project.category.toUpperCase()}
              </span>
              {project.featured && (
                <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[9px] font-mono font-bold text-[#B8860B] dark:text-[#D4AF37]">
                  ★ FEATURED
                </span>
              )}
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1 border border-transparent hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#F5F0EE] dark:hover:bg-[#252528] text-[#121212] dark:text-[#FAF8F5] transition-all cursor-pointer rounded-xs"
            >
              <X size={16} />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-5 sm:p-7 space-y-6 flex-1">
            {/* Project Title & Meta Banner */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#D4AF37]">
                  CATEGORY: {project.category.toUpperCase()}
                </span>
                <div className="flex items-center space-x-1.5 text-[11px] font-mono font-bold text-[#6B655D] dark:text-[#9A9188]">
                  <Calendar size={13} className="text-[#121212] dark:text-[#D4AF37]" />
                  <span>COMPLETED: {project.year}</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight">
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="font-mono text-[12px] sm:text-[13px] text-[#6B655D] dark:text-[#D4AF37] font-semibold mt-1">
                  {project.subtitle}
                </p>
              )}
            </div>

            {/* Visual Showcase (Cover & Gallery Screenshots) */}
            {allImages.length > 0 && (
              <div className="border border-[#121212]/30 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-3 sm:p-4 relative">
                {/* Main Screen Preview */}
                <div className="relative aspect-[16/9] w-full bg-[#121212]/5 dark:bg-black/40 overflow-hidden border border-[#121212]/15 dark:border-[#383530] group">
                  <Image
                    src={allImages[activeImageIndex]}
                    alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                    fill
                    sizes="(max-width: 900px) 100vw, 850px"
                    className="object-cover cursor-pointer group-hover:scale-[1.015] transition-transform duration-500"
                    onClick={() => setLightboxImage(allImages[activeImageIndex])}
                  />

                  {/* Expand button overlay */}
                  <button
                    onClick={() => setLightboxImage(allImages[activeImageIndex])}
                    className="absolute top-2.5 right-2.5 p-1.5 bg-black/70 hover:bg-black text-white rounded-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    title="Expand Fullscreen"
                  >
                    <Maximize2 size={14} />
                  </button>

                  {/* Navigation Arrows if multiple screenshots */}
                  {allImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrevImage();
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNextImage();
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}

                  {/* Image Counter Badge */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/75 backdrop-blur-xs text-white font-mono text-[10px] font-bold rounded-xs">
                    {activeImageIndex + 1} / {allImages.length}
                  </div>
                </div>

                {/* Thumbnails Row if multiple */}
                {allImages.length > 1 && (
                  <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
                    {allImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 sm:w-24 aspect-[16/9] shrink-0 border-2 overflow-hidden cursor-pointer transition-all ${
                          activeImageIndex === idx
                            ? "border-[#121212] dark:border-[#D4AF37] scale-[1.03]"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt="thumbnail"
                          fill
                          sizes="100px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Performance & Metrics Banner */}
            {project.metrics && (
              <div className="flex items-center space-x-2.5 p-3 border-l-2 border-[#121212] dark:border-[#D4AF37] bg-[#FAF8F5] dark:bg-[#18181A] border-y border-r border-[#121212]/15 dark:border-[#383530]">
                <Activity size={15} className="text-[#121212] dark:text-[#D4AF37] shrink-0" />
                <span className="font-mono text-[11.5px] sm:text-[12px] font-semibold text-[#121212] dark:text-[#FAF8F5]">
                  {project.metrics}
                </span>
              </div>
            )}

            {/* Technical Overview & Architecture Breakdown */}
            <div className="space-y-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                01. ARCHITECTURE &amp; OVERVIEW
              </span>
              <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#2D2A26] dark:text-[#EAE4DC] leading-[1.7] whitespace-pre-line">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                  02. KEY SYSTEM HIGHLIGHTS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start space-x-2 p-2.5 border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5"
                      />
                      <span className="font-sans text-[12.5px] text-[#2D2A26] dark:text-[#C5BEB4]">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technology Stack Grid */}
            <div className="space-y-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                03. TECHNOLOGY ARSENAL
              </span>
              <div className="flex flex-wrap gap-2">
                {(project.stack || []).map((tech, i) => (
                  <span
                    key={i}
                    className="flex items-center space-x-1.5 px-3 py-1 font-mono text-[11px] sm:text-[11.5px] font-semibold bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5]"
                  >
                    <Layers size={11} className="text-[#6B655D] dark:text-[#D4AF37]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Sticky Footer Links */}
          <div className="w-full border-t border-[#121212] dark:border-[#383530] px-3.5 sm:px-6 py-2.5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2.5 bg-[#FAF8F5] dark:bg-[#18181A] shrink-0 transition-colors duration-300">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-4 py-2 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors cursor-pointer rounded-xs shadow-xs"
                >
                  <span>LIVE SYSTEM</span>
                  <ExternalLink size={12} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-4 py-2 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:border-[#8B5A2B] dark:hover:border-[#D4AF37] transition-colors cursor-pointer rounded-xs"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>SOURCE CODE</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="font-mono text-[11px] font-bold text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] tracking-[0.16em] uppercase transition-colors cursor-pointer"
            >
              CLOSE [ESC]
            </button>
          </div>
        </motion.div>

        {/* Fullscreen Lightbox Zoom if an image is expanded */}
        {lightboxImage && (
          <div
            className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 p-2 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>
            <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center">
              <Image
                src={lightboxImage}
                alt="Fullscreen screenshot preview"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
