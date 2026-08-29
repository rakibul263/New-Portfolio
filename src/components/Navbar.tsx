"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { useTheme } from "@/context/ThemeContext";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  const { data } = usePortfolioData();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = data.navigation.filter((n) => n.enabled !== false);
  const isDark = theme === "dark";

  return (
    <nav className="w-full pt-1 pb-2 flex flex-col items-center select-none">
      {/* Desktop Navigation Bar */}
      <div className="hidden sm:flex items-center justify-center gap-1.5 md:gap-2 lg:gap-3 p-1 rounded-sm bg-[#EDE6DE]/60 dark:bg-[#1C1C1F]/90 border border-[#121212]/15 dark:border-[#383530] shadow-2xs backdrop-blur-xs transition-colors duration-300">
        {navItems.map((item) => {
          const isActive = activeSection === item.sectionId;
          return (
            <button
              key={item.id || item.sectionId}
              onClick={() => onNavigate(item.sectionId)}
              className={`relative px-3.5 py-1.5 text-[11px] md:text-[12px] font-mono tracking-[0.18em] transition-colors duration-200 cursor-pointer rounded-xs ${
                isActive
                  ? "text-[#FAF8F5] dark:text-[#121212] font-bold"
                  : "text-[#2D2A26] dark:text-[#C5BEB4] font-semibold hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/10 dark:hover:bg-[#FAF8F5]/10"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavPill"
                  className="absolute inset-0 bg-[#121212] dark:bg-[#FAF8F5] rounded-xs shadow-[2px_2px_0px_#12121240] dark:shadow-[2px_2px_0px_#FAF8F540]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              <span className="relative z-10 flex items-center gap-1.5">
                {isActive && (
                  <span className="text-[8.5px] text-[#FAF8F5] dark:text-[#121212] opacity-90">✦</span>
                )}
                <span>{item.label}</span>
              </span>
            </button>
          );
        })}

        {/* Divider */}
        <div className="w-[1px] h-4 bg-[#121212]/20 dark:bg-[#FAF8F5]/20 mx-0.5" />

        {/* Architectural Theme Switcher Button */}
        <button
          onClick={toggleTheme}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle Theme"
          className="relative px-2.5 py-1.5 border border-[#121212]/20 dark:border-[#FAF8F5]/20 bg-[#FAF8F5] dark:bg-[#141416] hover:bg-[#121212] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] rounded-xs transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-2xs group"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1"
              >
                <Moon size={12} className="text-[#D4AF37] group-hover:text-inherit" />
                <span className="text-[9.5px] font-mono font-bold tracking-wider">NOIR</span>
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 90, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -90, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1"
              >
                <Sun size={12} className="text-[#B8860B] group-hover:text-inherit" />
                <span className="text-[9.5px] font-mono font-bold tracking-wider">LIGHT</span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Header with Hamburger & Theme Switcher */}
      <div className="flex sm:hidden w-full justify-between items-center px-2 py-1">
        <span className="text-[12px] font-mono font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5]">
          {navItems.find((n) => n.sectionId === activeSection)?.label || "01. HOME"}
        </span>

        <div className="flex items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 border border-[#121212] dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#1C1C1F] cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? <Moon size={16} className="text-[#D4AF37]" /> : <Sun size={16} className="text-[#B8860B]" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 border border-[#121212] dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#1C1C1F] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="sm:hidden w-full mt-3 p-4 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex flex-col space-y-3 z-50 shadow-md"
        >
          {navItems.map((item) => (
            <button
              key={item.id || item.sectionId}
              onClick={() => {
                onNavigate(item.sectionId);
                setMobileMenuOpen(false);
              }}
              className={`text-left text-[13px] font-mono tracking-[0.18em] px-3.5 py-2.5 border border-transparent rounded-xs flex items-center justify-between transition-colors ${
                activeSection === item.sectionId
                  ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold shadow-[2px_2px_0px_#12121235]"
                  : "text-[#2D2A26] dark:text-[#C5BEB4] font-medium hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/10 dark:hover:bg-[#FAF8F5]/10"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {activeSection === item.sectionId && <span className="text-[10px]">✦</span>}
                <span>{item.label}</span>
              </span>
              {activeSection === item.sectionId && (
                <span className="text-[9px] font-mono tracking-widest uppercase opacity-75">
                  [ ACTIVE ]
                </span>
              )}
            </button>
          ))}
        </motion.div>
      )}
    </nav>
  );
};
