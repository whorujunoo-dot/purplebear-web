import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";
import { baseMetadata, baseViewport, ogFor } from "@/lib/meta";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import LangHint from "@/components/LangHint";

export const metadata: Metadata = {
  ...baseMetadata,
  description: site.description,
  title: { default: "퍼플베어 코퍼레이션 | 대만 인플루언서 마케팅 에이전시", template: "%s | 퍼플베어 코퍼레이션" },
  openGraph: ogFor("ko"),
};

export const viewport: Viewport = baseViewport;

export default function KoLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="ko">
      <LangHint locale="ko" />
      <Header locale="ko" />
      <main id="main">{children}</main>
      <Footer locale="ko" />
      <MobileCTA locale="ko" />
    </RootShell>
  );
}
