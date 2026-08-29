"use client";

import React from "react";
import { motion } from "framer-motion";

export const JourneySection: React.FC = () => {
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
      company: "University Academic Degree",
      desc: "Specialized in Distributed Computing, Data Structures & Algorithms, Software Architecture, and Database Management Systems.",
    },
  ];

  return (
    <section id="journey" className="w-full pt-6 pb-4 border-t border-[#121212]/20 dark:border-[#383530] select-none transition-colors duration-300">
      <div className="mb-6 pb-3 border-b border-[#121212] dark:border-[#383530] transition-colors duration-300">
        <span className="font-mono text-[11.5px] sm:text-[13px] font-bold tracking-[0.25em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
          05. CAREER TIMELINE
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#121212] dark:text-[#FAF8F5] tracking-wide mt-1">
          ENGINEERING JOURNEY
        </h2>
      </div>

      <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 before:w-[1px] before:bg-[#121212]/30 dark:before:bg-[#D4AF37]/30">
        {milestones.map((m, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 18,
              mass: 0.8,
              delay: idx * 0.12,
            }}
            className="relative flex items-start space-x-4 pl-6 group"
          >
            {/* Timeline node */}
            <div className="absolute left-[9px] top-2 w-2.5 h-2.5 rounded-full bg-[#121212] dark:bg-[#D4AF37] -translate-x-1/2 ring-4 ring-[#F5F0EE] dark:ring-[#141416] group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(212,175,55,0.6)]" />

            <div className="flex-1 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 shadow-xs hover:shadow-md dark:hover:shadow-[0_8px_25px_rgba(212,175,55,0.06)] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37]/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5">
                <span className="font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.14em] text-[#6B655D] dark:text-[#D4AF37]">
                  {m.year}
                </span>
                <span className="font-mono text-[11.5px] sm:text-[12.5px] text-[#121212] dark:text-[#FAF8F5] font-semibold">
                  {m.company}
                </span>
              </div>
              <h3 className="font-mono text-[13.5px] sm:text-[15px] font-bold text-[#121212] dark:text-[#FAF8F5] mb-1.5">
                {m.role}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] md:text-[14px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] leading-[1.6]">
                {m.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
