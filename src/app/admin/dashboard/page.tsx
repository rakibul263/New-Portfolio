"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FolderGit2,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Terminal,
  Inbox,
  Image as ImageIcon,
  Plus,
  ArrowUpRight,
  Clock,
  Sparkles,
  ExternalLink,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { success, error } = useToast();

  const fetchDashboardData = async () => {
    try {
      const [statsRes, contentRes] = await Promise.all([
        fetch("/api/admin/stats", { cache: "no-store" }),
        fetch("/api/content", { cache: "no-store" }),
      ]);

      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats(data.stats);
        setRecentMessages(data.recentMessages || []);
        setRecentProjects(data.recentProjects || []);
      }

      if (contentRes.ok) {
        const cData = await contentRes.json();
        setProfile(cData.profile);
      }
    } catch (err: any) {
      error("Failed to load dashboard telemetry.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleToggleAvailability = async () => {
    if (!profile) return;
    const newStatus = profile.availabilityStatus === "available" ? "busy" : "available";
    const newText =
      newStatus === "available"
        ? "AVAILABLE FOR ENGINEERING ENGAGEMENTS"
        : "CURRENTLY ENGAGED // INQUIRE FOR FUTURE Q";

    try {
      const updated = { ...profile, availabilityStatus: newStatus, availabilityText: newText };
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        setProfile(updated);
        success(`Availability set to ${newStatus.toUpperCase()}.`);
      }
    } catch {
      error("Failed to update status.");
    }
  };

  const statCards = [
    {
      title: "PROJECTS",
      count: stats?.totalProjects || 0,
      sub: `${stats?.publishedProjects || 0} published`,
      href: "/admin/projects",
      icon: FolderGit2,
      color: "text-[#121212] dark:text-[#FAF8F5]",
    },
    {
      title: "TECH SKILLS",
      count: stats?.totalSkills || 0,
      sub: `${stats?.activeSkills || 0} in marquee`,
      href: "/admin/skills",
      icon: Code2,
      color: "text-[#2563EB] dark:text-[#60A5FA]",
    },
    {
      title: "CERTIFICATES",
      count: stats?.totalCertificates || 0,
      sub: "Verified credentials",
      href: "/admin/certifications",
      icon: Award,
      color: "text-[#B8860B] dark:text-[#D4AF37]",
    },
    {
      title: "ALGORITHMS",
      count: stats?.totalCodingProfiles || 0,
      sub: "965+ Solved",
      href: "/admin/coding-profiles",
      icon: Terminal,
      color: "text-[#16A34A] dark:text-[#4ADE80]",
    },
    {
      title: "WORK HISTORY",
      count: stats?.totalExperience || 0,
      sub: "Career roles",
      href: "/admin/experience",
      icon: Briefcase,
      color: "text-[#9333EA] dark:text-[#C084FC]",
    },
    {
      title: "ACADEMICS",
      count: stats?.totalEducation || 0,
      sub: "Milestones",
      href: "/admin/education",
      icon: GraduationCap,
      color: "text-[#121212] dark:text-[#FAF8F5]",
    },
    {
      title: "TRANSMISSIONS",
      count: stats?.totalMessages || 0,
      sub: `${stats?.unreadMessages || 0} unread`,
      href: "/admin/messages",
      icon: Inbox,
      badge: stats?.unreadMessages > 0 ? `${stats.unreadMessages} NEW` : undefined,
      color: "text-[#DC2626] dark:text-[#F87171]",
    },
    {
      title: "MEDIA ASSETS",
      count: stats?.totalMedia || 0,
      sub: "Files stored",
      href: "/admin/media",
      icon: ImageIcon,
      color: "text-[#6B655D] dark:text-[#9A9188]",
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="01. DASHBOARD"
        title="Command & Control Overview"
        subtitle="Manage live content, projects, skills, certifications, and messages across your portfolio."
        actions={
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#121212] text-[#FAF8F5] font-mono text-[11px] font-bold tracking-wider uppercase rounded-xs hover:bg-[#2D2A26] transition-colors"
            >
              <span>VIEW PORTFOLIO</span>
              <ExternalLink size={12} />
            </a>
          </div>
        }
      />

      {/* ── 1. SYSTEM HEALTH & FAST TOGGLE BANNER ──────────────── */}
      <div className="border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-4 sm:p-5 mb-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xs bg-[#121212] dark:bg-[#1C1C1F] text-[#FAF8F5] flex items-center justify-center shrink-0 border border-transparent dark:border-[#383530]">
            <Activity size={20} className="text-[#16A34A] dark:text-[#4ADE80] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12.5px] font-bold tracking-wide text-[#121212] dark:text-[#FAF8F5] uppercase">
                SYSTEM TELEMETRY // 100% OPERATIONAL
              </span>
              <span className="px-2 py-0.2 bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] border border-[#16A34A]/30 text-[9px] font-mono font-bold rounded-xs">
                ONLINE
              </span>
            </div>
            <p className="font-sans text-[12px] text-[#6B655D] dark:text-[#9A9188] mt-0.5">
              Atomic Database Cache: Synchronized • Response Latency: &lt; 50ms • Version: v1.0.4
            </p>
          </div>
        </div>

        {profile && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleToggleAvailability}
              className={`px-3 py-1.5 font-mono text-[10.5px] font-bold tracking-wider uppercase rounded-xs border transition-all cursor-pointer flex items-center gap-1.5 ${
                profile.availabilityStatus === "available"
                  ? "bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] border-[#16A34A]/40 hover:bg-[#16A34A]/20"
                  : "bg-[#DC2626]/10 text-[#DC2626] dark:text-[#F87171] border-[#DC2626]/40 hover:bg-[#DC2626]/20"
              }`}
              title="Click to toggle availability status"
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>STATUS: {profile.availabilityStatus.toUpperCase()}</span>
            </button>
          </div>
        )}
      </div>

      {/* ── 2. STAT METRIC CARDS ───────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
        {statCards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.title}
              href={c.href}
              className="group relative border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-4 sm:p-5 hover:shadow-[3px_3px_0px_#121212] dark:hover:shadow-[3px_3px_0px_#00000080] transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#6B655D] dark:text-[#9A9188] uppercase">
                  {c.title}
                </span>
                <div className="flex items-center gap-1.5">
                  {c.badge && (
                    <span className="px-1.5 py-0.5 bg-[#DC2626] text-white text-[9px] font-mono font-bold rounded-xs">
                      {c.badge}
                    </span>
                  )}
                  <Icon size={16} className={`${c.color} group-hover:scale-110 transition-transform`} />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="font-serif text-3xl font-bold text-[#121212] dark:text-[#FAF8F5]">
                  {loading ? "..." : String(c.count).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] text-[#8A8178] dark:text-[#9A9188] truncate max-w-[120px]">
                  {c.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── 3. QUICK ACTIONS BAR ───────────────────────────── */}
      <AdminCard
        title="Quick Management Shortcuts"
        badge="ACTION MATRIX"
        description="Instant jumps to manage portfolio sections"
        className="mb-8"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1">
          <Link
            href="/admin/projects"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <FolderGit2 size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              + New Project
            </span>
          </Link>

          <Link
            href="/admin/skills"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <Code2 size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              + New Skill
            </span>
          </Link>

          <Link
            href="/admin/certifications"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <Award size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              + Certificate
            </span>
          </Link>

          <Link
            href="/admin/hero"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <Sparkles size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              Edit Hero
            </span>
          </Link>

          <Link
            href="/admin/media"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <ImageIcon size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              Media Vault
            </span>
          </Link>

          <Link
            href="/admin/messages"
            className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] hover:bg-[#FAF8F5] dark:hover:bg-[#202024] text-center flex flex-col items-center justify-center space-y-1.5 group transition-all"
          >
            <Inbox size={18} className="text-[#121212] dark:text-[#FAF8F5] group-hover:scale-110 transition-transform" />
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              Inbox ({stats?.unreadMessages || 0})
            </span>
          </Link>
        </div>
      </AdminCard>

      {/* ── 4. TWO-COLUMN SPLIT: RECENT MESSAGES & RECENT PROJECTS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Recent Messages */}
        <AdminCard
          title="Recent Transmissions"
          badge="INBOX"
          description="Latest contact transmissions from website visitors"
          actions={
            <Link
              href="/admin/messages"
              className="text-[10.5px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] hover:underline"
            >
              VIEW INBOX →
            </Link>
          }
        >
          <div className="divide-y divide-[#121212]/10 dark:divide-[#383530]">
            {recentMessages.length > 0 ? (
              recentMessages.map((msg) => (
                <div key={msg.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-[#121212] dark:text-[#FAF8F5] text-[13.5px]">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="px-1.5 py-0.2 bg-[#DC2626] text-white text-[8.5px] font-mono font-bold rounded-xs animate-pulse">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] truncate">{msg.email}</p>
                    <p className="font-sans text-[12px] text-[#2D2A26] dark:text-[#EAE4DC] line-clamp-1">
                      {msg.message}
                    </p>
                  </div>

                  <span className="text-[9.5px] font-mono text-[#8A8178] dark:text-[#9A9188] shrink-0">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-6 text-center text-[#6B655D] dark:text-[#9A9188] font-mono text-[12px]">
                No transmissions received yet.
              </div>
            )}
          </div>
        </AdminCard>

        {/* Right: Featured Projects */}
        <AdminCard
          title="Featured Projects"
          badge="CATALOG"
          description="Projects showcased on the portfolio homepage"
          actions={
            <Link
              href="/admin/projects"
              className="text-[10.5px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] hover:underline"
            >
              MANAGE ALL ({stats?.totalProjects || 0}) →
            </Link>
          }
        >
          <div className="divide-y divide-[#121212]/10 dark:divide-[#383530]">
            {recentProjects.length > 0 ? (
              recentProjects.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12px] font-bold text-[#121212] dark:text-[#FAF8F5] truncate">
                        {p.title}
                      </span>
                      {p.featured && (
                        <span className="text-[8.5px] font-mono font-bold px-1.5 py-0.2 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 text-[#B8860B] dark:text-[#D4AF37] border border-[#B8860B]/30 dark:border-[#D4AF37]/40 rounded-xs">
                          ★ FEATURED
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188] uppercase block">
                      {p.category} • {p.year}
                    </span>
                  </div>

                  <span
                    className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded-xs shrink-0 ${
                      p.published
                        ? "bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] border border-[#16A34A]/30"
                        : "bg-[#6B655D]/10 text-[#6B655D] dark:text-[#9A9188] border border-[#6B655D]/30"
                    }`}
                  >
                    {p.published ? "PUBLISHED" : "DRAFT"}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-6 text-center text-[#6B655D] dark:text-[#9A9188] font-mono text-[12px]">
                No projects in catalog.
              </div>
            )}
          </div>
        </AdminCard>
      </div>
    </AdminLayout>
  );
}
