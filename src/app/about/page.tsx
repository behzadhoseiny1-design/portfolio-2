import { Suspense } from "react";
import type { Metadata } from "next";
import Reveal from "../components/Reveal";
import PageShell from "../components/PageShell";
import { getRequestLocale } from "@/data/locale";
import { portfolioContent } from "@/data/i18n";

export const metadata: Metadata = {
  title: "About · درباره من",
  description:
    "Meet Behzad, a front-end developer, and learn how he thinks about designing and building websites. با مسیر کاری بهزاد آشنا شو.",
};

export default function AboutPage() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-[70vh] bg-background" />}>
      <LocalizedAboutPage />
    </Suspense>
  );
}

async function LocalizedAboutPage() {
  const locale = await getRequestLocale();
  const copy = portfolioContent[locale];
  const page = copy.aboutPage;

  return (
    <PageShell copy={copy}>
      <section className="my-3 rounded-xl border border-[#e6e4dc] px-[clamp(16px,2vw,28px)]">
        <Reveal><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]"><span className="me-[9px] inline-block size-[7px] rounded-full bg-[#8ebc46] shadow-[0_0_0_3px_rgb(142_188_70_/_12%)]" /> {page.eyebrow}</p></Reveal>
        <Reveal delay={90}><h1 className="mt-6 max-w-[900px] text-[clamp(54px,7.3vw,92px)] font-[520] leading-[1.12] tracking-[-0.075em] max-[620px]:mt-[19px] max-[620px]:text-[clamp(48px,13vw,68px)]">{page.heading}</h1></Reveal>
        <Reveal delay={180}><p className="mt-7 max-w-[530px] text-[15px] leading-[1.85] text-[#6d7069] max-[620px]:mt-[19px] max-[620px]:text-[13px] max-[620px]:leading-[1.75]">{page.description}</p></Reveal>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-[0.9fr_1.1fr] items-center gap-[10%] pb-[120px] max-[620px]:grid-cols-1 max-[620px]:gap-[35px] max-[620px]:pb-[75px]">
        <Reveal className="relative flex min-h-[410px] flex-col justify-center overflow-hidden bg-[#e8eadf] p-10 max-[620px]:min-h-[300px] max-[620px]:p-[30px]">
          <div className="absolute right-[17%] top-[16%] aspect-square w-[32%] animate-[sun-float_5s_ease-in-out_infinite] rounded-full bg-[#c6ee69]" />
          <div className="relative z-[1] text-[clamp(48px,6vw,75px)] font-semibold leading-[1.12] tracking-[-0.09em] max-[620px]:text-[58px]">{page.artTitle}</div>
          <div className="absolute bottom-[25px] start-7 text-[8px] leading-[1.7] text-[#77796f]">{page.artCaption}</div>
        </Reveal>
        <Reveal delay={120}>
          <p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{page.storyEyebrow}</p>
          <h2 className="mb-5 mt-[14px] text-[35px] font-[520] tracking-[-0.065em] max-[620px]:text-[30px]">{page.storyHeading}</h2>
          {copy.profile.biography.map((paragraph) => (
            <p className="mb-[17px] mt-0 text-[13px] leading-[1.9] text-[#6d7069]" key={paragraph}>{paragraph}</p>
          ))}
          <a className="mt-[10px] inline-flex items-center gap-[10px] text-xs font-[550] max-[620px]:gap-[7px] max-[620px]:text-[11px] [&_span]:transition-transform [&:hover_span]:translate-x-[2px] [&:hover_span]:-translate-y-[2px]" href="/contact">{page.contactLink} <span aria-hidden="true">↗</span></a>
        </Reveal>
      </section>

      <section className="border-t border-[#e6e4dc] bg-[#f0efe9] px-[clamp(16px,2vw,28px)] py-[90px_110px] max-[620px]:py-[65px_75px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <Reveal className="mb-[38px] flex items-end justify-between gap-5 max-[620px]:mb-[25px] max-[620px]:items-start">
            <div><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{page.principlesEyebrow}</p><h2 className="mb-0 mt-[11px] text-[clamp(35px,4vw,48px)] font-[520] tracking-[-0.07em] max-[620px]:text-[35px]">{page.principlesHeading}<span className="text-[#8caa48]">.</span></h2></div>
          </Reveal>
          <div className="grid grid-cols-3 gap-7 max-[620px]:grid-cols-1 max-[620px]:gap-3">
            {page.principles.map((principle, index) => (
              <Reveal className="min-h-[210px] border border-[#deddd5] p-[23px_23px_25px] max-[620px]:min-h-0 max-[620px]:p-[19px]" delay={index * 90} key={principle.number}>
                <span className="text-[10px] tracking-[0.1em] text-[#85985e]">{principle.number}</span>
                <h3 className="mb-[10px] mt-[30px] text-lg font-[550] tracking-[-0.04em] max-[620px]:mt-[18px]">{principle.title}</h3>
                <p className="m-0 text-[11px] leading-[1.8] text-[#72746d]">{principle.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
