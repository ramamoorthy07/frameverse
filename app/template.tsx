"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { ease } from "@/lib/tokens";

// The first page load renders without a fade so the hero paints immediately (LCP).
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: ease.luxe }}
    >
      {children}
    </motion.div>
  );
}
