"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "gold" | "rose" | "ghost";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function PrimaryButton({
  children,
  onClick,
  variant = "rose",
  disabled = false,
  className = "",
  ariaLabel,
}: PrimaryButtonProps) {
  const styles =
    variant === "gold"
      ? "shimmer-gold text-[#3d1626] shadow-[0_14px_34px_rgba(232,201,143,0.32)] border border-[#fff4df]/60"
      : variant === "ghost"
        ? "bg-white/12 text-[#fff9f2] border border-[#f5c7d9]/40 backdrop-blur-md hover:bg-white/20"
        : "bg-gradient-to-r from-[#b84677] via-[#c95788] to-[#a93b6b] text-[#fff9f2] shadow-[0_12px_30px_rgba(159,57,100,0.3)] border border-[#f5c7d9]/45";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { scale: 1.025, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.965 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`inline-flex min-h-[48px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium tracking-[0.02em] transition-colors disabled:cursor-default disabled:opacity-60 ${styles} ${className}`}
    >
      {children}
    </motion.button>
  );
}
