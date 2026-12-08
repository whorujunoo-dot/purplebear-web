import type { Metadata } from "next";
import Link from "next/link";
import FaqList, { faqJsonLd } from "@/components/FaqList";
import { Container, PageHero } from "@/components/Section";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description: "퍼플베어 대만 인플루언서 체험 서비스의 비용, 참여 가능한 제품, 진행 일정, 결과 보고에 대한 질문과 답변입니다.",
  alternates: { canonical: "./" },
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <PageHero eyebrow="질문" title="자주 묻는 질문" desc="여기에 없는 질문은 문의 양식으로 남겨 주세요." />
      <section className="pb-24 md:pb-32">
        <Container className="max-w-[900px]">
          <FaqList items={faqs} />
          <Link href="/ko/contact/" className="mt-12 inline-flex rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">
            다른 질문 남기기 →
          </Link>
        </Container>
      </section>
    </>
  );
}
