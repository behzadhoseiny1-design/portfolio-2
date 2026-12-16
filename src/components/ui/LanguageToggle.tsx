"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import type { PortfolioCopy } from "@/data/i18n";

export default function LanguageToggle({ copy }: { copy: PortfolioCopy }) {
  const { locale, setLocale } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      aria-label={copy.accessibility.changeLanguage}
      className="language-toggle"
      onClick={() => setLocale(locale === "fa" ? "en" : "fa")}
      type="button"
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
    >
      <span aria-hidden="true">{copy.language.toggle}</span>
    </motion.button>
  );
}
