"use client";

import React from "react";
import { CornerFlourish } from "./CornerFlourish";

interface VintageFrameProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export const VintageFrame: React.FC<VintageFrameProps> = ({ children, header }) => {
  return (
    <div className="relative w-full h-full sm:w-[94%] md:w-[86%] lg:w-[78%] xl:w-[75%] max-w-[1180px] sm:h-[96vh] sm:max-h-[96vh] sm:my-[2vh] flex flex-col justify-between select-none shadow-none sm:shadow-[0_0_60px_rgba(18,18,18,0.16),0_25px_50px_-12px_rgba(18,18,18,0.24),0_0_0_1px_rgba(18,18,18,0.15)] dark:sm:shadow-[0_0_80px_rgba(0,0,0,0.8),0_25px_50px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(212,175,55,0.2)] transition-all duration-300">
      {/* Outer Stationary Technical Frame with Architectural Inset Double-Border */}
      <div className="relative w-full h-full border-0 sm:border-2 border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] flex flex-col justify-between overflow-hidden outline-none sm:outline sm:outline-1 sm:outline-offset-[-5px] sm:outline-[#121212]/20 dark:sm:outline-[#D4AF37]/20 transition-colors duration-300">
        {/* Top-Left Stationary Corner Flourish (Desktop only to prevent mobile overlap) */}
        <div className="absolute -top-[1px] -left-[1px] z-30 pointer-events-none hidden sm:block">
          <CornerFlourish position="top-left" size={38} />
        </div>

        {/* Top-Right Stationary Corner Flourish */}
        <div className="absolute -top-[1px] -right-[1px] z-30 pointer-events-none hidden sm:block">
          <CornerFlourish position="top-right" size={38} />
        </div>

        {/* Bottom-Left Stationary Corner Flourish */}
        <div className="absolute -bottom-[1px] -left-[1px] z-30 pointer-events-none hidden sm:block">
          <CornerFlourish position="bottom-left" size={38} />
        </div>

        {/* Bottom-Right Stationary Corner Flourish */}
        <div className="absolute -bottom-[1px] -right-[1px] z-30 pointer-events-none hidden sm:block">
          <CornerFlourish position="bottom-right" size={38} />
        </div>

        {/* Top Center Stationary Anchor */}
        <div className="absolute -top-[11px] left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden sm:flex flex-col items-center">
          <div className="w-[22px] h-[22px] rounded-full border border-[#121212] dark:border-[#D4AF37] bg-[#F5F0EE] dark:bg-[#141416] flex items-center justify-center shadow-xs transition-colors duration-300">
            <div className="w-[7px] h-[7px] rounded-full border border-[#121212] dark:border-[#D4AF37] bg-[#F5F0EE] dark:bg-[#141416] transition-colors duration-300" />
          </div>
        </div>

        {/* Bottom Center Stationary Anchor */}
        <div className="absolute -bottom-[11px] left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden sm:flex flex-col items-center">
          <div className="w-[22px] h-[22px] rounded-full border border-[#121212] dark:border-[#D4AF37] bg-[#F5F0EE] dark:bg-[#141416] flex items-center justify-center shadow-xs transition-colors duration-300">
            <div className="w-[7px] h-[7px] rounded-full border border-[#121212] dark:border-[#D4AF37] bg-[#F5F0EE] dark:bg-[#141416] transition-colors duration-300" />
          </div>
        </div>

        {/* Left Side Calibration Nodes */}
        <div className="absolute left-[-4px] top-[15%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />
        <div className="absolute left-[-4px] top-[50%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />
        <div className="absolute left-[-4px] top-[85%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />

        {/* Right Side Calibration Nodes */}
        <div className="absolute right-[-4px] top-[15%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />
        <div className="absolute right-[-4px] top-[50%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />
        <div className="absolute right-[-4px] top-[85%] w-[8px] h-[8px] bg-[#121212] dark:bg-[#D4AF37] rounded-full pointer-events-none hidden md:block z-30 transition-colors duration-300" />

        {/* Pinned Stationary Header (Sticky Navbar at the top of the frame) */}
        {header && (
          <div className="shrink-0 z-30 bg-[#F5F0EE]/95 dark:bg-[#141416]/95 backdrop-blur-xs px-3 py-1.5 sm:px-6 sm:py-2 border-b border-[#121212]/15 dark:border-[#383530] transition-colors duration-300">
            {header}
          </div>
        )}

        {/* Inner Content Body (Scrolls smoothly upwards inside the fixed frame) */}
        <div
          id="vintage-scroll-container"
          className="flex-1 w-full h-full overflow-y-auto overflow-x-hidden px-3.5 pt-2 pb-8 sm:px-6 sm:pt-3 sm:pb-10 space-y-6 sm:space-y-12 scroll-smooth text-[#121212] dark:text-[#FAF8F5] transition-colors duration-300 overscroll-contain"
        >
          {children}
        </div>
      </div>
    </div>
  );
};
