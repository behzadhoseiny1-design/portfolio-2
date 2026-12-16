import { Suspense } from "react";
import type { Metadata } from "next";
import Reveal from "../components/Reveal";
import PageShell from "../components/PageShell";
import { getRequestLocale } from "@/data/locale";
import { portfolioContent } from "@/data/i18n";

export const metadata: Metadata = {
  title: "Contact · تماس",
  description:
    "Get in touch with Behzad to talk about a project or collaboration. برای گفت‌وگو درباره پروژه، همکاری یا هر سؤالی با بهزاد در تماس باش.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-[70vh] bg-background" />}>
      <LocalizedContactPage />
    </Suspense>
  );
}

async function LocalizedContactPage() {
  const locale = await getRequestLocale();
  const copy = portfolioContent[locale];
  const page = copy.contactPage;

  return (
    <PageShell copy={copy}>
      <section className="my-3 rounded-xl border border-[#e6e4dc] px-[clamp(16px,2vw,28px)] pb-[65px] max-[620px]:pb-10">
        <Reveal><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]"><span className="me-[9px] inline-block size-[7px] rounded-full bg-[#8ebc46] shadow-[0_0_0_3px_rgb(142_188_70_/_12%)]" /> {page.eyebrow}</p></Reveal>
        <Reveal delay={90}><h1 className="mt-6 max-w-[900px] text-[clamp(54px,7.3vw,92px)] font-[520] leading-[1.12] tracking-[-0.075em] max-[620px]:mt-[19px] max-[620px]:text-[clamp(48px,13vw,68px)]">{page.heading}</h1></Reveal>
        <Reveal delay={180}><p className="mt-7 max-w-[530px] text-[15px] leading-[1.85] text-[#6d7069] max-[620px]:mt-[19px] max-[620px]:text-[13px] max-[620px]:leading-[1.75]">{page.description}</p></Reveal>
      </section>
      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-[1.2fr_0.8fr] gap-[9%] px-0 py-[30px_100px] max-[620px]:grid-cols-1 max-[620px]:gap-9 max-[620px]:py-[10px_70px]">
        <Reveal className="border border-[#e6e4dc] bg-[#f0efe9] p-[34px_36px] max-[620px]:p-[25px_20px]">
          <p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{page.startEyebrow}</p>
          <a className="mt-[23px] inline-flex items-center gap-[18px] text-[clamp(20px,3.2vw,34px)] font-medium tracking-[-0.06em] max-[620px]:gap-[10px] max-[620px]:text-[clamp(19px,6vw,30px)]" dir="ltr" href={`mailto:${copy.profile.email}`}>{copy.profile.email} <span className="text-[19px] text-[#8caa48]" aria-hidden="true">↗</span></a>
          <p className="mt-4 text-[11px] text-[#777a72]">{page.responseTime}</p>
        </Reveal>
        <Reveal delay={120} className="pt-2">
          <p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{page.socialEyebrow}</p>
          <a className="mt-[13px] flex justify-between border-b border-[#e6e4dc] py-[15px] text-[13px]" href={copy.profile.github} target="_blank" rel="noreferrer">{copy.footer.github} <span className="text-[#8caa48]" aria-hidden="true">↗</span></a>
          <a className="flex justify-between border-b border-[#e6e4dc] py-[15px] text-[13px]" href={copy.profile.linkedin} target="_blank" rel="noreferrer">{copy.footer.linkedin} <span className="text-[#8caa48]" aria-hidden="true">↗</span></a>
          <p className="mt-[25px] flex items-center gap-[10px] text-[10px] leading-[1.7] text-[#777a72]"><span className="inline-block size-[7px] shrink-0 rounded-full bg-[#8ebc46] shadow-[0_0_0_3px_rgb(142_188_70_/_12%)]" /> {page.availability}</p>
        </Reveal>
      </section>
      <section className="mx-auto w-full max-w-[1440px] border-t border-[#e6e4dc] py-[50px_100px] max-[620px]:py-[37px_70px]">
        <Reveal><p className="m-0 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.105em] text-[#777a72]">{page.conversationEyebrow}</p><p className="mt-[15px] max-w-[780px] text-[clamp(22px,3.1vw,36px)] font-[480] leading-[1.35] tracking-[-0.055em] max-[620px]:text-[27px]">{page.conversation} <span className="text-[#8caa48]">{page.conversationHighlight}</span></p></Reveal>
      </section>
    </PageShell>
  );
}
