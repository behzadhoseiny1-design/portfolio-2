
"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useLocale } from "@/context/LocaleContext";

export default function LanguageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="sync">
      <motion.div
        key={locale}
        className="w-full"
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0.65,
                y: 5,
                filter: "blur(1px)",
              }
        }
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        exit={
          reduceMotion
            ? undefined
            : {
                opacity: 0.65,
                y: -3,
                filter: "blur(1px)",
              }
        }
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
