import Redirect from "@/components/Redirect";

// 스레드 프로필 링크용 짧은 주소: purplebearcorp.com/t → 칼럼 목록 첫 화면(유입 표시 포함)
export default function ThreadsShortLink() {
  return (
    <Redirect
      to="/ko/columns/"
      query="utm_source=threads&utm_medium=social&utm_campaign=column&utm_content=bio"
    />
  );
}
