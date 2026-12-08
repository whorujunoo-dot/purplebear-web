import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";
import { getAllColumns, getColumn } from "@/lib/columns";
import { SITE_URL, site } from "@/lib/site";
import { ogFor } from "@/lib/meta";

export const dynamicParams = false;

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
    alternates: { canonical: "./" },
    openGraph: ogFor("ko", { type: "article", title: c.title, description: c.description, publishedTime: c.date, modifiedTime: c.updated ?? c.date }),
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
    datePublished: c.date,
    dateModified: c.updated ?? c.date,
    inLanguage: "ko-KR",
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${SITE_URL}/ko/columns/${c.slug}/`,
  };
  return (
    <article className="pb-24 pt-12 md:pb-32 md:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="max-w-[760px]">
        <Link href="/ko/columns/" className="text-sm font-semibold text-ink-3 hover:text-plum">← 칼럼 목록</Link>
        <p className="mt-8 text-sm font-semibold text-plum">{c.category}</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3.2rem)] font-black leading-[1.15] tracking-[-0.045em]">{c.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">{c.description}</p>
        <p className="mt-6 border-b-2 border-ink pb-8 text-sm text-ink-3">
          {site.name} · <time dateTime={c.date}>{c.date}</time>
          {c.updated && <> · 수정 {c.updated}</>}
        </p>
        <div className="prose-pb mt-10" dangerouslySetInnerHTML={{ __html: c.html }} />
        <div className="mt-16 rounded-3xl border-2 border-ink bg-sun p-8 md:p-10">
          <p className="text-xl font-black tracking-[-0.03em] md:text-2xl">대만 인플루언서 체험, 비용 없이 시작해 보세요.</p>
          <Link href="/ko/contact/" className="mt-5 inline-flex rounded-full border-2 border-ink bg-plum px-6 py-3 font-bold text-white hover:bg-plum-dark">
            무료로 신청하기 →
          </Link>
        </div>
      </Container>
    </article>
  );
}
