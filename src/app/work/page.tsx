import { Suspense } from "react";
import type { Metadata } from "next";
import Reveal from "../components/Reveal";
import PageShell from "../components/PageShell";
import { getRequestLocale } from "@/data/locale";
import { portfolioContent } from "@/data/i18n";

export const metadata: Metadata = {
  title: "Work · نمونه‌کارها",
  description:
    "Selected digital experiences built with care and attention to detail. چند نمونه از تجربه‌های دیجیتالی که با دقت ساخته‌ام.",
};

export default function WorkPage() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-[70vh] bg-background" />}>
      <LocalizedWorkPage />
    </Suspense>
  );
}

async function LocalizedWorkPage() {
  const locale = await getRequestLocale();
  const copy = portfolioContent[locale];
  const page = copy.workPage;
  const projects = page.projects;
  const numberLocale = locale === "fa" ? "fa-IR" : "en-US";

  return (
    <PageShell copy={copy}>
      <section className="my-3 rounded-xl border border-[#e6e4dc] px-[clamp(16px,2vw,28px)]">
        <Reveal><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]"><span className="me-[9px] inline-block size-[7px] rounded-full bg-[#8ebc46] shadow-[0_0_0_3px_rgb(142_188_70_/_12%)]" /> {page.eyebrow}</p></Reveal>
        <Reveal delay={90}><h1 className="mt-6 max-w-[900px] text-[clamp(54px,7.3vw,92px)] font-[520] leading-[1.12] tracking-[-0.075em] max-[620px]:mt-[19px] max-[620px]:text-[clamp(48px,13vw,68px)]">{page.heading}</h1></Reveal>
        <Reveal delay={180}><p className="mt-7 max-w-[530px] text-[15px] leading-[1.85] text-[#6d7069] max-[620px]:mt-[19px] max-[620px]:text-[13px] max-[620px]:leading-[1.75]">{page.description}</p></Reveal>
      </section>
      <section className="my-3 mx-auto w-full max-w-[1440px] rounded-xl border border-[#e6e4dc] px-[clamp(16px,2vw,28px)] pb-[115px] max-[620px]:pb-[70px]">
        {projects.map((project, index) => (
          <Reveal className="grid grid-cols-[1.05fr_0.95fr] items-center gap-[8%] border-t border-[#e6e4dc] py-[34px] max-[900px]:gap-[5%] max-[620px]:grid-cols-1 max-[620px]:gap-[19px] max-[620px]:py-[22px_28px]" delay={index * 80} key={project.number}>
            <div className={`group relative grid min-h-[340px] place-items-center overflow-hidden max-[900px]:min-h-[290px] max-[620px]:min-h-[min(74vw,310px)] ${project.number === "01" ? "bg-[#e5e9e1]" : project.number === "02" ? "bg-[#f0e2d4]" : "bg-[#dfded1]"}`}>
              <span className="absolute start-[21px] top-5 z-[2] text-[10px] tracking-[0.12em] text-[rgb(32_35_31_/_56%)]">{Number(project.number).toLocaleString(numberLocale, { minimumIntegerDigits: 2 })}</span>
              {project.number === "01" ? (
                <div className="flex aspect-[1.58] w-[65%] min-w-[275px] rotate-[-3deg] overflow-hidden rounded-[7px] border-[5px] border-white bg-[#fbfcfa] shadow-[0_20px_55px_rgb(51_60_43_/_14%)] transition-transform duration-[350ms] group-hover:rotate-[-1deg] group-hover:-translate-y-1 max-[620px]:w-[70%] max-[620px]:min-w-0" aria-hidden="true"><div className="flex w-[20%] shrink-0 flex-col items-center gap-[13px] bg-[#f0f3ed] pt-[15px]"><span className="mb-[5px] text-[13px] font-bold text-[#738a56]">n.</span><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /><i className="size-3 rounded-[3px] bg-[#d7ddcf]" /></div><div className="flex flex-1 flex-col gap-3 p-[18px_17px]"><span className="text-[10px] font-[650] text-[#536147]">{page.artGreeting}</span><span className="flex h-[48%] items-end gap-[7px] rounded border border-[#eef0ea] bg-[#fafbf9] p-[9px]">{["25%","48%","38%","72%","54%","86%","65%","100%"].map((height,index)=><i key={index} className="w-[12%] rounded-t-sm bg-[#bdd68c]" style={{height}} />)}</span><span className="flex flex-1 gap-2"><i className="flex-1 rounded border border-[#eef0ea]" /><i className="flex-1 rounded border border-[#eef0ea]" /></span></div></div>
              ) : project.number === "02" ? (
                <div className="relative flex h-[70%] w-[65%] items-center justify-center overflow-hidden bg-[#d4a985] shadow-[0_20px_48px_rgb(113_71_43_/_12%)] transition-transform duration-[350ms] group-hover:rotate-1 group-hover:scale-[1.02] max-[620px]:h-[72%] max-[620px]:w-[70%]" aria-hidden="true"><span className="absolute left-[10%] top-[12%] text-[26px] text-[#f4e3cc]">✳</span><span className="relative z-[1] -ml-[10%] text-[clamp(27px,4vw,49px)] font-bold leading-[0.85] tracking-[-0.09em] text-[#643e2a]">GOOD<br />FORM</span><span className="absolute bottom-[14%] right-[13%] h-[59%] w-[22%] rotate-[8deg] rounded-[11px_11px_7px_7px] border border-[rgb(91_63_45_/_24%)] bg-[#f1e4d3] shadow-[10px_10px_15px_rgb(95_59_34_/_10%)] before:absolute before:left-[35%] before:top-[-12%] before:h-[12%] before:w-[30%] before:bg-[#876245] before:content-['']" /><span className="absolute bottom-[17%] right-[2%] h-[45%] w-[17%] rotate-[-8deg] rounded-[11px_11px_7px_7px] border border-[rgb(91_63_45_/_24%)] bg-[#d7ddd0] shadow-[10px_10px_15px_rgb(95_59_34_/_10%)] before:absolute before:left-[35%] before:top-[-12%] before:h-[12%] before:w-[30%] before:bg-[#876245] before:content-['']" /></div>
              ) : (
                <div className="relative flex h-[68%] w-[70%] rotate-2 items-center justify-center overflow-hidden bg-[#c2cbb1] shadow-[0_18px_48px_rgb(56_65_44_/_13%)] transition-transform duration-[350ms] group-hover:rotate-0 group-hover:-translate-y-1" aria-hidden="true"><span className="relative z-[1] font-serif text-[clamp(32px,4vw,49px)] leading-[0.8] tracking-[-0.09em] text-[#303b2b]">FIELD<br />NOTES</span><i className="absolute -top-5 right-[15px] size-[90px] rounded-full border border-[rgb(60_76_48_/_28%)]" /><i className="absolute -bottom-8 left-[15px] size-[90px] rounded-full border border-[rgb(60_76_48_/_28%)]" /><i className="absolute size-[170px] rounded-full border border-[rgb(60_76_48_/_28%)]" /></div>
              )}
              <span className="absolute bottom-[18px] right-[18px] z-[2] grid size-[35px] translate-x-[-3px] translate-y-[3px] place-items-center rounded-full bg-[rgb(247_246_242_/_75%)] opacity-0 transition-[opacity,transform] duration-[180ms] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true">↗</span>
            </div>
            <div className="py-[15px] max-[620px]:px-[2px] max-[620px]:py-0">
              <div className="flex justify-between gap-[15px]"><span className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{project.category}</span><span className="text-[10px] text-[#777a72]">{Number(project.year).toLocaleString(numberLocale, { useGrouping: false })}</span></div>
              <h2 className="mb-3 mt-[17px] text-[38px] font-[530] tracking-[-0.07em] max-[620px]:text-[32px]">{project.name}<span className="text-[#8caa48]">.</span></h2>
              <p className="mb-5 mt-0 max-w-[400px] text-xs leading-[1.85] text-[#6d7069]">{project.description}</p>
              <div className="flex flex-wrap gap-[7px]">{project.tags.map((tag) => <span className="rounded-[2px] border border-[#e6e4dc] px-[9px] py-[7px] text-[9px] text-[#62655e]" key={tag}>{tag}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="my-3 overflow-hidden rounded-xl border border-[#e6e4dc] bg-[#242820] px-[clamp(16px,2vw,28px)] text-white">
        <div className="mx-auto flex min-h-[330px] w-full max-w-[1440px] items-center justify-between gap-[30px] max-[620px]:min-h-[300px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:justify-center max-[620px]:gap-[27px]">
          <Reveal><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#b7b9ae]">{page.ctaEyebrow}</p><h2 className="mt-[18px] text-[clamp(44px,6.3vw,72px)] font-medium leading-[1.12] tracking-[-0.075em] max-[620px]:text-[55px]">{page.ctaHeading}</h2></Reveal>
          <Reveal delay={120}><a className="inline-flex min-h-12 items-center justify-center gap-[21px] rounded-[3px] border border-[rgb(255_255_255_/_28%)] px-[19px] text-xs font-[550] text-white transition-[transform,background,color] duration-[180ms] hover:-translate-y-0.5 hover:bg-white hover:text-[#20231f] max-[620px]:min-h-[45px] max-[620px]:gap-[14px] max-[620px]:px-[14px] max-[620px]:text-[11px]" href="/contact">{page.ctaButton} <span aria-hidden="true">↗</span></a></Reveal>
        </div>
      </section>
    </PageShell>
  );
}
