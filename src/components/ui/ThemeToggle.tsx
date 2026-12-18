
"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { PortfolioCopy } from "@/data/i18n";

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export default function ThemeToggle({ copy }: { copy: PortfolioCopy }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const mounted = useIsMounted();

  const currentTheme = mounted ? (theme ?? "system") : "system";
  const effectiveTheme = mounted ? (resolvedTheme ?? "light") : "light";

  function cycleTheme() {
    const nextTheme =
      currentTheme === "light"
        ? "dark"
        : currentTheme === "dark"
          ? "system"
          : "light";

    if (
      reduceMotion ||
      !document.startViewTransition
    ) {
      setTheme(nextTheme);
      return;
    }

    const transition = document.startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      const x = window.innerWidth;
      const y = window.innerHeight;

      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }

  const stateLabel =
    currentTheme === "dark"
      ? copy.theme.dark
      : currentTheme === "system"
        ? copy.theme.system
        : copy.theme.light;

  return (
    <motion.button
      aria-label={`${copy.accessibility.changeTheme} (${stateLabel})`}
      aria-pressed={mounted ? effectiveTheme === "dark" : false}
      className="theme-toggle relative inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-neutral-200/80 bg-white/95 px-3 text-neutral-900 shadow-sm transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-neutral-800"
      data-theme={currentTheme}
      onClick={cycleTheme}
      title={`${copy.theme.toggle}: ${copy.theme.light} / ${copy.theme.dark} / ${copy.theme.system}`}
      type="button"
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
    >
      <span className="relative flex size-[18px] items-center justify-center">
        {!mounted || currentTheme === "system" ? (
          <Laptop
            aria-hidden="true"
            className="size-[17px]"
            strokeWidth={1.8}
          />
        ) : (
          <>
            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : {
                      rotate: effectiveTheme === "dark" ? 35 : 0,
                      scale: effectiveTheme === "dark" ? 0 : 1,
                      opacity: effectiveTheme === "dark" ? 0 : 1,
                    }
              }
              className="theme-toggle-icon theme-toggle-sun absolute inset-0 flex items-center justify-center"
              initial={false}
              transition={{ duration: 0.25 }}
            >
              <Sun aria-hidden="true" size={18} strokeWidth={1.8} />
            </motion.span>

            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : {
                      rotate: effectiveTheme === "dark" ? 0 : -35,
                      scale: effectiveTheme === "dark" ? 1 : 0,
                      opacity: effectiveTheme === "dark" ? 1 : 0,
                    }
              }
              className="theme-toggle-icon theme-toggle-moon absolute inset-0 flex items-center justify-center"
              initial={false}
              transition={{ duration: 0.25 }}
            >
              <Moon aria-hidden="true" size={18} strokeWidth={1.8} />
            </motion.span>
          </>
        )}
      </span>
    </motion.button>
  );
}
