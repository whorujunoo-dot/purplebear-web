import Link from "next/link";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import HeroVisual from "@/components/HeroVisual";
import ProcessSteps from "@/components/ProcessSteps";
import FaqList from "@/components/FaqList";
import { Container, Eyebrow } from "@/components/Section";
import { painPoints, services, steps, faqs, marqueeWords } from "@/lib/content";
import { getAllColumns } from "@/lib/columns";

export default function Home() {
  const columns = getAllColumns().slice(0, 3);
  return (
    <>
      {/* 첫 화면 */}
      <section className="relative overflow-hidden pb-16 pt-28 md:pb-28 md:pt-40">
        <Container className="grid items-center gap-14 md:grid-cols-[1.25fr_1fr] md:gap-10">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-plum opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-plum" />
                </span>
                지금 한국 브랜드 모집 중
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-[clamp(2.5rem,7.2vw,5.6rem)] font-extrabold leading-[1.08] tracking-[-0.045em]">
                한국 브랜드를
                <br />
                <span className="text-plum">대만 인플루언서</span>의
                <br />
                목소리로.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
                퍼플베어는 대만 현지 인플루언서를 직접 모집하고 관리해, 한국 브랜드의 제품을 체험하고 대만 소비자에게 소개하게 합니다.{" "}
                <strong className="font-semibold text-ink">이번 모집은 비용 없이 참여할 수 있습니다.</strong>
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact/"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-plum px-7 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-dark hover:shadow-[0_14px_30px_-12px_rgba(91,43,214,0.8)]"
              >
                무료로 신청하기
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-white px-7 py-4 text-base font-semibold transition-colors hover:border-ink"
              >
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
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {[
            { k: "0원", v: "브랜드 참여 비용" },
            { k: "대만 현지", v: "인플루언서 모집·관리" },
            { k: "5단계", v: "신청부터 결과 보고까지" },
          ].map((s, i) => (
            <Reveal key={s.v} delay={i * 100} className="bg-paper p-8 md:p-10">
              <p className="text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">{s.k}</p>
              <p className="mt-2 text-ink-2">{s.v}</p>
            </Reveal>
          ))}
          </div>
        </Container>
      </section>

      {/* 고민 */}
      <section className="py-16 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>대만 진출의 고민</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.4vw,3.25rem)] font-extrabold leading-[1.2] tracking-[-0.035em]">
              대만 소비자에게 알리고 싶은데,
              <br className="hidden sm:block" /> 어디서부터 시작해야 할지 막막하셨나요?
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
            {painPoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="rounded-3xl border border-line bg-white p-7 md:p-8">
                <span className="text-sm font-bold text-ink-3">고민 {i + 1}</span>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 서비스 (어두운 구역) */}
      <section className="bg-night py-20 text-white md:py-32">
        <Container>
          <Reveal>
            <Eyebrow dark>퍼플베어가 하는 일</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.4vw,3.25rem)] font-extrabold leading-[1.2] tracking-[-0.035em]">
              섭외부터 결과 보고까지,
              <br />
              대만 현지에서 대신 챙깁니다.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:mt-16 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.no} delay={(i % 2) * 100} className="group bg-night p-8 transition-colors duration-500 hover:bg-[#1d1a24] md:p-10">
                <span className="text-sm font-bold text-plum-soft/70">{s.no}</span>
                <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em] md:text-[1.75rem]">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/65">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 진행 과정 */}
      <section id="process" className="scroll-mt-20 py-20 md:py-32">
        <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <Eyebrow>진행 과정</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3.25rem)] font-extrabold leading-[1.2] tracking-[-0.035em]">
                신청만 하면,
                <br />
                나머지는 저희가.
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-ink-2">
                브랜드가 준비할 것은 체험용 제품과 제품 소개 자료뿐입니다. 발송 방법은 상담 때 함께 정합니다.
              </p>
            </Reveal>
          </div>
          <ProcessSteps steps={steps} />
        </Container>
      </section>

      {/* 왜 무료인가 */}
      <section className="py-16 md:py-24">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-plum px-7 py-14 text-white md:px-16 md:py-20">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" aria-hidden="true" />
            <div className="absolute -bottom-32 right-24 h-72 w-72 rounded-full bg-white/5" aria-hidden="true" />
            <p className="text-sm font-semibold text-white/70">왜 무료인가요?</p>
            <p className="relative mt-5 max-w-3xl text-[clamp(1.5rem,3.4vw,2.5rem)] font-bold leading-[1.35] tracking-[-0.03em]">
              퍼플베어는 이제 막 출발한 에이전시입니다. 함께하는 브랜드와 실제 사례를 만들기 위해, 이번 모집은 비용을 받지 않습니다.
            </p>
            <p className="relative mt-6 max-w-2xl leading-relaxed text-white/75">
              결과를 사례로 소개할 때는 반드시 브랜드의 동의를 먼저 받습니다.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 칼럼 미리보기 */}
      {columns.length > 0 && (
        <section className="py-16 md:py-24">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <Reveal>
                <Eyebrow>칼럼</Eyebrow>
                <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold tracking-[-0.035em]">대만 마케팅 이야기</h2>
              </Reveal>
              <Link href="/columns/" className="hidden shrink-0 font-semibold text-ink-2 hover:text-plum sm:block">
                전체 보기 →
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {columns.map((c, i) => (
                <Reveal key={c.slug} delay={i * 100}>
                  <Link href={`/columns/${c.slug}/`} className="group block h-full rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(23,22,26,0.35)]">
                    <p className="text-sm font-semibold text-plum">{c.category}</p>
                    <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em] group-hover:text-plum">{c.title}</h3>
                    <p className="mt-3 line-clamp-3 leading-relaxed text-ink-2">{c.description}</p>
                    <p className="mt-6 text-sm text-ink-3">{c.date}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 자주 묻는 질문 */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <Eyebrow>자주 묻는 질문</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] font-extrabold leading-[1.2] tracking-[-0.035em]">궁금한 점이 있으신가요?</h2>
            <Link href="/faq/" className="mt-5 inline-block font-semibold text-ink-2 hover:text-plum">질문 전체 보기 →</Link>
          </Reveal>
          <Reveal delay={100}>
            <FaqList items={faqs.slice(0, 4)} />
          </Reveal>
        </Container>
      </section>

      {/* 마지막 신청 유도 */}
      <section className="pb-24 pt-8 md:pb-32">
        <Container>
          <Reveal className="rounded-[2rem] border border-line bg-white px-7 py-14 text-center md:py-20">
            <h2 className="mx-auto max-w-2xl text-[clamp(1.9rem,4.4vw,3.25rem)] font-extrabold leading-[1.2] tracking-[-0.035em]">
              대만 소비자의 첫 반응,
              <br />
              비용 없이 확인해 보세요.
            </h2>
            <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink-2">양식 작성은 1분이면 끝납니다. 확인 후 남겨 주신 연락처로 연락드립니다.</p>
            <Link
              href="/contact/"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum"
            >
              무료로 신청하기 <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
