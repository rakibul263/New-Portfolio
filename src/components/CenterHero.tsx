"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { useTheme } from "@/context/ThemeContext";

export const CenterHero: React.FC = () => {
  const { data } = usePortfolioData();
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const heroImageSrc = isDark
    ? data.profile.profileImage || "/Hero_Photo.png"
    : data.profile.heroImage || "/Hero_Section_Photo.png";

  return (
    <motion.div
      layoutId="hero-portrait-shared"
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 26,
        mass: 0.8,
      }}
      className={`relative select-none hover:scale-[1.015] transition-all duration-500 flex items-end justify-center w-full ${
        isDark
          ? "max-w-[270px] xs:max-w-[310px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[460px] xl:max-w-[500px] aspect-[4/5] max-h-[380px] sm:max-h-[500px] -my-1 lg:-my-4"
          : "max-w-[250px] xs:max-w-[290px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] aspect-[4/5] max-h-[360px] sm:max-h-[460px]"
      }`}
      style={{
        maskImage: isDark
          ? "linear-gradient(to bottom, black 78%, transparent 100%)"
          : "linear-gradient(to bottom, black 75%, transparent 100%)",
        WebkitMaskImage: isDark
          ? "linear-gradient(to bottom, black 78%, transparent 100%)"
          : "linear-gradient(to bottom, black 75%, transparent 100%)",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={heroImageSrc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative w-full h-full"
        >
          <Image
            src={heroImageSrc}
            alt={`${data.profile.name || "Rakibul Shuvo"} - ${data.profile.professionalTitle || "Full Stack Developer"}`}
            fill
            priority
            sizes="(max-width: 640px) 310px, (max-width: 1024px) 420px, 500px"
            className={`object-contain object-bottom drop-shadow-md transition-transform duration-500 ${
              isDark ? "scale-105 sm:scale-110 origin-bottom" : ""
            }`}
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
