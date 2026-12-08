import type { Metadata } from "next";
import Link from "next/link";
import RootShell from "@/components/RootShell";
import Logo from "@/components/Logo";
import { Container } from "@/components/Section";

export const metadata: Metadata = { title: "404 | Purple Bear", robots: { index: false } };

// 최상위 틀이 셋(첫 화면·한국·대만)이라 없는 주소는 이 파일이 단독으로 그립니다.
export default function GlobalNotFound() {
  return (
    <RootShell lang="ko">
    <section className="py-24">
      <Container>
        <Logo />
        <p className="mt-16 text-sm font-bold text-red">404</p>
        <h1 className="mt-4 text-4xl font-black">페이지를 찾을 수 없습니다 · 找不到頁面</h1>
        <div className="mt-8 flex gap-3">
          <Link href="/ko/" className="rounded-full border-2 border-ink bg-plum px-6 py-3 font-bold text-white">한국어</Link>
          <Link href="/zh-tw/" className="rounded-full border-2 border-ink bg-sun px-6 py-3 font-bold">繁體中文</Link>
        </div>
      </Container>
    </section>
    </RootShell>
  );
}
