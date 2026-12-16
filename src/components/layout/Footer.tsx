// Shared closing area with social links, status, and a back-to-top shortcut; edit links in portfolio.ts.

import type { PortfolioCopy } from "@/data/i18n";

export default function Footer({ copy }: { copy: PortfolioCopy }) {
  return (
    <footer className="portfolio-footer ">
      <div className="portfolio-footer-top">
        <a className="portfolio-wordmark" href="#top">
          <span className="portfolio-mark" aria-hidden="true">B.</span>
          <span>{copy.profile.name}</span>
        </a>
        <p>{copy.profile.footerBlurb}</p>
        <a className="portfolio-back-top" href="#top">
          {copy.footer.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="portfolio-footer-bottom">
        <span>© {new Date().getFullYear().toLocaleString(copy.locale === "fa" ? "fa-IR" : "en-US", { useGrouping: false })} {copy.profile.name}</span>
        <span className="portfolio-footer-status">
          <span className="portfolio-status-dot" />
          {copy.profile.availability}
        </span>
        <div className="portfolio-footer-socials">
          <a href={copy.profile.github} target="_blank" rel="noreferrer">{copy.footer.github} ↗</a>
          <a href={copy.profile.linkedin} target="_blank" rel="noreferrer">{copy.footer.linkedin} ↗</a>
          <a href={`mailto:${copy.profile.email}`}>{copy.footer.email} ↗</a>
        </div>
      </div>
    </footer>
  );
}
