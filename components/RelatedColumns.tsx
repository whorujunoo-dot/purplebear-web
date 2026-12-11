import Link from "next/link";
import { asset } from "@/lib/site";
import type { Column } from "@/lib/columns";

/** 칼럼 글 끝 "함께 읽으면 좋은 글". 다른 칼럼으로 이어져 사이트 안에 머물게 합니다. */
export default function RelatedColumns({ items }: { items: Column[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="함께 읽으면 좋은 글" className="mt-16">
      <p className="text-[22px] font-bold tracking-[-0.02em] md:text-[26px]">함께 읽으면 좋은 글</p>
      <ul className="mt-5 divide-y-2 divide-ink border-y-2 border-ink">
        {items.map((c) => {
          const img = c.thumb ?? c.image;
          return (
            <li key={c.slug}>
              <Link href={`/ko/columns/${c.slug}/`} className="group flex items-center gap-4 py-5 md:gap-6 md:py-6">
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element -- 정적 내보내기라 next/image 최적화 없음
                  <img
                    src={asset(img)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={112}
                    height={112}
                    className="aspect-square w-[88px] shrink-0 rounded-xl border-2 border-ink object-cover md:w-[112px]"
                  />
                )}
                <span className="min-w-0">
                  <span className="block text-[13px] font-black text-plum">{c.category}</span>
                  <span className="mt-1 block text-[17px] font-bold leading-[1.45] tracking-[-0.02em] transition-colors group-hover:text-plum md:text-[20px]">
                    {c.title}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/ko/columns/" className="mt-5 inline-flex text-[15px] font-semibold text-plum underline underline-offset-[3px] hover:text-plum-dark">
        칼럼 전체 보기 →
      </Link>
    </nav>
  );
}
