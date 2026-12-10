import Link from "next/link";
import { columnAuthor } from "@/lib/author";
import { asset } from "@/lib/site";

/** 칼럼 본문 끝에 붙는 글쓴이 상자. 네이버 블로그와 같은 프로필 사진 표시. */
export default function AuthorBox() {
  return (
    <aside aria-label="글쓴이" className="mt-16 rounded-3xl border-2 border-ink bg-white p-6 md:p-8">
      <div className="flex items-start gap-4 md:gap-5">
        {/* 네이버 블로그 프로필과 같은 사진(운영자 결정 12/10). 161px 저해상도 그대로 사용 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(columnAuthor.photo)}
          alt={`${columnAuthor.name} 프로필 사진`}
          width={56}
          height={56}
          loading="lazy"
          className="h-12 w-12 shrink-0 rounded-full border-2 border-ink object-cover md:h-14 md:w-14"
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink-3">글쓴이</p>
          <p className="mt-1 text-[19px] font-bold tracking-[-0.02em] md:text-[21px]">{columnAuthor.name}</p>
          {/* 모바일은 한 줄에 하나씩, PC는 한 줄로 이어서 */}
          <p className="mt-2 text-[16px] leading-[1.7] text-ink-2">
            {columnAuthor.bio.map((b, i) => (
              <span key={b} className="block md:inline">
                {i > 0 && <span aria-hidden className="hidden md:inline"> · </span>}
                {b}
              </span>
            ))}
          </p>
          <Link href={columnAuthor.path} className="mt-3 inline-flex text-[15px] font-semibold text-plum underline underline-offset-[3px] hover:text-plum-dark">
            퍼플베어 회사 소개 보기 →
          </Link>
        </div>
      </div>
    </aside>
  );
}
