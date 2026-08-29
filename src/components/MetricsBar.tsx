"use client";

import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface MetricItemProps {
  targetNum: number;
  suffix: string;
  label: string;
  isLast?: boolean;
}

const MetricItem: React.FC<MetricItemProps> = ({
  targetNum,
  suffix,
  label,
  isLast = false,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = targetNum / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNum) {
        setCount(targetNum);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetNum]);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center justify-center text-center px-1.5 py-1 ${
        !isLast ? "border-b sm:border-b-0 sm:border-r border-dotted border-[#121212] dark:border-[#383530]" : ""
      }`}
    >
      <div className="font-serif text-xl sm:text-2xl font-normal text-[#121212] dark:text-[#FAF8F5] leading-none mb-0.5 select-none transition-colors duration-300">
        {count}
        {suffix}
      </div>
      <div className="text-[9px] sm:text-[9.5px] font-mono font-bold tracking-[0.12em] text-[#121212] dark:text-[#D4AF37] uppercase leading-tight text-center max-w-[140px] transition-colors duration-300">
        {label}
      </div>
    </div>
  );
};

export const MetricsBar: React.FC = () => {
  const metrics = [
    { targetNum: 5, suffix: "+", label: "YEARS OF EXPERIENCE" },
    { targetNum: 50, suffix: "+", label: "PROJECTS COMPLETED" },
    { targetNum: 30, suffix: "+", label: "HAPPY CLIENTS" },
    { targetNum: 100, suffix: "%", label: "COMMITMENT TO QUALITY" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-full my-1 sm:my-2 py-1.5"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-0">
        {metrics.map((m, idx) => (
          <MetricItem
            key={idx}
            targetNum={m.targetNum}
            suffix={m.suffix}
            label={m.label}
            isLast={idx === metrics.length - 1}
          />
        ))}
      </div>
    </motion.div>
  );
};
