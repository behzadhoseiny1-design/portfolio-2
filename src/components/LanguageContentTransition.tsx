
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import type { ReactNode } from "react";

export default function LanguageContentTransition({
  children,
}: {
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      key={locale}
      initial={false}
      animate={{ opacity: 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              opacity: {
                duration: 0.22,
                ease: "easeInOut",
              },
            }
      }
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
