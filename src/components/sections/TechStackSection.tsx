"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Server, Database, Cloud } from "lucide-react";

export const TechStackSection: React.FC = () => {
  const categories = [
    {
      title: "FRONTEND & UI ARCHITECTURE",
      icon: <Cpu size={15} />,
      skills: [
        { name: "React / Next.js 15 (App Router)", exp: "5+ yrs", level: "Expert" },
        { name: "TypeScript / Modern ESNext", exp: "5+ yrs", level: "Expert" },
        { name: "Tailwind CSS & Vanilla CSS Design Systems", exp: "4+ yrs", level: "Expert" },
        { name: "Framer Motion & Micro-Interactions", exp: "3+ yrs", level: "Advanced" },
        { name: "Redux Toolkit & Zustand State", exp: "4+ yrs", level: "Advanced" },
      ],
    },
    {
      title: "BACKEND & DISTRIBUTED SYSTEMS",
      icon: <Server size={15} />,
      skills: [
        { name: "Node.js / Express / NestJS", exp: "5+ yrs", level: "Expert" },
        { name: "RESTful APIs & GraphQL", exp: "4+ yrs", level: "Expert" },
        { name: "Microservices & Message Queues", exp: "3+ yrs", level: "Advanced" },
        { name: "WebSockets & Real-Time Sync", exp: "3+ yrs", level: "Advanced" },
        { name: "OAuth2, JWT, Auth.js Security", exp: "4+ yrs", level: "Expert" },
      ],
    },
    {
      title: "DATABASES & IN-MEMORY CACHE",
      icon: <Database size={15} />,
      skills: [
        { name: "PostgreSQL & Prisma / Drizzle", exp: "4+ yrs", level: "Expert" },
        { name: "MongoDB & Mongoose (MERN)", exp: "5+ yrs", level: "Expert" },
        { name: "Redis In-Memory Caching & Queues", exp: "3+ yrs", level: "Advanced" },
        { name: "Supabase & Firebase Backend", exp: "3+ yrs", level: "Advanced" },
      ],
    },
    {
      title: "CLOUD, DEVOPS & CI/CD",
      icon: <Cloud size={15} />,
      skills: [
        { name: "Docker & Containerization", exp: "3+ yrs", level: "Advanced" },
        { name: "AWS (S3, EC2, CloudFront)", exp: "3+ yrs", level: "Intermediate" },
        { name: "GitHub Actions CI/CD Workflows", exp: "4+ yrs", level: "Advanced" },
        { name: "Vercel, Railway, Cloud Deployments", exp: "5+ yrs", level: "Expert" },
      ],
    },
  ];

  return (
    <section id="stack" className="w-full pt-6 pb-4 border-t border-[#121212]/20 dark:border-[#383530] select-none transition-colors duration-300">
      <div className="mb-6 pb-3 border-b border-[#121212] dark:border-[#383530] transition-colors duration-300">
        <span className="font-mono text-[11.5px] sm:text-[13px] font-bold tracking-[0.25em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
          04. TECHNICAL TOOLING
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#121212] dark:text-[#FAF8F5] tracking-wide mt-1">
          FULL STACK ARSENAL
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 18,
              mass: 0.8,
              delay: idx * 0.1,
            }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 sm:p-6 shadow-xs hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(212,175,55,0.06)] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37]/50 transition-colors"
          >
            <div className="flex items-center space-x-2.5 border-b border-[#D5CEBE] dark:border-[#383530] pb-2.5 mb-3.5">
              <div className="text-[#121212] dark:text-[#D4AF37]">{cat.icon}</div>
              <h3 className="font-mono text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.14em] text-[#121212] dark:text-[#FAF8F5]">
                {cat.title}
              </h3>
            </div>

            <div className="space-y-2.5 font-mono text-[12px] sm:text-[13px]">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="flex items-center justify-between py-1 border-b border-[#121212]/5 dark:border-[#FAF8F5]/5 last:border-none">
                  <span className="text-[#121212] dark:text-[#FAF8F5] font-semibold truncate pr-2">
                    {skill.name}
                  </span>
                  <div className="flex items-center space-x-2.5 shrink-0">
                    <span className="text-[11px] text-[#6B655D] dark:text-[#C5BEB4] font-medium">{skill.exp}</span>
                    <span className="text-[10px] px-2 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#D4AF37] font-bold uppercase">
                      {skill.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
