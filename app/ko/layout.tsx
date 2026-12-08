import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import LangHint from "@/components/LangHint";

export const metadata: Metadata = {
  title: { default: "퍼플베어 코퍼레이션 | 대만 인플루언서 마케팅 에이전시", template: "%s | 퍼플베어 코퍼레이션" },
  openGraph: { locale: "ko_KR" },
};

export default function KoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ko">
      <LangHint locale="ko" />
      <Header locale="ko" />
      <main id="main">{children}</main>
      <Footer locale="ko" />
      <MobileCTA locale="ko" />
    </div>
  );
}
