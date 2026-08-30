"use client";

import React from "react";
import { ExternalLink, Mail } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";

// Crisp brand SVGs for GitHub, LinkedIn, Instagram
export const GitHubIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedInIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const InstagramIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.59.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z" />
  </svg>
);

export const TelegramIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
  </svg>
);

export const SocialLinksStrip: React.FC<{
  variant?: "full" | "compact" | "cards";
  className?: string;
}> = ({ variant = "full", className = "" }) => {
  const { data } = usePortfolioData();
  const { socials } = data;

  const getIcon = (key?: string) => {
    const k = (key || "").toLowerCase();
    if (k.includes("whatsapp")) return <WhatsAppIcon size={16} />;
    if (k.includes("telegram")) return <TelegramIcon size={16} />;
    if (k.includes("github")) return <GitHubIcon size={16} />;
    if (k.includes("linkedin")) return <LinkedInIcon size={16} />;
    if (k.includes("instagram")) return <InstagramIcon size={16} />;
    return <Mail size={16} />;
  };

  const getHref = (s: { id: string; href: string; label: string }) => {
    const k = (s.id + s.label).toLowerCase();
    if (k.includes("whatsapp")) return s.href || "https://wa.me/8801521711716";
    if (k.includes("telegram")) return s.href || "https://t.me/+8801521711716";
    if (k.includes("github")) return "https://github.com/rakibul263";
    if (k.includes("linkedin")) return "https://www.linkedin.com/in/rakibul263/";
    if (k.includes("instagram")) return "https://www.instagram.com/_rakibul_hasan_shuvo_/";
    if (k.includes("email") || k.includes("mail")) return "mailto:rakibulhasanshuvo206@gmail.com";
    return s.href || "#";
  };

  const activeSocials = socials.length > 0
    ? socials.filter((s) => s.enabled !== false)
    : [
        { id: "soc-github", label: "GitHub", handle: "@rakibul263", href: "https://github.com/rakibul263", iconKey: "github" },
        { id: "soc-linkedin", label: "LinkedIn", handle: "in/rakibul263", href: "https://www.linkedin.com/in/rakibul263/", iconKey: "linkedin" },
        { id: "soc-instagram", label: "Instagram", handle: "@_rakibul_hasan_shuvo_", href: "https://www.instagram.com/_rakibul_hasan_shuvo_/", iconKey: "instagram" },
        { id: "soc-whatsapp", label: "WhatsApp", handle: "+8801521711716", href: "https://wa.me/8801521711716", iconKey: "whatsapp" },
        { id: "soc-telegram", label: "Telegram", handle: "+8801521711716", href: "https://t.me/+8801521711716", iconKey: "telegram" },
        { id: "soc-email", label: "Email", handle: "rakibulhasanshuvo206", href: "mailto:rakibulhasanshuvo206@gmail.com", iconKey: "email" },
      ];

  if (variant === "compact") {
    return (
      <div className={`flex items-center space-x-2.5 flex-wrap gap-y-2 ${className}`}>
        {activeSocials.map((s) => (
          <a
            key={s.id || s.label}
            href={getHref(s)}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:shadow-xs transition-all flex items-center justify-center cursor-pointer group"
            title={`${s.label} (${s.handle})`}
            aria-label={s.label}
          >
            <span className="group-hover:scale-110 transition-transform">
              {getIcon(s.iconKey || s.label)}
            </span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ${className}`}>
      {activeSocials.map((s) => (
        <a
          key={s.id || s.label}
          href={getHref(s)}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 sm:p-3.5 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:shadow-md transition-all group flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center space-x-3 truncate">
            <div className="p-2 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] text-[#121212] dark:text-[#D4AF37] group-hover:bg-[#121212] group-hover:text-[#FAF8F5] dark:group-hover:bg-[#FAF8F5] dark:group-hover:text-[#121212] transition-colors shrink-0">
              {getIcon(s.iconKey || s.label)}
            </div>
            <div className="flex flex-col truncate">
              <span className="font-mono text-[11.5px] font-bold text-[#121212] dark:text-[#FAF8F5] uppercase group-hover:text-[#B8860B] dark:group-hover:text-[#D4AF37] transition-colors truncate">
                {s.label}
              </span>
              <span className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] truncate">
                {s.handle}
              </span>
            </div>
          </div>

          <ExternalLink
            size={13}
            className="text-[#6B655D] dark:text-[#9A9188] group-hover:text-[#121212] dark:group-hover:text-[#FAF8F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2"
          />
        </a>
      ))}
    </div>
  );
};
