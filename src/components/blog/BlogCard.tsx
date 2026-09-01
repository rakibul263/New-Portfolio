"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowUpRight, Sparkles, Tag, User } from "lucide-react";
import { BlogPostItem } from "@/types/cms";

interface BlogCardProps {
  blog: BlogPostItem;
  priority?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog, priority = false }) => {
  // Estimate reading time (average 200 words per minute)
  const wordCount = blog.content ? blog.content.split(/\s+/).filter(Boolean).length : 0;
  const readTimeMin = Math.max(1, Math.ceil(wordCount / 200));

  // Format date
  const formattedDate = (() => {
    try {
      return new Date(blog.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "RECENT";
    }
  })();

  const articleHref = `/blogs/${blog.slug || blog.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col justify-between border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:border-[#8B5A2B] dark:hover:border-[#D4AF37]/60 hover:shadow-xl dark:hover:shadow-[0_10px_35px_rgba(212,175,55,0.08)] transition-all duration-300 rounded-xs overflow-hidden"
    >
      {/* Corner Architectural Flourish */}
      <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[#121212] dark:border-[#D4AF37] z-10" />

      <div>
        {/* Cover Image */}
        {blog.coverImage && (
          <Link href={articleHref} className="relative w-full aspect-[16/9] block overflow-hidden bg-black/5 dark:bg-black/30 border-b border-[#121212]/15 dark:border-[#383530]">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {blog.featured && (
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#121212]/90 dark:bg-[#FAF8F5]/90 text-[#FAF8F5] dark:text-[#121212] font-mono text-[9px] font-bold tracking-widest uppercase backdrop-blur-xs flex items-center gap-1 border border-white/20">
                <Sparkles size={10} className="text-[#D4AF37] dark:text-[#B8860B]" />
                <span>FEATURED</span>
              </div>
            )}
          </Link>
        )}

        {/* Content Container */}
        <div className="p-5 sm:p-6 space-y-3.5">
          {/* Metadata Row */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-[10px] font-mono">
            {blog.category && (
              <span className="px-2 py-0.5 bg-[#EBE4DE] dark:bg-[#252528] text-[#121212] dark:text-[#FAF8F5] font-bold uppercase tracking-wider border border-[#121212]/10 dark:border-[#383530] rounded-xs">
                {blog.category}
              </span>
            )}

            <div className="flex items-center gap-3 text-[#6B655D] dark:text-[#9A9188]">
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                <span>{formattedDate}</span>
              </span>
              <span className="flex items-center gap-1">
                <Clock size={11} />
                <span>{readTimeMin} MIN READ</span>
              </span>
            </div>
          </div>

          {/* Article Title */}
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#121212] dark:text-[#FAF8F5] leading-snug group-hover:text-[#8B5A2B] dark:group-hover:text-[#D4AF37] transition-colors line-clamp-2">
            <Link href={articleHref}>{blog.title}</Link>
          </h3>

          {/* Excerpt */}
          <p className="font-sans text-[13px] sm:text-[13.5px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed line-clamp-3">
            {blog.excerpt || blog.content.slice(0, 140)}
          </p>

          {/* Tags Pills */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {blog.tags.slice(0, 3).map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 text-[9.5px] font-mono text-[#6B655D] dark:text-[#9A9188] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/10 dark:border-[#383530]"
                >
                  #{tag}
                </span>
              ))}
              {blog.tags.length > 3 && (
                <span className="text-[9.5px] font-mono text-[#8B5A2B] dark:text-[#D4AF37]">
                  +{blog.tags.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 sm:px-6 py-3 border-t border-[#121212]/10 dark:border-[#383530] bg-[#F5F0EE]/60 dark:bg-[#141416]/50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6B655D] dark:text-[#9A9188]">
          <User size={12} className="text-[#B8860B] dark:text-[#D4AF37]" />
          <span className="truncate max-w-[140px]">{blog.author || "Rakibul Hasan"}</span>
        </div>

        <Link
          href={articleHref}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] group-hover:text-[#8B5A2B] dark:group-hover:text-[#D4AF37] tracking-wider uppercase transition-colors"
        >
          <span>READ ARTICLE</span>
          <ArrowUpRight
            size={13}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>
    </motion.article>
  );
};
