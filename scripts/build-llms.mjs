#!/usr/bin/env node
// 빌드 뒤에 실행: out/llms.txt 끝에 발행된 칼럼 목록을 붙입니다.
//
//   npm run build  (= next build && node scripts/build-llms.mjs)
//
// - 손으로 쓰는 부분은 public/llms.txt 그대로 둡니다(번체 문구 검수 기록이 그 파일 기준).
// - draft: true 인 글은 넣지 않습니다(lib/columns.ts 와 같은 기준).
// - 칼럼이 없으면 아무것도 붙이지 않습니다.
// - 형식은 llms.txt 제안 규격(https://llmstxt.org/)의 "- [제목](주소): 설명".

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "out/llms.txt");
const SRC = path.join(ROOT, "public/llms.txt");
const DIR = path.join(ROOT, "content/columns");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://purplebearcorp.com") + (process.env.NEXT_PUBLIC_BASE_PATH || "");

if (!fs.existsSync(path.join(ROOT, "out"))) {
  console.error("build-llms: out/ 폴더가 없습니다. next build 뒤에 실행하세요.");
  process.exit(1);
}

const oneLine = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

const cols = fs.existsSync(DIR)
  ? fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const { data } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
        return {
          slug: f.replace(/\.md$/, ""),
          title: oneLine(data.title),
          description: oneLine(data.description),
          date: String(data.date ?? ""),
          time: /^([01]\d|2[0-3]):[0-5]\d$/.test(String(data.time ?? "").trim()) ? String(data.time).trim() : "00:00",
          category: oneLine(data.category ?? "칼럼"),
          draft: Boolean(data.draft),
        };
      })
      .filter((c) => !c.draft && c.title)
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`) || a.slug.localeCompare(b.slug))
  : [];

let text = fs.readFileSync(SRC, "utf8").replace(/\s+$/, "") + "\n";
if (cols.length) {
  text += "\n## 칼럼 (한국 브랜드용, 한국어)\n";
  for (const c of cols) {
    const desc = [c.description, `${c.category} · ${c.date}`].filter(Boolean).join(" — ");
    text += `- [${c.title}](${SITE_URL}/ko/columns/${c.slug}/): ${desc}\n`;
  }
}
fs.writeFileSync(OUT, text);
console.log(`build-llms: 칼럼 ${cols.length}개를 out/llms.txt 에 반영`);
