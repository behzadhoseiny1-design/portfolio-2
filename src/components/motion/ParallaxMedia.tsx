// Hover-responsive media wrapper; children provide the artwork and className controls its frame.

"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { motionConfig } from "./motionConfig";

type ParallaxMediaProps = {
  children: ReactNode;
  className?: string;
};

export default function ParallaxMedia({
  children,
  className,
}: ParallaxMediaProps) {
  // --- MOTION: restrained GPU-composited lift/scale for the contained artwork ---
  return (
    <motion.div
      className={className}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{
        duration: motionConfig.duration.standard,
        ease: motionConfig.ease,
      }}
    >
      {children}
    </motion.div>
  );
}
