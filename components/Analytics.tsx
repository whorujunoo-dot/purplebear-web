// 구글 애널리틱스(GA4). 측정 ID(G-로 시작)가 NEXT_PUBLIC_GA_ID에 있을 때만 켜집니다.
// 기본값은 purplebearcorp.com 속성(12/9 생성). 저장소 변수 GA_ID를 넣으면 그 값이 우선합니다.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-6LJB5SRK1L";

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
