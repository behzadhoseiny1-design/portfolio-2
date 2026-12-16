import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import type { PortfolioCopy } from "@/data/i18n";

export default function PageShell({ children, copy }: { children: ReactNode; copy: PortfolioCopy }) {
  return (
    <>
      <a className="portfolio-skip-link" href="#main">{copy.navigation.skipToContent}</a>
      <div id="top" className="site-frame mx-auto w-[min(calc(100%-64px),1440px)] max-[760px]:w-[calc(100%-40px)] max-[500px]:w-[calc(100%-36px)] [&_*:focus-visible]:outline-2 [&_*:focus-visible]:outline-offset-4 [&_*:focus-visible]:outline-[#718a42]">
        <SiteHeader copy={copy} />
        <main id="main">{children}</main>
        <SiteFooter copy={copy} />
      </div>
    </>
  );
}
