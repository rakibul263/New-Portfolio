"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
  WhatsAppIcon,
  TelegramIcon,
} from "@/components/SocialLinksStrip";

interface FooterCTAProps {
  onOpenContact: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const FooterCTA: React.FC<FooterCTAProps> = ({
  onOpenContact,
  onNavigateSection,
}) => {
  const { data } = usePortfolioData();
  const { profile, socials, navigation } = data;

  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone || "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setLocalTime(timeStr);
      } catch {
        setLocalTime("10:45 PM (UTC+6)");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [profile.timezone]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email || "rakibulhasanshuvo206@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    const container = document.getElementById("vintage-scroll-container");
    if (container) {
      container.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeSocials = socials.filter((s) => s.enabled !== false);
  const activeNav = navigation.filter((n) => n.enabled !== false);

  return (
    <footer className="w-full pt-8 pb-4 flex flex-col space-y-7 select-none">
      {/* 01. MASSIVE CTA BANNER */}
      <div className="relative border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-6 sm:p-10 shadow-xs transition-colors duration-300 mt-6">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
          <div className="px-3.5 py-0.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212] dark:border-[#383530] flex items-center gap-2 shadow-xs transition-colors duration-300">
            <span className="w-1.5 h-1.5 bg-[#B8860B] dark:bg-[#D4AF37] rounded-full" />
            <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase whitespace-nowrap">
              TRANSMISSION &amp; COLLABORATION HUB
            </span>
            <span className="w-1.5 h-1.5 bg-[#B8860B] dark:bg-[#D4AF37] rounded-full" />
          </div>
        </div>

        {/* Background Watermark */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-xs">
          <div className="absolute right-4 bottom-1 select-none font-serif text-[130px] sm:text-[190px] font-black leading-none text-[#121212] dark:text-[#FAF8F5] opacity-[0.03] dark:opacity-[0.06] tracking-tighter">
            RH
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
              <span className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-xs bg-[#16A34A]/10 border border-[#16A34A]/30 text-[10px] font-mono font-bold text-[#16A34A] dark:text-[#4ADE80]">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
                <span>{profile.availabilityText || "AVAILABLE FOR ENGINEERING ENGAGEMENTS"}</span>
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#121212] dark:text-[#FAF8F5] leading-[1.15] tracking-tight">
              Let&apos;s Architect Something <span className="italic font-normal text-[#B8860B] dark:text-[#D4AF37]">Extraordinary</span> Together.
            </h2>

            <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed max-w-xl">
              {profile.shortIntro || "Open to full-stack engineering roles, software architecture leadership, high-concurrency systems design, and specialized technical consultancies worldwide."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenContact}
              className="px-7 py-3.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-all font-mono text-[12px] sm:text-[12.5px] font-bold tracking-[0.2em] uppercase cursor-pointer shadow-md flex items-center justify-center space-x-3 group"
            >
              <span className="text-[#FAF8F5] dark:text-[#121212]">INITIATE TRANSMISSION</span>
              <ArrowUpRight size={15} className="text-[#FAF8F5] dark:text-[#121212] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            <button
              onClick={handleCopyEmail}
              className="px-4 py-2 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/40 dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#222226] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer rounded-xs group/copy"
              title="Click to copy email address"
            >
              <Mail size={13} className="text-[#6B655D] dark:text-[#D4AF37] group-hover/copy:text-[#121212] dark:group-hover/copy:text-[#FAF8F5]" />
              <span className="font-mono text-[10.5px]">{profile.email}</span>
              {copied ? (
                <span className="flex items-center text-[#16A34A] dark:text-[#4ADE80] text-[10px] space-x-0.5 font-bold">
                  <Check size={12} />
                  <span>COPIED</span>
                </span>
              ) : (
                <Copy size={12} className="text-[#6B655D] dark:text-[#9A9188] group-hover/copy:text-[#121212] dark:group-hover/copy:text-[#FAF8F5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 02. EDITORIAL DIRECTORY */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 pb-6 border-b border-[#121212]/20 dark:border-[#383530] items-stretch transition-colors duration-300">
        <div className="md:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-[#121212] dark:text-[#FAF8F5] block">
              {profile.name?.toUpperCase()}
            </span>

            <p className="font-sans text-[13px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed">
              {profile.shortIntro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/15 dark:border-[#383530] text-[10.5px] font-mono text-[#554F47] dark:text-[#C5BEB4]">
              <MapPin size={11} className="text-[#B8860B] dark:text-[#D4AF37]" />
              <span>{profile.location}</span>
            </span>

            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/15 dark:border-[#383530] text-[10.5px] font-mono text-[#554F47] dark:text-[#C5BEB4]">
              <Clock size={11} className="text-[#16A34A] dark:text-[#4ADE80]" />
              <span>{localTime || "10:45 PM"} (UTC+6)</span>
            </span>
          </div>
        </div>

        {/* Navigation Index */}
        <div className="md:col-span-3 space-y-2.5">
          <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block border-b border-[#121212]/10 dark:border-[#383530] pb-1.5">
            NAVIGATION INDEX
          </span>

          <ul className="space-y-2 text-[12px] font-mono">
            {activeNav.map((item, idx) => (
              <li key={item.id || idx}>
                <button
                  onClick={() => {
                    if (item.sectionId === "contact") onOpenContact();
                    else if (onNavigateSection) onNavigateSection(item.sectionId);
                    else scrollToTop();
                  }}
                  className="text-[#2D2A26] dark:text-[#C5BEB4] font-medium hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:underline flex items-center space-x-1.5 cursor-pointer transition-colors"
                >
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Channels */}
        <div className="md:col-span-4 space-y-2.5">
          <span className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block border-b border-[#121212]/10 dark:border-[#383530] pb-1.5">
            VERIFIED DIRECT CHANNELS
          </span>

          <div className="space-y-2 text-[12px] font-mono">
            {activeSocials.map((channel) => {
              const k = (channel.id + channel.label).toLowerCase();
              let icon = <Mail size={14} className="text-[#B8860B] dark:text-[#D4AF37]" />;
              let href = channel.href;
              if (k.includes("whatsapp")) {
                icon = <WhatsAppIcon size={14} className="text-[#25D366]" />;
                href = channel.href || "https://wa.me/8801521711716";
              } else if (k.includes("telegram")) {
                icon = <TelegramIcon size={14} className="text-[#229ED9]" />;
                href = channel.href || "https://t.me/+8801521711716";
              } else if (k.includes("github")) {
                icon = <GitHubIcon size={14} className="text-[#121212] dark:text-[#FAF8F5]" />;
                href = "https://github.com/rakibul263";
              } else if (k.includes("linkedin")) {
                icon = <LinkedInIcon size={14} className="text-[#0A66C2] dark:text-[#70B5F9]" />;
                href = "https://www.linkedin.com/in/rakibul263/";
              } else if (k.includes("instagram")) {
                icon = <InstagramIcon size={14} className="text-[#E4405F]" />;
                href = "https://www.instagram.com/_rakibul_hasan_shuvo_/";
              }

              return (
                <a
                  key={channel.id || channel.label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 px-3 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#F5F0EE] dark:hover:bg-[#252528] transition-colors group cursor-pointer shadow-2xs"
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <span className="shrink-0">{icon}</span>
                    <span className="font-bold text-[#121212] dark:text-[#FAF8F5]">{channel.label}</span>
                    <span className="text-[10px] text-[#6B655D] dark:text-[#9A9188] truncate">{channel.handle}</span>
                  </div>
                  <ExternalLink size={12} className="text-[#6B655D] dark:text-[#D4AF37] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* 03. SIGNATURE & COLOPHON */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 text-[11px] font-mono text-[#6B655D] dark:text-[#9A9188]">
        <div className="flex items-center space-x-3 flex-wrap gap-y-1">
          <span className="font-script text-2xl text-[#B8860B] dark:text-[#D4AF37] font-bold leading-none">
            {profile.signatureText || profile.name}
          </span>
          <span className="text-[#121212]/30 dark:text-[#FAF8F5]/30">•</span>
          <span className="font-semibold text-[#121212] dark:text-[#FAF8F5]">© {new Date().getFullYear()} {profile.name?.toUpperCase()}</span>
          <span className="text-[#121212]/30 dark:text-[#FAF8F5]/30 hidden sm:inline">•</span>
          <span className="text-[10px] uppercase hidden sm:inline font-medium text-[#6B655D] dark:text-[#9A9188]">
            DESIGNED WITH VINTAGE EDITORIAL RIGOR
          </span>
        </div>
      </div>
    </footer>
  );
};
