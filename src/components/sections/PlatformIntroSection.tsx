"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import ImageTrail from "@/components/motion/ImageTrail";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

const trailToneClasses: Record<string, string> = {
  apricot:
    "bg-[#f4c38f] text-[#492d1d] dark:bg-[#3a2614] dark:text-[#ffd5a6] dark:border-[#df8122]/35",
  lavender:
    "bg-[#d7cdf2] text-[#33294f] dark:bg-[#27223a] dark:text-[#dfd7f7] dark:border-[#9d8ad6]/35",
  mint:
    "bg-[#c9e2d3] text-[#233d31] dark:bg-[#1a2e25] dark:text-[#c7ebd9] dark:border-[#718a42]/40",
  blue:
    "bg-[#c8dfea] text-[#243b49] dark:bg-[#182934] dark:text-[#c7e3f2] dark:border-[#5b9ec4]/35",
  yellow:
    "bg-[#f0e2a9] text-[#4a4020] dark:bg-[#332c14] dark:text-[#f5e59d] dark:border-[#d4b24c]/35",
  rose:
    "bg-[#e9c6c0] text-[#492f2d] dark:bg-[#341f1d] dark:text-[#f3cbc4] dark:border-[#cf7d72]/35",
  lilac:
    "bg-[#ddd4eb] text-[#342d43] dark:bg-[#282236] dark:text-[#e3daf2] dark:border-[#9e8cc7]/35",
};

export default function PlatformIntroSection({ copy }: { copy: PortfolioCopy }) {
  const platforms = copy.intro.platforms;
  const [selectedPlatformIndex, setSelectedPlatformIndex] = useState<number>(0);
  const activePlatform = platforms[selectedPlatformIndex] ?? platforms[0];
  const prefersReduced = useReducedMotion();

  const isRtl = copy.locale === "fa";
  const numberLocale = isRtl ? "fa-IR" : "en-US";
  const arrow = isRtl ? "↙" : "↗";

  const totalBuilds = platforms.reduce(
    (sum, item) => sum + (Number.parseInt(item.count, 10) || 0),
    0,
  );

  const trailItems = platforms.map((platform) => (
    <div
      className={`flex h-full w-full flex-col justify-between rounded-lg border border-black/10 p-[15px] shadow-lg animate-[portfolio-trail-art-zoom_900ms_cubic-bezier(.2,.75,.25,1)_both] ${
        trailToneClasses[platform.tone] ??
        "bg-[#f4c38f] text-[#492d1d] dark:bg-[#3a2614] dark:text-[#ffd5a6]"
      }`}
      key={platform.name}
    >
      <span className="text-[8px] font-semibold uppercase tracking-[0.14em] opacity-75">
        BEHZAD DEV · {isRtl ? "وب" : "WEB"}
      </span>
      <strong className="text-[clamp(20px,3vw,32px)] font-semibold tracking-[-0.06em]">
        {platform.name}
      </strong>
      <span className="text-[8px] tracking-[0.12em] opacity-80">
        {Number(platform.count).toLocaleString(numberLocale)}{" "}
        {isRtl ? "سایت فعال" : "live builds"}
      </span>
    </div>
  ));

  return (
    <section
      className="relative isolate my-3 overflow-hidden rounded-2xl border border-[#e6e4dc] bg-[#f0efe9] px-[clamp(18px,2.4vw,34px)] py-[88px] text-[#20231f] dark:border-white/10 dark:bg-[#121110] dark:text-[#f5f2ec] max-[760px]:py-[58px]"
      id="intro-statement"
      aria-labelledby="intro-title"
    >
      {/* Subtle ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-10 -z-10 h-72 w-72 rounded-full bg-[#df8122]/15 blur-3xl dark:bg-[#df8122]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 start-12 -z-10 h-72 w-72 rounded-full bg-[#718a42]/15 blur-3xl dark:bg-[#718a42]/10"
      />

      <ImageTrail
        items={trailItems}
        className="!relative !inset-auto !z-auto !overflow-visible my-[-88px] py-[88px] max-[760px]:my-[-58px] max-[760px]:py-[58px]"
      >
        <div className="mx-auto grid w-full max-w-[1440px] gap-[52px] max-[760px]:gap-[36px]">
          {/* Header + Stat Pill */}
          <Reveal className="grid grid-cols-[0.72fr_1.28fr] items-start gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-3">
            <div className="space-y-3">
              <p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.12em] text-[#777a72] dark:text-neutral-400">
                {copy.intro.eyebrow}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur-xs dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300">
                <span className="size-2 rounded-full bg-[#df8122]" />
                <span>
                  {totalBuilds.toLocaleString(numberLocale)}{" "}
                  {isRtl ? "پروژه در پلتفرم‌های مختلف" : "builds across stacks"}
                </span>
              </div>
            </div>

            <h2
              id="intro-title"
              className="m-0 max-w-[820px] text-[clamp(36px,5vw,66px)] font-[520] leading-[1.03] tracking-[-0.065em] max-[760px]:text-[clamp(32px,8.5vw,50px)]"
            >
              {copy.intro.heading}
            </h2>
          </Reveal>

          {/* Interactive Stack Selector + Preview Strip */}
          <Reveal className="portfolio-platforms" delay={0.08}>
            <div className="mb-3.5 flex items-center justify-between gap-5 max-[760px]:items-start">
              <p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.12em] text-[#777a72] dark:text-neutral-400">
                {copy.intro.toolsEyebrow}
              </p>
              <span className="text-[10px] text-[#777a72] dark:text-neutral-400 [@media(hover:none)]:hidden">
                {copy.intro.hoverHint}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.intro.toolsEyebrow}>
              {platforms.map((platform, index) => {
                const isSelected = index === selectedPlatformIndex;
                return (
                  <button
                    key={platform.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPlatformIndex(index)}
                    onMouseEnter={() => setSelectedPlatformIndex(index)}
                    onFocus={() => setSelectedPlatformIndex(index)}
                    className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? "border-[#20231f] bg-[#20231f] text-white shadow-sm dark:border-[#df8122] dark:bg-[#df8122] dark:text-[#140c06]"
                        : "border-[#d6d4cc] bg-white/60 text-[#20231f] hover:border-[#20231f]/40 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-neutral-200 dark:hover:border-white/25 dark:hover:bg-white/[0.07]"
                    }`}
                  >
                    <span className="font-semibold tracking-[-0.02em]">
                      {platform.name}
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        isSelected
                          ? "bg-white/20 text-white dark:bg-black/20 dark:text-[#140c06]"
                          : "bg-black/5 text-[#666962] dark:bg-white/10 dark:text-neutral-400"
                      }`}
                    >
                      {Number(platform.count).toLocaleString(numberLocale)}
                    </span>
                  </button>
                );
              })}
            </div>

            {activePlatform && (
              <motion.div
                key={activePlatform.name}
                aria-live="polite"
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className={`mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-3.5 text-xs ${
                  trailToneClasses[activePlatform.tone] ??
                  "border-[#d6d4cc] bg-[#f4c38f] text-[#492d1d]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-75">
                    {isRtl ? "پلتفرم انتخاب‌شده" : "Selected stack"}
                  </span>
                  <span className="text-sm font-bold">{activePlatform.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium">
                    {Number(activePlatform.count).toLocaleString(numberLocale)}{" "}
                    {isRtl ? "سایت فعال" : "live builds"}
                  </span>
                  <Link
                    href="#work"
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
                  >
                    <span>{copy.navigation.work}</span>
                    <span aria-hidden="true">{arrow}</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </Reveal>

          {/* 3 Editorial Pillars */}
          <div className="grid grid-cols-3 gap-6 max-[1000px]:gap-4 max-[760px]:grid-cols-1">
            <Reveal className="rounded-xl border border-[#d6d4cc]/80 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="mb-3 mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.12em] text-[#777a72] dark:text-neutral-400">
                {copy.intro.startingPoint}
              </p>
              <p className="m-0 text-[13px] leading-[1.75] text-[#4f524b] dark:text-neutral-300">
                {copy.intro.startingCopy}
              </p>
            </Reveal>

            <Reveal
              className="rounded-xl border border-[#d6d4cc]/80 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.03]"
              delay={0.06}
            >
              <p className="mb-3 mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.12em] text-[#777a72] dark:text-neutral-400">
                {copy.intro.audience}
              </p>
              <p className="m-0 text-[13px] leading-[1.75] text-[#4f524b] dark:text-neutral-300">
                {copy.intro.audienceCopy}
              </p>
            </Reveal>

            <Reveal
              className="flex flex-col justify-between rounded-xl border border-[#d6d4cc]/80 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.03]"
              delay={0.12}
            >
              <div>
                <p className="mb-3 mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.12em] text-[#777a72] dark:text-neutral-400">
                  {copy.intro.handoff}
                </p>
                <p className="m-0 text-[13px] leading-[1.75] text-[#4f524b] dark:text-neutral-300">
                  {copy.intro.handoffCopy}
                </p>
              </div>
              <Link
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#20231f] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#df8122] hover:text-[#140c06] dark:bg-white dark:text-[#121110] dark:hover:bg-[#df8122]"
                href="#about"
              >
                <span>{copy.intro.aboutLink}</span>
                <span aria-hidden="true">{arrow}</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </ImageTrail>
    </section>
  );
}