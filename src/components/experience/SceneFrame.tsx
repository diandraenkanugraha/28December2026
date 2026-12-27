"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SceneFrameProps {
  children: ReactNode;
  className?: string;
  background: string;
  ariaLabel: string;
}

export function SceneFrame({
  children,
  className = "",
  background,
  ariaLabel,
}: SceneFrameProps) {
  return (
    <motion.section
      aria-label={ariaLabel}
      initial={{ opacity: 0, scale: 0.985, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.015, y: -10 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ background }}
      className={`safe-top safe-bottom safe-x relative flex h-full w-full flex-col items-center justify-between overflow-hidden ${className}`}
    >
      {children}
    </motion.section>
  );
}
