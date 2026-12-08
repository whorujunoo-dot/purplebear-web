import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import Marquee from "@/components/Marquee";
import { Container } from "@/components/Section";

export const metadata: Metadata = {
  title: { absolute: "퍼플베어 코퍼레이션 | 한국 브랜드 × 대만 인플루언서" },
  description: "한국 브랜드에는 대만 인플루언서 체험 마케팅을, 대만 창작자에게는 한국 브랜드 무료 체험을 연결하는 퍼플베어 코퍼레이션(Purple Bear). 台灣創作者：免費體驗韓國品牌。",
  alternates: { canonical: "./" },
};

export default function Gate() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <header className="border-b-2 border-ink">
        <Container className="flex h-16 items-center justify-between md:h-[72px]">
          <Logo className="h-8 w-auto md:h-9" />
          <span className="text-sm font-bold">KR ⇄ TW</span>
        </Container>
      </header>

      <Container className="w-full">
        <p
          className="font-logo select-none pt-6 text-[clamp(5rem,19vw,17rem)] font-extrabold leading-[0.82] tracking-[-0.075em] md:pt-8"
          aria-hidden="true"
        >
          KR<span className="text-plum">⇄</span>TW
        </p>
        <div className="mt-4 flex flex-wrap justify-between gap-2 border-b-2 border-ink pb-4 text-sm font-bold md:text-[15px]">
          <h1>한국 브랜드 × 대만 인플루언서 마케팅 에이전시</h1>
          <span>퍼플베어 코퍼레이션 · Purple Bear</span>
        </div>
      </Container>

      <div className="grid flex-1 md:grid-cols-2">
        <Link
          href="/ko/"
          lang="ko"
          className="group flex min-h-[260px] flex-col justify-between gap-8 border-b-2 border-ink bg-plum px-5 py-8 text-white md:min-h-[340px] md:border-b-0 md:border-r-2 md:px-10 md:py-10"
        >
          <span className="text-sm font-bold">한국 브랜드 →</span>
          <span className="text-[clamp(2.25rem,4.6vw,4rem)] font-black leading-[1.02] tracking-[-0.055em]">
            대만에서
            <br />
            팔리고 싶다면.
          </span>
          <span className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border-2 border-white px-6 py-3 font-bold transition-colors group-hover:bg-white group-hover:text-plum">
              한국 페이지로
            </span>
            <span className="text-sm text-white/75">대만 인플루언서 체험 · 참여 비용 0원</span>
          </span>
        </Link>
        <Link
          href="/zh-tw/"
          lang="zh-Hant-TW"
          className="group flex min-h-[260px] flex-col justify-between gap-8 bg-sun px-5 py-8 text-ink md:min-h-[340px] md:px-10 md:py-10"
        >
          <span className="text-sm font-bold">台灣創作者 →</span>
          <span className="text-[clamp(2.25rem,4.6vw,4rem)] font-black leading-[1.08] tracking-[-0.03em]">
            韓國好物，
            <br />
            先用先分享。
          </span>
          <span className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border-2 border-ink px-6 py-3 font-bold transition-colors group-hover:bg-ink group-hover:text-sun">
              前往中文頁面
            </span>
            <span className="text-sm text-ink-2">免費體驗韓國品牌 · 創作者招募中</span>
          </span>
        </Link>
      </div>

      <Marquee words={["회사 소개", "칼럼", "대만 마케팅 소식", "마케팅 트렌드", "질문", "후기", "문의하기"]} />
    </div>
  );
}
