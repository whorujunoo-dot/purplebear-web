import Redirect from "@/components/Redirect";

// 스레드 프로필 링크용 짧은 주소: purplebearcorp.com/t → 첫 화면의 업종별 보고서 받기 상자(유입 표시 포함)
export default function ThreadsShortLink() {
  return (
    <Redirect
      to="/ko/"
      query="utm_source=threads&utm_medium=social&utm_campaign=column&utm_content=bio"
      hash="report"
    />
  );
}
