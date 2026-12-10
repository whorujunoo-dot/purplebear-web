import { SITE_URL, asset } from "@/lib/site";

/**
 * 칼럼 글쓴이. 본명은 넣지 않습니다(운영자 결정: 단계적 공개, 12/10).
 * 프로필 사진은 네이버 블로그 프로필과 같은 사진을 씁니다(운영자 결정, 12/10). 원본에서 잘라 400px로 줄이고 위치 정보 등 사진 정보는 지움.
 * 본명을 공개하게 되면 name 만 바꾸면 화면·구조화 데이터에 함께 반영됩니다.
 */
export const columnAuthor = {
  name: "퍼플베어 강대표",
  jobTitle: "대표",
  bio: ["2021년부터 대만 거주", "대만에서 이커머스 운영", "한국 브랜드와 대만 인플루언서를 연결합니다"],
  path: "/ko/about/",
  /** public/ 기준 경로 */
  image: "/brand/author.jpg",
};

export const columnAuthorUrl = `${SITE_URL}${columnAuthor.path}`;
export const columnAuthorImageUrl = `${SITE_URL}${columnAuthor.image}`;
export const columnAuthorImageSrc = asset(columnAuthor.image);
