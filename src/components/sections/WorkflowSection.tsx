import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

export default function WorkflowSection({ copy }: { copy: PortfolioCopy }) {
  return (
    <section
      className="my-3 rounded-xl border border-[#e6e4dc] bg-[var(--site-surface)] px-[clamp(16px,2vw,28px)] py-[88px] max-[760px]:py-[58px]"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 max-[760px]:mb-7">
          <div>
            <p className="portfolio-eyebrow">{copy.workflow.eyebrow}</p>
            <h2
              className="mb-0 mt-[11px] text-[clamp(35px,4vw,48px)] font-[520] tracking-[-0.07em] max-[500px]:text-[clamp(34px,9vw,43px)]"
              id="process-title"
            >
              {copy.workflow.heading}
            </h2>
          </div>
        </Reveal>
        <ol className="m-0 grid list-none grid-cols-4 gap-5 p-0 max-[900px]:grid-cols-2 max-[500px]:grid-cols-1">
          {copy.workflow.steps.map((step, index) => (
            <Reveal
              className="min-h-[190px] border-t border-[#d6d4cc] pt-5 max-[500px]:min-h-0"
              delay={index * 0.06}
              key={step.number}
            >
              <span className="text-[11px] text-[#8caa48]">{step.number}</span>
              <h3 className="mb-2 mt-7 text-lg font-[550] tracking-[-0.04em] max-[500px]:mt-4">
                {step.title}
              </h3>
              <p className="m-0 max-w-[330px] text-xs leading-[1.8] text-[#6d7069]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
