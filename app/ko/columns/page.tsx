import type { Metadata } from "next";
import ColumnList from "@/components/ColumnList";
import { Container, PageHero } from "@/components/Section";
import { getAllColumns } from "@/lib/columns";

export const metadata: Metadata = {
  title: "칼럼 | 대만 마케팅 소식과 마케팅 트렌드",
  description: "대만 인플루언서 마케팅, 대만 소비자 트렌드, 대만 진출 준비에 필요한 정보를 정리합니다.",
  alternates: { canonical: "./", types: { "application/rss+xml": [{ url: "/ko/columns/rss.xml", title: "퍼플베어 칼럼" }] } },
};

export default function ColumnsPage() {
  const items = getAllColumns().map(({ slug, title, description, date, category, image, thumb }) => ({ slug, title, description, date, category, image, thumb }));
  return (
    <>
      <PageHero eyebrow="칼럼" title="대만 마케팅 이야기" desc="대만 마케팅 소식과 마케팅 트렌드를 한국 브랜드의 눈높이로 정리합니다." />
      <section className="py-14 md:py-20">
        <Container>
          <ColumnList items={items} />
        </Container>
      </section>
    </>
  );
}
