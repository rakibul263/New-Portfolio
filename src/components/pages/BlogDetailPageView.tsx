"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Share2,
  Check,
  Tag,
  BookOpen,
  User,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Layers,
  Send,
} from "lucide-react";
import { BlogPostItem } from "@/types/cms";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { BlogCard } from "@/components/blog/BlogCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CornerFlourish } from "@/components/CornerFlourish";
import { usePortfolioData } from "@/context/PortfolioDataContext";

interface BlogDetailPageViewProps {
  blog: BlogPostItem;
  onOpenContact?: () => void;
}

export const BlogDetailPageView: React.FC<BlogDetailPageViewProps> = ({
  blog,
  onOpenContact,
}) => {
  const { data } = usePortfolioData();
  const allBlogs = (data.blogs || []).filter((b) => b.published !== false);

  const [copiedLink, setCopiedLink] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState<string>("");

  // Reading progress tracker
  useEffect(() => {
    const scrollContainer = document.getElementById("vintage-scroll-container");
    const handleScroll = () => {
      const el = scrollContainer || document.documentElement;
      const totalHeight = el.scrollHeight - el.clientHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (el.scrollTop / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    const target = scrollContainer || window;
    target.addEventListener("scroll", handleScroll);
    return () => target.removeEventListener("scroll", handleScroll);
  }, []);

  // Extract Table of Contents headings (H2 and H3)
  const tocItems = useMemo(() => {
    if (!blog.content) return [];
    const lines = blog.content.split("\n");
    const items: Array<{ id: string; text: string; level: number }> = [];

    lines.forEach((line) => {
      const h2Match = line.match(/^##\s+(.*)/);
      const h3Match = line.match(/^###\s+(.*)/);

      if (h2Match) {
        const text = h2Match[1].replace(/[*_`]/g, "").trim();
        const id = text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
        items.push({ id, text, level: 2 });
      } else if (h3Match) {
        const text = h3Match[1].replace(/[*_`]/g, "").trim();
        const id = text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
        items.push({ id, text, level: 3 });
      }
    });

    return items;
  }, [blog.content]);

  // Word count & read time
  const wordCount = useMemo(() => {
    return blog.content ? blog.content.split(/\s+/).filter(Boolean).length : 0;
  }, [blog.content]);
  const readTimeMin = Math.max(1, Math.ceil(wordCount / 200));

  // Current, Previous and Next articles
  const currentIndex = allBlogs.findIndex(
    (b) => (b.slug || b.id) === (blog.slug || blog.id) || b.id === blog.id
  );
  const prevBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : allBlogs[allBlogs.length - 1];
  const nextBlog = currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : allBlogs[0];

  // Related articles (same category or next available)
  const relatedArticles = useMemo(() => {
    return allBlogs
      .filter((b) => b.id !== blog.id)
      .sort((a, b) => {
        if (a.category === blog.category && b.category !== blog.category) return -1;
        if (b.category === blog.category && a.category !== blog.category) return 1;
        return 0;
      })
      .slice(0, 2);
  }, [allBlogs, blog]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const formattedDate = (() => {
    try {
      return new Date(blog.publishedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "RECENT";
    }
  })();

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHeadingId(id);
    }
  };

  return (
    <div className="w-full flex flex-col space-y-8 sm:space-y-10 pb-16 pt-0 select-none transition-colors duration-300">
      {/* ─────────────────────────────────────────────────────────────
          STICKY READING PROGRESS BAR
          ───────────────────────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#8B5A2B] via-[#C5A059] to-[#D4AF37] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          01. BREADCRUMBS & SHARE TOOLBAR
          ───────────────────────────────────────────────────────────── */}
      <div className="w-full flex items-center justify-between border-b border-[#121212]/15 dark:border-[#383530] pb-4 pt-1 flex-wrap gap-3">
        <div className="flex items-center space-x-2 text-[11px] sm:text-[11.5px] font-mono">
          <Link
            href="/"
            className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] uppercase transition-colors"
          >
            HOME
          </Link>
          <span className="text-[#8B5A2B] dark:text-[#D4AF37]">/</span>
          <Link
            href="/blogs"
            className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] uppercase transition-colors"
          >
            ARTICLES
          </Link>
          <span className="text-[#8B5A2B] dark:text-[#D4AF37]">/</span>
          <span className="font-bold text-[#121212] dark:text-[#FAF8F5] uppercase truncate max-w-[200px] sm:max-w-xs">
            {blog.title}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] font-mono text-[10.5px] font-bold tracking-wider hover:bg-[#EAE4D9] dark:hover:bg-[#252528] transition-colors cursor-pointer rounded-xs"
          >
            {copiedLink ? (
              <>
                <Check size={12} className="text-green-500" />
                <span>LINK COPIED!</span>
              </>
            ) : (
              <>
                <Share2 size={12} />
                <span>SHARE ARTICLE</span>
              </>
            )}
          </button>

          <span className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] uppercase hidden sm:inline">
            REF: #{blog.slug || blog.id}
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          02. ARTICLE HERO BANNER
          ───────────────────────────────────────────────────────────── */}
      <ScrollReveal distance={20}>
        <header className="relative border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-6 sm:p-10 shadow-xs rounded-xs overflow-hidden">
          {/* Stationary Corner Flourishes */}
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#121212] dark:border-[#D4AF37]" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#121212] dark:border-[#D4AF37]" />

          <div className="space-y-4">
            {/* Badges and metadata */}
            <div className="flex items-center gap-2 flex-wrap text-[10.5px] font-mono">
              {blog.category && (
                <span className="px-2.5 py-0.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold uppercase tracking-[0.16em] rounded-xs">
                  {blog.category}
                </span>
              )}

              {blog.featured && (
                <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[#B8860B] dark:text-[#D4AF37] font-bold uppercase tracking-wider flex items-center gap-1 rounded-xs">
                  <Sparkles size={11} />
                  <span>FEATURED ESSAY</span>
                </span>
              )}

              <span className="text-[#6B655D] dark:text-[#9A9188] flex items-center gap-1">
                <Calendar size={12} />
                <span>{formattedDate}</span>
              </span>

              <span className="text-[#6B655D] dark:text-[#9A9188] flex items-center gap-1">
                <Clock size={12} />
                <span>{readTimeMin} MIN READ ({wordCount} WORDS)</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight leading-[1.15]">
              {blog.title}
            </h1>

            {/* Excerpt Lead */}
            {blog.excerpt && (
              <p className="font-sans text-[15px] sm:text-[17px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed max-w-4xl pt-1 italic font-serif">
                &ldquo;{blog.excerpt}&rdquo;
              </p>
            )}

            {/* Author Attribution */}
            <div className="pt-2 flex items-center gap-3 text-[12px] font-mono">
              <div className="w-8 h-8 rounded-full bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold flex items-center justify-center font-serif text-[13px] border border-[#121212]/20 dark:border-[#383530]">
                RH
              </div>
              <div>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5] block">
                  {blog.author || "MD. Rakibul Hasan"}
                </span>
                <span className="text-[#6B655D] dark:text-[#9A9188] text-[10.5px]">
                  Full Stack Developer &amp; Systems Engineer
                </span>
              </div>
            </div>
          </div>
        </header>
      </ScrollReveal>

      {/* ─────────────────────────────────────────────────────────────
          03. FULL COVER IMAGE (IF AVAILABLE)
          ───────────────────────────────────────────────────────────── */}
      {blog.coverImage && (
        <ScrollReveal delay={0.05} distance={25}>
          <div className="relative w-full aspect-[16/9] max-h-[500px] border border-[#121212]/20 dark:border-[#383530] bg-black/10 dark:bg-black/30 overflow-hidden rounded-xs shadow-md">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </ScrollReveal>
      )}

      {/* ─────────────────────────────────────────────────────────────
          04. MAIN CONTENT & TABLE OF CONTENTS SIDEBAR GRID
          ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Markdown Article Body (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-10">
          <div className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-6 sm:p-10 shadow-xs rounded-xs">
            <MarkdownRenderer content={blog.content} />
          </div>

          {/* Article Tags Footer */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="p-4 border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[10.5px] font-bold text-[#6B655D] dark:text-[#9A9188] uppercase flex items-center gap-1">
                <Tag size={12} />
                <span>TAGS:</span>
              </span>
              {blog.tags.map((tag, idx) => (
                <Link
                  key={idx}
                  href={`/blogs?tag=${encodeURIComponent(tag)}`}
                  className="px-2.5 py-0.5 font-mono text-[10.5px] text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/10 dark:border-[#383530] hover:border-[#B8860B] dark:hover:border-[#D4AF37] transition-colors rounded-xs"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* Author Signature Box */}
          <div className="relative border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-6 rounded-xs shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold flex items-center justify-center font-serif text-xl shrink-0 border border-[#121212]/20">
                RH
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="font-serif text-lg font-bold text-[#121212] dark:text-[#FAF8F5]">
                    {blog.author || "MD. Rakibul Hasan"}
                  </h4>
                  <span className="text-[10px] font-mono text-[#8B5A2B] dark:text-[#D4AF37] uppercase font-bold">
                    AUTHOR // ENGINEER
                  </span>
                </div>
                <p className="font-sans text-[13px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed">
                  Full Stack Developer specializing in scalable backend systems, Next.js, TypeScript, PostgreSQL, and distributed architectures.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#121212]/10 dark:border-[#383530] flex items-center justify-between flex-wrap gap-2">
              <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188]">
                Have questions or architecture ideas to discuss?
              </span>
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10.5px] font-bold uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors rounded-xs cursor-pointer"
              >
                <Send size={11} />
                <span>START TRANSMISSION</span>
              </button>
            </div>
          </div>

          {/* Next / Previous Article Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevBlog && (
              <Link
                href={`/blogs/${prevBlog.slug || prevBlog.id}`}
                className="p-4 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37] transition-all rounded-xs space-y-1 group"
              >
                <div className="flex items-center gap-1 font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] uppercase font-bold">
                  <ArrowLeft size={11} className="group-hover:-translate-x-1 transition-transform" />
                  <span>PREVIOUS ARTICLE</span>
                </div>
                <h5 className="font-serif text-[14.5px] font-bold text-[#121212] dark:text-[#FAF8F5] line-clamp-1 group-hover:text-[#8B5A2B] dark:group-hover:text-[#D4AF37] transition-colors">
                  {prevBlog.title}
                </h5>
              </Link>
            )}

            {nextBlog && (
              <Link
                href={`/blogs/${nextBlog.slug || nextBlog.id}`}
                className="p-4 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37] transition-all rounded-xs space-y-1 text-right group sm:col-start-2"
              >
                <div className="flex items-center justify-end gap-1 font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] uppercase font-bold">
                  <span>NEXT ARTICLE</span>
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <h5 className="font-serif text-[14.5px] font-bold text-[#121212] dark:text-[#FAF8F5] line-clamp-1 group-hover:text-[#8B5A2B] dark:group-hover:text-[#D4AF37] transition-colors">
                  {nextBlog.title}
                </h5>
              </Link>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Table of Contents & Telemetry (4 cols on lg) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-4">
          {/* Table of Contents Card */}
          {tocItems.length > 0 && (
            <div className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 rounded-xs shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#121212]/15 dark:border-[#383530]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#B8860B] dark:bg-[#D4AF37] rounded-full" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212] dark:text-[#FAF8F5]">
                    TABLE OF CONTENTS
                  </span>
                </div>
                <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#9A9188]">
                  {tocItems.length} SECTIONS
                </span>
              </div>

              <nav className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
                {tocItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToHeading(item.id)}
                    className={`text-left w-full font-mono text-[11.5px] py-1 transition-colors block truncate cursor-pointer ${
                      item.level === 3 ? "pl-3 text-[10.5px]" : ""
                    } ${
                      activeHeadingId === item.id
                        ? "text-[#8B5A2B] dark:text-[#D4AF37] font-bold"
                        : "text-[#554F47] dark:text-[#A8A196] hover:text-[#121212] dark:hover:text-[#FAF8F5]"
                    }`}
                  >
                    <span className="opacity-70 mr-1.5">{item.level === 2 ? "§" : "•"}</span>
                    <span>{item.text}</span>
                  </button>
                ))}
              </nav>
            </div>
          )}

          {/* Article Telemetry Card */}
          <div className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 rounded-xs shadow-xs space-y-3">
            <div className="flex items-center gap-1.5 pb-2 border-b border-[#121212]/15 dark:border-[#383530]">
              <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212] dark:text-[#FAF8F5]">
                ARTICLE TELEMETRY
              </span>
            </div>

            <div className="space-y-2 font-mono text-[11px]">
              {blog.category && (
                <div className="flex items-center justify-between">
                  <span className="text-[#6B655D] dark:text-[#9A9188]">CATEGORY:</span>
                  <span className="font-bold text-[#121212] dark:text-[#FAF8F5] uppercase">
                    {blog.category}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-[#6B655D] dark:text-[#9A9188]">WORD COUNT:</span>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5]">
                  {wordCount.toLocaleString()} words
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B655D] dark:text-[#9A9188]">READ TIME:</span>
                <span className="font-bold text-[#8B5A2B] dark:text-[#D4AF37]">
                  ~{readTimeMin} minutes
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B655D] dark:text-[#9A9188]">PUBLISHED:</span>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5]">
                  {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions / Share */}
          <div className="border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-5 rounded-xs shadow-xs space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212] dark:text-[#FAF8F5] block">
              ACTIONS &amp; ENGAGEMENT
            </span>
            <div className="flex flex-col space-y-2">
              <button
                onClick={handleShare}
                className="w-full py-2 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 rounded-xs transition-colors cursor-pointer"
              >
                {copiedLink ? <Check size={13} className="text-green-400" /> : <Share2 size={13} />}
                <span>{copiedLink ? "COPIED TO CLIPBOARD" : "COPY ARTICLE URL"}</span>
              </button>

              <Link
                href="/blogs"
                className="w-full py-2 border border-[#121212]/20 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold uppercase tracking-wider text-center hover:bg-[#F5F0EE] dark:hover:bg-[#141416] transition-colors rounded-xs"
              >
                BROWSE ALL ARTICLES
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          05. RELATED ARTICLES RECOMMENDATIONS
          ───────────────────────────────────────────────────────────── */}
      {relatedArticles.length > 0 && (
        <section className="pt-8 border-t-2 border-[#121212] dark:border-[#383530] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6B655D] dark:text-[#D4AF37] uppercase block">
                RECOMMENDED READING
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#121212] dark:text-[#FAF8F5]">
                Related Engineering Writeups
              </h3>
            </div>

            <Link
              href="/blogs"
              className="font-mono text-[11px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] uppercase flex items-center gap-1"
            >
              <span>VIEW ALL</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((relBlog) => (
              <BlogCard key={relBlog.id || relBlog.slug} blog={relBlog} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
