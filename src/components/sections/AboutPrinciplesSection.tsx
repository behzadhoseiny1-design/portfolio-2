// Short profile and guiding principles; edit the story and principles in portfolio.ts.

import type { PortfolioCopy } from "@/data/i18n";
import Reveal from "@/components/motion/Reveal";

export default function AboutPrinciplesSection({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="portfolio-about p-12" id="about" aria-labelledby="about-title">
      <div className="portfolio-container">
        <div className="portfolio-about-story" id="intro">
          <Reveal className="portfolio-about-art">
            <div className="portfolio-about-orb" />
            <span className="portfolio-about-art-title">{copy.aboutPage.artTitle}</span>
            <span className="portfolio-about-art-caption">{copy.aboutPage.artCaption}</span>
          </Reveal>
          <Reveal className="portfolio-about-copy" delay={0.1}>
            <p className="portfolio-eyebrow">{copy.about.eyebrow}</p>
            <h2 id="about-title">{copy.about.heading}<span>.</span></h2>
            {copy.profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="portfolio-text-link" href="#contact">
              {copy.about.link} <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <div className="portfolio-principles">
          <Reveal className="portfolio-section-heading">
            <div>
              <p className="portfolio-eyebrow">{copy.about.principlesEyebrow}</p>
              <h2>{copy.about.principlesHeading}<span>.</span></h2>
            </div>
          </Reveal>
          <div className="portfolio-principle-grid">
            {copy.about.principles.map((principle, index) => (
              <Reveal className="portfolio-principle" delay={index * 0.06} key={principle.number}>
                <span className="portfolio-principle-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
