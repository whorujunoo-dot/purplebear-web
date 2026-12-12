"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dict, type Locale } from "@/lib/i18n";
import { KakaoReportLink, ContactLink } from "@/components/KakaoReportLink";

/** 모바일에서 일정 스크롤 이후 하단에 고정되는 신청 버튼 */
export default function MobileCTA({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname?.startsWith(t.cta.href.replace(/\/$/, ""))) return null;
  const cls = locale === "ko" ? "bg-plum text-white" : "bg-sun text-ink";
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden ${show ? "translate-y-0" : "translate-y-[120%]"}`}>
      {locale === "ko" ? (
        <div className="grid grid-cols-2 gap-2">
          <KakaoReportLink place="mobile_bar" className="flex items-center justify-center rounded-full border-2 border-ink bg-[#FEE500] px-2 py-4 text-[15px] font-bold text-ink">
            무료 보고서 받기
          </KakaoReportLink>
          <ContactLink place="mobile_bar" className={`flex items-center justify-center gap-1 rounded-full border-2 border-ink px-2 py-4 text-[15px] font-bold ${cls}`}>
            {t.cta.label} <span aria-hidden>→</span>
          </ContactLink>
        </div>
      ) : (
        <Link href={t.cta.href} className={`flex items-center justify-center gap-2 rounded-full border-2 border-ink py-4 text-base font-bold ${cls}`}>
          {t.cta.label} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}
