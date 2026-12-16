import Link from "next/link";
import type { PortfolioCopy } from "@/data/i18n";

export default function SiteFooter({ copy }: { copy: PortfolioCopy }) {
  return (
    <footer className="flex min-h-[92px] items-center justify-between gap-5 border-t border-[#e6e4dc] px-[calc(clamp(16px,2vw,28px)+1px)] max-[620px]:min-h-[78px] max-[620px]:flex-wrap max-[620px]:gap-[9px] max-[620px]:py-[15px] ">
      <Link className="inline-flex items-center gap-[10px] text-xs font-[650] tracking-[-0.035em] max-[620px]:gap-[7px]" href="/">
        <span className="grid size-[27px] place-items-center rounded-full bg-[#20231f] text-[13px] font-[750] tracking-[-0.08em] text-[#c6ee69]">B.</span>
        <span>Behzad Dev</span>
      </Link>
      <p className="text-[10px] text-[#777a72] max-[620px]:order-3 max-[620px]:m-0 max-[620px]:w-full">{copy.siteHeader.footerNote}</p>
      <a className="inline-flex items-center gap-2 text-[10px] text-[#777a72]" href="#top">
        {copy.footer.backToTop} <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
