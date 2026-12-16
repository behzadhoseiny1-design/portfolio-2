// Accessible question-and-answer accordion; edit questions and answers in portfolio.ts.

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import { motionConfig } from "@/components/motion/motionConfig";
import type { PortfolioCopy } from "@/data/i18n";

export default function FaqSection({ copy }: { copy: PortfolioCopy }) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <section className="portfolio-faq" id="faq" aria-labelledby="faq-title">
      <div className="portfolio-container portfolio-faq-layout">
        <Reveal className="portfolio-faq-heading">
          <p className="portfolio-eyebrow">{copy.faq.eyebrow}</p>
          <h2 id="faq-title">{copy.faq.heading}<span>.</span></h2>
          <p>{copy.faq.summary}</p>
          <a className="portfolio-text-link" href="#contact">
            {copy.faq.link} <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <div className="portfolio-faq-list">
          {copy.faq.items.map((faq, index) => {
            const isOpen = openQuestion === index;
            const answerId = `portfolio-faq-answer-${index}`;

            return (
              <Reveal key={faq.question} delay={index * 0.05}>
                <article className="portfolio-faq-item">
                  <h3>
                    <button
                      aria-controls={answerId}
                      aria-expanded={isOpen}
                      onClick={() => setOpenQuestion(isOpen ? null : index)}
                      type="button"
                    >
                      <span>{faq.question}</span>
                      <motion.span
                        aria-hidden="true"
                        className="portfolio-faq-chevron"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{
                          duration: motionConfig.duration.fast,
                          ease: motionConfig.ease,
                        }}
                      >
                        +
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        animate={{ height: "auto", opacity: 1 }}
                        className="portfolio-faq-answer"
                        exit={{ height: 0, opacity: 0 }}
                        id={answerId}
                        initial={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: motionConfig.duration.standard,
                          ease: motionConfig.ease,
                        }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
