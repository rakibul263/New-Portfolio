"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, Server, Database, Cloud, Terminal, Shield } from "lucide-react";
import { CornerFlourish } from "../CornerFlourish";

interface TechStackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TechStackModal: React.FC<TechStackModalProps> = ({ isOpen, onClose }) => {
  const stackCategories = [
    {
      title: "FRONTEND CORE",
      icon: <Cpu size={16} />,
      skills: [
        { name: "React / Next.js 15", level: "Expert", exp: "5+ yrs" },
        { name: "TypeScript / JavaScript ESNext", level: "Expert", exp: "5+ yrs" },
        { name: "Tailwind CSS & Vanilla CSS", level: "Expert", exp: "4+ yrs" },
        { name: "Framer Motion & Micro-Interactions", level: "Advanced", exp: "3+ yrs" },
        { name: "State (Redux Toolkit, Zustand)", level: "Advanced", exp: "4+ yrs" },
      ],
    },
    {
      title: "BACKEND & DISTRIBUTED SYSTEMS",
      icon: <Server size={16} />,
      skills: [
        { name: "Node.js / Express.js / NestJS", level: "Expert", exp: "5+ yrs" },
        { name: "RESTful APIs & GraphQL", level: "Expert", exp: "4+ yrs" },
        { name: "Microservices & Message Queues", level: "Advanced", exp: "3+ yrs" },
        { name: "WebSockets & Real-Time Sync", level: "Advanced", exp: "3+ yrs" },
        { name: "Authentication (OAuth2, JWT, Auth.js)", level: "Expert", exp: "4+ yrs" },
      ],
    },
    {
      title: "DATABASES & CACHE",
      icon: <Database size={16} />,
      skills: [
        { name: "PostgreSQL & Prisma / Drizzle ORM", level: "Expert", exp: "4+ yrs" },
        { name: "MongoDB & Mongoose (MERN)", level: "Expert", exp: "5+ yrs" },
        { name: "Redis In-Memory Caching", level: "Advanced", exp: "3+ yrs" },
        { name: "Supabase & Firebase", level: "Advanced", exp: "3+ yrs" },
      ],
    },
    {
      title: "CLOUD, DEVOPS & CI/CD",
      icon: <Cloud size={16} />,
      skills: [
        { name: "Docker & Containerization", level: "Advanced", exp: "3+ yrs" },
        { name: "AWS (S3, EC2, Lambda, CloudFront)", level: "Intermediate", exp: "3+ yrs" },
        { name: "GitHub Actions CI/CD Pipelines", level: "Advanced", exp: "4+ yrs" },
        { name: "Vercel, Netlify, Railway", level: "Expert", exp: "5+ yrs" },
      ],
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
                04. STACK // ARCHITECTURAL TOOLING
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stackCategories.map((category, idx) => (
                <div
                  key={idx}
                  className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-2 border-b border-[#D5CEBE] dark:border-[#383530] pb-2 mb-3">
                      <div className="text-[#121212] dark:text-[#D4AF37]">{category.icon}</div>
                      <h4 className="font-mono text-[11.5px] font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5]">
                        {category.title}
                      </h4>
                    </div>

                    <div className="space-y-2.5">
                      {category.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between text-[11px] font-mono"
                        >
                          <span className="text-[#121212] dark:text-[#FAF8F5] font-medium">
                            {skill.name}
                          </span>
                          <div className="flex items-center space-x-2">
                            <span className="text-[9.5px] text-[#6B655D] dark:text-[#D4AF37]">
                              {skill.exp}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] font-bold">
                              {skill.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3 border-t border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-between text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188]">
            <span>FULL LIFECYCLE ENGINEERING MASTERY</span>
            <span>PRODUCTION READY</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
