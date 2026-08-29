"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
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
  Plus,
} from "lucide-react";
import { AdminModal } from "./AdminModal";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const COMMAND_ITEMS = [
  { label: "Dashboard Overview", href: "/admin/dashboard", icon: LayoutDashboard, category: "Navigation" },
  { label: "Profile & Identity Settings", href: "/admin/profile", icon: User, category: "Navigation" },
  { label: "Hero Headlines & Code Lines", href: "/admin/hero", icon: Sparkles, category: "Navigation" },
  { label: "About Story & Specializations", href: "/admin/about", icon: BookOpen, category: "Navigation" },
  { label: "Skills & Marquee Arsenal", href: "/admin/skills", icon: Code2, category: "Navigation" },
  { label: "Projects Archive & Details", href: "/admin/projects", icon: FolderGit2, category: "Navigation" },
  { label: "Work Experience & History", href: "/admin/experience", icon: Briefcase, category: "Navigation" },
  { label: "Academic Journey & Education", href: "/admin/education", icon: GraduationCap, category: "Navigation" },
  { label: "Industry Certifications", href: "/admin/certifications", icon: Award, category: "Navigation" },
  { label: "Coding Profiles & Solved Count", href: "/admin/coding-profiles", icon: Terminal, category: "Navigation" },
  { label: "Testimonials & Reviews", href: "/admin/testimonials", icon: MessageSquareQuote, category: "Navigation" },
  { label: "Services & Architecture Pillars", href: "/admin/services", icon: Layers, category: "Navigation" },
  { label: "Articles & Blog CMS", href: "/admin/blogs", icon: FileText, category: "Navigation" },
  { label: "Messages & Inquiries Inbox", href: "/admin/messages", icon: Inbox, category: "Navigation" },
  { label: "Social Channels & Handles", href: "/admin/socials", icon: Share2, category: "Navigation" },
  { label: "Navigation Items & Section Ordering", href: "/admin/navigation", icon: Compass, category: "Navigation" },
  { label: "Global SEO, Meta & OpenGraph", href: "/admin/seo", icon: Globe, category: "Navigation" },
  { label: "Media Library & File Assets", href: "/admin/media", icon: ImageIcon, category: "Navigation" },
  { label: "Preview Live Portfolio Website", href: "/", icon: ExternalLink, category: "External", isExternal: true },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredItems = COMMAND_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = (item: typeof COMMAND_ITEMS[0]) => {
    onClose();
    if (item.isExternal) {
      window.open(item.href, "_blank");
    } else {
      router.push(item.href);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Command & Jump"
      subtitle="Search and jump across any portfolio section or action"
      badge="CMD+K"
      maxWidth="xl"
    >
      <div className="space-y-3" onKeyDown={handleKeyDown}>
        {/* Search Field */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B655D] dark:text-[#9A9188]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section name or command..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] text-[13px] font-mono text-[#121212] dark:text-[#FAF8F5] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37]"
          />
        </div>

        {/* Results List */}
        <div className="max-h-[320px] overflow-y-auto space-y-1 p-1 scrollbar-thin">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === index;

              return (
                <div
                  key={item.label}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xs cursor-pointer font-mono text-[11.5px] transition-colors ${
                    isSelected
                      ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212]"
                      : "text-[#2D2A26] dark:text-[#C5BEB4] hover:bg-[#121212]/5 dark:hover:bg-[#FAF8F5]/10"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon size={15} className={isSelected ? "text-[#FAF8F5] dark:text-[#121212]" : "text-[#6B655D] dark:text-[#9A9188]"} />
                    <span className="font-bold truncate">{item.label}</span>
                  </div>

                  <span className="text-[10px] uppercase font-mono tracking-wider opacity-60 text-[#8A8178] dark:text-[#9A9188]">
                    {item.category}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-[#6B655D] dark:text-[#9A9188] font-mono text-xs">
              No matching modules or actions found.
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-[#121212]/10 flex items-center justify-between text-[10px] font-mono text-[#6B655D]">
          <span>Use <strong>↑ ↓</strong> to navigate • <strong>Enter</strong> to select</span>
          <span><strong>Esc</strong> to close</span>
        </div>
      </div>
    </AdminModal>
  );
};
