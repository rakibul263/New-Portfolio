"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Sparkles,
  Calendar,
  Clock,
  ArrowUpRight,
  Filter,
  Tag,
  BookOpen,
  ArrowLeft,
  User,
} from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { BlogCard } from "@/components/blog/BlogCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CornerFlourish } from "@/components/CornerFlourish";
import { BlogPostItem } from "@/types/cms";

interface BlogsPageViewProps {
  onNavigateHome?: () => void;
  onOpenContact?: () => void;
}

export const BlogsPageView: React.FC<BlogsPageViewProps> = ({
  onNavigateHome,
  onOpenContact,
}) => {
  const { data } = usePortfolioData();
  const allBlogs = (data.blogs || []).filter((b) => b.published !== false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract unique categories & tags
  const categories = useMemo(() => {
    const cats = new Set<string>();
    allBlogs.forEach((b) => {
      if (b.category) cats.add(b.category);
    });
    return ["ALL", ...Array.from(cats)];
  }, [allBlogs]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    allBlogs.forEach((b) => {
      (b.tags || []).forEach((t) => tags.add(t));
    });
    return Array.from(tags);
  }, [allBlogs]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return allBlogs.filter((blog) => {
      // Category match
      if (selectedCategory !== "ALL" && blog.category !== selectedCategory) {
        return false;
      }
      // Tag match
      if (selectedTag && !(blog.tags || []).includes(selectedTag)) {
        return false;
      }
      // Search query match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const titleMatch = blog.title.toLowerCase().includes(query);
        const excerptMatch = (blog.excerpt || "").toLowerCase().includes(query);
        const contentMatch = (blog.content || "").toLowerCase().includes(query);
        const tagMatch = (blog.tags || []).some((t) => t.toLowerCase().includes(query));
        const categoryMatch = (blog.category || "").toLowerCase().includes(query);
        return titleMatch || excerptMatch || contentMatch || tagMatch || categoryMatch;
      }
      return true;
    });
  }, [allBlogs, selectedCategory, selectedTag, searchQuery]);

  // Spotlight Article: First featured article or first filtered article
  const spotlightArticle = useMemo(() => {
    return filteredBlogs.find((b) => b.featured) || filteredBlogs[0];
  }, [filteredBlogs]);

  // Remaining articles excluding the spotlight
  const gridArticles = useMemo(() => {
    if (!spotlightArticle) return [];
    return filteredBlogs.filter((b) => b.id !== spotlightArticle.id);
  }, [filteredBlogs, spotlightArticle]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSelectedTag(null);
  };

  return (
    <div className="w-full flex flex-col space-y-8 sm:space-y-10 pb-16 pt-2 select-none transition-colors duration-300">
      {/* ─────────────────────────────────────────────────────────────
          01. ARCHITECTURAL PAGE HEADER
          ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#121212] dark:border-[#383530] pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-[#121212] dark:bg-[#D4AF37] rounded-full" />
            <span className="font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.24em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
              04. TECHNICAL WRITING &amp; ARTICLES
            </span>
            <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[9.5px] font-mono font-bold text-[#B8860B] dark:text-[#D4AF37]">
              {allBlogs.length} TOTAL ARTICLES
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight mt-1.5">
            Engineering Insights &amp; Writeups
          </h1>

          <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#554F47] dark:text-[#C5BEB4] mt-2 max-w-3xl leading-relaxed">
            In-depth architectural case studies, system design breakdowns, full-stack performance guides, and production engineering practices.
          </p>
        </div>

        <Link
          href="/"
          className="self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11px] font-bold tracking-wider hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black transition-colors rounded-xs group"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO PORTFOLIO</span>
        </Link>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          02. SEARCH & FILTER CONTROLS BAR
          ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8178] dark:text-[#6B655D]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, tech stack, keyword..."
            className="w-full pl-9 pr-8 py-2 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] text-[13px] font-sans text-[#121212] dark:text-[#FAF8F5] placeholder-[#8A8178] dark:placeholder-[#6B655D] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37] transition-colors rounded-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A8178] hover:text-[#121212] dark:hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[10.5px] font-bold text-[#6B655D] dark:text-[#9A9188] uppercase tracking-wider mr-1 hidden sm:inline">
            CATEGORY:
          </span>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedTag(null);
                }}
                className={`px-3 py-1 text-[10.5px] font-mono font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer border ${
                  isActive
                    ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] border-[#121212] dark:border-[#FAF8F5]"
                    : "bg-[#F5F0EE] dark:bg-[#141416] text-[#6B655D] dark:text-[#C5BEB4] border-[#121212]/15 dark:border-[#383530] hover:text-[#121212] dark:hover:text-[#FAF8F5]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tags Strip (if any tags exist) */}
      {allTags.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-mono">
          <span className="text-[#6B655D] dark:text-[#9A9188] font-bold uppercase flex items-center gap-1 mr-1">
            <Tag size={11} />
            <span>FILTER BY TAG:</span>
          </span>
          {allTags.map((t) => {
            const isTagActive = selectedTag === t;
            return (
              <button
                key={t}
                onClick={() => setSelectedTag(isTagActive ? null : t)}
                className={`px-2 py-0.5 border rounded-xs transition-colors cursor-pointer ${
                  isTagActive
                    ? "bg-[#B8860B] dark:bg-[#D4AF37] text-white dark:text-[#121212] border-[#B8860B] dark:border-[#D4AF37] font-bold"
                    : "bg-[#FAF8F5] dark:bg-[#18181A] text-[#6B655D] dark:text-[#9A9188] border-[#121212]/15 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5]"
                }`}
              >
                #{t}
              </button>
            );
          })}
          {(selectedCategory !== "ALL" || selectedTag || searchQuery) && (
            <button
              onClick={handleResetFilters}
              className="ml-2 text-[#DC2626] hover:underline font-bold uppercase cursor-pointer"
            >
              [RESET ALL]
            </button>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          03. SPOTLIGHT HERO ARTICLE BANNER (Top Featured Pick)
          ───────────────────────────────────────────────────────────── */}
      {spotlightArticle && !searchQuery && selectedCategory === "ALL" && !selectedTag && (
        <ScrollReveal distance={20}>
          <section className="relative border-2 border-[#121212] dark:border-[#D4AF37]/80 bg-[#FAF8F5] dark:bg-[#18181A] p-6 sm:p-8 shadow-md rounded-xs overflow-hidden group">
            {/* Stationary Corner Flourishes */}
            <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#121212] dark:border-[#D4AF37]" />
            <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#121212] dark:border-[#D4AF37]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Image Banner */}
              {spotlightArticle.coverImage && (
                <div className="lg:col-span-5 relative w-full aspect-[16/10] overflow-hidden border border-[#121212]/20 dark:border-[#383530] rounded-xs bg-black/10">
                  <Image
                    src={spotlightArticle.coverImage}
                    alt={spotlightArticle.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#121212]/90 dark:bg-[#FAF8F5]/90 text-[#FAF8F5] dark:text-[#121212] font-mono text-[9.5px] font-bold tracking-widest uppercase backdrop-blur-xs flex items-center gap-1 border border-white/20">
                    <Sparkles size={11} className="text-[#D4AF37] dark:text-[#B8860B]" />
                    <span>SPOTLIGHT FEATURED ARTICLE</span>
                  </div>
                </div>
              )}

              {/* Text Information */}
              <div className={`${spotlightArticle.coverImage ? "lg:col-span-7" : "lg:col-span-12"} space-y-4`}>
                <div className="flex items-center gap-2 flex-wrap text-[10.5px] font-mono">
                  <span className="px-2.5 py-0.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-bold uppercase tracking-wider rounded-xs">
                    {spotlightArticle.category}
                  </span>
                  <span className="text-[#6B655D] dark:text-[#9A9188] flex items-center gap-1">
                    <Calendar size={12} />
                    <span>
                      {new Date(spotlightArticle.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </span>
                  <span className="text-[#6B655D] dark:text-[#9A9188] flex items-center gap-1">
                    <Clock size={12} />
                    <span>
                      {Math.max(1, Math.ceil((spotlightArticle.content || "").split(/\s+/).length / 200))} MIN READ
                    </span>
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] dark:text-[#FAF8F5] leading-tight group-hover:text-[#8B5A2B] dark:group-hover:text-[#D4AF37] transition-colors">
                  <Link href={`/blogs/${spotlightArticle.slug || spotlightArticle.id}`}>
                    {spotlightArticle.title}
                  </Link>
                </h2>

                <p className="font-sans text-[14px] sm:text-[15px] text-[#4A453E] dark:text-[#C5BEB4] leading-relaxed line-clamp-3">
                  {spotlightArticle.excerpt || spotlightArticle.content.slice(0, 180)}
                </p>

                {spotlightArticle.tags && spotlightArticle.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    {spotlightArticle.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/10 dark:border-[#383530]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    href={`/blogs/${spotlightArticle.slug || spotlightArticle.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-all shadow-xs"
                  >
                    <span>READ FULL ARTICLE</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ─────────────────────────────────────────────────────────────
          04. ARTICLES GRID SECTION
          ───────────────────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#121212]/15 dark:border-[#383530]">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
            {searchQuery || selectedCategory !== "ALL" || selectedTag
              ? `FILTERED RESULTS (${filteredBlogs.length})`
              : `ALL ARTICLES (${allBlogs.length})`}
          </span>

          <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188]">
            SORT: CHRONOLOGICAL // NEWEST FIRST
          </span>
        </div>

        {/* When articles are found */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(searchQuery || selectedCategory !== "ALL" || selectedTag
              ? filteredBlogs
              : gridArticles
            ).map((blog, idx) => (
              <BlogCard key={blog.id || blog.slug} blog={blog} priority={idx < 3} />
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="py-16 border-2 border-dashed border-[#121212]/20 dark:border-[#383530] p-8 text-center flex flex-col items-center justify-center space-y-3 rounded-xs">
            <BookOpen size={36} className="text-[#8B5A2B] dark:text-[#D4AF37] opacity-60" />
            <h3 className="font-serif text-2xl font-bold text-[#121212] dark:text-[#FAF8F5]">
              No Articles Found
            </h3>
            <p className="font-sans text-[13.5px] text-[#6B655D] dark:text-[#9A9188] max-w-md">
              No published engineering writeups matched your filter criteria for &ldquo;{searchQuery || selectedCategory}&rdquo;.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-wider uppercase cursor-pointer rounded-xs"
            >
              RESET FILTERS &amp; VIEW ALL
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
