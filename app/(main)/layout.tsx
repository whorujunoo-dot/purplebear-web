import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";
import { baseMetadata, baseViewport, ogFor } from "@/lib/meta";
import { site } from "@/lib/site";

// 첫 화면(한국/대만 선택)과 옛 주소 이동 페이지의 틀입니다.
export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    default: "퍼플베어 코퍼레이션 | 한국 브랜드 × 대만 인플루언서",
    template: "%s | Purple Bear",
  },
  description: site.description,
  openGraph: ogFor("gate"),
};

export const viewport: Viewport = baseViewport;

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ko">{children}</RootShell>;
}
