import type { Token, Tokens } from "marked";
import { marked } from "@/lib/markedSetup";

export type ColumnFaq = { q: string; a: string };

/** 이 제목(h2) 아래 부분을 자주 묻는 질문으로 읽습니다. */
const FAQ_HEADING = "자주 묻는 질문";

/** 마크다운 한 줄 → 일반 글자(굵게·링크 표시 제거). */
function plain(md: string): string {
  const html = marked.parseInline(md, { async: false }) as string;
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const Q_PREFIX = /^(?:Q\s*\d*\s*[.:)]|질문\s*\d*\s*[.:)]?)\s*/i;
const A_PREFIX = /^(?:A\s*\d*\s*[.:)]|답(?:변)?\s*[.:)])\s*/i;

/** 질문 줄인지: 물음표로 끝나거나, Q./질문 으로 시작하거나, (allowBold 일 때) 줄 전체가 굵게. */
function asQuestion(line: string, allowBold = true): string | null {
  const raw = line.trim();
  const bold = allowBold ? /^(\*\*|__)(.+)\1$/.exec(raw) : null;
  const inner = bold ? bold[2].trim() : raw;
  const hasPrefix = Q_PREFIX.test(inner);
  const text = plain(inner.replace(Q_PREFIX, ""));
  if (!text) return null;
  if (bold || hasPrefix || /[?？]$/.test(text)) return text;
  return null;
}

const answerText = (md: string) => plain(md.trim().replace(A_PREFIX, ""));

/**
 * 칼럼 본문에서 "## 자주 묻는 질문" 부분을 찾아 질문·답 목록으로 바꿉니다.
 * 지원하는 쓰기 방식(섞어 써도 됨):
 *   ### 질문?            또는   **질문?**          또는   Q. 질문?
 *   답 문단                     답(바로 다음 줄)          A. 답
 * ### 제목은 물음표로 끝나거나 Q. 로 시작해야 질문입니다. 그 밖의 제목(### 참고 자료 등)이나
 * 다음 ## 제목이 나오면 끝납니다. 질문 다음에 답이 없으면 그 질문은 빠집니다.
 */
export function extractFaqs(markdown: string): ColumnFaq[] {
  const tokens = marked.lexer(markdown);
  const start = tokens.findIndex(
    (t) => t.type === "heading" && (t as Tokens.Heading).depth === 2 && plain((t as Tokens.Heading).text).startsWith(FAQ_HEADING),
  );
  if (start < 0) return [];

  const section: Token[] = [];
  for (const t of tokens.slice(start + 1)) {
    if (t.type === "heading" && (t as Tokens.Heading).depth <= 2) break;
    section.push(t);
  }

  const out: ColumnFaq[] = [];
  let cur: { q: string; a: string[] } | null = null;
  const flush = () => {
    if (cur && cur.a.length) out.push({ q: cur.q, a: cur.a.join(" ") });
    cur = null;
  };

  for (const t of section) {
    if (t.type === "heading") {
      // ### 제목은 물음표로 끝나거나 Q./질문 으로 시작할 때만 질문.
      // 그 밖의 제목(예: "### 참고 자료")이 나오면 자주 묻는 질문 부분은 거기서 끝.
      const q = asQuestion((t as Tokens.Heading).text, false);
      flush();
      if (!q) break;
      cur = { q, a: [] };
      continue;
    }
    if (t.type === "paragraph") {
      const lines = (t as Tokens.Paragraph).text.split("\n").filter((l) => l.trim());
      const q = lines.length ? asQuestion(lines[0]) : null;
      if (q) {
        // 새 질문 시작. 같은 문단 안의 다음 줄부터가 답.
        flush();
        cur = { q, a: [] };
        const rest = lines.slice(1).join(" ");
        if (rest.trim()) cur.a.push(answerText(rest));
      } else if (cur) {
        cur.a.push(answerText(lines.join(" ")));
      }
      continue;
    }
    if (t.type === "list" && cur) {
      const items = (t as Tokens.List).items.map((i) => answerText(i.text)).filter(Boolean);
      if (items.length) cur.a.push(items.join(" / "));
    }
  }
  flush();
  return out.filter((f) => f.q && f.a);
}
