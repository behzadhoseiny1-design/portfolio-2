import Link from "next/link";
import type { PortfolioCopy } from "@/data/i18n";
import LanguageToggle from "@/components/ui/LanguageToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function SiteHeader({ copy }: { copy: PortfolioCopy }) {
  return (
    <header className="relative flex min-h-[92px] items-center justify-between border-b border-[#e6e4dc] px-[calc(clamp(16px,2vw,28px)+1px)] max-[620px]:h-auto max-[620px]:min-h-[72px] max-[620px]:flex-wrap max-[620px]:py-[13px_10px]">
      <Link className="inline-flex items-center gap-[10px] text-sm font-[650] tracking-[-0.035em] max-[620px]:gap-[7px] max-[620px]:text-xs" href="/" aria-label={copy.accessibility.homeLink}>
        <span className="grid size-8 place-items-center rounded-full bg-[#20231f] text-[15px] font-[750] tracking-[-0.08em] text-[#c6ee69] max-[620px]:size-[29px]">B.</span>
        <span>Behzad Dev</span>
      </Link>
      <nav className="flex items-center gap-9 max-[900px]:gap-5 max-[620px]:order-2 max-[620px]:w-full max-[620px]:justify-between max-[620px]:gap-3 max-[620px]:pt-3" aria-label={copy.navigation.mainLabel}>
        {copy.siteHeader.navigation.map((item) => (
          <Link className="py-1 text-xs font-medium text-[#777970] transition-colors hover:text-[#20231f] focus-visible:text-[#20231f] max-[620px]:py-1 max-[620px]:text-[11px]" href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
      <ThemeToggle copy={copy} />
      <LanguageToggle copy={copy} />
      <Link className="inline-flex items-center gap-[9px] rounded-full border border-[#e6e4dc] px-[13px] py-[10px] text-xs font-medium max-[620px]:px-[10px] max-[620px]:py-2 max-[620px]:text-[9px]" href="/contact">
        <span className="inline-block size-[7px] shrink-0 rounded-full bg-[#8ebc46] shadow-[0_0_0_3px_rgb(142_188_70_/_12%)]" />
        {copy.siteHeader.availability}
      </Link>
      </div>
    </header>
  );
}
