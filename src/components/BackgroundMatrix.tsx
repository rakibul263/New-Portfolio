"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface MatrixStar {
  x: number;
  y: number;
  baseOpacity: number;
  currentSpread: number; // 0 (idle) to 1 (full expansion)
  targetSpread: number;
  blinkPhase: number;
  blinkSpeed: number;
  sparkleTimer: number;
  isSparkling: boolean;
}

export const BackgroundMatrix: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const { theme } = useTheme();
  const isDarkRef = useRef(theme === "dark");

  useEffect(() => {
    isDarkRef.current = theme === "dark";
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const SPACING = 52; // Crisp architectural star grid spacing
    let stars: MatrixStar[] = [];
    let mouse = { x: -1000, y: -1000 };

    // Initial entrance wave triggers immediately on mount
    let waveProgress = 0;
    let waveActive = true;
    let lastWaveTime = performance.now();
    const WAVE_INTERVAL_MS = 30000; // 30 seconds interval

    const initGrid = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars = [];

      const cols = Math.ceil(width / SPACING) + 2;
      const rows = Math.ceil(height / SPACING) + 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          stars.push({
            x: c * SPACING,
            y: r * SPACING,
            baseOpacity: 0.22 + Math.random() * 0.08,
            currentSpread: 0,
            targetSpread: 0,
            blinkPhase: Math.random() * Math.PI * 2,
            blinkSpeed: 0.02 + Math.random() * 0.03,
            sparkleTimer: Math.random() * 200,
            isSparkling: false,
          });
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", initGrid);

    initGrid();

    // Helper: Draw 4-pointed celestial sparkle star ✦
    const drawMiniStar = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      size: number
    ) => {
      context.beginPath();
      context.moveTo(cx, cy - size);
      context.quadraticCurveTo(cx, cy, cx + size, cy);
      context.quadraticCurveTo(cx, cy, cx, cy + size);
      context.quadraticCurveTo(cx, cy, cx - size, cy);
      context.quadraticCurveTo(cx, cy, cx, cy - size);
      context.closePath();
      context.fill();
    };

    // Render loop
    const animate = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDarkMode = isDarkRef.current;
      const primaryStarColor = isDarkMode ? "#D4AF37" : "#121212";
      const secondaryStarColor = isDarkMode ? "#FAF8F5" : "#121212";

      // Auto trigger gentle celestial wave every 30 seconds
      if (!waveActive && timestamp - lastWaveTime > WAVE_INTERVAL_MS) {
        waveActive = true;
        waveProgress = 0;
        lastWaveTime = timestamp;
      }

      if (waveActive) {
        waveProgress += 0.0055;
        if (waveProgress >= 1) {
          waveActive = false;
        }
      }

      const waveDiagonal = (width + height) * waveProgress;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // 1. Calculate proximity to mouse cursor
        const dx = star.x - mouse.x;
        const dy = star.y - mouse.y;
        const distToMouse = Math.hypot(dx, dy);

        let target = 0;
        if (distToMouse < 115) {
          target = Math.max(0, 1 - distToMouse / 115);
        }

        // 2. Calculate 30s automatic wave / entrance wave influence
        if (waveActive) {
          const starDiag = star.x + star.y;
          const distToWave = Math.abs(starDiag - waveDiagonal);
          if (distToWave < 95) {
            const waveInfluence = (1 - distToWave / 95) * 0.85;
            target = Math.max(target, waveInfluence);
          }
        }

        // 3. Periodic spontaneous star twinkle / blink
        star.sparkleTimer += 1;
        if (star.sparkleTimer > 350 + Math.random() * 200) {
          star.sparkleTimer = 0;
          star.isSparkling = true;
        }

        if (star.isSparkling) {
          target = Math.max(target, 0.45);
          if (Math.random() < 0.04) {
            star.isSparkling = false;
          }
        }

        star.targetSpread = target;
        star.currentSpread += (star.targetSpread - star.currentSpread) * 0.12;

        const spread = star.currentSpread;

        // 4. Rhythmic breathing blink calculation
        star.blinkPhase += star.blinkSpeed;
        const blinkGlow = (Math.sin(star.blinkPhase) + 1) * 0.08;

        const starAlpha = star.baseOpacity + blinkGlow + spread * 0.45;
        const starSize = 2.4 + blinkGlow * 2 + spread * 1.8;

        ctx.fillStyle = i % 3 === 0 && isDarkMode ? secondaryStarColor : primaryStarColor;
        ctx.globalAlpha = Math.min(0.95, starAlpha * (isDarkMode ? 1.2 : 1.0));
        drawMiniStar(ctx, star.x, star.y, starSize);

        // 5. Draw 4-Directional Rays Spreading Out
        if (spread > 0.02) {
          const rayLength = spread * (SPACING * 0.45);
          const rayAlpha = spread * (isDarkMode ? 0.65 : 0.52);

          ctx.strokeStyle = primaryStarColor;
          ctx.lineWidth = 1.0;
          ctx.globalAlpha = Math.min(0.9, rayAlpha);

          ctx.beginPath();
          ctx.moveTo(star.x, star.y - rayLength);
          ctx.lineTo(star.x, star.y + rayLength);
          ctx.moveTo(star.x - rayLength, star.y);
          ctx.lineTo(star.x + rayLength, star.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", initGrid);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-300">
      {/* Background blueprint hairline grid */}
      <div
        className="absolute inset-0 opacity-25 dark:opacity-35 transition-opacity duration-300"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${theme === "dark" ? "rgba(212,175,55,0.06)" : "rgba(18,18,18,0.025)"} 1px, transparent 1px),
            linear-gradient(to bottom, ${theme === "dark" ? "rgba(212,175,55,0.06)" : "rgba(18,18,18,0.025)"} 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }}
      />
      {/* Interactive Celestial Mini-Star Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
