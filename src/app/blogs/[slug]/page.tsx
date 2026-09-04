"use client";

import React, { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { VintageFrame } from "@/components/VintageFrame";
import { Navbar } from "@/components/Navbar";
import { BlogDetailPageView } from "@/components/pages/BlogDetailPageView";
import { ArticleLoadingSkeleton } from "@/components/blog/ArticleLoadingSkeleton";
import { ContactModal } from "@/components/modals/ContactModal";
import { BackgroundMatrix } from "@/components/BackgroundMatrix";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { BlogPostItem } from "@/types/cms";
import { ArrowLeft, AlertCircle, Sparkles, BookOpen } from "lucide-react";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleBlogPage({ params }: BlogPageProps) {
  const router = useRouter();
  const { slug } = use(params);
  const cleanSlug = decodeURIComponent(slug || "").trim().toLowerCase();

  const { data, loading, isInitialized, injectBlog } = usePortfolioData();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Local state for fast direct lookup
  const [directBlog, setDirectBlog] = useState<BlogPostItem | null>(null);
  const [isFetchingDirect, setIsFetchingDirect] = useState(true);
  const [fetchFailed, setFetchFailed] = useState(false);

  // Find blog in global context
  const contextBlog = (data.blogs || []).find(
    (b) =>
      b.published !== false &&
      (b.slug?.toLowerCase() === cleanSlug ||
        b.id === cleanSlug ||
        b.id.toLowerCase() === cleanSlug)
  );

  // Active blog item (either from context or direct fast fetch)
  const activeBlog = contextBlog || directBlog;

  // Trigger high-speed direct API lookup if not already in context
  useEffect(() => {
    if (contextBlog) {
      setIsFetchingDirect(false);
      return;
    }

    let isMounted = true;
    setIsFetchingDirect(true);
    setFetchFailed(false);

    fetch(`/api/blogs/${encodeURIComponent(cleanSlug)}`)
      .then(async (res) => {
        if (!isMounted) return;
        if (res.ok) {
          const json = await res.json();
          if (json.blog) {
            setDirectBlog(json.blog);
            injectBlog(json.blog);
          }
        } else if (res.status === 404) {
          setFetchFailed(true);
        }
      })
      .catch((err) => {
        console.warn("Direct fast blog fetch error:", err);
      })
      .finally(() => {
        if (isMounted) {
          setIsFetchingDirect(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [cleanSlug, contextBlog, injectBlog]);

  // Loading state: still verifying existence
  const isChecking =
    !activeBlog &&
    (!isInitialized || isFetchingDirect || (!fetchFailed && loading));

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "home") {
      router.push("/");
    } else if (sectionId === "about") {
      router.push("/about");
    } else if (sectionId === "projects") {
      router.push("/projects");
    } else if (
      sectionId === "blogs" ||
      sectionId === "blog" ||
      sectionId === "articles"
    ) {
      router.push("/blogs");
    } else if (sectionId === "contact") {
      setContactModalOpen(true);
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <main className="relative h-[100dvh] max-h-[100dvh] w-full max-w-full overflow-hidden flex items-center justify-center bg-[#EBE4DE] dark:bg-[#0B0B0C] transition-colors duration-300">
      {/* Background Animated Matrix */}
      <BackgroundMatrix />

      <VintageFrame
        header={<Navbar activeSection="blogs" onNavigate={handleNavigate} />}
      >
        <AnimatePresence mode="wait">
          {activeBlog ? (
            <motion.div
              key="article-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full"
            >
              <BlogDetailPageView
                blog={activeBlog}
                onOpenContact={() => setContactModalOpen(true)}
              />
            </motion.div>
          ) : isChecking ? (
            <motion.div
              key="article-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <ArticleLoadingSkeleton
                slug={slug}
                onBack={() => router.push("/blogs")}
              />
            </motion.div>
          ) : (
            <motion.div
              key="article-not-found"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-16 sm:py-24 px-4 flex flex-col items-center justify-center text-center space-y-5 select-none"
            >
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-full">
                <AlertCircle
                  size={28}
                  className="text-[#B8860B] dark:text-[#D4AF37]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-center space-x-2">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-[#B8860B] dark:text-[#D4AF37] uppercase">
                    ARCHIVE ERROR 404
                  </span>
                </div>
                <h1 className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
                  ARTICLE NOT FOUND
                </h1>
                <p className="font-sans text-[13.5px] text-[#6B655D] dark:text-[#C5BEB4] max-w-md mx-auto leading-relaxed">
                  The requested archival dispatch{" "}
                  <span className="font-mono font-bold text-[#121212] dark:text-[#FAF8F5]">
                    [{slug}]
                  </span>{" "}
                  could not be located in the dynamic index or may have been unpublished.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/blogs"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:opacity-90 transition-opacity"
                >
                  <ArrowLeft size={13} />
                  <span>RETURN TO ARTICLES ARCHIVE</span>
                </Link>

                <button
                  onClick={() => setContactModalOpen(true)}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 border border-[#121212]/30 dark:border-[#383530] font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[#121212] dark:text-[#FAF8F5] hover:border-[#B8860B] dark:hover:border-[#D4AF37] transition-colors"
                >
                  <span>INQUIRE VIA DISPATCH</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </VintageFrame>

      {/* Quick Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </main>
  );
}
