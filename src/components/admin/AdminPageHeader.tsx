"use client";

import React from "react";

interface AdminPageHeaderProps {
  sectionNum?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  actions?: React.ReactNode;
}

export const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
  sectionNum = "CMS",
  title,
  subtitle,
  badge,
  actions,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-6 border-b-2 border-[#121212] dark:border-[#383530] gap-4 transition-colors duration-300">
      <div>
        <div className="flex items-center space-x-2 mb-1">
          <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
          <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
            CONTROL CENTER // {sectionNum}
          </span>
          {badge && (
            <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[#B8860B] dark:text-[#D4AF37]">
              {badge}
            </span>
          )}
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="font-sans text-[13px] sm:text-[13.5px] text-[#554F47] dark:text-[#C5BEB4] mt-1 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actions && <div className="flex items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
};
