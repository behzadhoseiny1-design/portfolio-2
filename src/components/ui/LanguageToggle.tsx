"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import type { PortfolioCopy } from "@/data/i18n";

export default function LanguageToggle({ copy }: { copy: PortfolioCopy }) {
  const { locale, setLocale } = useLocale();
  const reduceMotion = useReducedMotion();

  const nextLocale = locale === "fa" ? "en" : "fa";
  const targetDir = nextLocale === "fa" ? "rtl" : "ltr";

  return (
    <motion.button
      aria-label={copy.accessibility.changeLanguage}
      aria-pressed={locale === "en"}
      className="language-toggle inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-neutral-200/80 bg-white/95 px-3.5 text-xs font-semibold tracking-wide text-neutral-900 shadow-sm transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-neutral-800"
      data-locale={locale}
      onClick={() => setLocale(nextLocale)}
      title={nextLocale === "fa" ? copy.language.persian : copy.language.english}
      type="button"
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
    >
      <motion.span
        key={locale}
        aria-hidden="true"
        dir={targetDir}
        initial={reduceMotion ? false : { opacity: 0, y: 5, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.25 }}
      >
        {copy.language.toggle}
      </motion.span>
    </motion.button>
  );
}