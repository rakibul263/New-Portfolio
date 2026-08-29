"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  User,
  Sparkles,
  BookOpen,
  Code2,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Award,
  Terminal,
  MessageSquareQuote,
  Layers,
  FileText,
  Inbox,
  Share2,
  Compass,
  Globe,
  Image as ImageIcon,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  LogOut,
  ShieldCheck,
  Zap,
  Activity,
  CornerDownRight,
} from "lucide-react";
import { CommandPalette } from "./CommandPalette";

interface AdminSidebarProps {
  unreadMessagesCount?: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export interface AdminNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  sectionCode: string;
  badgeKey?: string;
}

export interface AdminNavGroup {
  group: string;
  groupCode: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    group: "OVERVIEW",
    groupCode: "SEC.01",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, sectionCode: "01" },
    ],
  },
  {
    group: "HERO & IDENTITY",
    groupCode: "SEC.02",
    items: [
      { label: "Profile & Identity", href: "/admin/profile", icon: User, sectionCode: "02" },
      { label: "Hero Typography", href: "/admin/hero", icon: Sparkles, sectionCode: "03" },
      { label: "About & Philosophy", href: "/admin/about", icon: BookOpen, sectionCode: "04" },
    ],
  },
  {
    group: "PORTFOLIO & WORK",
    groupCode: "SEC.03",
    items: [
      { label: "Skills Matrix", href: "/admin/skills", icon: Code2, sectionCode: "05" },
      { label: "Projects Archive", href: "/admin/projects", icon: FolderGit2, sectionCode: "06" },
      { label: "Career Experience", href: "/admin/experience", icon: Briefcase, sectionCode: "07" },
      { label: "Academic Journey", href: "/admin/education", icon: GraduationCap, sectionCode: "08" },
      { label: "Certifications", href: "/admin/certifications", icon: Award, sectionCode: "09" },
      { label: "Coding Profiles", href: "/admin/coding-profiles", icon: Terminal, sectionCode: "10" },
    ],
  },
  {
    group: "CONTENT & CLIENTS",
    groupCode: "SEC.04",
    items: [
      { label: "Client Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote, sectionCode: "11" },
      { label: "Services & Pillars", href: "/admin/services", icon: Layers, sectionCode: "12" },
      { label: "Technical Blogs", href: "/admin/blogs", icon: FileText, sectionCode: "13" },
      {
        label: "Transmissions",
        href: "/admin/messages",
        icon: Inbox,
        sectionCode: "14",
        badgeKey: "unreadMessages",
      },
    ],
  },
  {
    group: "SYSTEM CHANNELS",
    groupCode: "SEC.05",
    items: [
      { label: "Social Channels", href: "/admin/socials", icon: Share2, sectionCode: "15" },
      { label: "Nav & Blueprint", href: "/admin/navigation", icon: Compass, sectionCode: "16" },
      { label: "SEO & Social Meta", href: "/admin/seo", icon: Globe, sectionCode: "17" },
      { label: "Media Asset Vault", href: "/admin/media", icon: ImageIcon, sectionCode: "18" },
    ],
  },
];

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  unreadMessagesCount = 0,
  mobileOpen = false,
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const pathname = usePathname();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredGroups = ADMIN_NAV_GROUPS.map((grp) => ({
    ...grp,
    items: grp.items.filter((item) =>
      item.label.toLowerCase().includes(navSearch.toLowerCase()) ||
      grp.group.toLowerCase().includes(navSearch.toLowerCase())
    ),
  })).filter((grp) => grp.items.length > 0);

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-[#FAF8F5] dark:bg-[#141416] border-r border-[#121212] dark:border-[#383530] flex flex-col justify-between transition-all duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0 shadow-2xl w-72" : "-translate-x-full"
        } ${isCollapsed ? "lg:w-20" : "lg:w-72"}`}
        style={{
          backgroundImage: "radial-gradient(#12121206 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      >
        {/* ── 1. STUDIO MONOGRAM & BRAND HEADER ─────────────────── */}
        <div className="p-3.5 border-b border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#18181A] flex items-center justify-between shrink-0 relative shadow-xs transition-colors duration-300">
          <Link
            href="/admin/dashboard"
            onClick={onCloseMobile}
            className={`flex items-center gap-3 select-none min-w-0 group ${
              isCollapsed ? "justify-center w-full" : ""
            }`}
          >
            {/* Gold-Rimmed Monogram Badge */}
            <div className="relative w-9 h-9 rounded-xs bg-[#121212] dark:bg-[#1C1C1F] flex items-center justify-center text-[#FAF8F5] font-serif font-black text-[14px] tracking-wider shadow-sm shrink-0 border border-[#B8860B] dark:border-[#D4AF37] group-hover:scale-105 transition-transform">
              <span className="text-[#FAF8F5]">RH</span>
              {/* Corner Calibration Accents */}
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] ring-2 ring-[#F5F0EE] dark:ring-[#18181A] animate-pulse" />
              <span className="absolute -bottom-0.5 -left-0.5 text-[8px] text-[#B8860B] dark:text-[#D4AF37] font-mono leading-none">✦</span>
            </div>

            {!isCollapsed && (
              <div className="min-w-0 flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[12px] font-black tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5] uppercase truncate leading-tight">
                    PORTFOLIO CMS
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="px-1.5 py-0.2 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[#B8860B] dark:text-[#D4AF37] font-mono text-[8.5px] font-bold rounded-xs tracking-wider">
                    STUDIO v1.0.4
                  </span>
                  <span className="font-mono text-[8.5px] text-[#6B655D] dark:text-[#9A9188] tracking-widest uppercase">
                    • ONLINE
                  </span>
                </div>
              </div>
            )}
          </Link>

          {/* Desktop Collapse / Expand Button */}
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className={`hidden lg:flex items-center justify-center w-6 h-6 rounded-xs bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] transition-all cursor-pointer shrink-0 ${
                isCollapsed ? "absolute -right-3 top-5 shadow-md z-50 bg-[#FAF8F5] dark:bg-[#18181A]" : ""
              }`}
              title={isCollapsed ? "Expand Sidebar (288px)" : "Collapse Sidebar (80px)"}
            >
              {isCollapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
            </button>
          )}
        </div>

        {/* ── 2. QUICK SEARCH & COMMAND PALETTE LAUNCHER ──────── */}
        {!isCollapsed && (
          <div className="p-3 pb-1.5 border-b border-[#121212]/10 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] shrink-0 transition-colors duration-300">
            <div className="relative w-full">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A8178] dark:text-[#9A9188]" />
              <input
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search 18 modules..."
                className="w-full pl-8 pr-12 py-1.5 bg-[#F5F0EE] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] text-[11px] font-mono text-[#121212] dark:text-[#FAF8F5] placeholder:text-[#8A8178] dark:placeholder:text-[#6B655D] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37] focus:bg-[#FAF8F5] dark:focus:bg-[#202024] rounded-xs transition-colors"
              />
              {navSearch ? (
                <button
                  onClick={() => setNavSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A8178] hover:text-[#121212] dark:hover:text-[#FAF8F5] text-[10px] font-mono cursor-pointer"
                >
                  ✕
                </button>
              ) : (
                <button
                  onClick={() => setCommandPaletteOpen(true)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-[#FAF8F5] dark:bg-[#252528] border border-[#121212]/30 dark:border-[#383530] text-[8.5px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] rounded-xs cursor-pointer hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] transition-colors"
                  title="Open Command Palette (Cmd+K)"
                >
                  ⌘K
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── 3. SCROLLABLE NAVIGATION TREE ───────────────────── */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin">
          {filteredGroups.map((grp) => (
            <div key={grp.group} className="space-y-1">
              {!isCollapsed && (
                <div className="flex items-center justify-between px-2 pt-1 pb-1">
                  <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#8A8178] dark:text-[#9A9188] uppercase flex items-center gap-1.5">
                    <span className="text-[#B8860B] dark:text-[#D4AF37] font-mono text-[8px]">{grp.groupCode}</span>
                    <span>// {grp.group}</span>
                  </span>
                  <span className="h-[1px] flex-1 bg-[#121212]/10 dark:bg-[#383530] ml-2" />
                </div>
              )}

              <div className="space-y-1">
                {grp.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
                  const Icon = item.icon;
                  const badge = item.badgeKey === "unreadMessages" ? unreadMessagesCount : 0;

                  return (
                    <div key={item.href} className="relative">
                      <Link
                        href={item.href}
                        onClick={onCloseMobile}
                        onMouseEnter={() => setHoveredItem(item.href)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`relative flex items-center ${
                          isCollapsed ? "justify-center px-2 py-2" : "justify-between px-2.5 py-1.5"
                        } text-[11.5px] font-mono font-bold tracking-wider rounded-xs transition-all duration-150 group ${
                          isActive
                            ? "text-[#FAF8F5] dark:text-[#121212] bg-[#121212] dark:bg-[#FAF8F5] shadow-sm border-l-[3px] border-[#B8860B] dark:border-[#D4AF37] pl-2"
                            : "text-[#4A453E] dark:text-[#C5BEB4] hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/[0.05] dark:hover:bg-[#FAF8F5]/[0.05] hover:translate-x-0.5"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* Micro Icon Container with Dual-Layer Badge */}
                          <div
                            className={`w-6 h-6 rounded-xs flex items-center justify-center shrink-0 transition-colors shadow-2xs ${
                              isActive
                                ? "bg-[#B8860B] dark:bg-[#121212] text-[#121212] dark:text-[#FAF8F5]"
                                : "bg-[#FAF8F5] dark:bg-[#1C1C1F] border border-[#121212]/15 dark:border-[#383530] text-[#6B655D] dark:text-[#C5BEB4] group-hover:border-[#121212] dark:group-hover:border-[#FAF8F5] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] group-hover:bg-[#F5F0EE] dark:group-hover:bg-[#252528]"
                            }`}
                          >
                            <Icon size={13} />
                          </div>

                          {!isCollapsed && (
                            <span className="truncate text-[11px] font-mono font-semibold">
                              {item.label}
                            </span>
                          )}
                        </div>

                        {/* Right Indicators */}
                        {!isCollapsed && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {badge > 0 && (
                              <span
                                className="px-1.5 py-0.2 text-[8.5px] font-mono font-bold rounded-xs animate-pulse bg-[#DC2626] text-white shadow-xs"
                              >
                                {badge} NEW
                              </span>
                            )}

                            {isActive && (
                              <span className="text-[10px] text-[#B8860B] dark:text-[#121212] font-bold">
                                ✦
                              </span>
                            )}
                          </div>
                        )}

                        {/* Pulsing Dot on Collapsed Mode */}
                        {isCollapsed && badge > 0 && (
                          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#DC2626] ring-2 ring-[#FAF8F5] dark:ring-[#141416] animate-pulse" />
                        )}
                      </Link>

                      {/* Floating Tooltip in Collapsed Mode */}
                      {isCollapsed && hoveredItem === item.href && (
                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 px-2.5 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10.5px] font-bold rounded-xs shadow-xl whitespace-nowrap pointer-events-none border border-[#B8860B]/50 dark:border-[#383530] flex items-center gap-1.5">
                          <span>{item.label}</span>
                          {badge > 0 && (
                            <span className="px-1 py-0.2 bg-[#DC2626] text-white text-[8px] rounded-xs">
                              {badge}
                            </span>
                          )}
                          <span className="text-[#B8860B] dark:text-[#121212] text-[8px]">✦</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* ── 4. FOOTER: USER STATUS & LIVE PORTFOLIO SHORTCUT ─── */}
        <div className="p-3 border-t border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#18181A] space-y-2 shrink-0 transition-colors duration-300">
          {/* Live Visitor Website Launcher */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="Open visitor portfolio in new tab"
            className={`flex items-center ${
              isCollapsed ? "justify-center p-2" : "justify-between px-3 py-2"
            } bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] text-[10.5px] font-mono font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] transition-all rounded-xs group shadow-xs`}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
              {!isCollapsed && <span>LAUNCH PORTFOLIO</span>}
            </span>
            {!isCollapsed && (
              <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform text-[#6B655D] dark:text-[#9A9188] group-hover:text-[#FAF8F5] dark:group-hover:text-[#121212]" />
            )}
          </a>

          {/* User Profile Mini Bar */}
          {!isCollapsed ? (
            <div className="p-2 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-xs bg-[#121212] dark:bg-[#1C1C1F] text-[#FAF8F5] border border-[#B8860B]/40 dark:border-[#D4AF37]/40 flex items-center justify-center font-serif text-[11px] font-bold shrink-0">
                  R
                </div>
                <div className="min-w-0 flex flex-col leading-none">
                  <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] truncate">
                    Md. Rakibul Hasan
                  </span>
                  <span className="font-mono text-[8.5px] text-[#16A34A] dark:text-[#4ADE80] font-medium mt-0.5 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]" />
                    <span>Super Administrator</span>
                  </span>
                </div>
              </div>

              <Link
                href="/admin/profile"
                className="p-1 hover:bg-[#F5F0EE] dark:hover:bg-[#18181A] border border-transparent hover:border-[#121212]/20 dark:hover:border-[#383530] rounded-xs text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-colors"
                title="Edit profile & identity"
              >
                <SlidersHorizontal size={13} />
              </Link>
            </div>
          ) : (
            <div className="flex justify-center">
              <Link
                href="/admin/profile"
                className="w-8 h-8 rounded-xs bg-[#121212] dark:bg-[#1C1C1F] text-[#FAF8F5] border border-[#B8860B]/40 dark:border-[#D4AF37]/40 flex items-center justify-center font-serif text-[11px] font-bold hover:scale-105 transition-transform"
                title="Super Admin: Md. Rakibul Hasan"
              >
                R
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Global Quick Command Palette (Cmd+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  );
};
