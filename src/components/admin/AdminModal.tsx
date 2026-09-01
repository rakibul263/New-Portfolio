"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { CornerFlourish } from "../CornerFlourish";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "full";
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  children,
  footer,
  maxWidth = "2xl",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const maxWidthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
    "5xl": "max-w-5xl",
    "6xl": "max-w-6xl",
    full: "max-w-[95vw] w-[95vw]",
  }[maxWidth];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#121212]/80 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22 }}
          className={`relative w-full ${maxWidthClass} max-h-[92vh] bg-[#F5F0EE] dark:bg-[#141416] border-2 border-[#121212] dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] shadow-2xl overflow-hidden flex flex-col transition-colors duration-300`}
        >
          {/* Stationary Corner Flourishes */}
          <div className="absolute -top-[1px] -left-[1px] z-20 pointer-events-none">
            <CornerFlourish position="top-left" size={32} />
          </div>
          <div className="absolute -top-[1px] -right-[1px] z-20 pointer-events-none">
            <CornerFlourish position="top-right" size={32} />
          </div>
          <div className="absolute -bottom-[1px] -left-[1px] z-20 pointer-events-none">
            <CornerFlourish position="bottom-left" size={32} />
          </div>
          <div className="absolute -bottom-[1px] -right-[1px] z-20 pointer-events-none">
            <CornerFlourish position="bottom-right" size={32} />
          </div>

          {/* Modal Header */}
          <div className="w-full border-b border-[#121212] dark:border-[#383530] px-6 py-4 flex items-center justify-between bg-[#FAF8F5] dark:bg-[#18181A] shrink-0 transition-colors duration-300">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-wide">
                  {title}
                </h3>
                {badge && (
                  <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5]">
                    {badge}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="font-sans text-[12px] text-[#6B655D] dark:text-[#C5BEB4] mt-0.5">{subtitle}</p>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-1.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] transition-colors cursor-pointer rounded-xs"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">{children}</div>

          {/* Modal Footer */}
          {footer && (
            <div className="px-6 py-3.5 border-t border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-end gap-2.5 shrink-0 transition-colors duration-300">
              {footer}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
