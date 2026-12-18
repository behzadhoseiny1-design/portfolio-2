"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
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
  const isRtl = locale === "fa";
  const arrow = isRtl ? "←" : "→";

  const navLinks = [
    { key: "work", label: copy.navigation.work, href: "#work" },
    { key: "about", label: copy.navigation.about, href: "#about" },
    { key: "services", label: copy.navigation.services, href: "#services" },
    { key: "contact", label: copy.navigation.contact, href: "#contact" },
  ];

  const prefersReduced = useReducedMotion();
  const [animKey, setAnimKey] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("work");
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeDialogOpen, setResumeDialogOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(copy.profile.email);
      setCopyFailed(false);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopyFailed(true);
    }
  }

  const letters = WORDMARK.split("");

  return (
    <>
      <section
        id="top"
        ref={heroSectionRef}
        className="flex min-h-screen w-full items-center justify-center bg-[#f4f1ea] p-2.5 dark:bg-[#0b0a09] sm:p-4 max-[500px]:relative max-[500px]:-mx-[18px] max-[500px]:w-[calc(100%+36px)] max-[500px]:px-0 max-[500px]:pt-2"
      >
        <div
          key={animKey}
          className="relative mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-[1440px] grid-cols-1 gap-3 overflow-hidden rounded-[28px] bg-[#df8122] p-3 shadow-xl lg:grid-cols-[1fr_430px] xl:grid-cols-[1fr_460px] max-[760px]:bg-gradient-to-b max-[760px]:from-[#ef8c2c] max-[760px]:via-[#e78224] max-[760px]:to-[#9f4819] max-[500px]:px-0 max-[500px]:py-0"
        >
          {/* Left Orange Stage */}
          <div
            ref={heroStageRef}
            className="relative flex flex-col justify-between overflow-hidden rounded-[22px] p-6 sm:min-h-[620px] sm:p-8 lg:p-10 max-[500px]:min-h-[460px]"
          >
            {/* Top Bar: Brand + Compact Replay + Mobile Menu Trigger */}
            <motion.div
 
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative z-30 flex items-center justify-between gap-3 max-[500px]:-top-1.5"



  





              
            >
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-2.5">
                  <div
                    dir="ltr"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#2b180e] text-xs font-extrabold text-white"
                  >
                    B
                  </div>
                  <span
                    dir="ltr"
                    className="whitespace-nowrap text-sm font-semibold tracking-tight text-white"
                  >
                    {copy.profile.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setAnimKey((prev) => prev + 1)}
                  title={copy.hero.replayAnimation}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-black/20 px-2.5 text-[11px] font-medium text-white/90 transition hover:bg-black/35"
                >
                  <span aria-hidden="true">↻</span>
                  <span className="hidden sm:inline">
                    {isRtl ? "دوباره" : "Replay"}
                  </span>
                </button>
              </div>

              <button
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen
                    ? copy.accessibility.closeMenu
                    : copy.accessibility.openMenu
                }
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-neutral-900 shadow-sm min-[761px]:hidden"
                onClick={() => setMobileMenuOpen(true)}
                type="button"
              >
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 7h14M5 12h14M5 17h14"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </motion.div>

            {/* Step 1: Staggered Wordmark with Editorial <h1> Tags */}
            <div className="relative z-10 my-auto w-full select-none py-2">
              <span
                aria-hidden="true"
                className="mb-1 block font-mono text-[10px] tracking-[0.08em] text-white/65"
              >
                &lt;h1&gt;
              </span>
              <h1
                aria-label={WORDMARK}
                dir="ltr"
                className="flex w-full items-center justify-between text-[clamp(5.2rem,14.8vw,14.5rem)] font-black uppercase leading-[0.84] tracking-[-0.045em] text-white max-[500px]:-translate-y-[83px]"
              >
                {letters.map((char, index) => (
                  <span key={`${char}-${index}`} className="inline-block overflow-hidden py-1">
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
              <span
                aria-hidden="true"
                className="mt-1 block text-end font-mono text-[10px] tracking-[0.08em] text-white/65 max-[500px]:-translate-y-[83px]"
              >
                &lt;/h1&gt;
              </span>
            </div>

            {/* Step 2: Developer Illustration with Cursor-Tracking Eyes */}
            <motion.div
              ref={portraitRef}
              initial={prefersReduced ? false : { opacity: 0, y: 75, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.78,
                delay: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center overflow-hidden"
            >
              <div className="flex h-full w-full items-end justify-center max-[500px]:translate-y-[42px] max-[500px]:scale-[1.1]">
                <motion.svg
                  style={prefersReduced ? undefined : { x: headX, y: headY }}
                  viewBox="0 0 500 540"
                  className="h-[94%] max-h-[740px] w-auto overflow-visible drop-shadow-[0_24px_38px_rgba(24,14,5,0.32)]"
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

                  <path d="M148 332 C126 365 132 418 166 436" stroke="#27272a" strokeWidth="12" strokeLinecap="round" fill="none" />
                  <rect x="134" y="362" width="26" height="44" rx="12" fill="#18181b" />
                  <rect x="139" y="368" width="8" height="32" rx="4" fill="#3f3f46" />
                  <path d="M352 332 C374 365 368 418 334 436" stroke="#27272a" strokeWidth="12" strokeLinecap="round" fill="none" />
                  <rect x="340" y="362" width="26" height="44" rx="12" fill="#18181b" />
                  <rect x="353" y="368" width="8" height="32" rx="4" fill="#3f3f46" />
                  <path d="M196 318 L206 420 L306 420 L294 318 Z" fill="#9c6144" />
                  <path d="M198 318 Q250 364 294 318 L298 352 Q248 382 197 348 Z" fill="#75432c" />
                  <path d="M62 540 L106 420 C124 380 166 364 202 358 L248 414 L296 356 C338 364 380 384 398 424 L442 540 Z" fill="#18181b" />
                  <path d="M186 358 L248 422 L222 540 L142 540 L164 384 Z" fill="#27272a" />
                  <path d="M310 356 L248 422 L274 540 L358 540 L336 382 Z" fill="#202024" />
                  <path d="M336 382 C372 396 396 424 416 475" stroke="url(#screen-rim)" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M214 405 L208 478" stroke="#e4e4e7" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="208" cy="480" r="4" fill="#e68726" />
                  <path d="M284 405 L290 478" stroke="#e4e4e7" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="290" cy="480" r="4" fill="#e68726" />
                  <ellipse cx="176" cy="236" rx="16" ry="25" fill="#b77756" />
                  <ellipse cx="177" cy="236" rx="8" ry="14" fill="#94593c" />
                  <path d="M180 165 C180 112 325 112 328 176 C331 232 324 294 282 324 C252 345 212 336 192 302 C178 278 180 218 180 165 Z" fill="#c88764" />
                  <ellipse cx="222" cy="228" rx="18" ry="10" fill="#d97b66" opacity="0.32" />
                  <ellipse cx="304" cy="220" rx="15" ry="9" fill="#d97b66" opacity="0.32" />
                  <path d="M168 214 C146 184 148 134 176 108 C166 84 188 54 218 56 C234 32 278 30 298 54 C328 52 354 78 346 108 C368 128 366 168 344 188 C340 156 322 134 292 130 C258 124 212 132 194 166 C188 182 186 202 184 222 Z" fill="#181615" />
                  <path d="M214 56 C228 40 256 38 272 52 C254 64 236 82 226 104 C216 90 212 72 214 56 Z" fill="#f7f3eb" />
                  <path d="M204 182 Q228 173 248 181" stroke="#181615" strokeWidth="8.5" strokeLinecap="round" fill="none" />
                  <path d="M278 179 Q298 171 318 179" stroke="#181615" strokeWidth="8" strokeLinecap="round" fill="none" />
                  <g>
                    <ellipse cx="228" cy="202" rx="17" ry="9.5" fill="#ffffff" />
                    <g clipPath="url(#dev-left-eye-clip)">
                      <motion.g style={prefersReduced ? undefined : { x: eyeX, y: eyeY }}>
                        <circle cx="228" cy="202" r="7.4" fill="#2a1810" />
                        <circle cx="228" cy="202" r="4" fill="#0d0806" />
                        <circle cx="225.5" cy="199.5" r="2" fill="#ffffff" />
                      </motion.g>
                    </g>
                    <path d="M210 201 Q228 190 246 201" stroke="#181615" strokeWidth="3" strokeLinecap="round" fill="none" />
                  </g>
                  <g>
                    <ellipse cx="298" cy="196" rx="16" ry="9" fill="#ffffff" />
                    <g clipPath="url(#dev-right-eye-clip)">
                      <motion.g style={prefersReduced ? undefined : { x: eyeX, y: eyeY }}>
                        <circle cx="298" cy="196" r="7" fill="#2a1810" />
                        <circle cx="298" cy="196" r="3.8" fill="#0d0806" />
                        <circle cx="295.5" cy="193.5" r="1.9" fill="#ffffff" />
                      </motion.g>
                    </g>
                    <path d="M281 195 Q298 184 315 195" stroke="#181615" strokeWidth="3" strokeLinecap="round" fill="none" />
                  </g>
                  <rect x="203" y="186" width="50" height="32" rx="10" fill="#93c5fd" fillOpacity="0.14" stroke="#18181b" strokeWidth="3.5" />
                  <rect x="274" y="181" width="48" height="31" rx="10" fill="#93c5fd" fillOpacity="0.14" stroke="#18181b" strokeWidth="3.5" />
                  <line x1="253" y1="198" x2="274" y2="195" stroke="#18181b" strokeWidth="3.5" />
                  <line x1="184" y1="196" x2="203" y2="198" stroke="#18181b" strokeWidth="3" />
                  <path d="M264 196 L274 234 Q264 242 252 236" stroke="#8c5236" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <ellipse cx="266" cy="232" rx="7" ry="4.5" fill="#e09c7b" opacity="0.55" />
                  <path d="M182 236 C182 288 214 334 262 334 C308 334 328 292 328 242 L322 242 C318 274 298 294 264 294 C228 294 198 274 192 236 Z" fill="#1b1817" />
                  <path d="M226 264 Q264 246 304 262 Q296 274 264 266 Q234 274 226 264 Z" fill="#181615" />
                  <path d="M244 276 Q266 286 286 274" stroke="#75412b" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M257 290 L271 290 L264 306 Z" fill="#181615" />
                </motion.svg>
              </div>
            </motion.div>

            {/* Bottom-left Role, CTAs & Avatar Trust Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-30 flex flex-col gap-4 pt-4 max-[500px]:top-[2px] max-[500px]:gap-[10px]"
            >
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/95">
                <span className="h-[1.5px] w-6 bg-white/80" />
                <span>{copy.hero.role}</span>
              </div>

              <div className="flex flex-wrap items-center gap-6 max-[760px]:flex-nowrap max-[760px]:gap-4">
                <Link
                  href="#work"
                  className="group inline-flex items-center gap-3.5 rounded-full bg-white py-2 ps-6 pe-2 text-sm font-semibold text-neutral-900 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 max-[760px]:flex-1 max-[760px]:justify-between max-[760px]:ps-5"
                >
                  <span>{copy.hero.workCta}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e68726] text-white transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <span aria-hidden="true">{arrow}</span>
                  </span>
                </Link>

                <Link
                  href="#contact"
                  className="text-sm font-medium text-white underline decoration-white/70 underline-offset-4 transition-colors hover:decoration-white max-[760px]:min-w-[74px] max-[760px]:text-center"
                >
                  {copy.hero.contactCta}
                </Link>
              </div>

              <div className="flex items-center gap-3 pt-1 max-[500px]:hidden">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  <span className="grid size-7 place-items-center rounded-full border-2 border-[#df8122] bg-[#28150b] text-[10px] font-bold text-white">
                    A
                  </span>
                  <span className="grid size-7 place-items-center rounded-full border-2 border-[#df8122] bg-[#3f443b] text-[10px] font-bold text-white">
                    M
                  </span>
                  <span className="grid size-7 place-items-center rounded-full border-2 border-[#df8122] bg-[#1e293b] text-[10px] font-bold text-white">
                    S
                  </span>
                  <span className="grid size-7 place-items-center rounded-full border-2 border-[#df8122] bg-[#141413] text-[10px] font-bold text-white">
                    +12
                  </span>
                </div>
                <p className="text-[11px] leading-tight text-white/90">
                  {isRtl
                    ? "مورد اعتماد تیم‌ها و استارتاپ‌ها · وردپرس، ری‌اکت و نکست"
                    : "Trusted by founders and teams · WordPress, React & Next.js"}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right CV Sidebar with Clean Editorial Nav */}
          <motion.aside
            initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -36 : 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-[24px] bg-[#fdfaf5] p-6 text-neutral-900 shadow-sm dark:bg-[#121110] dark:text-[#f5f2ec] sm:p-8"
          >
            <header className="flex items-center justify-between gap-3 max-[760px]:hidden">
              <nav aria-label={copy.navigation.mainLabel} className="flex items-center gap-5">
                {navLinks.map((item) => {
                  const isActive = activeSection === item.key;
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={() => setActiveSection(item.key)}
                      className={`whitespace-nowrap text-[13px] font-medium transition-colors ${
                        isActive
                          ? "text-[#d97719] dark:text-[#f59e0b]"
                          : "text-neutral-700 hover:text-[#d97719] dark:text-neutral-300 dark:hover:text-[#f59e0b]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="flex shrink-0 items-center gap-1.5">
                <ThemeToggle copy={copy} />
                <LanguageToggle copy={copy} />
              </div>
            </header>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              className="my-10 lg:my-0"
            >
              <h2 className="text-[1.65rem] font-semibold leading-[1.24] tracking-[-0.02em] text-neutral-900 dark:text-[#f5f2ec] sm:text-[1.85rem]">
                {copy.hero.sidebarIntroduction}{" "}
                <span className="text-[#d97719]">{copy.hero.sidebarHighlight}</span>
                {isRtl
                  ? " تبدیل می‌کنم؛ از وردپرس تا فرانت‌اند مدرن."
                  : ", from WordPress to modern front-end builds."}
              </h2>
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
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                {copy.hero.resumeLabel}
              </p>

              <div className="rounded-2xl border border-[#ece3d5] bg-[#f6efe4] p-5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-4">
                  <h3 dir="ltr" className="text-base font-bold text-neutral-900 dark:text-white">
                    {copy.profile.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                    {copy.hero.experience}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCopiedEmail(false);
                    setCopyFailed(false);
                    setResumeDialogOpen(true);
                  }}
                  className="portfolio-cv-request group flex w-full items-center justify-between rounded-full bg-[#28150b] py-2 ps-5 pe-2 text-sm font-medium text-[#fffaf4] transition-transform duration-200 hover:scale-[1.01] dark:bg-[#2a180e]"
                >
                  <span>{copy.hero.requestResume}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e68726] text-white transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <span aria-hidden="true">{arrow}</span>
                  </span>
                </button>
              </div>

              <div className="space-y-1 pt-1 text-[11px]">
                <p
                  dir="ltr"
                  className="font-semibold uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400"
                >
                  WORDPRESS · REACT · NEXT.JS
                </p>
                <p className="font-bold uppercase tracking-[0.1em] text-[#c96f16]">
                  {copy.profile.availability}
                </p>
                <p className="text-neutral-500 dark:text-neutral-400">
                  {copy.hero.resumeSentByRequest}
                </p>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      {/* Base UI Dialog: Request Resume */}
      <Dialog.Root open={resumeDialogOpen} onOpenChange={setResumeDialogOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[90] bg-neutral-950/60 backdrop-blur-xs" />
          <Dialog.Popup
            dir={copy.direction}
            className="fixed start-1/2 top-1/2 z-[95] w-[min(calc(100%-32px),460px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#e6e3dc] bg-[#fdfaf5] p-6 text-neutral-900 shadow-2xl rtl:translate-x-1/2"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c96f16]">
                  {copy.hero.resumeLabel}
                </p>
                <Dialog.Title className="mt-1 text-xl font-bold text-neutral-900">
                  {copy.hero.requestResume}
                </Dialog.Title>
              </div>
              <Dialog.Close className="inline-flex h-9 items-center rounded-full border border-[#e6e3dc] px-3 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100">
                {copy.accessibility.closeMenuButton}
              </Dialog.Close>
            </div>

            <Dialog.Description className="mt-3 text-sm leading-6 text-neutral-600">
              {copy.hero.resumeSentByRequest} · {copy.hero.experience}
            </Dialog.Description>

            <div className="mt-5 rounded-xl border border-[#ece3d5] bg-[#f6efe4] p-4">
              <p className="text-[11px] font-medium text-neutral-500">
                {copy.hero.emailLabel}
              </p>
              <p
                dir="ltr"
                className="mt-1 select-all font-mono text-sm font-semibold text-neutral-900"
              >
                {copy.profile.email}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#28150b] px-4 text-xs font-semibold text-[#fffaf4] transition hover:bg-[#432514]"
              >
                <span>{copiedEmail ? copy.contact.copiedEmail : copy.contact.copyEmail}</span>
                <span aria-hidden="true">{copiedEmail ? "✓" : "⧉"}</span>
              </button>

              <a
                href={`mailto:${copy.profile.email}?subject=CV%20request`}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#e68726] px-4 text-xs font-semibold text-white transition hover:bg-[#d97719]"
              >
                <span>{copy.footer.email}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p aria-live="polite" className="mt-3 text-xs text-neutral-600">
              {copyFailed ? copy.contact.copyFailed : copy.contact.responseTime}
            </p>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Base UI Dialog: Mobile Navigation */}
      <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-xs min-[761px]:hidden" />
          <Dialog.Popup
            dir={copy.direction}
            className="fixed inset-0 z-[90] flex min-h-[100dvh] flex-col overflow-y-auto bg-[#111111] px-6 pb-8 pt-6 text-white min-[761px]:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                aria-label={copy.accessibility.homeLink}
                dir="ltr"
                className="text-xl font-semibold tracking-[-0.06em]"
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
              >
                {copy.profile.name.split(" ")[0]}
              </Link>
              <Dialog.Close className="inline-flex h-10 items-center gap-3 rounded-full bg-[#f7f6f2] px-4 text-sm font-medium text-neutral-950">
                {copy.accessibility.closeMenuButton} <span aria-hidden="true">—</span>
              </Dialog.Close>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <ThemeToggle copy={copy} />
              <LanguageToggle copy={copy} />
            </div>

            <nav aria-label={copy.navigation.mobileLabel} className="mt-8 flex flex-col">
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
                        <span className="ms-1 mt-1 text-[11px] font-normal tracking-normal text-white/45">
                          {Number(count).toLocaleString(locale === "fa" ? "fa-IR" : "en-US", {
                            minimumIntegerDigits: 2,
                          })}
                        </span>
                      )}
                    </span>
                    {item.href === "#services" && (
                      <span aria-hidden="true" className="text-[30px] font-light tracking-normal">
                        +
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-4 rounded-full bg-[#ff4d2e] py-1 ps-5 pe-1 text-sm font-semibold text-white transition-colors hover:bg-[#e94326]"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              {copy.hero.mobileMenuCta}
              <span className="grid size-10 place-items-center rounded-full bg-white text-lg text-[#ff4d2e] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                <span aria-hidden="true">{arrow}</span>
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
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Sticky Header after Hero */}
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
              dir="ltr"
              className="shrink-0 rounded-full border border-neutral-200/80 bg-white/95 px-3.5 py-1.5 text-lg font-bold tracking-[-0.06em] text-neutral-950 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/95 dark:text-white sm:text-xl"
              href="#top"
            >
              {copy.profile.name.split(" ")[0]}
            </Link>
            <div className="flex items-center gap-2 sm:gap-2.5">
              <nav
                aria-label={copy.navigation.mainLabel}
                className="flex items-center gap-0.5 rounded-full border border-neutral-200/80 bg-white/95 p-1 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/95 sm:gap-1 sm:px-2 max-[760px]:hidden"
              >
                {navLinks.map((item) => (
                  <Link
                    className="whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-white/10 sm:px-3 sm:text-xs"
                    href={item.href}
                    key={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff4d2e] py-1 ps-3 pe-1 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-[#e94326] sm:gap-3 sm:py-1.5 sm:ps-4 sm:pe-1.5 sm:text-xs max-[760px]:hidden"
                href="#contact"
              >
                <span className="sm:hidden">{copy.hero.stickyContact}</span>
                <span className="hidden sm:inline">{copy.hero.mobileMenuCta}</span>
                <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4d2e] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 sm:size-8">
                  <span aria-hidden="true">{arrow}</span>
                </span>
              </Link>
              <ThemeToggle copy={copy} />
              <LanguageToggle copy={copy} />
              <button
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen
                    ? copy.accessibility.closeMenu
                    : copy.accessibility.openMenu
                }
                className="grid size-10 place-items-center rounded-full border border-neutral-200 bg-white/95 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/95 dark:text-white min-[761px]:hidden"
                onClick={() => setMobileMenuOpen(true)}
                type="button"
              >
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 7h14M5 12h14M5 17h14"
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