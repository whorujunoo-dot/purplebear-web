"use client";
import Link from "next/link";
import { useState } from "react";
import { columnCategories } from "@/lib/columnCategories";
import { asset } from "@/lib/site";

type Item = { slug: string; title: string; description: string; date: string; category: string; image?: string; thumb?: string };

export default function ColumnList({ items }: { items: Item[] }) {
  const [cat, setCat] = useState<string>("전체");
  const tabs = ["전체", ...columnCategories];
  const shown = cat === "전체" ? items : items.filter((c) => c.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="칼럼 분류">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={cat === t}
            onClick={() => setCat(t)}
            className={`rounded-full border-2 border-ink px-4 py-2 text-[15px] font-bold transition-colors ${cat === t ? "bg-ink text-white" : "bg-white hover:bg-paper-2"}`}
          >
            {t}
            <span className="ml-1.5 opacity-60">{t === "전체" ? items.length : items.filter((c) => c.category === t).length}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mt-10 rounded-3xl border-2 border-dashed border-ink p-10 text-center font-bold text-ink-2">이 분류의 첫 글을 준비하고 있습니다.</p>
      ) : (
        <ul className="mt-8 divide-y-2 divide-ink border-y-2 border-ink">
          {shown.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/ko/columns/${c.slug}/`}
                className={`group grid gap-5 py-8 md:gap-10 md:py-10 ${c.thumb ? "md:grid-cols-[240px_1fr]" : c.image ? "md:grid-cols-[240px_1fr]" : ""}`}
              >
                {c.thumb ? (
                  // 1:1 썸네일. 모바일은 글자가 읽히도록 크게(최대 360px), PC는 왼쪽 240px.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(c.thumb)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={360}
                    height={360}
                    className="aspect-square w-full max-w-[360px] rounded-2xl border-2 border-ink object-cover transition-transform group-hover:-translate-y-0.5 md:w-[240px]"
                  />
                ) : c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(c.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={360}
                    height={189}
                    className="aspect-[1200/630] w-full max-w-[360px] rounded-2xl border-2 border-ink object-cover md:w-[240px]"
                  />
                ) : null}
                <span className="min-w-0">
                  <span className="block text-sm font-black text-plum">{c.category}</span>
                  <span className="mt-2 block text-[22px] font-bold leading-[1.35] tracking-[-0.02em] transition-colors group-hover:text-plum md:text-[28px]">{c.title}</span>
                  <span className="mt-3 block max-w-2xl leading-relaxed text-ink-2">{c.description}</span>
                  <time className="mt-4 block text-sm font-bold text-ink-3" dateTime={c.date}>{c.date}</time>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
