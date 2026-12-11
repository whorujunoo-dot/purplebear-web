import type { Metadata } from "next";
import InfluencerForm from "@/components/InfluencerForm";
import { Container, PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "創作者報名",
  description: "報名參加 Purple Bear 的韓國品牌體驗。有適合你的合作時，我們會主動與你聯繫。",
  alternates: { canonical: "./" },
};

export default function Apply() {
  return (
    <>
      <PageHero tone="sun" eyebrow="創作者報名" title={<>韓國品牌體驗，<br />現在就報名。</>} desc="填寫只要幾分鐘。有適合你的品牌合作時，我們會透過 Email 或 LINE 與你聯繫。" />
      <section className="py-14 md:py-20">
        <Container className="max-w-[860px]">
          <InfluencerForm />
        </Container>
      </section>
    </>
  );
}
