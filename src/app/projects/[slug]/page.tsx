"use client";

import React, { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { VintageFrame } from "@/components/VintageFrame";
import { Navbar } from "@/components/Navbar";
import { ProjectDetailPageView } from "@/components/pages/ProjectDetailPageView";
import { ProjectLoadingSkeleton } from "@/components/project/ProjectLoadingSkeleton";
import { ContactModal } from "@/components/modals/ContactModal";
import { BackgroundMatrix } from "@/components/BackgroundMatrix";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProjectItem } from "@/types/cms";
import { ArrowLeft, AlertCircle } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleProjectPage({ params }: ProjectPageProps) {
  const router = useRouter();
  const { slug } = use(params);
  const cleanSlug = decodeURIComponent(slug || "").trim().toLowerCase();

  const { data, loading, isInitialized, injectProject } = usePortfolioData();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Local state for fast direct lookup
  const [directProject, setDirectProject] = useState<ProjectItem | null>(null);
  const [isFetchingDirect, setIsFetchingDirect] = useState(true);
  const [fetchFailed, setFetchFailed] = useState(false);

  // Find project in global context
  const contextProject = (data.projects || []).find(
    (p) =>
      p.published !== false &&
      (p.slug?.toLowerCase() === cleanSlug ||
        p.id === cleanSlug ||
        p.id.toLowerCase() === cleanSlug)
  );

  const activeProject = contextProject || directProject;

  // Direct fast fetch if not already in context
  useEffect(() => {
    if (contextProject) {
      setIsFetchingDirect(false);
      return;
    }

    let isMounted = true;
    setIsFetchingDirect(true);
    setFetchFailed(false);

    fetch(`/api/projects/${encodeURIComponent(cleanSlug)}`)
      .then(async (res) => {
        if (!isMounted) return;
        if (res.ok) {
          const json = await res.json();
          if (json.project) {
            setDirectProject(json.project);
            injectProject(json.project);
          }
        } else if (res.status === 404) {
          setFetchFailed(true);
        }
      })
      .catch((err) => {
        console.warn("Direct fast project fetch error:", err);
      })
      .finally(() => {
        if (isMounted) {
          setIsFetchingDirect(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [cleanSlug, contextProject, injectProject]);

  const isChecking =
    !activeProject &&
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
        header={<Navbar activeSection="projects" onNavigate={handleNavigate} />}
      >
        <AnimatePresence mode="wait">
          {activeProject ? (
            <motion.div
              key="project-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full"
            >
              <ProjectDetailPageView
                project={activeProject}
                onOpenContact={() => setContactModalOpen(true)}
              />
            </motion.div>
          ) : isChecking ? (
            <motion.div
              key="project-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <ProjectLoadingSkeleton slug={slug} />
            </motion.div>
          ) : (
            <motion.div
              key="project-not-found"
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
                    SYSTEM INDEX 404
                  </span>
                </div>
                <h1 className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
                  PROJECT NOT FOUND
                </h1>
                <p className="font-sans text-[13.5px] text-[#6B655D] dark:text-[#C5BEB4] max-w-md mx-auto leading-relaxed">
                  The requested schematic identifier{" "}
                  <span className="font-mono font-bold text-[#121212] dark:text-[#FAF8F5]">
                    [#{slug}]
                  </span>{" "}
                  could not be found or may have been archived.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:opacity-90 transition-opacity"
                >
                  <ArrowLeft size={13} />
                  <span>RETURN TO PROJECTS ARCHIVE</span>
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
