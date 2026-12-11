import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Container, PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "문의하기 · 상담 신청",
  description: "대만 인플루언서 체험 상담 신청. 브랜드와 제품 정보를 남겨 주시면 확인 후 연락드립니다.",
  alternates: { canonical: "./" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="문의하기"
        title={<>대만 인플루언서 체험,<br />상담을 신청하세요.</>}
        desc="작성은 1분이면 충분합니다. 남겨 주신 정보를 확인한 뒤 연락드립니다."
      />
      <section className="pb-24 md:pb-32">
        <Container className="max-w-[860px]">
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
