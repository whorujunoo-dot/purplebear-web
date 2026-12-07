"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        open
          ? "bg-paper"
          : scrolled
          ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-[72px] md:px-8">
        <Link href="/" aria-label="퍼플베어 홈">
          <Logo />
        </Link>

        <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:bg-paper-2 ${
                isActive(n.href) ? "text-ink" : "text-ink-2"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="ml-3 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-plum"
          >
            무료로 신청하기
          </Link>
        </nav>

        <button
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
          <span className={`absolute h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-[var(--ease-out-expo)] md:hidden ${
          open ? "max-h-[100svh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="모바일 메뉴" className="flex h-[calc(100svh-64px)] flex-col px-5 pb-8 pt-4">
          <Link href="/" className="border-b border-line py-4 text-2xl font-bold">홈</Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b border-line py-4 text-2xl font-bold">
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="mt-auto rounded-full bg-plum py-4 text-center text-lg font-semibold text-white"
          >
            무료로 신청하기
          </Link>
        </nav>
      </div>
    </header>
  );
}
