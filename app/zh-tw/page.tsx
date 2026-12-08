import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ProcessSteps from "@/components/ProcessSteps";
import FaqList from "@/components/FaqList";
import { Container, Eyebrow, H2 } from "@/components/Section";
import { twBenefits, twWho, twSteps, twFaqs, twMarquee } from "@/lib/twContent";

export const metadata: Metadata = {
  title: { absolute: "Purple Bear｜韓國品牌免費體驗 創作者招募" },
  description: "Purple Bear 招募台灣 Instagram、Threads 創作者，免費體驗韓國品牌產品，用你的風格分享真實心得。",
  alternates: { canonical: "./" },
};

export default function TwHome() {
  return (
    <>
      <section className="border-b-2 border-ink bg-sun">
        <Container className="grid items-end gap-10 pb-16 pt-12 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper-2 px-3.5 py-1.5 text-[14px] font-bold">
                <span className="h-2 w-2 rounded-full bg-red" /> 第一批創作者招募中
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 text-[clamp(2.6rem,6.4vw,5rem)] font-bold leading-[1.18]">
                韓國好物，
                <br />
                先用先分享。
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
                Purple Bear 連結韓國品牌與台灣創作者。免費體驗韓國品牌的產品，用你的風格分享真實的使用心得。
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/zh-tw/apply/" className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-4 text-base font-bold text-paper transition-transform hover:-translate-y-0.5">
                立即報名 <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
              <a href="#process" className="inline-flex items-center justify-center rounded-full border-2 border-ink px-7 py-4 text-base font-bold transition-colors hover:bg-ink hover:text-paper">
                合作流程
              </a>
            </Reveal>
          </div>
          <Reveal delay={200} className="rounded-3xl border-2 border-ink bg-paper-2 p-7">
            <p className="text-sm font-bold text-ink-2">我們在找這樣的你</p>
            <ul className="mt-4 space-y-3">
              {twWho.map((w) => (
                <li key={w} className="flex gap-3 font-bold leading-relaxed">
                  <span className="mt-0.5 text-plum" aria-hidden>✓</span>
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <Marquee words={twMarquee} />

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>創作者可以得到什麼</Eyebrow>
            <H2 className="mt-4 max-w-3xl">不用花錢，也能認識好用的韓國品牌。</H2>
          </Reveal>
          <div className="mt-12 border-b-2 border-ink">
            {twBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 80} className="grid gap-3 border-t-2 border-ink py-7 md:grid-cols-[120px_1fr_1.3fr] md:items-baseline md:gap-8 md:py-9">
                <span className="font-title text-[40px] font-bold leading-none text-plum md:text-[56px]">0{i + 1}</span>
                <h3 className="text-[20px] font-bold leading-[1.4] md:text-[24px]">{b.title}</h3>
                <p className="text-[16px] leading-[1.75] text-ink-2 md:text-[17px]">{b.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="scroll-mt-24 border-y-2 border-ink bg-paper-2 py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <Eyebrow>合作流程</Eyebrow>
              <H2 className="mt-4">從報名到完成合作，五個步驟。</H2>
              <p className="mt-5 max-w-sm text-[16px] leading-[1.75] text-ink-2 md:text-[17px]">發文次數與形式會在配對時先說明清楚，同意後才開始。</p>
              <Link href="/zh-tw/apply/" className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-plum px-7 py-4 font-bold text-white hover:bg-plum-dark">
                立即報名 <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>
          <ProcessSteps steps={twSteps} />
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <Eyebrow>常見問題</Eyebrow>
            <H2 className="mt-4">報名前想知道的事</H2>
            <Link href="/zh-tw/faq/" className="mt-5 inline-block font-bold hover:text-plum">查看所有問題 →</Link>
          </Reveal>
          <Reveal delay={100}>
            <FaqList items={twFaqs.slice(0, 4)} />
          </Reveal>
        </Container>
      </section>

      <section className="border-t-2 border-ink bg-plum py-14 text-white md:py-20">
        <Container>
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <H2 className="max-w-3xl">下一個分享韓國好物的，就是你。</H2>
              <p className="mt-5 max-w-md text-[17px] leading-[1.75] text-white/80">填寫報名表只要幾分鐘。有適合你的合作時，我們會主動聯繫你。</p>
            </div>
            <Link href="/zh-tw/apply/" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-ink bg-sun px-8 py-4 text-[17px] font-bold text-ink transition-transform hover:-translate-y-0.5 md:self-auto">
              立即報名 <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
