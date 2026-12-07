"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** 모바일에서 일정 스크롤 이후 하단에 고정되는 신청 버튼 */
export default function MobileCTA() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname?.startsWith("/contact")) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden ${
        show ? "translate-y-0" : "translate-y-[120%]"
      }`}
    >
      <Link
        href="/contact/"
        className="flex items-center justify-center gap-2 rounded-full bg-plum py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(91,43,214,0.7)]"
      >
        무료로 신청하기 <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
