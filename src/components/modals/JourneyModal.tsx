"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Award, Briefcase, GraduationCap, Compass } from "lucide-react";
import { CornerFlourish } from "../CornerFlourish";

interface JourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const JourneyModal: React.FC<JourneyModalProps> = ({
  isOpen,
  onClose,
  title = "05. JOURNEY // CAREER TRAJECTORY",
}) => {
  const milestones = [
    {
      year: "2024 — PRESENT",
      role: "Lead Full Stack Engineer",
      company: "Modern Web & Cloud Systems",
      desc: "Architecting enterprise SaaS platforms, AI workflow pipelines, and managing full lifecycle Next.js & Node.js infrastructure for global clients.",
    },
    {
      year: "2022 — 2024",
      role: "Senior Full Stack Developer",
      company: "Digital Product Studio",
      desc: "Delivered 30+ production web applications, led front-end performance audits (achieving 100/100 Core Web Vitals), and scaled microservices APIs.",
    },
    {
      year: "2020 — 2022",
      role: "Full Stack Software Developer",
      company: "Tech Solutions Inc.",
      desc: "Engineered responsive web applications using MERN stack, built RESTful and GraphQL APIs, and implemented automated CI/CD testing suites.",
    },
    {
      year: "2018 — 2020",
      role: "B.Sc. in Computer Science & Engineering",
      company: "University Academic Focus",
      desc: "Specialized in Distributed Computing, Data Structures & Algorithms, Software Architecture, and Database Management Systems.",
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#121212]/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] shadow-2xl overflow-hidden flex flex-col transition-colors duration-300"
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
                {title}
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

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Bio Card */}
            <div className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5">
              <h4 className="font-mono text-[11.5px] font-bold tracking-[0.18em] text-[#121212] dark:text-[#FAF8F5] mb-2 uppercase">
                PHILOSOPHY &amp; BACKGROUND
              </h4>
              <p className="text-[12px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.55]">
                I am Rakibul Shuvo, a Full Stack Developer driven by the art of turning complex problems into elegant, resilient digital experiences. With 5+ years of engineering experience across the full modern web stack, I combine technical discipline with sharp UX sensibility.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 before:w-[1px] before:bg-[#121212] dark:before:bg-[#383530]">
              {milestones.map((m, idx) => (
                <div key={idx} className="relative flex items-start space-x-4 pl-6">
                  {/* Timeline Dot */}
                  <div className="absolute left-[9px] top-1.5 w-2 h-2 rounded-full bg-[#121212] dark:bg-[#D4AF37] -translate-x-1/2 ring-4 ring-[#F5F0EE] dark:ring-[#141416]" />

                  <div className="flex-1 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                      <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#6B655D] dark:text-[#D4AF37]">
                        {m.year}
                      </span>
                      <span className="font-mono text-[10px] text-[#121212] dark:text-[#FAF8F5] font-semibold">
                        {m.company}
                      </span>
                    </div>
                    <h5 className="font-mono text-[12px] font-bold text-[#121212] dark:text-[#FAF8F5] mb-1">
                      {m.role}
                    </h5>
                    <p className="text-[11.5px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.45]">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3 border-t border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-between text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188]">
            <span>ENGINEERING EXCELLENCE</span>
            <span>PROVEN TRACK RECORD</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
