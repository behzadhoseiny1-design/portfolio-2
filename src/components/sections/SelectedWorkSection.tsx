// Scroll-stacked project showcase; all project copy and links come from portfolio.ts.

"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

export default function SelectedWorkSection({ copy }: { copy: PortfolioCopy }) {
  const projects = copy.work.projects;
  const locale = copy.locale === "fa" ? "fa-IR" : "en-US";

  return (
    <section className="my-3 border border-[#e6e4dc] rounded-xl bg-[var(--site-surface)] px-[clamp(16px,2vw,28px)] py-[112px_120px] max-[760px]:py-[78px]" id="work" aria-labelledby="work-title">
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 max-[760px]:items-start max-[500px]:mb-7">
          <div>
            <p className="portfolio-eyebrow">{copy.work.eyebrow}</p>
            <h2 id="work-title" className="mb-0 mt-[11px] text-[clamp(35px,4vw,48px)] font-[520] tracking-[-0.07em] max-[500px]:text-[clamp(34px,9vw,43px)]">{copy.work.heading} <span className="align-top text-[0.36em] tracking-[-0.02em] text-[#747872]">({projects.length.toLocaleString(locale, { minimumIntegerDigits: 2 })})</span></h2>
          </div>
          <div className="grid justify-items-end gap-3 text-xs text-[#777a72] max-[760px]:hidden">
            <p className="m-0">{copy.work.note}</p>
            <a className="inline-flex items-center gap-[10px] text-xs font-[550] text-[#20231f] [&_span]:transition-transform [&:hover_span]:translate-x-[2px] [&:hover_span]:-translate-y-[2px]" href="#contact">
              {copy.work.discussLink} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
        <div className="flex flex-col gap-0">
          {projects.map((project, index) => (
            <Reveal
              className="sticky top-5 w-full max-[760px]:top-3"
              delay={index * 0.04}
              key={project.number}
              style={{ zIndex: index + 1 }}
            >
              <ScaleOnCover className="w-full">
                <Link className="group grid min-h-[min(550px,calc(100svh-40px))] grid-cols-[42%_58%] overflow-hidden rounded-[10px] bg-[#f1f1ed] text-[#20231f] shadow-[0_1px_0_rgb(32_35_31_/_5%)] max-[760px]:min-h-[620px] max-[760px]:grid-cols-1" href={project.href}>
                <article className={`relative grid min-h-[min(550px,calc(100svh-40px))] grid-rows-[42px_1fr_80px] p-[20px_26px_24px] max-[760px]:min-h-[330px] max-[760px]:grid-rows-[32px_1fr_58px] max-[760px]:p-[16px_18px_18px] ${index % 3 === 1 ? "bg-[#3f443b] text-[#f7f6f2]" : index % 3 === 0 ? "bg-[#edf0e7]" : "bg-[#eae8f0]"}`}>
                  <div className={`flex items-start justify-between text-[9px] tracking-[0.08em] ${index % 3 === 1 ? "text-[#c9cec4]" : "text-[#777a74]"}`}>
                    <span>{Number(project.number).toLocaleString(locale, { minimumIntegerDigits: 2 })} / {projects.length.toLocaleString(locale, { minimumIntegerDigits: 2 })}</span>
                        <span>{project.category === "Frontend" ? copy.work.frontendLabel : copy.work.projectStoryLabel}</span>
                  </div>
                  <div className="max-w-[370px] self-center">
                    <h3 className="m-0 text-[clamp(48px,5.2vw,74px)] font-[540] leading-[0.92] tracking-[-0.075em] max-[760px]:text-[clamp(42px,13vw,62px)]">{project.name}</h3>
                    <p className={`mb-[22px] mt-3 font-mono text-[9px] tracking-[0.01em] ${index % 3 === 1 ? "text-[#c9cec4]" : "text-[#9a9d96]"}`}>{project.category === "Frontend" ? copy.work.frontendLabel : project.category} · {Number(project.year).toLocaleString(locale, { useGrouping: false })}</p>
                    <p className={`m-0 max-w-[360px] text-[13px] leading-[1.65] max-[760px]:max-w-[90%] max-[760px]:text-xs ${index % 3 === 1 ? "text-[#f7f6f2]" : "text-[#242720]"}`}>{project.description}</p>
                    <ul className="mt-[18px] flex list-none flex-wrap gap-[6px] p-0" aria-label={copy.work.technologyLabel}>
                      {project.tags.map((tag) => <li className={`rounded-full border px-[9px] py-1.5 text-[10px] ${index % 3 === 1 ? "border-[rgb(247_246_242_/_28%)] text-[#f7f6f2]" : "border-[#e6e4dc] text-[#676a63]"}`} key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                  <div className="flex min-w-0 items-end gap-[6px]">
                    <span className={`text-[38px] font-[520] leading-[0.8] tracking-[-0.06em] ${index % 3 === 1 ? "text-[#ff927f]" : "text-[#ff4b31]"}`}>{((index + 1) * 40).toLocaleString(locale)}</span>
                    <span className={`max-w-[130px] font-mono text-[8px] leading-[1.2] ${index % 3 === 1 ? "text-[#c9cec4]" : "text-[#777a74]"}`}>{copy.work.pageCountLabel}</span>
                  </div>
                  <span className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] font-[650] max-[760px]:bottom-4 max-[760px]:right-4" aria-hidden="true">
                    <span>{copy.work.projectDetails}</span>
                    <i className="grid size-[38px] place-items-center rounded-full bg-[#20231f] text-[15px] not-italic text-white transition-[transform,background] duration-[320ms] group-hover:rotate-45 group-hover:bg-[#ff4b31] max-[760px]:size-[34px]">↗</i>
                  </span>
                </article>
                <div className={`relative grid min-h-[min(550px,calc(100svh-40px))] place-items-center overflow-hidden rounded-r-[9px] max-[760px]:min-h-[290px] max-[760px]:rounded-b-[9px] ${project.artwork === "northstar" ? "bg-[#e5e9e1]" : project.artwork === "goodform" ? "bg-[#f0e2d4]" : "bg-[#dfded1]"}`}>
                  <ProjectArtwork
                    artwork={project.artwork}
                    greeting={copy.locale === "fa" ? "صبح بخیر، بهزاد" : "Good morning, Behzad"}
                  />
                </div>
                </Link>
              </ScaleOnCover>
            </Reveal>
          ))}
        </div>
      </div>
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
      <div className="flex aspect-[1.58] w-[65%] min-w-[250px] rotate-[-3deg] overflow-hidden rounded-[7px] border-[5px] border-white bg-[#fbfcfa] shadow-[0_20px_55px_rgb(51_60_43_/_14%)] transition-transform duration-[650ms] group-hover:rotate-[-1deg] group-hover:-translate-y-1 group-hover:scale-[1.06] max-[500px]:w-[73%] max-[500px]:min-w-[220px]" aria-hidden="true">
        <div className="flex w-[20%] shrink-0 flex-col items-center gap-[13px] bg-[#f0f3ed] pt-[15px]"><span className="mb-[5px] text-[13px] font-bold text-[#738a56]">n.</span><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /></div>
        <div className="flex flex-1 flex-col gap-[14px] p-[17px] max-[500px]:gap-[9px] max-[500px]:p-3">
          <span className="text-[8px] font-semibold text-[#555b50]">{greeting}</span>
          <span className="flex h-[42%] items-end justify-around rounded border border-[#edf0ea] p-2">{["35%","68%","50%","35%","68%","50%","35%"].map((height,index)=><i key={index} className="w-[7%] rounded-t-[3px] bg-[#b7c8a4]" style={{height}} />)}</span>
          <span className="flex flex-1 gap-[10px]"><i className="flex-1 rounded border border-[#edf0ea]" /><i className="flex-1 rounded border border-[#edf0ea]" /></span>
        </div>
      </div>
    );
  }

  if (artwork === "goodform") {
    return (
      <div className="relative grid h-[75%] w-[74%] place-items-center transition-transform duration-[650ms] group-hover:scale-[1.08] max-[500px]:w-[74%]" aria-hidden="true">
        <span className="absolute left-[12%] top-[7%] text-[31px] text-[#a67647]">✳</span>
        <span className="relative z-[1] font-serif text-[clamp(38px,6vw,68px)] leading-[0.82] tracking-[-0.075em] text-[#573d2d] max-[500px]:text-[52px]">GOOD<br />FORM</span>
        <span className="absolute bottom-[6%] right-[10%] h-[105px] w-[42px] rounded-[12px_12px_8px_8px] border border-[rgb(87_61_45_/_24%)] bg-[#c6aa8e] shadow-[0_15px_25px_rgb(81_60_42_/_15%)] before:absolute before:left-[13px] before:top-[-13px] before:h-[13px] before:w-[14px] before:bg-[#795b44] before:content-[''] [transform:rotate(9deg)]" />
        <span className="absolute bottom-[2%] right-[27%] h-[78px] w-[33px] rounded-[12px_12px_8px_8px] border border-[rgb(87_61_45_/_24%)] bg-[#eadbca] shadow-[0_15px_25px_rgb(81_60_42_/_15%)] before:absolute before:left-[13px] before:top-[-13px] before:h-[13px] before:w-[14px] before:bg-[#795b44] before:content-[''] [transform:rotate(-7deg)]" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[210px] w-[63%] flex-col justify-center gap-[13px] rotate-3 bg-[#f4f2e9] p-7 shadow-[0_19px_45px_rgb(63_61_48_/_12%)] transition-transform duration-[650ms] group-hover:rotate-1 group-hover:scale-[1.06]" aria-hidden="true">
      <span className="font-serif text-[clamp(35px,5vw,55px)] leading-[0.86] tracking-[-0.07em] text-[#586044]">FIELD<br />NOTES</span>
      <i className="h-[3px] w-[72%] bg-[#d6d6c6]" /><i className="h-[3px] w-[56%] bg-[#d6d6c6]" /><i className="h-[3px] w-[64%] bg-[#d6d6c6]" />
    </div>
  );
}
