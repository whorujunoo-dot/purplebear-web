"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { dict, type Locale } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const accentBg = locale === "ko" ? "bg-plum text-white hover:bg-plum-dark" : "bg-sun text-ink hover:bg-sun-dark";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:h-[88px] md:px-8">
        <Link href={`${t.base}/`} aria-label={`${t.brand} ${t.home}`}>
          <Logo className="h-11 w-auto md:h-14" />
        </Link>

        <nav aria-label="main" className="hidden items-center gap-1 md:flex">
          {t.nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`px-3.5 py-2 text-[16px] font-bold transition-colors hover:text-plum ${isActive(n.href) ? "underline decoration-2 underline-offset-8" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href={t.switchTo.href} className="ml-2 rounded-full border-2 border-ink px-3 py-1.5 text-[14px] font-bold hover:bg-ink hover:text-white" lang={locale === "ko" ? "zh-Hant-TW" : "ko"}>
            {t.switchTo.label}
          </Link>
          <Link href={t.cta.href} className={`ml-3 rounded-full border-2 border-ink px-6 py-2.5 text-[16px] font-bold transition-transform hover:-translate-y-0.5 ${accentBg}`}>
            {t.cta.label}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href={t.switchTo.href} className="rounded-full border-2 border-ink px-2.5 py-1 text-[13px] font-bold">
            {t.switchTo.label}
          </Link>
          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-[3px] w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
            <span className={`absolute h-[3px] w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-paper transition-[max-height,opacity] duration-500 ease-[var(--ease-out-expo)] md:hidden ${open ? "max-h-[100svh] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav aria-label="mobile" className="flex h-[calc(100svh-74px)] flex-col px-5 pb-8 pt-2">
          <Link href={`${t.base}/`} className="border-b-2 border-ink py-4 text-3xl font-black tracking-[-0.03em]">{t.home}</Link>
          {t.nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b-2 border-ink py-4 text-3xl font-black tracking-[-0.03em]">
              {n.label}
            </Link>
          ))}
          <Link href={t.cta.href} className={`mt-auto rounded-full border-2 border-ink py-4 text-center text-lg font-bold ${accentBg}`}>
            {t.cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
