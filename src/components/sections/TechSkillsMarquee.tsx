"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  useTransform,
  wrap,
} from "framer-motion";
import { usePortfolioData } from "@/context/PortfolioDataContext";

interface SkillItem {
  name: string;
  category: string;
  icon: React.ReactNode;
  brandColor: string;
}

// Crisp inline SVGs
const Logos: Record<string, React.ReactNode> = {
  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#F7DF1E] shrink-0" role="img">
      <path d="M0 0h24v24H0z" fill="#F7DF1E" />
      <path d="M6.3 17.7c.3.5.7.8 1.4.8.7 0 1.2-.4 1.2-1.2v-6.6h1.9v6.6c0 1.9-1.1 2.8-2.9 2.8-1.5 0-2.5-.8-2.9-1.8l1.3-.6zm7.2-.2c.4.6 1 1 1.9 1 1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.7-.7-2.8-1.6-2.8-3.4 0-1.7 1.3-3 3.3-3 1.4 0 2.4.5 3.1 1.7l-1.4.9c-.3-.6-.8-.9-1.6-.9-.8 0-1.4.5-1.4 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2 .9 3.1 1.7 3.1 3.6 0 2.1-1.6 3.2-3.7 3.2-2.1 0-3.3-1-3.9-2.3l1.5-.8z" fill="#000000" />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" role="img">
      <rect width="24" height="24" rx="2" fill="#3178C6" />
      <path d="M4 8h8v2.2H9.2v9.3H6.8v-9.3H4V8zm9.5 7.1c.4.7 1.2 1.2 2.2 1.2 1.1 0 1.8-.5 1.8-1.3 0-.9-.8-1.2-2-1.7l-.6-.2c-1.8-.7-2.9-1.6-2.9-3.4 0-1.8 1.4-3.2 3.5-3.2 1.5 0 2.6.5 3.3 1.7l-1.5 1c-.3-.6-.9-.9-1.7-.9-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.7 1.6l.6.2c2.1.8 3.2 1.7 3.2 3.6 0 2.2-1.7 3.3-3.9 3.3-2.3 0-3.6-1.1-4.2-2.4l1.8-.9z" fill="#FFFFFF" />
    </svg>
  ),
  Cpp: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" role="img">
      <path d="M22.3 11.2h-1.6v-1.6h-1.1v1.6H18v1.1h1.6v1.6h1.1v-1.6h1.6v-1.1zm-4.7 0H16v-1.6h-1.1v1.6h-1.6v1.1h1.6v1.6H16v-1.6h1.6v-1.1zM11.5 16.8c-3.1 0-5.3-2.1-5.3-4.8s2.2-4.8 5.3-4.8c1.9 0 3.3.8 4.2 2l-1.9 1.3c-.6-.7-1.3-1.1-2.3-1.1-1.7 0-2.9 1.2-2.9 2.6s1.2 2.6 2.9 2.6c1 0 1.7-.4 2.3-1.1l1.9 1.3c-.9 1.2-2.3 2-4.2 2z" fill="#00599C" />
      <path d="M12 1.5l10.5 6.1v12.2L12 26 1.5 19.8V7.6L12 1.5m0-1.5L0 6.9v14.2L12 28l12-6.9V6.9L12 0z" fill="#00599C" opacity="0.4" />
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" role="img">
      <path d="M2.5 1l1.8 20.2L12 24l7.7-2.8L21.5 1H2.5zm15.4 6.7H8l.2 2.2h9.5l-.7 7.8-5 1.4-5-1.4-.3-3.6h2.2l.2 1.8 2.9.8 2.9-.8.4-4H5.9L5.3 5.5h13l-.4 2.2z" fill="#E34F26" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" role="img">
      <path d="M2.5 1l1.8 20.2L12 24l7.7-2.8L21.5 1H2.5zm15.4 6.7H8l.2 2.2h9.5l-.7 7.8-5 1.4-5-1.4-.3-3.6h2.2l.2 1.8 2.9.8 2.9-.8.4-4H5.9L5.3 5.5h13l-.4 2.2z" fill="#1572B6" />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  Nextjs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" role="img">
      <circle cx="12" cy="12" r="11" fill="#000000" />
      <path d="M15.5 17.5L8.5 7.5h2.2l5.7 8.3v-8.3H18v10h-2.5zm-5.7-4.2l-1.8-2.6v6.8H6.5V7.5h1.5l1.8 2.6v3.2z" fill="#FFFFFF" />
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#38BDF8] shrink-0" role="img">
      <path d="M12 6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 7.4 14.9 6 12 6zM6 13.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6z" fill="#38BDF8" />
    </svg>
  ),
  Vite: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M21.5 3.5L12.7 23c-.3.7-1.3.7-1.6 0L2.3 3.5c-.4-.8.3-1.6 1.1-1.4l8.3 1.7c.2 0 .4 0 .6 0l8.1-1.7c.8-.2 1.5.6 1.1 1.4z" fill="#BD34FE" />
      <path d="M14.7 1.8L9.2 14.4l3.5-.8-1.2 7.6 6.8-11.8-3.6.8z" fill="#FFD62E" />
    </svg>
  ),
  Nodejs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#5FA04E] shrink-0" role="img">
      <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.9 8.4v7.2L12 19.7l7.1-4.1V8.4L12 4.3z" fill="#5FA04E" />
      <path d="M12 7.5a4.5 4.5 0 00-4.5 4.5c0 2.5 2 4.5 4.5 4.5s4.5-2 4.5-4.5-2-4.5-4.5-4.5zm0 6.8a2.3 2.3 0 110-4.6 2.3 2.3 0 010 4.6z" fill="#5FA04E" />
    </svg>
  ),
  Expressjs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#121212] shrink-0" role="img">
      <path d="M19.7 13.8c-.2-1.1-.9-2.7-2.8-2.7-2.1 0-3.3 1.7-3.3 3.8 0 2.2 1.3 3.8 3.5 3.8 1.7 0 2.6-.9 3-1.8h-1.8c-.2.4-.6.7-1.2.7-1 0-1.6-.7-1.7-1.6h4.8c.1-.5.1-.9.1-1.2v-1zm-4.3-.6c.1-.8.6-1.5 1.5-1.5.8 0 1.3.6 1.4 1.5h-2.9zM2.8 18.5l3.2-5-3-4.8h2.3l1.9 3.2 1.9-3.2h2.3l-3 4.8 3.2 5h-2.4l-2-3.4-2 3.4H2.8z" />
    </svg>
  ),
  RestApi: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current text-[#2563EB] fill-none stroke-[1.6]" role="img">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="12" cy="18" r="3" />
      <path d="M8.5 7.5L15.5 7.5M7.5 8.5L10.5 15.5M16.5 8.5L13.5 15.5" />
    </svg>
  ),
  JWT: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#D63AFF] shrink-0" role="img">
      <path d="M12 1L3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5l-9-4zm4 11h-3v4h-2v-4H8v-2h8v2z" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M12 1.5c-.3 0-6 5.8-6 11.5 0 5 3.2 9.5 6 10.5 2.8-1 6-5.5 6-10.5 0-5.7-5.7-11.5-6-11.5z" fill="#00ED64" />
      <path d="M12 1.5v20.5c.3 0 6-5.5 6-10.5 0-5.7-5.7-11.5-6-11.5z" fill="#00684A" />
    </svg>
  ),
  Mongoose: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#880000] shrink-0" role="img">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1 15h-2v-6h2v6zm-1-8c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" fill="#E24329" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#00758F] shrink-0" role="img">
      <path d="M17.8 8.8c-.7-.9-1.8-1.5-2.9-1.6-.2 0-.4 0-.6.1-.8-.9-1.8-1.5-3-1.6-2.5-.2-4.7 1.3-5.3 3.6-.5 1.8.2 3.6 1.7 4.6l-.3 1c-.1.3 0 .7.3.8.3.2.7.1.8-.2l.5-1.5c1.4.5 3 .3 4.2-.6 1.1-.8 1.7-2.1 1.7-3.4 1 .2 1.9.8 2.4 1.7.3.5.9.6 1.4.3.4-.3.6-.9.3-1.4-.3-.4-.7-.9-1.2-1.2z" fill="#00758F" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1 4.2c1.7 0 3.3.7 4.4 1.9.3.3.2.8-.2 1-.3.2-.8.2-1-.2-.9-.9-2.1-1.5-3.4-1.5-2.6 0-4.8 2.2-4.8 4.8 0 1.1.4 2.2 1.1 3 .3.3.2.8-.1 1.1-.3.3-.8.2-1.1-.1-1-1.1-1.6-2.6-1.6-4 0-3.3 2.7-6 6-6z" fill="#336791" />
    </svg>
  ),
  Prisma: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#2D3748] shrink-0" role="img">
      <path d="M18.8 20.3L12.9 2.5a1 1 0 00-1.8 0L4.3 20.3a1 1 0 001.3 1.3l6.4-3.1 5.5 3.1a1 1 0 001.3-1.3zm-6.8-4.7V5.5l4.6 13.7-4.6-2.6z" fill="#2D3748" />
    </svg>
  ),
  Supabase: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M13.2 23.3c-.6.8-1.9.4-1.9-.6v-8.2H3.1c-.8 0-1.3-.8-.8-1.5L11.5.7c.6-.8 1.9-.4 1.9.6v8.2h8.2c.8 0 1.3.8.8 1.5l-9.2 12.3z" fill="#3ECF8E" />
    </svg>
  ),
  Firebase: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M4.3 18.2L6.8 2.6c.1-.5.7-.6 1-.3l3.8 6.9-7.3 9z" fill="#FFC400" />
      <path d="M13.8 8.6L11.6 4.3c-.2-.4-.8-.4-1 0L4.3 18.2l9.5-9.6z" fill="#FF8F00" />
      <path d="M19.7 18.2L16.2 6.7c-.1-.5-.8-.6-1.1-.2L4.3 18.2l7.7 4.3c.4.2.8.2 1.2 0l6.5-4.3z" fill="#FF6D00" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#F05032] shrink-0" role="img">
      <path d="M21.7 10.9L13.1 2.3a1.6 1.6 0 00-2.3 0L8.6 4.5l3 3a1.9 1.9 0 012.4 2.4l2.9 2.9a1.9 1.9 0 011.8 3.2 1.9 1.9 0 01-2.7-2.7l-2.8-2.8v4.3a1.9 1.9 0 11-1.6 0V9.8a1.9 1.9 0 01-1-2.5l-2.9-3-5.3 5.4a1.6 1.6 0 000 2.3l8.6 8.6a1.6 1.6 0 002.3 0l8.6-8.6a1.6 1.6 0 000-2.3z" fill="#F05032" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#181717] shrink-0" role="img">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" fill="#181717" />
    </svg>
  ),
  Postman: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <circle cx="12" cy="12" r="11" fill="#FF6C37" />
      <path d="M17.2 8.5l-3.9 1.4-1.4-3.9c-.1-.3-.5-.4-.8-.2l-5.3 3.8c-.3.2-.3.6-.1.9l2.8 4.2c.2.3.6.4.9.2l6.2-4.4c.4-.3.4-.9.1-1.2l-1.5-1.3.3.4z" fill="#FFFFFF" />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" role="img">
      <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83" />
      <path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF" />
      <path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E" />
      <path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262" />
      <path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE" />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#000000] shrink-0" role="img">
      <path d="M12 2L23 21H1L12 2z" fill="#000000" />
    </svg>
  ),
  OpenAI: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#10A37F] shrink-0" role="img">
      <path d="M22.28 10.45a6.04 6.04 0 00-.51-4.87 6.15 6.15 0 00-6.13-2.92 6.06 6.06 0 00-4.4-1.96 6.13 6.13 0 00-5.83 4.24 6.06 6.06 0 00-3.9 2.84 6.14 6.14 0 00.7 6.77 6.06 6.06 0 00.5 4.88 6.14 6.14 0 006.14 2.92 6.05 6.05 0 004.4 1.95 6.13 6.13 0 005.83-4.24 6.06 6.06 0 003.9-2.84 6.14 6.14 0 00-.7-6.77zm-8.6 10.37a4.67 4.67 0 01-2.9-.99l.13-.08 4.78-2.76a.75.75 0 00.38-.65v-6.74l2.02 1.17v5.57a4.69 4.69 0 01-4.41 4.48zm-8.82-4.1a4.68 4.68 0 01-.54-3.02l.14.08 4.78 2.76a.76.76 0 00.75 0l5.84-3.37v2.33l-4.83 2.79a4.69 4.69 0 01-6.14-1.57zm-1.1-9.4a4.68 4.68 0 012.37-2.02v5.67a.75.75 0 00.38.65l5.84 3.37-2.02 1.17-4.83-2.79a4.69 4.69 0 01-1.74-6.05zm14.16 2.5l-4.78-2.76a.76.76 0 00-.75 0L6.55 10.43V8.1l4.83-2.79a4.69 4.69 0 016.68 2.56l-.14-.05zm2.86 4.73a4.68 4.68 0 01-2.37 2.02V11.9a.75.75 0 00-.38-.65L13.2 7.88l2.02-1.17 4.83 2.79a4.69 4.69 0 011.73 6.05zM9.4 13.24l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z" fill="#10A37F" />
    </svg>
  ),
  Claude: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#D97706] shrink-0" role="img">
      <path d="M13.5 2.5l1.6 4.9 5 .7-3.8 3.4 1.1 5-4.5-2.6-4.5 2.6 1.1-5-3.8-3.4 5-.7 1.6-4.9h2.2z" fill="#D97706" />
    </svg>
  ),
  Generic: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current text-[#121212] fill-none stroke-[1.6]" role="img">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
};

const getSkillLogo = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes("typescript")) return Logos.TypeScript;
  if (lower.includes("javascript")) return Logos.JavaScript;
  if (lower.includes("next")) return Logos.Nextjs;
  if (lower.includes("react")) return Logos.React;
  if (lower.includes("node")) return Logos.Nodejs;
  if (lower.includes("express")) return Logos.Expressjs;
  if (lower.includes("mongo")) return Logos.MongoDB;
  if (lower.includes("postgre")) return Logos.PostgreSQL;
  if (lower.includes("prisma")) return Logos.Prisma;
  if (lower.includes("tailwind")) return Logos.Tailwind;
  if (lower.includes("vite")) return Logos.Vite;
  if (lower.includes("c++")) return Logos.Cpp;
  if (lower.includes("html")) return Logos.HTML5;
  if (lower.includes("css")) return Logos.CSS3;
  if (lower.includes("git") && !lower.includes("hub")) return Logos.Git;
  if (lower.includes("github")) return Logos.GitHub;
  if (lower.includes("rest")) return Logos.RestApi;
  if (lower.includes("jwt")) return Logos.JWT;
  if (lower.includes("supabase")) return Logos.Supabase;
  if (lower.includes("firebase")) return Logos.Firebase;
  if (lower.includes("mysql")) return Logos.MySQL;
  if (lower.includes("mongoose")) return Logos.Mongoose;
  if (lower.includes("figma")) return Logos.Figma;
  if (lower.includes("vercel")) return Logos.Vercel;
  if (lower.includes("postman")) return Logos.Postman;
  if (lower.includes("openai")) return Logos.OpenAI;
  if (lower.includes("claude")) return Logos.Claude;
  return Logos.Generic;
};

interface MarqueeRowProps {
  skills: SkillItem[];
  baseSpeed: number;
  globalScrollVelocity: number;
  rowIdx: number;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  skills,
  baseSpeed,
  globalScrollVelocity,
}) => {
  const baseX = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);

  const velocitySpring = useSpring(0, {
    damping: 50,
    stiffness: 300,
  });

  useEffect(() => {
    velocitySpring.set(globalScrollVelocity);
  }, [globalScrollVelocity, velocitySpring]);

  const velocityFactor = useTransform(velocitySpring, [-1200, 0, 1200], [-3, 0, 3]);

  useAnimationFrame((time, delta) => {
    const dt = Math.min(delta / 16.67, 2);
    let moveBy = baseSpeed * dt;

    const vFactor = velocityFactor.get();
    if (vFactor !== 0) {
      const scrollBoost = baseSpeed * Math.abs(vFactor) * 3.5;
      if (vFactor > 0) {
        moveBy += (baseSpeed < 0 ? -Math.abs(scrollBoost) : Math.abs(scrollBoost));
      } else {
        moveBy += (baseSpeed < 0 ? Math.abs(scrollBoost) : -Math.abs(scrollBoost));
      }
    }

    if (isHovered) {
      moveBy *= 0.15;
    }

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const items = [...skills, ...skills, ...skills, ...skills];

  return (
    <div
      className="relative w-full overflow-hidden py-1.5 sm:py-2 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoveredSkillName(null);
      }}
    >
      <motion.div
        className="flex items-center gap-3 sm:gap-4.5 w-max"
        style={{ x }}
      >
        {items.map((skill, index) => {
          const isItemHovered = hoveredSkillName === skill.name;
          const isAnyHovered = hoveredSkillName !== null;

          return (
            <div
              key={`${skill.name}-${index}`}
              onMouseEnter={() => setHoveredSkillName(skill.name)}
              onMouseLeave={() => setHoveredSkillName(null)}
              className={`group relative flex items-center space-x-2.5 sm:space-x-3 px-3.5 sm:px-4 py-1.5 sm:py-2 border bg-[#FAF8F5] dark:bg-[#1C1C1F] transition-all duration-300 cursor-pointer ${
                isItemHovered
                  ? "border-[#121212] dark:border-[#D4AF37] shadow-[3px_3px_0px_#12121230] dark:shadow-[3px_3px_0px_rgba(212,175,55,0.25)] scale-[1.04] z-20"
                  : isAnyHovered
                  ? "border-[#121212]/15 dark:border-[#383530]/50 opacity-60 scale-[0.98]"
                  : "border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/70 dark:hover:border-[#D4AF37]/70 shadow-xs"
              }`}
            >
              {isItemHovered && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#121212] dark:bg-[#D4AF37]" />
              )}

              <div
                className={`transition-all duration-300 transform shrink-0 ${
                  isItemHovered
                    ? "grayscale-0 opacity-100 scale-110"
                    : "grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100"
                }`}
              >
                {skill.icon}
              </div>

              <span
                className={`font-mono text-[11.5px] sm:text-[12.5px] md:text-[13px] font-bold tracking-[0.08em] whitespace-nowrap transition-colors duration-200 ${
                  isItemHovered ? "text-[#121212] dark:text-[#FAF8F5]" : "text-[#2D2A26] dark:text-[#E8E2D8] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5]"
                }`}
              >
                {skill.name}
              </span>

              <span
                className={`text-[9px] sm:text-[10px] font-mono transition-colors pl-1 ${
                  isItemHovered ? "text-[#121212] dark:text-[#D4AF37] opacity-100" : "text-[#8A8178] dark:text-[#D4AF37]/60 opacity-50 group-hover:opacity-80"
                }`}
                aria-hidden
              >
                ✦
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export const TechSkillsMarquee: React.FC = () => {
  const { data } = usePortfolioData();
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  // Filter skills configured for the marquee
  const activeSkills = data.skills.filter((s) => s.enabled && s.showInMarquee !== false);

  const marqueeRows = useMemo(() => {
    const half = Math.ceil(activeSkills.length / 2);
    const row1Skills = activeSkills.slice(0, half).map((s) => ({
      name: s.name,
      category: s.categoryId.toUpperCase(),
      icon: getSkillLogo(s.name),
      brandColor: s.brandColor || "#121212",
    }));
    const row2Skills = activeSkills.slice(half).map((s) => ({
      name: s.name,
      category: s.categoryId.toUpperCase(),
      icon: getSkillLogo(s.name),
      brandColor: s.brandColor || "#121212",
    }));

    return [
      { id: "row-1", baseSpeed: -0.007, skills: row1Skills },
      { id: "row-2", baseSpeed: 0.007, skills: row2Skills },
    ];
  }, [activeSkills]);

  useEffect(() => {
    const container = document.getElementById("vintage-scroll-container") || window;

    const handleScroll = () => {
      const now = Date.now();
      const dt = Math.max(now - lastTime.current, 16);
      const currentScrollY =
        container === window
          ? window.scrollY
          : (container as HTMLElement).scrollTop;

      const delta = currentScrollY - lastScrollY.current;
      const velocity = (delta / dt) * 1000;

      setScrollVelocity(velocity);
      lastScrollY.current = currentScrollY;
      lastTime.current = now;
    };

    const handleWheel = (e: WheelEvent) => {
      const wheelVel = e.deltaY * 2.5;
      setScrollVelocity(wheelVel);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });

    const decayInterval = setInterval(() => {
      setScrollVelocity((prev) => {
        if (Math.abs(prev) < 3) return 0;
        return prev * 0.82;
      });
    }, 30);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      clearInterval(decayInterval);
    };
  }, []);

  return (
    <section
      id="skills"
      className="w-full py-4 sm:py-6 relative overflow-hidden"
    >
      <div className="relative flex items-center justify-center w-full mb-3 sm:mb-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#121212]/25 dark:border-[#FAF8F5]/20 transition-colors duration-300" />
        </div>
        <div className="relative px-3 py-0.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
          <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
          <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase">
            MY TECH STACK
          </span>
          <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
        </div>
      </div>

      <div
        className="relative w-full py-0.5 space-y-1.5 sm:space-y-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        {marqueeRows.map((row, idx) => (
          <MarqueeRow
            key={row.id}
            rowIdx={idx}
            skills={row.skills}
            baseSpeed={row.baseSpeed}
            globalScrollVelocity={scrollVelocity}
          />
        ))}
      </div>
    </section>
  );
};
