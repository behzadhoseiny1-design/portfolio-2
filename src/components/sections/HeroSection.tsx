"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import type { PortfolioCopy } from "@/data/i18n";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageToggle from "@/components/ui/LanguageToggle";

const WORDMARK = "BEHZAD";

export default function HeroSection({ copy }: { copy: PortfolioCopy }) {
  const locale = copy.locale;
  const navLinks = [
    { key: "work", label: copy.navigation.work, href: "#work" },
    { key: "about", label: copy.navigation.about, href: "#about" },
    { key: "services", label: copy.navigation.services, href: "#services" },
    { key: "contact", label: copy.navigation.contact, href: "#contact" },
  ];
  const prefersReduced = useReducedMotion();
  const [animKey, setAnimKey] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const menuCloseButtonRef = useRef<HTMLButtonElement>(null);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);

  const eyeX = useSpring(rawEyeX, { stiffness: 260, damping: 24, mass: 0.4 });
  const eyeY = useSpring(rawEyeY, { stiffness: 260, damping: 24, mass: 0.4 });
  const headX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const headY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!portraitRef.current) return;
      const rect = portraitRef.current.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width * 0.505;
      const eyeCenterY = rect.top + rect.height * 0.365;

      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(Math.hypot(dx, dy) / 260, 1);

      rawEyeX.set(Math.cos(angle) * distance * 5.2);
      rawEyeY.set(Math.sin(angle) * distance * 3.0);
      headX.set(Math.cos(angle) * distance * 3.5);
      headY.set(Math.sin(angle) * distance * 2.2);
    };

    const handleMouseLeave = () => {
      rawEyeX.set(0);
      rawEyeY.set(0);
      headX.set(0);
      headY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReduced, rawEyeX, rawEyeY, headX, headY]);

  useEffect(() => {
    const updateStickyNav = () => {
      const isPhoneLayout = window.matchMedia("(max-width: 760px)").matches;
      const boundary = isPhoneLayout ? heroStageRef : heroSectionRef;
      setShowStickyNav(
        (boundary.current?.getBoundingClientRect().bottom ?? 1) <= 0,
      );
    };

    updateStickyNav();
    window.addEventListener("scroll", updateStickyNav, { passive: true });
    window.addEventListener("resize", updateStickyNav);

    return () => {
      window.removeEventListener("scroll", updateStickyNav);
      window.removeEventListener("resize", updateStickyNav);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previouslyFocused = document.activeElement;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuCloseButtonRef.current?.focus();

    const handleMenuKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusableElements = document.querySelectorAll<HTMLElement>(
        "#mobile-site-navigation a[href], #mobile-site-navigation button:not(:disabled)",
      );
      const firstElement = focusableElements.item(0);
      const lastElement = focusableElements.item(focusableElements.length - 1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleMenuKeyDown);
    return () => {
      window.removeEventListener("keydown", handleMenuKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [mobileMenuOpen]);

  const letters = WORDMARK.split("");

  return (
    <>
      <section
        ref={heroSectionRef}
        className="min-h-screen w-full bg-[#f4f1ea] p-2.5 sm:p-4 flex items-center justify-center max-[500px]:relative max-[500px]:-mx-[18px] max-[500px]:w-[calc(100%+36px)] max-[500px]:px-0 max-[500px]:pt-2"
      >
        <div
          key={animKey}
          className="relative mx-auto grid w-full max-w-[1440px] min-h-[calc(100vh-2rem)] grid-cols-1 lg:grid-cols-[1fr_390px] xl:grid-cols-[1fr_420px] gap-3 rounded-[28px] bg-[#df8122] p-3 shadow-xl overflow-hidden max-[760px]:bg-gradient-to-b max-[760px]:from-[#ef8c2c] max-[760px]:via-[#e78224] max-[760px]:to-[#9f4819] max-[500px]:px-0 max-[500px]:py-0"
        >
        {/* Left Orange Stage */}
        <div ref={heroStageRef} className="relative flex flex-col justify-between rounded-[22px] p-6 sm:min-h-[620px] sm:p-8 lg:p-10 overflow-hidden max-[500px]:min-h-[460px]">
          {/* Top-left Avatar + Name */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-30 flex items-center justify-between gap-3 max-[500px]:-top-1.5"
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-white/80 bg-[#1e120a] flex items-center justify-center text-xs font-bold text-white">
                B
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                {copy.profile.name}
              </span>
            </div>
            <button
              aria-controls="mobile-site-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? copy.accessibility.closeMenu : copy.accessibility.openMenu}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-neutral-900 shadow-sm min-[761px]:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              type="button"
            >
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
                <path
                  d={mobileMenuOpen ? "M6 6l12 12M18 6L6 18" : "M5 7h14M5 12h14M5 17h14"}
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </motion.div>

          {/* Step 1 (0.08s): Staggered Wordmark */}
          <div className="relative z-10 w-full select-none my-auto py-4">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="portfolio-hero-code-label block font-mono text-xs tracking-wider mb-1 pl-1"
              style={{ color: "#4d2c17", fontWeight: 600 }}
            >
              
            </motion.span>

            <h1
              aria-label={WORDMARK}
              dir="ltr"
              className="flex justify-between items-center w-full font-black uppercase text-white leading-[0.84] tracking-[-0.04em] text-[clamp(5.2rem,14.8vw,14.5rem)] max-[500px]:-translate-y-[83px]"
            >
              {letters.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="inline-block overflow-hidden py-1"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={prefersReduced ? false : { y: "108%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + index * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08 + letters.length * 0.075,
              }}
              className="portfolio-hero-code-label block text-right font-mono text-xs tracking-wider mt-2 pr-1"
              style={{ color: "#4d2c17", fontWeight: 600 }}
            >
             
            </motion.span>
          </div>

          {/* Step 2 (0.85s): Web Developer Illustration with Cursor-Tracking Eyes */}
          <motion.div
            ref={portraitRef}
            initial={prefersReduced ? false : { opacity: 0, y: 75, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.78,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute inset-0 z-20 flex justify-center items-end overflow-hidden"
          >
            <div className="flex h-full w-full items-end justify-center max-[500px]:translate-y-[42px] max-[500px]:scale-[1.1]">
            <motion.svg
              style={prefersReduced ? undefined : { x: headX, y: headY }}
              viewBox="0 0 500 540"
              className="h-[88%] max-h-[680px] w-auto overflow-visible drop-shadow-[0_24px_38px_rgba(24,14,5,0.32)]"
              aria-label={copy.accessibility.heroIllustration}
            >
              <defs>
                <clipPath id="dev-left-eye-clip">
                  <ellipse cx="228" cy="202" rx="17" ry="9.5" />
                </clipPath>
                <clipPath id="dev-right-eye-clip">
                  <ellipse cx="298" cy="196" rx="16" ry="9" />
                </clipPath>
                <linearGradient id="screen-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <path
                d="M148 332 C126 365 132 418 166 436"
                stroke="#27272a"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="134" y="362" width="26" height="44" rx="12" fill="#18181b" />
              <rect x="139" y="368" width="8" height="32" rx="4" fill="#3f3f46" />
              <path
                d="M352 332 C374 365 368 418 334 436"
                stroke="#27272a"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="340" y="362" width="26" height="44" rx="12" fill="#18181b" />
              <rect x="353" y="368" width="8" height="32" rx="4" fill="#3f3f46" />

              <path d="M196 318 L206 420 L306 420 L294 318 Z" fill="#9c6144" />
              <path
                d="M198 318 Q250 364 294 318 L298 352 Q248 382 197 348 Z"
                fill="#75432c"
              />

              <path
                d="M62 540 L106 420 C124 380 166 364 202 358 L248 414 L296 356 C338 364 380 384 398 424 L442 540 Z"
                fill="#18181b"
              />
              <path
                d="M186 358 L248 422 L222 540 L142 540 L164 384 Z"
                fill="#27272a"
              />
              <path
                d="M310 356 L248 422 L274 540 L358 540 L336 382 Z"
                fill="#202024"
              />
              <path
                d="M336 382 C372 396 396 424 416 475"
                stroke="url(#screen-rim)"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d="M214 405 L208 478"
                stroke="#e4e4e7"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="208" cy="480" r="4" fill="#e68726" />
              <path
                d="M284 405 L290 478"
                stroke="#e4e4e7"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="290" cy="480" r="4" fill="#e68726" />

              <text
                x="306"
                y="456"
                fill="#71717a"
                fontFamily="monospace"
                fontSize="16"
                fontWeight="bold"
              >
               
              </text>

              <ellipse cx="176" cy="236" rx="16" ry="25" fill="#b77756" />
              <ellipse cx="177" cy="236" rx="8" ry="14" fill="#94593c" />

              <path
                d="M180 165 C180 112 325 112 328 176 C331 232 324 294 282 324 C252 345 212 336 192 302 C178 278 180 218 180 165 Z"
                fill="#c88764"
              />
              <ellipse
                cx="222"
                cy="228"
                rx="18"
                ry="10"
                fill="#d97b66"
                opacity="0.32"
              />
              <ellipse
                cx="304"
                cy="220"
                rx="15"
                ry="9"
                fill="#d97b66"
                opacity="0.32"
              />

              <path
                d="M168 214 C146 184 148 134 176 108 C166 84 188 54 218 56 C234 32 278 30 298 54 C328 52 354 78 346 108 C368 128 366 168 344 188 C340 156 322 134 292 130 C258 124 212 132 194 166 C188 182 186 202 184 222 Z"
                fill="#181615"
              />
              <path
                d="M214 56 C228 40 256 38 272 52 C254 64 236 82 226 104 C216 90 212 72 214 56 Z"
                fill="#f7f3eb"
              />

              <path
                d="M204 182 Q228 173 248 181"
                stroke="#181615"
                strokeWidth="8.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M278 179 Q298 171 318 179"
                stroke="#181615"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />

              <g>
                <ellipse cx="228" cy="202" rx="17" ry="9.5" fill="#ffffff" />
                <g clipPath="url(#dev-left-eye-clip)">
                  <motion.g
                    style={prefersReduced ? undefined : { x: eyeX, y: eyeY }}
                  >
                    <circle cx="228" cy="202" r="7.4" fill="#2a1810" />
                    <circle cx="228" cy="202" r="4" fill="#0d0806" />
                    <circle cx="225.5" cy="199.5" r="2" fill="#ffffff" />
                  </motion.g>
                </g>
                <path
                  d="M210 201 Q228 190 246 201"
                  stroke="#181615"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              <g>
                <ellipse cx="298" cy="196" rx="16" ry="9" fill="#ffffff" />
                <g clipPath="url(#dev-right-eye-clip)">
                  <motion.g
                    style={prefersReduced ? undefined : { x: eyeX, y: eyeY }}
                  >
                    <circle cx="298" cy="196" r="7" fill="#2a1810" />
                    <circle cx="298" cy="196" r="3.8" fill="#0d0806" />
                    <circle cx="295.5" cy="193.5" r="1.9" fill="#ffffff" />
                  </motion.g>
                </g>
                <path
                  d="M281 195 Q298 184 315 195"
                  stroke="#181615"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              <rect
                x="203"
                y="186"
                width="50"
                height="32"
                rx="10"
                fill="#93c5fd"
                fillOpacity="0.14"
                stroke="#18181b"
                strokeWidth="3.5"
              />
              <rect
                x="274"
                y="181"
                width="48"
                height="31"
                rx="10"
                fill="#93c5fd"
                fillOpacity="0.14"
                stroke="#18181b"
                strokeWidth="3.5"
              />
              <line
                x1="253"
                y1="198"
                x2="274"
                y2="195"
                stroke="#18181b"
                strokeWidth="3.5"
              />
              <line
                x1="184"
                y1="196"
                x2="203"
                y2="198"
                stroke="#18181b"
                strokeWidth="3"
              />

              <path
                d="M264 196 L274 234 Q264 242 252 236"
                stroke="#8c5236"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <ellipse
                cx="266"
                cy="232"
                rx="7"
                ry="4.5"
                fill="#e09c7b"
                opacity="0.55"
              />
              <path
                d="M182 236 C182 288 214 334 262 334 C308 334 328 292 328 242 L322 242 C318 274 298 294 264 294 C228 294 198 274 192 236 Z"
                fill="#1b1817"
              />
              <path
                d="M226 264 Q264 246 304 262 Q296 274 264 266 Q234 274 226 264 Z"
                fill="#181615"
              />
              <path
                d="M244 276 Q266 286 286 274"
                stroke="#75412b"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M257 290 L271 290 L264 306 Z" fill="#181615" />
            </motion.svg>
            </div>
          </motion.div>

          {/* Bottom-left Role, CTAs & Social Proof */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-30 flex flex-col gap-5 pt-4 max-[500px]:top-[2px] max-[500px]:gap-[10px]"
          >
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-white/95 uppercase">
              <span className="h-[1.5px] w-6 bg-white/80" />
              <span>{copy.hero.role}</span>
            </div>

            <div className="flex flex-wrap items-center gap-6 max-[760px]:flex-nowrap max-[760px]:gap-4">
              <Link
                href="#work"
                className="group inline-flex items-center gap-3.5 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-semibold text-neutral-900 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 max-[760px]:flex-1 max-[760px]:justify-between max-[760px]:pl-5"
              >
                <span>{copy.hero.workCta}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e68726] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <span aria-hidden="true">→</span>
                </span>
              </Link>

              <Link
                href="#contact"
                className="text-sm font-medium text-white underline underline-offset-4 decoration-white/70 hover:decoration-white transition-colors max-[760px]:min-w-[74px] max-[760px]:text-center"
              >
                {copy.hero.contactCta}
              </Link>
            </div>

            <p className="text-xs leading-snug text-white/90 max-[500px]:hidden">
            {copy.hero.technologyLine}
            </p>
          </motion.div>
        </div>

        {/* Step 3 (1.45s): Right CV Sidebar */}
        <motion.aside
          initial={prefersReduced ? false : { opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-[24px] bg-[#fdfaf5] p-7 sm:p-9 text-neutral-900 shadow-sm"
        >
          <nav
            aria-label={copy.navigation.mainLabel}
            className="flex items-center justify-end gap-6 text-sm font-medium text-neutral-700 max-[760px]:hidden"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-[#d97719]"
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle copy={copy} />
            <LanguageToggle copy={copy} />
          </nav>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="my-10 lg:my-0"
          >
            <h2 className="text-[1.65rem] sm:text-[1.85rem] font-semibold leading-[1.24] tracking-[-0.02em] text-neutral-900">
            {copy.hero.sidebarIntroduction}{" "}
            <span className="text-[#d97719]">{copy.hero.sidebarHighlight}</span>
            {locale === "fa"
              ? " تبدیل می‌کنم؛ از وردپرس تا فرانت‌اند مدرن."
              : ", from WordPress to modern front-end builds."}
            </h2>
            {/* <p className="mt-4 text-sm leading-7 text-neutral-500">
            {copy.profile.introduction}
            </p> */}
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 1.73,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-3"
          >
            <p className="text-[11px] font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              {copy.hero.resumeLabel}
            </p>

            <div className="rounded-2xl border border-[#ece3d5] bg-[#f6efe4] p-5">
              <div className="mb-4">
                <h3 className="text-base font-bold text-neutral-900">
                  {copy.profile.name}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {copy.hero.experience}
                </p>
              </div>

              <a
                href={`mailto:${copy.profile.email}?subject=CV%20request`}
                className="portfolio-cv-request group flex w-full items-center justify-between rounded-full bg-[#1e120a] pl-5 pr-2 py-2 text-sm font-medium transition-transform duration-200 hover:scale-[1.01]"
                style={{ backgroundColor: "#28150b", color: "#fffaf4" }}
              >
                <span>{copy.hero.requestResume}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e68726] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            </div>

            <div className="pt-1 space-y-1 text-[11px]">
              <p className="font-semibold tracking-[0.12em] text-neutral-400 uppercase">
                WORDPRESS · REACT · NEXT.JS
              </p>
              <p className="font-bold tracking-[0.1em] text-[#c96f16] uppercase">
                {copy.profile.availability}
              </p>
              <p className="text-neutral-400">{copy.hero.resumeSentByRequest}</p>
            </div>
          </motion.div>
        </motion.aside>

        <button
          type="button"
          onClick={() => setAnimKey((prev) => prev + 1)}
          title={copy.hero.replayAnimation}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-1.5 rounded-full bg-neutral-900/85 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-neutral-900"
        >
          <span aria-hidden="true">↻</span>
          {locale === "fa" ? "دوباره" : "Replay"}
        </button>
        </div>
      </section>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            aria-label={copy.navigation.mobileLabel}
            aria-modal="true"
            className="fixed inset-0 z-[80] hidden min-h-[100dvh] flex-col overflow-y-auto bg-[#111111] px-6 pb-8 pt-6 text-white max-[760px]:flex min-[761px]:hidden"
            id="mobile-site-navigation"
            role="dialog"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
          >
            <div className="flex items-center justify-between">
              <Link
                aria-label={copy.accessibility.homeLink}
                className="text-xl font-semibold tracking-[-0.06em]"
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
              >
                {copy.profile.name.split(" ")[0]}
              </Link>
              <button
                aria-label={copy.accessibility.closeMenuButton}
                className="inline-flex h-10 items-center gap-3 rounded-full bg-[#f7f6f2] px-4 text-sm font-medium text-neutral-950"
                onClick={() => setMobileMenuOpen(false)}
                ref={menuCloseButtonRef}
                type="button"
              >
                {copy.accessibility.closeMenuButton} <span aria-hidden="true">—</span>
              </button>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <ThemeToggle copy={copy} />
              <LanguageToggle copy={copy} />
            </div>

            <nav aria-label={copy.navigation.mainLabel} className="mt-8 flex flex-col">
              {navLinks.map((item) => {
                const count =
                  item.href === "#work"
                    ? copy.work.projects.length
                    : item.href === "#services"
                      ? copy.services.items.length
                      : null;

                return (
                  <Link
                    className="flex min-h-[61px] items-center justify-between border-b border-white/15 py-3 text-[clamp(2.5rem,12vw,3.8rem)] font-medium leading-none tracking-[-0.075em] transition-colors hover:text-white/70"
                    href={item.href}
                    key={item.label}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-start">
                      {item.label}
                      {count !== null && (
                        <span className="ml-1 mt-1 text-[11px] font-normal tracking-normal text-white/45">
                          {Number(count).toLocaleString(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 })}
                        </span>
                      )}
                    </span>
                    {item.href === "#services" && (
                      <span aria-hidden="true" className="text-[30px] font-light tracking-normal">+</span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-4 rounded-full bg-[#ff4d2e] py-1 pl-5 pr-1 text-sm font-semibold text-white transition-colors hover:bg-[#e94326]"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              {copy.hero.mobileMenuCta}
              <span className="grid size-10 place-items-center rounded-full bg-white text-lg text-[#ff4d2e] transition-transform group-hover:translate-x-0.5">
                <span aria-hidden="true">→</span>
              </span>
            </Link>

            <div className="mt-auto grid grid-cols-2 gap-4 border-t border-white/15 pt-5 text-xs">
              <div>
                <p className="mb-2 text-white/45">{copy.hero.collaborationArea}</p>
                <p className="m-0">{copy.profile.location}</p>
              </div>
              <div>
                <p className="mb-2 text-white/45">{copy.hero.emailLabel}</p>
                <a className="break-all" dir="ltr" href={`mailto:${copy.profile.email}`}>
                  {copy.profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showStickyNav && (
          <motion.header
            animate={{ opacity: 1, y: 0 }}
            className="fixed inset-x-0 top-3 z-[60] mx-auto flex w-[calc(100%-24px)] max-w-[1440px] items-center justify-between gap-2 px-1 sm:top-4 sm:w-[calc(100%-48px)] sm:px-3"
            exit={{ opacity: 0, y: -16 }}
            initial={{ opacity: 0, y: -16 }}
            transition={{ duration: prefersReduced ? 0 : 0.3 }}
          >
            <Link
              aria-label={copy.accessibility.homeLink}
              className="shrink-0 rounded-full bg-white/95 px-3 py-1.5 text-lg font-bold tracking-[-0.06em] text-neutral-950 shadow-sm backdrop-blur-md sm:text-xl"
              href="#top"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
            >
              {copy.profile.name.split(" ")[0]}
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <nav
                aria-label={copy.navigation.mainLabel}
                className="flex items-center gap-0.5 rounded-full border border-neutral-200/80 bg-white/95 p-1 shadow-sm backdrop-blur-md sm:gap-1 sm:px-2 max-[760px]:hidden"
              >
                {navLinks.map((item) => (
                  <Link
                    className="rounded-full px-1.5 py-2 text-[10px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100 sm:px-3 sm:text-xs"
                    href={item.href}
                    key={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                className="group inline-flex items-center gap-2 rounded-full bg-[#ff4d2e] py-1 pl-3 pr-1 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-[#e94326] sm:gap-3 sm:py-1.5 sm:pl-4 sm:pr-1.5 sm:text-xs max-[760px]:hidden"
                href="#contact"
              >
                <span className="sm:hidden">{copy.hero.stickyContact}</span>
                <span className="hidden sm:inline">{copy.hero.mobileMenuCta}</span>
                <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4d2e] transition-transform group-hover:translate-x-0.5 sm:size-8">
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
              <ThemeToggle copy={copy} />
              <LanguageToggle copy={copy} />
              <button
                aria-controls="mobile-site-navigation"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? copy.accessibility.closeMenu : copy.accessibility.openMenu}
                className="grid size-11 place-items-center rounded-full border border-neutral-200 bg-white/95 text-neutral-900 shadow-sm backdrop-blur-md min-[761px]:hidden"
                onClick={() => setMobileMenuOpen((open) => !open)}
                type="button"
              >
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d={mobileMenuOpen ? "M6 6l12 12M18 6L6 18" : "M5 7h14M5 12h14M5 17h14"}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
