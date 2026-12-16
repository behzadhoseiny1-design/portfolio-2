// Client-side entrance primitive; customize delay and className while the viewport policy stays consistent.

"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { motionConfig } from "./motionConfig";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnLoad?: boolean;
  initialScale?: number;
  initialRotate?: number;
  style?: CSSProperties;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  animateOnLoad = false,
  initialScale = 1,
  initialRotate = 0,
  style,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{
        opacity: 0,
        y: motionConfig.distance.reveal,
        scale: initialScale,
        rotate: initialRotate,
      }}
      animate={animateOnLoad ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
      whileInView={!animateOnLoad ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: animateOnLoad
          ? motionConfig.duration.slow
          : motionConfig.duration.standard,
        delay,
        ease: animateOnLoad ? motionConfig.entranceEase : motionConfig.ease,
      }}
    >
      {children}
    </motion.div>
  );
}
