import Link from "next/link";
import Logo from "@/components/Logo";
import { Container } from "@/components/Section";

export default function NotFound() {
  return (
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
  );
}
