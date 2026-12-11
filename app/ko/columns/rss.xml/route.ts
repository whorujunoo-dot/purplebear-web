import { getAllColumns } from "@/lib/columns";
import { SITE_URL, site } from "@/lib/site";

/**
 * 칼럼 RSS (새 글 목록). 주소: /ko/columns/rss.xml
 * 네이버 서치어드바이저 "RSS 제출"에 이 주소를 넣어 두면 새 칼럼을 더 빨리 가져갑니다.
 * 칼럼 파일만 추가하면 빌드 때 자동으로 반영됩니다.
 * 본문 전체는 넣지 않습니다. 네이버 RSS 제출은 파일이 크면 거절합니다(본문 포함 시 약 220KB).
 */
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** "2026-12-11" + "16:59"(한국 시간) → RFC 822 날짜 */
const rfc822 = (d: string, t = "09:00") => {
  const dt = new Date(`${d}T${t}:00+09:00`);
  return isNaN(dt.getTime()) ? new Date().toUTCString() : dt.toUTCString();
};

export function GET() {
  const cols = getAllColumns();
  const feedUrl = `${SITE_URL}/ko/columns/rss.xml`;
  const items = cols
    .map((c) => {
      const url = `${SITE_URL}/ko/columns/${c.slug}/`;
      return [
        "    <item>",
        `      <title>${esc(c.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(c.date, c.time)}</pubDate>`,
        `      <category>${esc(c.category)}</category>`,
        `      <description>${esc(c.description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const lastBuild = cols[0] ? rfc822(cols[0].date, cols[0].time) : new Date().toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} 칼럼</title>
    <link>${SITE_URL}/ko/columns/</link>
    <description>대만 마케팅 소식과 마케팅 트렌드를 한국 브랜드의 눈높이로 정리합니다.</description>
    <language>ko</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
