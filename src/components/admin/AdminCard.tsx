"use client";

import React from "react";

interface AdminCardProps {
  title?: string;
  badge?: string;
  badgeClass?: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const AdminCard: React.FC<AdminCardProps> = ({
  title,
  badge,
  badgeClass,
  description,
  children,
  actions,
  className = "",
}) => {
  return (
    <div
      className={`relative border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-4 sm:p-6 shadow-[2px_2px_0px_#12121215] dark:shadow-[2px_2px_0px_#00000040] transition-colors duration-300 ${className}`}
    >
      {/* Blueprint Corner Crosshairs */}
      <span className="absolute top-1 left-1.5 text-[9px] font-mono text-[#121212]/30 dark:text-[#D4AF37]/30 select-none">+</span>
      <span className="absolute top-1 right-1.5 text-[9px] font-mono text-[#121212]/30 dark:text-[#D4AF37]/30 select-none">+</span>
      <span className="absolute bottom-1 left-1.5 text-[9px] font-mono text-[#121212]/30 dark:text-[#D4AF37]/30 select-none">+</span>
      <span className="absolute bottom-1 right-1.5 text-[9px] font-mono text-[#121212]/30 dark:text-[#D4AF37]/30 select-none">+</span>

      {(title || badge || actions) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-4 border-b border-[#121212]/15 dark:border-[#383530] gap-2">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              {title && (
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide">
                  {title}
                </h3>
              )}
              {badge && (
                <span
                  className={`text-[9.5px] font-mono font-bold uppercase px-2 py-0.5 border ${
                    badgeClass || "text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#141416] border-[#121212]/30 dark:border-[#383530]"
                  }`}
                >
                  {badge}
                </span>
              )}
            </div>
            {description && (
              <p className="font-sans text-[12.5px] text-[#6B655D] dark:text-[#C5BEB4] mt-0.5">
                {description}
              </p>
            )}
          </div>

          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </div>
      )}

      <div>{children}</div>
    </div>
  );
};
