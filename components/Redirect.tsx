"use client";
import { useEffect } from "react";
import { asset } from "@/lib/site";

/** 옛 주소 → 새 주소 이동 (정적 사이트라 서버 이동 대신 페이지에서 이동) */
export default function Redirect({ to }: { to: string }) {
  const url = asset(to);
  useEffect(() => {
    window.location.replace(url + window.location.search);
  }, [url]);
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${url}`} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="noindex" />
      <p style={{ padding: 40 }}>
        <a href={url}>새 주소로 이동합니다 →</a>
      </p>
    </>
  );
}
