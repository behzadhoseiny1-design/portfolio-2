// Site navigation and compact mobile menu; edit links and spacing in this component and portfolio.css.

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { motionConfig } from "@/components/motion/motionConfig";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageToggle from "@/components/ui/LanguageToggle";
import type { PortfolioCopy } from "@/data/i18n";

export default function Navbar({ copy }: { copy: PortfolioCopy }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = [
    { href: "#work", label: copy.navigation.work },
    { href: "#services", label: copy.navigation.services },
    { href: "#about", label: copy.navigation.about },
    { href: "#contact", label: copy.navigation.contact },
  ];

  return (
    <motion.header
      animate={{ opacity: 1, y: 0 }}
      className="portfolio-header"
      initial={{ opacity: 0, y: -14 }}
      transition={{
        duration: motionConfig.duration.slow,
        ease: motionConfig.entranceEase,
      }}
    >
      <div className="portfolio-header-inner ">
        <Link
          className="portfolio-wordmark "
          href="#top"
          aria-label={copy.accessibility.homeLink}
        >
          <span className="portfolio-mark" aria-hidden="true">B.</span>
          <span>{copy.profile.name}</span>
        </Link>

        <nav className="portfolio-nav" aria-label={copy.navigation.mainLabel}>
          {navigation.map((item) => (
            <Link className="portfolio-nav-link" href={item.href} key={item.href}>
              {item.label}
              <span className="portfolio-nav-indicator" />
            </Link>
          ))}
        </nav>

        <a className="portfolio-availability" href="#contact">
          <span className="portfolio-status-dot" />
          {copy.profile.availability}
        </a>
        <ThemeToggle copy={copy} />
        <LanguageToggle copy={copy} />

        <button
          className="portfolio-menu-button"
          type="button"
          aria-label={menuOpen ? copy.accessibility.closeMenu : copy.accessibility.openMenu}
          aria-expanded={menuOpen}
          aria-controls="portfolio-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="portfolio-mobile-menu"
            className="portfolio-mobile-menu"
            aria-label={copy.navigation.mobileLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: motionConfig.duration.fast,
              ease: motionConfig.ease,
            }}
          >
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
