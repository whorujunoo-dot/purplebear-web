import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "@/lib/markedSetup";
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
  /**
   * 머리말 image: "/columns/파일명.jpg" (선택). public/ 안 파일이어야 하며, 없거나 파일이 없으면 undefined.
   * 공유 미리보기(og:image)·구조화 데이터 image·목록 카드에 씁니다.
   */
  image?: string;
  /**
   * 머리말 thumb: "/columns/파일명.jpg" (선택). 1:1(1080×1080 권장) 칼럼 목록 썸네일.
   * 없으면 목록에서 image 를 가로형으로 씁니다. 공유 미리보기에는 쓰지 않습니다(그건 image).
   */
  thumb?: string;
  /**
   * 머리말 related: ["다른-글-주소", ...] (선택). "함께 읽으면 좋은 글"에 먼저 보여 줄 글.
   * 비우면 같은 분류·겹치는 검색어·최신 순으로 자동으로 고릅니다.
   */
  related: string[];
  /** 본문의 "## 자주 묻는 질문" 부분. 없으면 빈 배열. FAQPage 구조화 데이터에 씁니다. */
  faqs: ColumnFaq[];
};

const dir = path.join(process.cwd(), "content/columns");

const publicDir = path.join(process.cwd(), "public");

/** 머리말 image 값 확인. "/columns/a.jpg" 처럼 / 로 시작하는 public 안 이미지 파일만 받습니다. */
function columnImage(v: unknown, file: string): string | undefined {
  if (v == null || v === "") return undefined;
  const p = String(v).trim();
  const ok = /^\/[^?#]+\.(jpe?g|png|webp)$/i.test(p) && !p.includes("..");
  if (!ok || !fs.existsSync(path.join(publicDir, p))) {
    console.warn(`[칼럼] ${file}: image "${p}" 를 쓸 수 없어 기본 이미지(og-ko.png)를 씁니다. public/ 안의 jpg·png·webp 경로인지 확인하세요.`);
    return undefined;
  }
  return p;
}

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
        image: columnImage(data.image, f),
        thumb: columnImage(data.thumb, f),
        related: Array.isArray(data.related) ? data.related.map(String) : [],
        faqs: extractFaqs(content),
      };
    })
    .filter((c) => !c.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getColumn(slug: string) {
  return getAllColumns().find((c) => c.slug === slug);
}

/**
 * 칼럼 글 끝 "함께 읽으면 좋은 글". 사이트 안에 더 머물게 하려고 다른 칼럼을 이어 줍니다.
 * 순서: 머리말 related 에 적은 글 → 같은 분류 + 겹치는 검색어가 많은 글 → 최신 글.
 * 새 글이 올라오면 원고를 고치지 않아도 자동으로 반영됩니다.
 */
export function getRelatedColumns(slug: string, limit = 3): Column[] {
  const all = getAllColumns();
  const me = all.find((c) => c.slug === slug);
  if (!me) return [];
  const others = all.filter((c) => c.slug !== slug);
  const picked = me.related
    .map((s) => others.find((c) => c.slug === s))
    .filter((c): c is Column => Boolean(c));
  const kw = new Set(me.keywords);
  const score = (c: Column) =>
    (c.category === me.category ? 1 : 0) + c.keywords.filter((k) => kw.has(k)).length * 2;
  const rest = others
    .filter((c) => !picked.includes(c))
    .map((c, i) => ({ c, s: score(c), i })) // i: 최신 순서(getAllColumns 가 최신 먼저)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.c);
  return [...picked, ...rest].slice(0, limit);
}
