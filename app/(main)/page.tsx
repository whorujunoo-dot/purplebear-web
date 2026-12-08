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
      <Container className="flex w-full flex-col items-center pb-10 pt-12 text-center md:pb-14 md:pt-16">
        <Logo className="h-auto w-[min(80vw,560px)]" />
        <h1 className="mt-6 !font-sans text-[16px] font-bold !tracking-normal text-ink-2 md:text-[18px]">한국 브랜드 × 대만 인플루언서 마케팅 에이전시</h1>
      </Container>

      <div className="grid flex-1 border-t-2 border-ink md:grid-cols-2">
        <Link
          href="/ko/"
          lang="ko"
          className="group flex min-h-[260px] flex-col justify-between gap-8 border-b-2 border-ink bg-plum px-5 py-8 text-white md:min-h-[340px] md:border-b-0 md:border-r-2 md:px-10 md:py-10"
        >
          <span className="text-[15px] font-bold">한국 브랜드 →</span>
          <span className="font-title text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.15]">
            대만에서
            <br />
            팔리고 싶다면.
          </span>
          <span className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border-2 border-white px-6 py-3 font-bold transition-colors group-hover:bg-white group-hover:text-plum">
              한국 페이지로
            </span>
            <span className="text-[15px] text-white/75">대만 인플루언서 체험 · 참여 비용 0원</span>
          </span>
        </Link>
        <Link
          href="/zh-tw/"
          lang="zh-Hant-TW"
          className="group flex min-h-[260px] flex-col justify-between gap-8 bg-sun px-5 py-8 text-ink md:min-h-[340px] md:px-10 md:py-10"
        >
          <span className="text-[15px] font-bold">台灣創作者 →</span>
          <span className="font-title text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.2]">
            韓國好物，
            <br />
            先用先分享。
          </span>
          <span className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border-2 border-ink px-6 py-3 font-bold transition-colors group-hover:bg-ink group-hover:text-sun">
              前往中文頁面
            </span>
            <span className="text-[15px] text-ink-2">免費體驗韓國品牌 · 創作者招募中</span>
          </span>
        </Link>
      </div>

      <Marquee words={["회사 소개", "칼럼", "대만 마케팅 소식", "마케팅 트렌드", "질문", "후기", "문의하기"]} />
    </div>
  );
}
