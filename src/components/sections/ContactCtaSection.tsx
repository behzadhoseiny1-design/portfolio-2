// Direct email invitation and one-click email copy action; edit the address in portfolio.ts.

"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import type { PortfolioCopy } from "@/data/i18n";

export default function ContactCtaSection({ copy }: { copy: PortfolioCopy }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [statusMessage, setStatusMessage] = useState(copy.contact.responseTime);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(copy.profile.email);
      setCopyError(false);
      setCopied(true);
      setStatusMessage(copy.contact.copiedEmail);
      window.setTimeout(() => {
        setCopied(false);
        setStatusMessage(copy.contact.responseTime);
      }, 2200);
    } catch {
      setCopyError(true);
      setCopied(false);
      setStatusMessage(copy.contact.copyFailed);
    }
  }

  return (
    <section
      className="portfolio-contact p-12"
      id="contact"
      aria-labelledby="contact-title"
      dir={copy.direction}
    >
      <div className="portfolio-container portfolio-contact-inner">
        <Reveal>
          <p className="portfolio-eyebrow ">
            <span className="portfolio-status-dot" /> {copy.contact.eyebrow}
          </p>
          <h2 id="contact-title">{copy.contact.heading}</h2>
          <p className="portfolio-contact-description">
            {copy.contact.description}
          </p>
        </Reveal>
        <Reveal className="portfolio-contact-actions" delay={0.1}>
          <a
            className="portfolio-contact-email"
            dir="ltr"
            href={`mailto:${copy.profile.email}`}
          >
            {copy.profile.email} <span aria-hidden="true">↗</span>
          </a>
          <button
            className="portfolio-copy-email"
            onClick={copyEmail}
            type="button"
          >
            {copied ? copy.contact.copiedEmail : copy.contact.copyEmail}
            <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
          </button>
          <p
            aria-live="polite"
            role="status"
            className={`portfolio-response-note ${
              copyError ? "text-[#ff927f]" : copied ? "text-[#c6ee69]" : ""
            }`}
          >
            {statusMessage}
          </p>
        </Reveal>
      </div>
    </section>
  );
}