import Link from "next/link";
import ImageTrail from "@/components/motion/ImageTrail";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

const trailToneClasses: Record<string, string> = {
  apricot: "bg-[#f4c38f] text-[#492d1d]",
  lavender: "bg-[#d7cdf2] text-[#33294f]",
  mint: "bg-[#c9e2d3] text-[#233d31]",
  blue: "bg-[#c8dfea] text-[#243b49]",
  yellow: "bg-[#f0e2a9] text-[#4a4020]",
  rose: "bg-[#e9c6c0] text-[#492f2d]",
  lilac: "bg-[#ddd4eb] text-[#342d43]",
};

export default function PlatformIntroSection({ copy }: { copy: PortfolioCopy }) {
  const platforms = copy.intro.platforms;
  const trailItems = platforms.map((platform) => (
    <div
      className={`flex h-full w-full flex-col justify-between p-[15px] animate-[portfolio-trail-art-zoom_900ms_cubic-bezier(.2,.75,.25,1)_both] ${trailToneClasses[platform.tone]}`}
      key={platform.name}
    >
      <span className="text-[8px] tracking-[0.12em]">BEHZAD DEV · {copy.locale === "fa" ? "وب" : "WEB"}</span>
      <strong className="text-[clamp(20px,3vw,32px)] font-semibold tracking-[-0.07em]">{platform.name}</strong>
      <span className="text-[8px] tracking-[0.12em]">{platform.count} {copy.locale === "fa" ? "سایت فعال" : "live builds"}</span>
    </div>
  ));

  return (
    <section className="relative isolate my-3 overflow-hidden rounded-xl border border-[#e6e4dc] bg-[#f0efe9] px-[clamp(16px,2vw,28px)] py-[88px] max-[760px]:py-[58px]" id="intro-statement" aria-labelledby="intro-title">
      <ImageTrail items={trailItems} className="!relative !inset-auto !z-auto !overflow-visible my-[-88px] py-[88px] max-[760px]:my-[-58px] max-[760px]:py-[58px]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-[54px] max-[760px]:gap-[38px]">
          <Reveal className="grid grid-cols-[0.75fr_1.25fr] items-start gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-3">
            <p className="m-0 mt-2 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{copy.intro.eyebrow}</p>
            <h2 id="intro-title" className="m-0 max-w-[780px] text-[clamp(36px,5vw,66px)] font-[520] leading-[1.03] tracking-[-0.075em] max-[760px]:text-[clamp(34px,8.5vw,52px)]">{copy.intro.heading}</h2>
          </Reveal>

          <Reveal className="portfolio-platforms" delay={0.08}>
            <div className="mb-3 flex items-center justify-between gap-5 max-[760px]:items-start">
              <p className="m-0 mt-2 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{copy.intro.toolsEyebrow}</p>
              <span className="text-[10px] text-[#777a72] [@media(hover:none)]:hidden">{copy.intro.hoverHint}</span>
            </div>
            <ul className="m-0 flex w-full flex-wrap list-none p-0">
              {platforms.map((platform) => (
                <li className="flex min-w-[135px] flex-[1_1_14%] items-baseline justify-between gap-[10px] border-t border-[#d6d4cc] py-[15px] pr-3 max-[760px]:min-w-[calc(50%-8px)]" key={platform.name}>
                  <span className="text-[13px] font-[550] tracking-[-0.025em]">{platform.name}</span>
                  <span className="whitespace-nowrap text-[10px] text-[#777a72]"><strong className="font-semibold text-[#20231f]">{platform.count}</strong> {copy.locale === "fa" ? "سایت فعال" : "live"}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid grid-cols-3 gap-9 max-[1000px]:gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-5">
            <Reveal className="border-t border-[#d6d4cc] pt-[19px] max-[760px]:pt-4">
              <p className="mb-[14px] mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{copy.intro.startingPoint}</p>
              <p className="m-0 max-w-[340px] text-[13px] leading-[1.75] text-[#53564f]">{copy.intro.startingCopy}</p>
            </Reveal>
            <Reveal className="border-t border-[#d6d4cc] pt-[19px] max-[760px]:pt-4" delay={0.06}>
              <p className="mb-[14px] mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{copy.intro.audience}</p>
              <p className="m-0 max-w-[340px] text-[13px] leading-[1.75] text-[#53564f]">{copy.intro.audienceCopy}</p>
            </Reveal>
            <Reveal className="border-t border-[#d6d4cc] pt-[19px] max-[760px]:pt-4" delay={0.12}>
              <p className="mb-[14px] mt-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{copy.intro.handoff}</p>
              <p className="m-0 max-w-[340px] text-[13px] leading-[1.75] text-[#53564f]">{copy.intro.handoffCopy}</p>
              <Link className="mt-[18px] inline-flex items-center gap-[10px] text-xs font-[550] [&_span]:transition-transform [&:hover_span]:translate-x-[2px] [&:hover_span]:-translate-y-[2px]" href="#about">
                {copy.intro.aboutLink} <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </ImageTrail>
    </section>
  );
}
