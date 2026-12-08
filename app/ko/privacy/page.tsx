import type { Metadata } from "next";
import PrivacyBody from "@/components/PrivacyBody";
import { Container, PageHero } from "@/components/Section";
import { privacyKo } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "퍼플베어 코퍼레이션이 상담 신청과 사이트 이용 과정에서 처리하는 개인정보와 그 보호 방법을 안내합니다.",
  alternates: { canonical: "./" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="정책" title="개인정보 처리방침" />
      <section className="pb-24 md:pb-32">
        <Container>
          <PrivacyBody
            intro="퍼플베어 코퍼레이션(이하 '퍼플베어')은 이용자의 개인정보를 소중히 다루며, 개인정보 보호법에 따라 아래와 같이 처리방침을 공개합니다."
            sections={privacyKo}
          />
        </Container>
      </section>
    </>
  );
}
