"use client";

import React, { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { VintageFrame } from "@/components/VintageFrame";
import { Navbar } from "@/components/Navbar";
import { BlogDetailPageView } from "@/components/pages/BlogDetailPageView";
import { ContactModal } from "@/components/modals/ContactModal";
import { BackgroundMatrix } from "@/components/BackgroundMatrix";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ArrowLeft, AlertCircle } from "lucide-react";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleBlogPage({ params }: BlogPageProps) {
  const router = useRouter();
  const { slug } = use(params);
  const { data } = usePortfolioData();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Match blog by slug or ID
  const blog = (data.blogs || []).find(
    (b) => (b.slug || b.id) === slug || b.id === slug
  );

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "home") {
      router.push("/");
    } else if (sectionId === "about") {
      router.push("/about");
    } else if (sectionId === "projects") {
      router.push("/projects");
    } else if (sectionId === "blogs" || sectionId === "blog" || sectionId === "articles") {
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
        header={
          <Navbar activeSection="blogs" onNavigate={handleNavigate} />
        }
      >
        {blog ? (
          <BlogDetailPageView
            blog={blog}
            onOpenContact={() => setContactModalOpen(true)}
          />
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-full">
              <AlertCircle size={28} className="text-[#B8860B] dark:text-[#D4AF37]" />
            </div>
            <h1 className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
              ARTICLE NOT FOUND
            </h1>
            <p className="font-sans text-[13.5px] text-[#6B655D] dark:text-[#C5BEB4] max-w-md">
              The requested article [{slug}] could not be found or may have been unpublished.
            </p>
            <Link
              href="/blogs"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase"
            >
              <ArrowLeft size={13} />
              <span>RETURN TO ARTICLES ARCHIVE</span>
            </Link>
          </div>
        )}
      </VintageFrame>

      {/* Quick Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </main>
  );
}
