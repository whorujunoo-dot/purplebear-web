import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { extractFaqs, type ColumnFaq } from "@/lib/columnFaq";

/**
 * 칼럼은 content/columns/*.md 파일 하나가 글 하나입니다.
 * 파일 이름이 주소가 됩니다. 예) taiwan-influencer-basics.md → /columns/taiwan-influencer-basics/
 * draft: true 로 두면 사이트에 나오지 않습니다.
 */
export type Column = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  keywords: string[];
  draft?: boolean;
  html: string;
  /** 본문의 "## 자주 묻는 질문" 부분. 없으면 빈 배열. FAQPage 구조화 데이터에 씁니다. */
  faqs: ColumnFaq[];
};

const dir = path.join(process.cwd(), "content/columns");

export function getAllColumns(): Column[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? ""),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        updated: data.updated ? String(data.updated) : undefined,
        category: String(data.category ?? "칼럼"),
        keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
        draft: Boolean(data.draft),
        html: marked.parse(content, { async: false }) as string,
        faqs: extractFaqs(content),
      };
    })
    .filter((c) => !c.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getColumn(slug: string) {
  return getAllColumns().find((c) => c.slug === slug);
}
