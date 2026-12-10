import Redirect from "@/components/Redirect";

// 스레드 프로필 링크용 짧은 주소: purplebearcorp.com/t → 무료 칼럼 모음(유입 표시 포함)
export default function ThreadsShortLink() {
  return (
    <Redirect
      to="/ko/columns/"
      query="utm_source=threads&utm_medium=social&utm_campaign=column&utm_content=bio"
    />
  );
}
