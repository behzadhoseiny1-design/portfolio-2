// Root document, optimized site typography, global motion preference, and SEO metadata.
export const instant = false;

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import { MotionConfig } from "framer-motion";
import Script from "next/script";
import AppProviders from "@/components/providers/AppProviders";
import { getRequestLocale } from "@/data/locale";
import "./globals.css";
import "./portfolio.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  title: {
    default: "Behzad Dev | Front-end Developer · توسعه‌دهنده فرانت‌اند",
    template: "%s | Behzad Dev",
  },
  description:
    "Selected work and the story behind Behzad's responsive websites, built with WordPress, React, and Next.js. نمونه‌کارها و مسیر کاری بهزاد در ساخت سایت‌های واکنش‌گرا.",
  openGraph: {
    title: "Behzad Dev | Front-end Developer",
    description:
      "Selected work and the story behind Behzad's responsive websites.",
    type: "website",
    siteName: "Behzad Dev",
    locale: "fa_IR",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const initialLocale = await getRequestLocale();
  const isRtl = initialLocale === "fa";

  return (
    <html
      lang={initialLocale}
      dir={isRtl ? "rtl" : "ltr"}
      suppressHydrationWarning
      className="scroll-pt-24 scroll-smooth max-[620px]:scroll-pt-[4.5rem] motion-reduce:scroll-auto"
    >
      <head>
        <Script id="portfolio-locale-init" strategy="beforeInteractive">
          {`try { var match = document.cookie.match(/(?:^|; )portfolio-locale=(fa|en)(?:;|$)/); if (match) { document.documentElement.lang = match[1]; document.documentElement.dir = match[1] === "fa" ? "rtl" : "ltr"; } } catch (error) { console.error("Could not initialize the saved language preference.", error); }`}
        </Script>
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} ${vazirmatn.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <div className="root isolate min-h-screen">
          <AppProviders initialLocale={initialLocale}>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </AppProviders>
        </div>
      </body>
    </html>
  );
}