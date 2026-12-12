"use client";
import { useEffect } from "react";
import { asset } from "@/lib/site";

/** 옛 주소 → 새 주소 이동 (정적 사이트라 서버 이동 대신 페이지에서 이동) */
export default function Redirect({ to, query, hash }: { to: string; query?: string; hash?: string }) {
  const base = asset(to);
  // query가 있으면(스레드 짧은 주소 /t) 그 유입 표시를 붙여 보내고, 없으면 들어온 주소의 쿼리를 그대로 넘깁니다.
  const url = (query ? `${base}?${query}` : base) + (hash ? `#${hash}` : "");
  useEffect(() => {
    window.location.replace(query ? url : url + window.location.search);
  }, [url]);
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${url}`} />
      <link rel="canonical" href={base} />
      <meta name="robots" content="noindex" />
      <p style={{ padding: 40 }}>
        <a href={url}>새 주소로 이동합니다 →</a>
      </p>
    </>
  );
}
