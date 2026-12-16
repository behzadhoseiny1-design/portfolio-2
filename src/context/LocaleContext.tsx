"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { portfolioContent, isLocale, type Locale } from "@/data/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setCurrentLocale] = useState<Locale>(() => {
    if (typeof document !== "undefined" && isLocale(document.documentElement.lang)) {
      return document.documentElement.lang;
    }
    return initialLocale;
  });
  const router = useRouter();

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;

      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `portfolio-locale=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
      document.documentElement.lang = nextLocale;
      document.documentElement.dir =
        portfolioContent[nextLocale].direction;
      setCurrentLocale(nextLocale);
      router.refresh();
    },
    [locale, router],
  );

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }

  return {
    ...context,
    direction: portfolioContent[context.locale].direction,
    copy: portfolioContent[context.locale],
  };
}
