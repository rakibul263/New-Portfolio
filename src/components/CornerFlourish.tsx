"use client";

import React from "react";

interface CornerFlourishProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  size?: number;
}

export const CornerFlourish: React.FC<CornerFlourishProps> = ({
  position,
  className = "",
  size = 42,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none text-[#121212] dark:text-[#D4AF37] transition-colors duration-300 ${className}`}
    >
      {position === "top-left" && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Border L */}
          <path d="M1 43 V1 H43" fill="none" />
          {/* 45-deg diagonal bevels */}
          <path d="M1 12 L12 1" fill="none" strokeWidth="1" />
          <path d="M1 24 L24 1" fill="none" strokeWidth="1.2" />
          <path d="M8 36 L36 8" fill="none" strokeWidth="0.75" strokeDasharray="2 2" />
          {/* Ticks & dot */}
          <line x1="6" y1="1" x2="6" y2="5" strokeWidth="0.8" />
          <line x1="1" y1="6" x2="5" y2="6" strokeWidth="0.8" />
          <circle cx="14" cy="14" r="1.5" fill="currentColor" />
        </g>
      )}

      {position === "top-right" && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Border L */}
          <path d="M43 43 V1 H1" fill="none" />
          {/* 45-deg diagonal bevels */}
          <path d="M43 12 L32 1" fill="none" strokeWidth="1" />
          <path d="M43 24 L20 1" fill="none" strokeWidth="1.2" />
          <path d="M36 36 L8 8" fill="none" strokeWidth="0.75" strokeDasharray="2 2" />
          {/* Ticks & dot */}
          <line x1="38" y1="1" x2="38" y2="5" strokeWidth="0.8" />
          <line x1="43" y1="6" x2="39" y2="6" strokeWidth="0.8" />
          <circle cx="30" cy="14" r="1.5" fill="currentColor" />
        </g>
      )}

      {position === "bottom-left" && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Border L */}
          <path d="M1 1 V43 H43" fill="none" />
          {/* 45-deg diagonal bevels */}
          <path d="M1 32 L12 43" fill="none" strokeWidth="1" />
          <path d="M1 20 L24 43" fill="none" strokeWidth="1.2" />
          <path d="M8 8 L36 36" fill="none" strokeWidth="0.75" strokeDasharray="2 2" />
          {/* Ticks & dot */}
          <line x1="6" y1="43" x2="6" y2="39" strokeWidth="0.8" />
          <line x1="1" y1="38" x2="5" y2="38" strokeWidth="0.8" />
          <circle cx="14" cy="30" r="1.5" fill="currentColor" />
        </g>
      )}

      {position === "bottom-right" && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Border L */}
          <path d="M43 1 V43 H1" fill="none" />
          {/* 45-deg diagonal bevels */}
          <path d="M43 32 L32 43" fill="none" strokeWidth="1" />
          <path d="M43 20 L20 43" fill="none" strokeWidth="1.2" />
          <path d="M36 8 L8 36" fill="none" strokeWidth="0.75" strokeDasharray="2 2" />
          {/* Ticks & dot */}
          <line x1="38" y1="43" x2="38" y2="39" strokeWidth="0.8" />
          <line x1="43" y1="38" x2="39" y2="38" strokeWidth="0.8" />
          <circle cx="30" cy="30" r="1.5" fill="currentColor" />
        </g>
      )}
    </svg>
  );
};
