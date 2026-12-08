import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import LangHint from "@/components/LangHint";

export const metadata: Metadata = {
  title: { default: "Purple Bear｜韓國品牌免費體驗 創作者招募", template: "%s｜Purple Bear" },
  description: "Purple Bear 招募台灣創作者，免費體驗韓國品牌產品，用你的風格分享真實心得。",
  openGraph: { locale: "zh_TW" },
};

export default function TwLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="zh-Hant-TW">
      <LangHint locale="zh-tw" />
      <Header locale="zh-tw" />
      <main id="main">{children}</main>
      <Footer locale="zh-tw" />
      <MobileCTA locale="zh-tw" />
    </div>
  );
}
