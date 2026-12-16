// Numbered offer list with keyboard-accessible hover/focus shifts; content comes from portfolio.ts.

import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

export default function ServicesSection({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="my-3 border-y border-[#e6e4dc] border-x rounded-xl bg-[#e9eee5] px-[clamp(16px,2vw,28px)] py-[112px_120px] max-[760px]:py-[78px]" id="services" aria-labelledby="services-title">
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 max-[760px]:items-start max-[500px]:mb-7">
          <div>
            <p className="portfolio-eyebrow">{copy.services.eyebrow}</p>
            <h2 id="services-title" className="mb-0 mt-[11px] text-[clamp(35px,4vw,48px)] font-[520] tracking-[-0.07em] max-[500px]:text-[clamp(34px,9vw,43px)]">{copy.services.heading}<span className="text-[#8caa48]">.</span></h2>
          </div>
          <p className="m-0 max-w-[300px] text-[13px] leading-[1.7] text-[#6d7069] max-[760px]:hidden">
            {copy.services.summary}
          </p>
        </Reveal>
        <div className="border-t border-[#dcdad1]">
          {copy.services.items.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.06}>
              <article className="group grid min-h-[125px] grid-cols-[55px_minmax(240px,1.15fr)_minmax(210px,0.85fr)_24px] items-center gap-6 border-b border-[#dcdad1] px-[10px] py-[23px] transition-[padding,background] duration-[220ms] focus-visible:bg-[rgb(255_255_255_/_54%)] focus-visible:px-5 hover:bg-[rgb(255_255_255_/_54%)] hover:px-5 max-[1000px]:grid-cols-[38px_minmax(210px,1fr)_minmax(170px,0.8fr)_20px] max-[1000px]:gap-4 max-[760px]:grid-cols-[36px_1fr_22px] max-[760px]:gap-[13px] max-[760px]:px-[6px] max-[760px]:py-[22px] max-[760px]:focus-visible:px-3 max-[760px]:hover:px-3" tabIndex={0}>
                <span className="self-start pt-1.5 text-[11px] text-[#8caa48]">{service.number}</span>
                <div>
                  <h3 className="m-0 text-[22px] font-medium tracking-[-0.05em] max-[760px]:text-xl">{service.title}</h3>
                  <p className="mt-2 max-w-[420px] text-xs leading-[1.65] text-[#6d7069]">{service.description}</p>
                </div>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0 max-[760px]:col-start-2">
                  {service.capabilities.map((capability) => (
                    <li className="text-[10px] text-[#777970] before:mr-2 before:text-[#b0b1a9] before:content-['/'] first:before:content-none" key={capability}>{capability}</li>
                  ))}
                </ul>
                <span className="col-start-4 justify-self-end text-[#8caa48] transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-[760px]:col-start-3 max-[760px]:row-start-1" aria-hidden="true">↗</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
