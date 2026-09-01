"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { VintageFrame } from "@/components/VintageFrame";
import { Navbar } from "@/components/Navbar";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { ContactModal } from "@/components/modals/ContactModal";
import { BackgroundMatrix } from "@/components/BackgroundMatrix";

export default function AboutPage() {
  const router = useRouter();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "about") {
      const scrollEl = document.getElementById("vintage-scroll-container");
      if (scrollEl) {
        scrollEl.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    if (sectionId === "home") {
      router.push("/");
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
          <Navbar activeSection="about" onNavigate={handleNavigate} />
        }
      >
        <AboutPageView
          onNavigateHome={() => router.push("/")}
          onNavigateSection={(sec) => router.push(`/#${sec}`)}
          onOpenContact={() => setContactModalOpen(true)}
        />
      </VintageFrame>

      {/* Quick Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </main>
  );
}
