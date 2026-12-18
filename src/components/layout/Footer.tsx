// Shared closing area with social links, status, copyable email feedback, and back-to-top shortcut.

"use client";

import { useState } from "react";
import type { PortfolioCopy } from "@/data/i18n";

export default function Footer({ copy }: { copy: PortfolioCopy }) {
  const [copied, setCopied] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(copy.profile.email);
      setCopied(true);
      setLiveAnnouncement(copy.contact.copiedEmail);
      window.setTimeout(() => {
        setCopied(false);
        setLiveAnnouncement("");
      }, 2200);
    } catch {
      setCopied(false);
      setLiveAnnouncement(copy.contact.copyFailed);
    }
  }

  return (
    <footer className="portfolio-footer" dir={copy.direction}>
      <div className="portfolio-footer-top">
        <a className="portfolio-wordmark" href="#top">
          <span className="portfolio-mark" aria-hidden="true">
            B.
          </span>
          <span dir="ltr">{copy.profile.name}</span>
        </a>
        <p>{copy.profile.footerBlurb}</p>
        <a className="portfolio-back-top" href="#top">
          {copy.footer.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="portfolio-footer-bottom">
        <span>
          ©{" "}
          {new Date().getFullYear().toLocaleString(
            copy.locale === "fa" ? "fa-IR" : "en-US",
            { useGrouping: false },
          )}{" "}
          <span dir="ltr">{copy.profile.name}</span>
        </span>
        <span className="portfolio-footer-status">
          <span className="portfolio-status-dot" />
          {copy.profile.availability}
        </span>
        <div className="portfolio-footer-socials">
          <a href={copy.profile.github} target="_blank" rel="noreferrer">
            {copy.footer.github} ↗
          </a>
          <a href={copy.profile.linkedin} target="_blank" rel="noreferrer">
            {copy.footer.linkedin} ↗
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer border-0 bg-transparent p-0 text-inherit underline-offset-4 hover:underline"
          >
            {copied ? copy.contact.copiedEmail : copy.footer.email} {copied ? "✓" : "⧉"}
          </button>
        </div>
      </div>
      <p aria-live="polite" role="status" className="sr-only">
        {liveAnnouncement}
      </p>
    </footer>
  );
}