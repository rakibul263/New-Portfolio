"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Preloader } from "@/components/Preloader";
import { BackgroundMatrix } from "@/components/BackgroundMatrix";
import { VintageFrame } from "@/components/VintageFrame";
import { Navbar } from "@/components/Navbar";
import { HeroHeader } from "@/components/HeroHeader";
import { LeftColumn } from "@/components/LeftColumn";
import { CenterHero } from "@/components/CenterHero";
import { RightColumn } from "@/components/RightColumn";
import { PillarsSection } from "@/components/PillarsSection";
import { TechSkillsMarquee } from "@/components/sections/TechSkillsMarquee";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { BlogArticlesSection } from "@/components/sections/BlogArticlesSection";
import { GitHubActivitySection } from "@/components/sections/GitHubActivitySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterCTA } from "@/components/FooterCTA";
import { ContactModal } from "@/components/modals/ContactModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import { usePortfolioData } from "@/context/PortfolioDataContext";

export default function HomePage() {
  const router = useRouter();
  const { data } = usePortfolioData();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "home") {
      const scrollEl = document.getElementById("vintage-scroll-container");
      if (scrollEl) {
        scrollEl.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (sectionId === "about") {
      router.push("/about");
    } else if (sectionId === "projects") {
      router.push("/projects");
    } else if (sectionId === "blogs" || sectionId === "blog" || sectionId === "articles") {
      router.push("/blogs");
    } else if (sectionId === "contact") {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      } else {
        setContactModalOpen(true);
      }
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* Dynamic Animated Preloader */}
      <Preloader minDuration={600} />

      <main className="relative h-[100dvh] max-h-[100dvh] w-full max-w-full overflow-hidden flex items-center justify-center bg-[#EBE4DE] dark:bg-[#0B0B0C] transition-colors duration-300">
        {/* Background Animated Matrix */}
        <BackgroundMatrix />

        {/* Stationary Architectural Frame with Pinned Navbar */}
        <VintageFrame
          header={
            <Navbar activeSection="home" onNavigate={handleNavigate} />
          }
        >
          {/* ── 1. Hero Section ─────────────────────────────── */}
          <section id="home" className="w-full flex flex-col items-center">
            {/* Top Eyebrow & Massive Headline */}
            <HeroHeader />

            {/* 3-Column Hero Grid: Terminal, Portrait, Tech Stack */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-4 my-1 sm:my-2">
              {/* Left Column: Code Terminal & Architecture Flow */}
              <div className="lg:col-span-4 w-full flex justify-center lg:justify-start order-2 lg:order-1">
                <LeftColumn />
              </div>

              {/* Center Column: Portrait Hero Artwork */}
              <div className="lg:col-span-4 w-full flex justify-center order-1 lg:order-2">
                <CenterHero />
              </div>

              {/* Right Column: Tech Stack Matrix, Quick Actions & Status */}
              <div className="lg:col-span-4 w-full flex justify-center lg:justify-end order-3 lg:order-3">
                <RightColumn />
              </div>
            </div>

            {/* Core Pillars / Sticky Notes Architecture */}
            <ScrollReveal delay={0.1} distance={25}>
              <PillarsSection />
            </ScrollReveal>
          </section>

          {/* ── 2. Interactive Tech Skills Marquee ─────────── */}
          <ScrollReveal delay={0.05} distance={30}>
            <TechSkillsMarquee />
          </ScrollReveal>

          {/* ── 3. Featured Portfolio Projects Preview ─────── */}
          <ScrollReveal delay={0.05} distance={35}>
            <ProjectsSection onViewMore={() => router.push("/projects")} />
          </ScrollReveal>

          {/* ── 4. Technical Blog Articles Preview ─────────── */}
          <ScrollReveal delay={0.05} distance={35}>
            <BlogArticlesSection />
          </ScrollReveal>

          {/* ── 5. Live GitHub Activity & Heatmap ─────────── */}
          <ScrollReveal delay={0.05} distance={35}>
            <GitHubActivitySection username="rakibul263" />
          </ScrollReveal>

          {/* ── 6. Direct Transmission Contact Section ─────── */}
          <ScrollReveal delay={0.05} distance={35}>
            <ContactSection />
          </ScrollReveal>

          {/* ── 7. Architectural Footer CTA ─────────────────── */}
          <ScrollReveal delay={0.05} distance={25}>
            <FooterCTA
              onOpenContact={() => setContactModalOpen(true)}
              onNavigateSection={handleNavigate}
            />
          </ScrollReveal>
        </VintageFrame>

        {/* Quick Contact Modal */}
        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
      </main>
    </>
  );
}
