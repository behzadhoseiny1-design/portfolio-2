// Staggered reveal wrapper; use className for layout and delayStep to tune child pacing.

"use client";

import { Children, type ReactNode } from "react";
import { motion } from "framer-motion";
import { motionConfig } from "./motionConfig";

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  delayStep?: number;
};

export default function StaggerGroup({
  children,
  className,
  delayStep = 0.08,
}: StaggerGroupProps) {
  // --- MOTION: each direct child receives a short transform/opacity entrance ---
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: delayStep },
        },
      }}
    >
      {Children.map(children, (child, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: motionConfig.distance.reveal },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: motionConfig.duration.standard,
                ease: motionConfig.ease,
              },
            },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
