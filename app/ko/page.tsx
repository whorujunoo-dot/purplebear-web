import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import HeroVisual from "@/components/HeroVisual";
import ProcessSteps from "@/components/ProcessSteps";
import FaqList from "@/components/FaqList";
import ReportCTA from "@/components/ReportCTA";
import { KakaoReportLink, ContactLink } from "@/components/KakaoReportLink";
import { Container, Eyebrow, H2 } from "@/components/Section";
import { painPoints, services, steps, faqs, marqueeWords } from "@/lib/content";
import { getAllColumns } from "@/lib/columns";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "퍼플베어 코퍼레이션 | 대만 인플루언서 마케팅 에이전시" },
  description: site.description,
  alternates: { canonical: "./", types: { "application/rss+xml": [{ url: "/ko/columns/rss.xml", title: "퍼플베어 칼럼" }] } },
};

const btnPlum =
  "group inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-plum px-7 py-4 text-base font-bold text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-plum-dark";

export default function KoHome() {
  const columns = getAllColumns().slice(0, 3);
  return (
    <>
      {/* 첫 화면 */}
      <section className="overflow-hidden border-b-2 border-ink bg-plum text-white">
        <Container className="grid items-center gap-12 pb-16 pt-12 md:grid-cols-[1.3fr_1fr] md:gap-10 md:pb-24 md:pt-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border-2 border-white px-3.5 py-1.5 text-[14px] font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
                </span>
                지금 한국 브랜드 모집 중
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 text-[clamp(2.6rem,6.4vw,5rem)] font-bold leading-[1.12]">
                대만에서
                <br />
                팔리고 싶다면,
                <br />
                <span className="text-sun">현지의 목소리로.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.75] text-white/80 md:text-[19px]">
                퍼플베어는 대만 현지 인플루언서를 직접 모집하고 관리해, 한국 브랜드의 제품을 체험하고 대만 소비자에게 소개하게 합니다.              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/ko/contact/" className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-sun px-7 py-4 text-base font-bold text-ink transition-transform hover:-translate-y-0.5">
                상담 신청하기 <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
              <a href="#process" className="inline-flex items-center justify-center rounded-full border-2 border-white px-7 py-4 text-base font-bold transition-colors hover:bg-white hover:text-plum">
                진행 과정 보기
              </a>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <HeroVisual />
          </Reveal>
        </Container>
      </section>

      <Marquee words={marqueeWords} />

      {/* 핵심 숫자 */}
      <section>
        <Container className="px-0 md:px-8">
          <div className="grid border-x-0 border-b-2 border-ink sm:grid-cols-3 md:border-x-2">
            {[
              { k: "2021년부터", v: "운영자 대만 거주" },
              { k: "대만 현지", v: "인플루언서 모집·관리" },
              { k: "5단계", v: "신청부터 결과 보고까지" },
            ].map((s, i) => (
              <Reveal key={s.v} delay={i * 100} className={`p-7 md:p-10 ${i < 2 ? "border-b-2 border-ink sm:border-b-0 sm:border-r-2" : ""}`}>
                <p className="text-[44px] font-bold leading-none tracking-[-0.04em] md:text-[56px]">{s.k}</p>
                <p className="mt-3 text-[15px] font-bold text-ink-2">{s.v}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 고민 */}
      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>대만 진출의 고민</Eyebrow>
            <H2 className="mt-4 max-w-4xl">대만에 알리고 싶은데, 어디서부터 시작해야 할지 막막하셨나요?</H2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
            {painPoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="rounded-3xl border-2 border-ink bg-white p-7 transition-transform hover:-translate-y-1 md:p-8">
                <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">고민 {i + 1}</span>
                <h3 className="mt-4 text-[20px] font-bold leading-[1.35] tracking-[-0.02em] md:text-[24px]">{p.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.75] text-ink-2">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 서비스 */}
      <section className="border-y-2 border-ink bg-ink py-20 text-white md:py-28">
        <Container>
          <Reveal>
            <Eyebrow dark>퍼플베어가 하는 일</Eyebrow>
            <H2 className="mt-4 max-w-4xl">섭외부터 결과 보고까지, 대만 현지에서 대신 챙깁니다.</H2>
          </Reveal>
          <div className="mt-12 border-b-2 border-white/30 md:mt-16">
            {services.map((s, i) => (
              <Reveal key={s.no} delay={i * 80} className="grid gap-3 border-t-2 border-white/30 py-7 md:grid-cols-[120px_1fr_1.3fr] md:items-baseline md:gap-8 md:py-9">
                <span className="font-title text-[40px] font-bold leading-none text-sun md:text-[56px]">{s.no}</span>
                <h3 className="text-[20px] font-bold leading-[1.35] tracking-[-0.02em] md:text-[24px]">{s.title}</h3>
                <p className="text-[16px] leading-[1.75] text-white/70 md:text-[17px]">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 진행 과정 */}
      <section id="process" className="scroll-mt-24 py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <Eyebrow>진행 과정</Eyebrow>
              <H2 className="mt-4">신청만 하면, 나머지는 저희가.</H2>
              <p className="mt-5 max-w-sm text-[16px] leading-[1.75] text-ink-2 md:text-[17px]">
                브랜드가 준비할 것은 체험용 제품과 제품 소개 자료뿐입니다. 발송 방법은 상담 때 함께 정합니다.
              </p>
              <Link href="/ko/contact/" className={`${btnPlum} mt-8`}>상담 신청하기 <span aria-hidden>→</span></Link>
            </Reveal>
          </div>
          <ProcessSteps steps={steps} />
        </Container>
      </section>

      {/* 칼럼 미리보기 */}
      {columns.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <div className="flex items-end justify-between gap-6 border-b-2 border-ink pb-6">
              <Reveal>
                <Eyebrow>칼럼</Eyebrow>
                <H2 className="mt-4">대만 마케팅 이야기</H2>
              </Reveal>
              <Link href="/ko/columns/" className="hidden shrink-0 font-bold hover:text-plum sm:block">전체 보기 →</Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {columns.map((c, i) => (
                <Reveal key={c.slug} delay={i * 100}>
                  <Link href={`/ko/columns/${c.slug}/`} className="group block h-full rounded-3xl border-2 border-ink p-7 transition-transform hover:-translate-y-1">
                    <span className="inline-block rounded-full bg-plum-soft px-3 py-1 text-xs font-bold text-plum">{c.category}</span>
                    <h3 className="mt-4 text-[20px] font-bold leading-[1.35] tracking-[-0.02em] md:text-[24px] group-hover:text-plum">{c.title}</h3>
                    <p className="mt-3 line-clamp-3 leading-relaxed text-ink-2">{c.description}</p>
                    <p className="mt-6 text-sm font-bold text-ink-3">{c.date}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 업종별 보고서 받기 */}
      <section id="report" className="scroll-mt-24 pb-20 md:pb-28">
        <Container>
          <Reveal>
            <ReportCTA place="home" />
          </Reveal>
        </Container>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <Eyebrow>질문</Eyebrow>
            <H2 className="mt-4">궁금한 점이 있으신가요?</H2>
            <Link href="/ko/faq/" className="mt-5 inline-block font-bold hover:text-plum">질문 전체 보기 →</Link>
          </Reveal>
          <Reveal delay={100}>
            <FaqList items={faqs.slice(0, 4)} />
          </Reveal>
        </Container>
      </section>

      {/* 마지막 신청 유도 */}
      <section className="border-t-2 border-ink bg-plum py-14 text-white md:py-20">
        <Container>
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <H2 className="max-w-3xl">대만 소비자의 첫 반응,<br />먼저 확인해 보세요.</H2>
              <p className="mt-5 max-w-md text-[17px] leading-[1.75] text-white/80">양식 작성은 1분이면 끝납니다. 확인 후 남겨 주신 연락처로 연락드립니다.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <KakaoReportLink place="home_bottom" className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-[#FEE500] px-7 py-4 text-[17px] font-bold text-ink transition-transform hover:-translate-y-0.5">
                카카오톡으로 무료 보고서 받기
              </KakaoReportLink>
              <ContactLink place="home_bottom" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-sun px-7 py-4 text-[17px] font-bold text-ink transition-transform hover:-translate-y-0.5">
                상담 신청하기 <span aria-hidden>→</span>
              </ContactLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
