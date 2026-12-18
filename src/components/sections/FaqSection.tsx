// Accessible question-and-answer accordion powered by @base-ui/react/accordion.

"use client";

import { Accordion } from "@base-ui/react/accordion";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

export default function FaqSection({ copy }: { copy: PortfolioCopy }) {
  const isRtl = copy.locale === "fa";
  const arrow = isRtl ? "↙" : "↗";

  return (
    <section
      className="portfolio-faq p-12"
      id="faq"
      aria-labelledby="faq-title"
      dir={copy.direction}
    >
      <div className="portfolio-container portfolio-faq-layout">
        <Reveal className="portfolio-faq-heading">
          <p className="portfolio-eyebrow">{copy.faq.eyebrow}</p>
          <h2 id="faq-title">
            {copy.faq.heading}
            <span>.</span>
          </h2>
          <p>{copy.faq.summary}</p>
          <a className="portfolio-text-link" href="#contact">
            {copy.faq.link} <span aria-hidden="true">{arrow}</span>
          </a>
        </Reveal>

        <Accordion.Root defaultValue={[0]} className="portfolio-faq-list">
          {copy.faq.items.map((faq, index) => (
            <Accordion.Item
              key={faq.question}
              value={index}
              className="portfolio-faq-item"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="portfolio-faq-chevron transition-transform duration-200 group-data-[panel-open]:rotate-45"
                  >
                    +
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="portfolio-faq-answer">
                <p>{faq.answer}</p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}