// Homepage composition; section components keep each content block independently editable.

import { Suspense } from "react";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PlatformIntroSection from "@/components/sections/PlatformIntroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WorkflowSection from "@/components/sections/WorkflowSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import AboutPrinciplesSection from "@/components/sections/AboutPrinciplesSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import { portfolioContent } from "@/data/i18n";
import { getRequestLocale } from "@/data/locale";
import LanguageContentTransition from "@/components/LanguageContentTransition";

export default function Home() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-background" />}>
      <LocalizedHome />
    </Suspense>
  );
}

async function LocalizedHome() {
  const locale = await getRequestLocale();
  const copy = portfolioContent[locale];

 
return (
  <div
    className="portfolio-shell mx-auto w-[min(calc(100%-64px),1440px)] text-foreground max-[760px]:w-[calc(100%-40px)] max-[500px]:w-[calc(100%-36px)] [&_*:focus-visible]:outline-2 [&_*:focus-visible]:outline-offset-4 [&_*:focus-visible]:outline-[#718a42]"
    id="top"
  >
    <LanguageContentTransition>
      <a className="portfolio-skip-link" href="#main">
        {copy.navigation.skipToContent}
      </a>

      <main id="main">
        <div className="portfolio-container">
          <HeroSection copy={copy} />
        </div>
        <PlatformIntroSection copy={copy} />
        <SelectedWorkSection copy={copy} />
        <ServicesSection copy={copy} />
        <WorkflowSection copy={copy} />
        <AboutPrinciplesSection copy={copy} />
        <FaqSection copy={copy} />
        <ContactCtaSection copy={copy} />
      </main>

      <Footer copy={copy} />
    </LanguageContentTransition>
  </div>
);

}
