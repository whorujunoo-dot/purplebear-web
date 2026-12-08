import type { Metadata } from "next";
import PrivacyBody from "@/components/PrivacyBody";
import { Container, PageHero } from "@/components/Section";
import { privacyTw } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "隱私權政策",
  description: "說明 Purple Bear 在創作者報名與網站使用過程中如何蒐集、利用及保護你的個人資料。",
  alternates: { canonical: "./" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="政策" title="隱私權政策" tone="sun" />
      <section className="pb-24 md:pb-32">
        <Container>
          <PrivacyBody
            intro="Purple Bear 重視你的個人資料，依據台灣《個人資料保護法》說明以下事項。"
            sections={privacyTw}
          />
        </Container>
      </section>
    </>
  );
}
