import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Container, PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "創作者心得",
  description: "參與 Purple Bear 韓國品牌體驗的台灣創作者心得。",
  alternates: { canonical: "./" },
};

export default function TwReviews() {
  return (
    <>
      <PageHero tone="sun" eyebrow="創作者心得" title="創作者的真實心得" />
      <section className="py-14 md:py-20">
        <Container>
          <Reveal className="rounded-[2rem] border-2 border-dashed border-ink bg-paper-2 px-7 py-16 text-center md:py-24">
            <p className="text-sm font-bold text-red">第一批創作者招募中</p>
            <p className="mx-auto mt-4 max-w-xl font-title text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.35]">現在報名，你就有機會成為我們的第一批分享者。</p>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-2">體驗結束後，經創作者同意，我們會在這裡分享他們的真實心得。我們不會刊登虛構的心得。</p>
            <Link href="/zh-tw/apply/" className="mt-8 inline-flex rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">立即報名 →</Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
