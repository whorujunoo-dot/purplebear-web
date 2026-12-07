import Link from "next/link";
import { Container } from "@/components/Section";

export default function NotFound() {
  return (
    <section className="pb-32 pt-40">
      <Container>
        <p className="text-sm font-semibold text-plum">404</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em]">페이지를 찾을 수 없습니다.</h1>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-white">홈으로</Link>
      </Container>
    </section>
  );
}
