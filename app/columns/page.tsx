import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Container, PageHero } from "@/components/Section";
import { getAllColumns } from "@/lib/columns";

export const metadata: Metadata = {
  title: "칼럼 | 대만 마케팅 소식과 트렌드",
  description: "대만 인플루언서 마케팅, 대만 소비자 트렌드, 대만 진출 준비에 필요한 정보를 정리합니다.",
  alternates: { canonical: "./" },
};

export default function ColumnsPage() {
  const columns = getAllColumns();
  return (
    <>
      <PageHero eyebrow="칼럼" title="대만 마케팅 이야기" desc="대만 시장 소식과 인플루언서 마케팅 흐름을 한국 브랜드의 눈높이로 정리합니다." />
      <section className="pb-24 md:pb-32">
        <Container>
          {columns.length === 0 ? (
            <p className="text-ink-2">첫 칼럼을 준비하고 있습니다.</p>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {columns.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={Math.min(i, 4) * 60}>
                  <Link href={`/columns/${c.slug}/`} className="group grid gap-3 py-8 md:grid-cols-[160px_1fr_auto] md:items-baseline md:gap-10 md:py-10">
                    <span className="text-sm font-semibold text-plum">{c.category}</span>
                    <span>
                      <span className="block text-2xl font-bold leading-snug tracking-[-0.025em] transition-colors group-hover:text-plum md:text-3xl">{c.title}</span>
                      <span className="mt-3 block max-w-2xl leading-relaxed text-ink-2">{c.description}</span>
                    </span>
                    <time className="text-sm text-ink-3" dateTime={c.date}>{c.date}</time>
                  </Link>
                </Reveal>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
