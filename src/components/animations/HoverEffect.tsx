"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HoverEffectProps {
  children: ReactNode;
  className?: string;
  scale?: number;
}

export function HoverEffect({ children, className, scale = 1.02 }: HoverEffectProps) {
  return (
    <motion.div
      whileHover={{ scale }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
