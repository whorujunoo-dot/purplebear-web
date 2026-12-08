import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Container, Eyebrow, PageHero } from "@/components/Section";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "회사 소개",
  description: "퍼플베어 코퍼레이션은 대만 현지 인플루언서를 모집·관리해 한국 브랜드를 대만 소비자에게 소개하는 마케팅 에이전시입니다.",
  alternates: { canonical: "./" },
};

const principles = [
  { t: "현지에서 직접", d: "운영자가 대만에 살면서 이커머스를 운영합니다. 대만 소비자와 인플루언서를 현장에서 만납니다." },
  { t: "실제 사용 후기", d: "인플루언서가 제품을 직접 써 본 뒤 자신의 말로 소개합니다. 꾸며 낸 후기는 만들지 않습니다." },
  { t: "결과는 투명하게", d: "어떤 게시물이 올라갔고 반응이 어땠는지 그대로 정리해 전달합니다." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="회사 소개"
        title={<>한국과 대만 사이,<br />가장 가까운 연결.</>}
        desc="퍼플베어 코퍼레이션은 한국 브랜드를 대만 소비자에게 알리기 위해, 대만 현지 인플루언서를 책임지고 관리하는 마케팅 에이전시입니다."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.t} delay={i * 100} className="rounded-3xl border-2 border-ink bg-white p-8">
              <p className="text-[20px] font-bold leading-[1.35] tracking-[-0.02em] md:text-[24px]">{p.t}</p>
              <p className="mt-3 text-[16px] leading-[1.75] text-ink-2">{p.d}</p>
            </Reveal>
          ))}
        </Container>
      </section>
      <section className="border-y-2 border-ink bg-ink py-20 text-white md:py-28">
        <Container>
          <Reveal>
            <Eyebrow dark>우리가 하는 일</Eyebrow>
          </Reveal>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {services.map((s, i) => (
              <Reveal as="li" key={s.no} delay={i * 60} className="grid gap-2 py-7 md:grid-cols-[120px_280px_1fr] md:gap-8">
                <span className="text-sm font-bold text-plum-soft/70">{s.no}</span>
                <span className="text-xl font-bold">{s.title}</span>
                <span className="leading-relaxed text-white/65">{s.desc}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <section className="py-20 text-center md:py-28">
        <Container>
          <p className="font-title text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.35]">대만 진출, 첫걸음을 함께하겠습니다.</p>
          <Link href="/ko/contact/" className="mt-8 inline-flex rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">
            무료로 신청하기 →
          </Link>
        </Container>
      </section>
    </>
  );
}
