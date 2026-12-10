"use client";
import Link from "next/link";
import { useState } from "react";
import { columnCategories } from "@/lib/columnCategories";
import { asset } from "@/lib/site";

type Item = { slug: string; title: string; description: string; date: string; category: string; image?: string };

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
              <Link href={`/ko/columns/${c.slug}/`} className="group grid gap-3 py-8 md:grid-cols-[170px_1fr_auto] md:items-baseline md:gap-10 md:py-10">
                <span className="text-sm font-black text-plum">{c.category}</span>
                <span className="flex items-start gap-4 md:gap-6">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[22px] font-bold leading-[1.35] tracking-[-0.02em] transition-colors group-hover:text-plum md:text-[28px]">{c.title}</span>
                    <span className="mt-3 block max-w-2xl leading-relaxed text-ink-2">{c.description}</span>
                  </span>
                  {c.image && (
                    // 칼럼 머리말 image 가 있을 때만 작은 그림. 없으면 예전 모양 그대로.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset(c.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={160}
                      height={84}
                      className="mt-1 aspect-[1200/630] w-24 shrink-0 rounded-xl border-2 border-ink object-cover md:w-40"
                    />
                  )}
                </span>
                <time className="text-sm font-bold text-ink-3" dateTime={c.date}>{c.date}</time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
