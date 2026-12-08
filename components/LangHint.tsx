"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

/** 브라우저 언어가 현재 페이지와 다르면 다른 버전으로 갈지 한 번 묻습니다(자동 이동은 하지 않음). */
export default function LangHint({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("pb-lang-hint") === "off") return;
    const l = (navigator.language || "").toLowerCase();
    if (locale === "ko" && (l.startsWith("zh-tw") || l.startsWith("zh-hant") || l === "zh-hk")) setShow(true);
    if (locale === "zh-tw" && l.startsWith("ko")) setShow(true);
  }, [locale]);
  if (!show) return null;
  const close = () => {
    localStorage.setItem("pb-lang-hint", "off");
    setShow(false);
  };
  const other = locale === "ko"
    ? { href: "/zh-tw/", text: "你是台灣創作者嗎？前往中文頁面", lang: "zh-Hant-TW" }
    : { href: "/ko/", text: "한국 브랜드이신가요? 한국어 페이지로 이동", lang: "ko" };
  return (
    <div className="border-b-2 border-ink bg-sun-soft" lang={other.lang}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-2.5 text-sm font-bold md:px-8">
        <Link href={other.href} onClick={close} className="underline underline-offset-4">{other.text} →</Link>
        <button type="button" onClick={close} aria-label="close" className="px-2 text-lg leading-none">×</button>
      </div>
    </div>
  );
}
