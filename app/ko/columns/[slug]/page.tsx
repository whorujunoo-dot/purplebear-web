import { KakaoReportLink, ContactLink } from "@/components/KakaoReportLink";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { getAllColumns, getColumn, getRelatedColumns } from "@/lib/columns";
import { SITE_URL, site } from "@/lib/site";
import { ogFor } from "@/lib/meta";
import { columnAuthor, columnAuthorUrl, columnAuthorImageUrl } from "@/lib/author";
import AuthorBox from "@/components/AuthorBox";
import RelatedColumns from "@/components/RelatedColumns";
import ReadingProgress from "@/components/ReadingProgress";
import { faqJsonLd } from "@/components/FaqList";

export const dynamicParams = false;

/** "2026-12-07" → "2026-12-07T09:00:00+09:00". 구글이 시간대 없는 날짜를 경고로 표시해서 보정(시각은 표기용). */
const isoDate = (d: string, t = "09:00") => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T${t}:00+09:00` : d);

export function generateStaticParams() {
  const cols = getAllColumns();
  // 정적 내보내기는 최소 1개의 경로가 필요합니다.
  return cols.length ? cols.map((c) => ({ slug: c.slug })) : [{ slug: "_empty" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getColumn(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: "./", types: { "application/rss+xml": [{ url: "/ko/columns/rss.xml", title: "퍼플베어 칼럼" }] } },
    openGraph: ogFor("ko", {
      type: "article",
      title: c.title,
      description: c.description,
      publishedTime: isoDate(c.date, c.time),
      modifiedTime: c.updated && c.updated !== c.date ? isoDate(c.updated) : isoDate(c.date, c.time),
      // 칼럼 머리말 image 가 있으면 그 이미지, 없으면 ogFor 기본(og-ko.png)
      ...(c.image ? { images: [{ url: c.image.replace(/^\//, ""), alt: c.title }] } : {}),
    }),
  };
}

export default async function ColumnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getColumn(slug);
  if (!c) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: isoDate(c.date, c.time),
    dateModified: c.updated && c.updated !== c.date ? isoDate(c.updated) : isoDate(c.date, c.time),
    inLanguage: "ko-KR",
    image: `${SITE_URL}${c.image ?? "/og-ko.png"}`,
    // 글쓴이는 사람(Person), 발행처는 회사(Organization). 본명 대신 운영자 결정 표기 사용.
    author: {
      "@type": "Person",
      name: columnAuthor.name,
      jobTitle: columnAuthor.jobTitle,
      url: columnAuthorUrl,
      image: columnAuthorImageUrl,
      worksFor: { "@type": "Organization", name: site.name, url: `${SITE_URL}/` },
    },
    publisher: { "@type": "Organization", name: site.name, url: `${SITE_URL}/`, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` } },
    mainEntityOfPage: `${SITE_URL}/ko/columns/${c.slug}/`,
  };
  return (
    <article className="pb-24 pt-12 md:pb-32 md:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {c.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(c.faqs)) }} />
      )}
      <ReadingProgress targetId="column-body" />
      <Container className="max-w-[760px]">
        <Link href="/ko/columns/" className="text-sm font-semibold text-ink-3 hover:text-plum">← 칼럼 목록</Link>
        <p className="mt-8 text-sm font-semibold text-plum">{c.category}</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.2]">{c.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">{c.description}</p>
        <p className="mt-6 border-b-2 border-ink pb-8 text-sm text-ink-3">
          <Link href={columnAuthor.path} className="hover:text-plum">{columnAuthor.name}</Link> · <time dateTime={c.date}>{c.date}</time>
          {c.updated && <> · 수정 {c.updated}</>}
        </p>
        <div id="column-body" className="prose-pb mt-10" dangerouslySetInnerHTML={{ __html: c.html }} />
        <AuthorBox />
        <div className="mt-8 rounded-3xl border-2 border-ink bg-sun p-8 md:p-10">
          <p className="text-xl font-black tracking-[-0.03em] md:text-2xl">대만 현지 반응부터 보고, 필요하면 상담하세요.</p>
          <p className="mt-3 leading-[1.8] text-ink-2">카카오톡 채널을 추가하시면 업종별 대만 현지 반응 보고서를 무료로 받아 보실 수 있습니다.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <KakaoReportLink place="column" className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-[#FEE500] px-6 py-3 font-bold text-ink hover:-translate-y-0.5 transition-transform">
              카카오톡으로 무료 보고서 받기
            </KakaoReportLink>
            <ContactLink place="column" className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-plum px-6 py-3 font-bold text-white hover:bg-plum-dark">
              상담 신청하기 →
            </ContactLink>
          </div>
        </div>
        <RelatedColumns items={getRelatedColumns(c.slug)} />
      </Container>
    </article>
  );
}
