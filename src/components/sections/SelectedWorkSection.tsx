// Scroll-stacked project showcase with Base UI Tabs filtering and Dialog case-study modal.

"use client";

import { useMemo, useState, useEffect, useRef, type ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Tabs } from "@base-ui/react/tabs";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";
import type { Project } from "@/types/portfolio";

type FilterKey = "all" | "wordpress" | "react-nextjs";

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  const tags = project.tags.map((t) => t.toLowerCase());
  if (filter === "wordpress") {
    return cat.includes("wordpress") || tags.some((t) => t.includes("wordpress"));
  }
  return (
    cat.includes("next") ||
    cat.includes("react") ||
    cat.includes("frontend") ||
    cat.includes("front end") ||
    cat.includes("فرانت") ||
    tags.some((t) => t.includes("next") || t.includes("react"))
  );
}

export default function SelectedWorkSection({ copy }: { copy: PortfolioCopy }) {
  const projects = copy.work.projects;
  const numberLocale = copy.locale === "fa" ? "fa-IR" : "en-US";
  const isRtl = copy.locale === "fa";
  const arrow = isRtl ? "↙" : "↗";

  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [projects, filter],
  );

  const filterTabs: Array<{ value: FilterKey; label: string }> = [
    { value: "all", label: isRtl ? "همه" : "All" },
    { value: "wordpress", label: "WordPress" },
    { value: "react-nextjs", label: "React / Next.js" },
  ];

  return (
    <section
      className="my-3 rounded-xl border border-[#e6e4dc] bg-[var(--site-surface)] px-[clamp(16px,2vw,28px)] py-[112px_120px] max-[760px]:py-[78px]"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6 flex items-end justify-between gap-6 max-[760px]:items-start max-[500px]:mb-5">
          <div>
            <p className="portfolio-eyebrow">{copy.work.eyebrow}</p>
            <h2
              id="work-title"
              className="mb-0 mt-[11px] text-[clamp(35px,4vw,48px)] font-[520] tracking-[-0.07em] max-[500px]:text-[clamp(34px,9vw,43px)]"
            >
              {copy.work.heading}{" "}
              <span className="align-top text-[0.36em] tracking-[-0.02em] text-[#747872]">
                (
                {filteredProjects.length.toLocaleString(numberLocale, {
                  minimumIntegerDigits: 2,
                })}
                )
              </span>
            </h2>
          </div>
          <div className="grid justify-items-end gap-3 text-xs text-[#777a72] max-[760px]:hidden">
            <p className="m-0">{copy.work.note}</p>
            <a
              className="inline-flex items-center gap-[10px] text-xs font-[550] text-[#20231f] [&_span]:transition-transform [&:hover_span]:translate-x-[2px] rtl:[&:hover_span]:-translate-x-[2px] [&:hover_span]:-translate-y-[2px]"
              href="#contact"
            >
              {copy.work.discussLink} <span aria-hidden="true">{arrow}</span>
            </a>
          </div>
        </Reveal>

        <Tabs.Root
          value={filter}
          onValueChange={(value) => setFilter(value as FilterKey)}
          className="mb-8"
        >
          <Tabs.List
            dir={copy.direction}
            aria-label={copy.work.technologyLabel}
            className="inline-flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => (
              <Tabs.Tab
                key={tab.value}
                value={tab.value}
                className="rounded-full border border-[#e6e4dc] px-4 py-2 text-xs font-medium text-[#62655e] transition data-[active]:border-[#20231f] data-[active]:bg-[#20231f] data-[active]:text-white"
              >
                {tab.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.Root>

        <div className="flex flex-col gap-0">
          {filteredProjects.map((project, index) => (
            <Reveal
              className="sticky top-5 w-full max-[760px]:top-3"
              delay={index * 0.04}
              key={project.number}
              style={{ zIndex: index + 1 }}
            >
          <ScaleOnCover className="w-full">
  {(() => {
    const isDarkCard = index % 3 === 1;
    const cardTheme =
      index % 3 === 0
        ? {
            outer: "bg-[#edf0e7] dark:bg-[#0e1f38]",
            article: "bg-[#edf0e7] text-[#20231f] dark:bg-[#102544] dark:text-[#eef5ff]",
            meta: "text-[#777a74] dark:text-[#9cb8dc]",
            sub: "text-[#9a9d96] dark:text-[#86a6d1]",
            body: "text-[#242720] dark:text-[#dce9f9]",
            tag: "border-[#e6e4dc] text-[#676a63] dark:border-sky-300/25 dark:text-[#c7def8]",
            stat: "text-[#ff4b31] dark:text-[#38bdf8]",
          }
        : index % 3 === 1
          ? {
              outer: "bg-[#3f443b] dark:bg-[#13292f]",
              article: "bg-[#3f443b] text-[#f7f6f2] dark:bg-[#15333b] dark:text-[#ecfdf5]",
              meta: "text-[#c9cec4] dark:text-[#8fd3cf]",
              sub: "text-[#c9cec4] dark:text-[#7ec4c0]",
              body: "text-[#f7f6f2] dark:text-[#d5f3f0]",
              tag: "border-[rgb(247_246_242_/_28%)] text-[#f7f6f2] dark:border-teal-300/25 dark:text-[#bdf0ec]",
              stat: "text-[#ff927f] dark:text-[#fb923c]",
            }
          : {
              outer: "bg-[#eae8f0] dark:bg-[#1b1534]",
              article: "bg-[#eae8f0] text-[#20231f] dark:bg-[#221942] dark:text-[#f5f3ff]",
              meta: "text-[#777a74] dark:text-[#c4b5fd]",
              sub: "text-[#9a9d96] dark:text-[#a78bfa]",
              body: "text-[#242720] dark:text-[#e9e3ff]",
              tag: "border-[#e6e4dc] text-[#676a63] dark:border-violet-300/25 dark:text-[#ddd6fe]",
              stat: "text-[#ff4b31] dark:text-[#f472b6]",
            };

    const mediaBg =
      project.artwork === "northstar"
        ? "bg-[#e5e9e1] dark:bg-[#0b192e]"
        : project.artwork === "goodform"
          ? "bg-[#f0e2d4] dark:bg-[#2a1d14]"
          : "bg-[#dfded1] dark:bg-[#17122c]";

    return (
      <div
        className={`group grid min-h-[min(550px,calc(100svh-40px))] grid-cols-[42%_58%] overflow-hidden rounded-[10px] shadow-[0_1px_0_rgb(32_35_31_/_5%)] max-[760px]:min-h-[620px] max-[760px]:grid-cols-1 ${cardTheme.outer}`}
      >
        <article
          className={`relative grid min-h-[min(550px,calc(100svh-40px))] grid-rows-[42px_1fr_80px] p-[20px_26px_24px] max-[760px]:min-h-[330px] max-[760px]:grid-rows-[32px_1fr_58px] max-[760px]:p-[16px_18px_18px] ${cardTheme.article}`}
        >
          <div
            className={`flex items-start justify-between text-[9px] tracking-[0.08em] ${cardTheme.meta}`}
          >
            <span>
              {Number(project.number).toLocaleString(numberLocale, {
                minimumIntegerDigits: 2,
              })}{" "}
              /{" "}
              {projects.length.toLocaleString(numberLocale, {
                minimumIntegerDigits: 2,
              })}
            </span>
            <span>
              {project.category === "Frontend"
                ? copy.work.frontendLabel
                : copy.work.projectStoryLabel}
            </span>
          </div>

          <div className="max-w-[370px] self-center">
            <h3 className="m-0 text-[clamp(48px,5.2vw,74px)] font-[540] leading-[0.92] tracking-[-0.075em] max-[760px]:text-[clamp(42px,13vw,62px)]">
              {project.name}
            </h3>
            <p
              className={`mb-[22px] mt-3 font-mono text-[9px] tracking-[0.01em] ${cardTheme.sub}`}
            >
              {project.category === "Frontend"
                ? copy.work.frontendLabel
                : project.category}{" "}
              ·{" "}
              {Number(project.year).toLocaleString(numberLocale, {
                useGrouping: false,
              })}
            </p>
            <p
              className={`m-0 max-w-[360px] text-[13px] leading-[1.65] max-[760px]:max-w-[90%] max-[760px]:text-xs ${cardTheme.body}`}
            >
              {project.description}
            </p>
            <ul
              className="mt-[18px] flex list-none flex-wrap gap-[6px] p-0"
              aria-label={copy.work.technologyLabel}
            >
              {project.tags.map((tag) => (
                <li
                  className={`rounded-full border px-[9px] py-1.5 text-[10px] ${cardTheme.tag}`}
                  key={tag}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 items-end gap-[6px]">
            <span
              className={`text-[38px] font-[520] leading-[0.8] tracking-[-0.06em] ${cardTheme.stat}`}
            >
              {((index + 1) * 40).toLocaleString(numberLocale)}
            </span>
            <span
              className={`max-w-[130px] font-mono text-[8px] leading-[1.2] ${cardTheme.meta}`}
            >
              {copy.work.pageCountLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSelectedProject(project)}
            className="absolute bottom-6 end-6 flex items-center gap-2 text-[10px] font-[650] max-[760px]:bottom-4 max-[760px]:end-4"
          >
            <span>{copy.work.projectDetails}</span>
            <i
              aria-hidden="true"
              className={`grid size-[38px] place-items-center rounded-full text-[15px] not-italic text-white transition-[transform,background] duration-[320ms] group-hover:rotate-45 group-hover:bg-[#ff4b31] max-[760px]:size-[34px] ${
                isDarkCard ? "bg-[#111827]" : "bg-[#20231f]"
              }`}
            >
              {arrow}
            </i>
          </button>
        </article>

        <div
          className={`relative grid min-h-[min(550px,calc(100svh-40px))] place-items-center overflow-hidden rounded-e-[9px] max-[760px]:min-h-[290px] max-[760px]:rounded-b-[9px] ${mediaBg}`}
        >
          <ProjectArtwork
            artwork={project.artwork}
            greeting={isRtl ? "صبح بخیر، بهزاد" : "Good morning, Behzad"}
          />
        </div>
      </div>
    );
  })()}
</ScaleOnCover>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Base UI Dialog: Project Case Study */}
      <Dialog.Root
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[90] bg-neutral-950/60 backdrop-blur-xs" />
          <Dialog.Popup
            dir={copy.direction}
            className="fixed start-1/2 top-1/2 z-[95] w-[min(calc(100%-32px),560px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#e6e3dc] bg-[#fdfaf5] p-6 text-neutral-900 shadow-2xl rtl:translate-x-1/2"
          >
            {selectedProject && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#718a42]">
                      {selectedProject.category} ·{" "}
                      {Number(selectedProject.year).toLocaleString(numberLocale, {
                        useGrouping: false,
                      })}
                    </p>
                    <Dialog.Title className="mt-1 text-2xl font-bold tracking-tight text-neutral-900">
                      {selectedProject.name}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close className="inline-flex h-9 items-center rounded-full border border-[#e6e3dc] px-3 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100">
                    {copy.accessibility.closeMenuButton}
                  </Dialog.Close>
                </div>

                <Dialog.Description className="mt-4 text-sm leading-7 text-neutral-700">
                  {selectedProject.description}
                </Dialog.Description>

                <div className="mt-4 rounded-xl border border-[#ece3d5] bg-[#f6efe4] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#777a72]">
                    {copy.work.projectStoryLabel}
                  </p>
                  <p className="mt-1 text-sm text-neutral-800">
                    {selectedProject.outcome}
                  </p>
                </div>

                <ul
                  className="mt-4 flex list-none flex-wrap gap-2 p-0"
                  aria-label={copy.work.technologyLabel}
                >
                  {selectedProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#e6e3dc] px-3 py-1 text-xs font-medium text-neutral-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6e3dc] pt-4">
                  <a
                    href={selectedProject.href}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#20231f] px-4 text-xs font-semibold text-white transition hover:bg-[#393c36]"
                  >
                    <span>{copy.work.discussLink}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={copy.profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e6e3dc] px-4 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-100"
                  >
                    <span>{copy.footer.github}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

function ScaleOnCover({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const element = useRef<HTMLDivElement>(null);
  const scale = useMotionValue(1);
  const smoothScale = useSpring(scale, { stiffness: 280, damping: 32 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function updateScale() {
      const card = element.current
        ?.closest<HTMLElement>("[data-project-card]")
        ?.parentElement;
      const nextCard = card?.nextElementSibling;

      if (!card || !nextCard) {
        scale.set(1);
        return;
      }

      const cardBounds = card.getBoundingClientRect();
      const nextBounds = nextCard.getBoundingClientRect();
      const overlap =
        cardBounds.height > 0
          ? Math.max(
              0,
              Math.min(
                1,
                (cardBounds.bottom - nextBounds.top) / cardBounds.height,
              ),
            )
          : 0;

      scale.set(1 - overlap * 0.1);
    }

    updateScale();
    window.addEventListener("scroll", updateScale, { passive: true });
    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("scroll", updateScale);
      window.removeEventListener("resize", updateScale);
    };
  }, [scale]);

  return (
    <motion.div
      className={className}
      data-project-card
      ref={element}
      style={{ scale: reduceMotion ? scale : smoothScale }}
    >
      {children}
    </motion.div>
  );
}

function ProjectArtwork({
  artwork,
  greeting,
}: {
  artwork: "northstar" | "goodform" | "fieldnotes";
  greeting: string;
}) {
  if (artwork === "northstar") {
    return (
      <div
        className="flex aspect-[1.58] w-[65%] min-w-[250px] rotate-[-3deg] overflow-hidden rounded-[7px] border-[5px] border-white bg-[#fbfcfa] shadow-[0_20px_55px_rgb(51_60_43_/_14%)] transition-transform duration-[650ms] group-hover:rotate-[-1deg] group-hover:-translate-y-1 group-hover:scale-[1.06] max-[500px]:w-[73%] max-[500px]:min-w-[220px]"
        aria-hidden="true"
      >
        <div className="flex w-[20%] shrink-0 flex-col items-center gap-[13px] bg-[#f0f3ed] pt-[15px]">
          <span className="mb-[5px] text-[13px] font-bold text-[#738a56]">n.</span>
          <i className="size-3 rounded-[3px] bg-[#d7ddcf]" />
          <i className="size-3 rounded-[3px] bg-[#d7ddcf]" />
          <i className="size-3 rounded-[3px] bg-[#d7ddcf]" />
        </div>
        <div className="flex flex-1 flex-col gap-[14px] p-[17px] max-[500px]:gap-[9px] max-[500px]:p-3">
          <span className="text-[8px] font-semibold text-[#555b50]">{greeting}</span>
          <span className="flex h-[42%] items-end justify-around rounded border border-[#edf0ea] p-2">
            {["35%", "68%", "50%", "35%", "68%", "50%", "35%"].map((height, index) => (
              <i
                key={index}
                className="w-[7%] rounded-t-[3px] bg-[#b7c8a4]"
                style={{ height }}
              />
            ))}
          </span>
          <span className="flex flex-1 gap-[10px]">
            <i className="flex-1 rounded border border-[#edf0ea]" />
            <i className="flex-1 rounded border border-[#edf0ea]" />
          </span>
        </div>
      </div>
    );
  }

  if (artwork === "goodform") {
    return (
      <div
        className="relative grid h-[75%] w-[74%] place-items-center transition-transform duration-[650ms] group-hover:scale-[1.08] max-[500px]:w-[74%]"
        aria-hidden="true"
      >
        <span className="absolute start-[12%] top-[7%] text-[31px] text-[#a67647]">✳</span>
        <span className="relative z-[1] font-serif text-[clamp(38px,6vw,68px)] leading-[0.82] tracking-[-0.075em] text-[#573d2d] max-[500px]:text-[52px]">
          GOOD
          <br />
          FORM
        </span>
        <span className="absolute bottom-[6%] end-[10%] h-[105px] w-[42px] rounded-[12px_12px_8px_8px] border border-[rgb(87_61_45_/_24%)] bg-[#c6aa8e] shadow-[0_15px_25px_rgb(81_60_42_/_15%)] before:absolute before:start-[13px] before:top-[-13px] before:h-[13px] before:w-[14px] before:bg-[#795b44] before:content-[''] [transform:rotate(9deg)]" />
        <span className="absolute bottom-[2%] end-[27%] h-[78px] w-[33px] rounded-[12px_12px_8px_8px] border border-[rgb(87_61_45_/_24%)] bg-[#eadbca] shadow-[0_15px_25px_rgb(81_60_42_/_15%)] before:absolute before:start-[13px] before:top-[-13px] before:h-[13px] before:w-[14px] before:bg-[#795b44] before:content-[''] [transform:rotate(-7deg)]" />
      </div>
    );
  }

  return (
    <div
      className="relative flex min-h-[210px] w-[63%] flex-col justify-center gap-[13px] rotate-3 bg-[#f4f2e9] p-7 shadow-[0_19px_45px_rgb(63_61_48_/_12%)] transition-transform duration-[650ms] group-hover:rotate-1 group-hover:scale-[1.06]"
      aria-hidden="true"
    >
      <span className="font-serif text-[clamp(35px,5vw,55px)] leading-[0.86] tracking-[-0.07em] text-[#586044]">
        FIELD
        <br />
        NOTES
      </span>
      <i className="h-[3px] w-[72%] bg-[#d6d6c6]" />
      <i className="h-[3px] w-[56%] bg-[#d6d6c6]" />
      <i className="h-[3px] w-[64%] bg-[#d6d6c6]" />
    </div>
  );
}