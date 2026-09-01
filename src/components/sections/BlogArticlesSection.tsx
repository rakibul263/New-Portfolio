"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { BlogCard } from "@/components/blog/BlogCard";

export const BlogArticlesSection: React.FC = () => {
  const { data } = usePortfolioData();
  const allBlogs = (data.blogs || []).filter((b) => b.published !== false);

  // If no blogs, don't display section or show placeholder
  if (allBlogs.length === 0) return null;

  // Show up to 3 featured / recent blogs on homepage
  const previewBlogs = allBlogs.slice(0, 3);

  return (
    <section id="blogs" className="w-full py-6 sm:py-8 select-none">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-3 border-b border-[#121212] dark:border-[#383530] transition-colors duration-300">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-[11.5px] sm:text-[13px] font-bold tracking-[0.25em] text-[#6B655D] dark:text-[#D4AF37] uppercase">
              04. TECHNICAL ARTICLES &amp; WRITING
            </span>
            <span className="px-2 py-0.5 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 border border-[#B8860B]/30 dark:border-[#D4AF37]/40 text-[9.5px] font-mono font-bold text-[#B8860B] dark:text-[#D4AF37]">
              FEATURED ({previewBlogs.length} OF {allBlogs.length})
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#121212] dark:text-[#FAF8F5] tracking-wide mt-1">
            ENGINEERING INSIGHTS
          </h2>
        </div>

        <Link
          href="/blogs"
          className="mt-3 sm:mt-0 flex items-center space-x-2 text-[12px] sm:text-[13px] font-mono font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] transition-colors self-start sm:self-auto cursor-pointer group"
        >
          <span>EXPLORE ARCHIVE ({allBlogs.length})</span>
          <ArrowUpRight
            size={14}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {previewBlogs.map((blog, idx) => (
          <BlogCard key={blog.id || blog.slug} blog={blog} priority={idx === 0} />
        ))}
      </div>
    </section>
  );
};
