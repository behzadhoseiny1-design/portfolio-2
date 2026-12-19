
"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/context/LocaleContext";
import type { Locale } from "@/data/i18n";

export default function AppProviders({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="portfolio-theme"
    >
      <LocaleProvider initialLocale={initialLocale}>
        {children}
      </LocaleProvider>
    </ThemeProvider>
  );
}
