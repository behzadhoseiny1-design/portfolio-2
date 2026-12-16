"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { PortfolioCopy } from "@/data/i18n";

export default function ThemeToggle({ copy }: { copy: PortfolioCopy }) {
  const { theme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  function cycleTheme() {
    setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light");
  }

  return (
    <motion.button
      aria-label={copy.accessibility.changeTheme}
      className="theme-toggle"
      onClick={cycleTheme}
      title={`${copy.theme.toggle}: ${copy.theme.light} / ${copy.theme.dark} / ${copy.theme.system}`}
      type="button"
      whileTap={reduceMotion ? undefined : { scale: 0.9 }}
    >
      <motion.span
        animate={reduceMotion ? undefined : { rotate: 0 }}
        className="theme-toggle-icon theme-toggle-sun"
        initial={reduceMotion ? false : { rotate: -35 }}
        transition={{ duration: 0.3 }}
      >
        <Sun aria-hidden="true" size={18} strokeWidth={1.8} />
      </motion.span>
      <motion.span
        animate={reduceMotion ? undefined : { rotate: 0 }}
        className="theme-toggle-icon theme-toggle-moon"
        initial={reduceMotion ? false : { rotate: 35 }}
        transition={{ duration: 0.3 }}
      >
        <Moon aria-hidden="true" size={18} strokeWidth={1.8} />
      </motion.span>
    </motion.button>
  );
}
