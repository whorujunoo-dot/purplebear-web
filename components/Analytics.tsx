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
          // 운영자 방문 제외: 주소 끝에 ?internal=1 을 붙여 한 번 열면 그 브라우저는 집계에서 빠집니다(?internal=0 으로 해제).
          __html: `(function(){try{var q=new URLSearchParams(location.search).get('internal');if(q==='1')localStorage.setItem('pb_internal','1');if(q==='0')localStorage.removeItem('pb_internal');if(localStorage.getItem('pb_internal')==='1')window['ga-disable-${GA_ID}']=true;}catch(e){}})();window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
        }}
      />
    </>
  );
}
