import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Container, PageHero } from "@/components/Section";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "후기",
  description: "퍼플베어와 함께 대만 인플루언서 체험을 진행한 한국 브랜드의 후기입니다.",
  alternates: { canonical: "./" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="후기" title="브랜드가 직접 전하는 이야기" />
      <section className="pb-24 md:pb-32">
        <Container>
          {reviews.length === 0 ? (
            <Reveal className="rounded-[2rem] border-2 border-dashed border-ink bg-white px-7 py-16 text-center md:py-24">
              <p className="text-sm font-semibold text-plum">첫 후기를 준비하고 있습니다</p>
              <p className="mx-auto mt-4 max-w-xl text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.35] tracking-[-0.03em]">
                지금 신청하시는 브랜드가 퍼플베어의 첫 번째 사례가 됩니다.
              </p>
              <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-2">
                체험이 끝나면 결과와 브랜드의 이야기를 이곳에 소개합니다. 꾸며 낸 후기는 올리지 않습니다.
              </p>
              <Link href="/ko/contact/" className="mt-8 inline-flex rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">
                첫 사례 브랜드로 신청하기 →
              </Link>
            </Reveal>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {reviews.map((r, i) => (
                <Reveal key={r.brand} delay={(i % 2) * 100} className="rounded-3xl border-2 border-ink bg-white p-8">
                  <p className="text-sm font-semibold text-plum">{r.category}</p>
                  <blockquote className="mt-4 text-xl font-semibold leading-relaxed tracking-[-0.02em]">“{r.quote}”</blockquote>
                  {r.result && <p className="mt-4 text-ink-2">{r.result}</p>}
                  <p className="mt-6 text-sm text-ink-3">{r.brand}</p>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
