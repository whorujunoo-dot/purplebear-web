import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Container, PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "關於我們",
  description: "Purple Bear Corporation 是連結韓國品牌與台灣創作者的行銷公司，團隊就在台灣。",
  alternates: { canonical: "./" },
};

const points = [
  { t: "團隊在台灣", d: "我們住在台灣，也在台灣經營電商，了解台灣消費者與創作者。" },
  { t: "只做真實分享", d: "創作者親自使用產品後，用自己的話介紹。我們不寫虛構的心得。" },
  { t: "合作前說清楚", d: "發文次數、形式與時程，都會在合作前說明清楚。" },
];

export default function TwAbout() {
  return (
    <>
      <PageHero
        tone="sun"
        eyebrow="關於我們"
        title={<>連結韓國品牌<br />與台灣創作者。</>}
        desc="Purple Bear Corporation 為韓國品牌媒合合適的台灣創作者，讓更多台灣人透過真實的分享，認識更多韓國品牌。"
      />
      <section className="py-14 md:py-20">
        <Container className="grid gap-5 md:grid-cols-3">
          {points.map((p, i) => (
            <Reveal key={p.t} delay={i * 100} className="rounded-3xl border-2 border-ink bg-paper-2 p-8">
              <p className="text-[20px] font-bold leading-[1.4] md:text-[24px]">{p.t}</p>
              <p className="mt-3 leading-relaxed text-ink-2">{p.d}</p>
            </Reveal>
          ))}
        </Container>
      </section>
      <section className="border-t-2 border-ink bg-plum py-16 text-center text-white md:py-24">
        <Container>
          <p className="font-title text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.35]">一起把韓國好物介紹給更多台灣人。</p>
          <Link href="/zh-tw/apply/" className="mt-8 inline-flex rounded-full border-2 border-ink bg-sun px-7 py-4 font-bold text-ink">立即報名 →</Link>
        </Container>
      </section>
    </>
  );
}
