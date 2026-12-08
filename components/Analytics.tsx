// 구글 애널리틱스(GA4). 측정 ID(G-로 시작)가 NEXT_PUBLIC_GA_ID에 있을 때만 켜집니다.
// GitHub 저장소 설정 → Variables에 GA_ID를 넣으면 배포 때 자동으로 들어갑니다.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export default function Analytics() {
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
        }}
      />
    </>
  );
}
