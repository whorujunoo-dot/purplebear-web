import type { Metadata } from "next";
import Link from "next/link";
import FaqList, { faqJsonLd } from "@/components/FaqList";
import { Container, PageHero } from "@/components/Section";
import { twFaqs } from "@/lib/twContent";

export const metadata: Metadata = {
  title: "常見問題",
  description: "關於 Purple Bear 韓國品牌體驗：費用、粉絲人數、發文次數、酬勞等常見問題。",
  alternates: { canonical: "./" },
};

export default function TwFaq() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(twFaqs)) }} />
      <PageHero tone="sun" eyebrow="常見問題" title="常見問題" desc="沒有找到答案的話，歡迎在報名表裡留言。" />
      <section className="py-14 md:py-20">
        <Container className="max-w-[900px]">
          <FaqList items={twFaqs} />
          <Link href="/zh-tw/apply/" className="mt-12 inline-flex rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">立即報名 →</Link>
        </Container>
      </section>
    </>
  );
}
