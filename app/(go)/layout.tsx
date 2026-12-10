import type { Metadata } from "next";
import "@/app/globals.css";

// 스레드 프로필용 짧은 주소(/t)의 틀. 여기서는 방문 기록(GA)을 심지 않습니다.
// 이동할 칼럼 목록 쪽에서 유입 표시(utm)가 붙은 방문으로 한 번만 기록되게 하려는 것입니다.
export const metadata: Metadata = {
  title: "퍼플베어 칼럼으로 이동",
  robots: { index: false, follow: false },
};

export default function GoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
