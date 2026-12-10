# 퍼플베어 코퍼레이션 웹사이트

대만 인플루언서 마케팅 에이전시 퍼플베어의 웹사이트입니다. Next.js(React) + Tailwind CSS, 정적 생성(검색 노출용) 후 GitHub Pages로 배포합니다.

## 자주 하는 수정
| 하고 싶은 일 | 파일 |
| --- | --- |
| 홈·질문 문구 수정 | `lib/content.ts` |
| 칼럼 추가 | `content/columns/새-글-주소.md` (기존 글 형식 복사) |
| 칼럼 글쓴이 표시 | `lib/author.ts` (본명·사진 없음) |
| 칼럼 사진 | `public/columns/`에 가로 1600px 이하 jpg·webp로 넣고 본문에는 `![설명](/columns/파일명.jpg)` |
| 칼럼 공유 이미지 | 머리말에 `image: "/columns/파일명.jpg"` (선택, 아래 참고) |
| 후기 추가 | `lib/reviews.ts` |
| 인스타그램·스레드 주소 | `lib/site.ts` |
| 문의 → 구글 시트 연결 | `docs/google-sheet-setup.md` |
| 중국어 문구 수정(검수 필수) | `docs/zh-review/README.md` |

## 칼럼이 빌드 때 자동으로 하는 일
- 글쓴이 상자(본문 끝) + 구조화 데이터 author=Person, publisher=Organization.
- 본문에 `## 자주 묻는 질문` 제목이 있으면 그 아래를 FAQPage 구조화 데이터로 함께 내보냅니다. 다음 `##` 제목에서 끝납니다. 질문 쓰는 방식(섞어도 됨):
  - `### 질문?` 다음 문단이 답 (`###` 제목은 물음표로 끝나거나 `Q.`로 시작해야 질문. 그 밖의 `###` 제목, 예: `### 참고 자료`가 나오면 자주 묻는 질문 부분은 거기서 끝)
  - `**질문?**` 다음 줄(또는 다음 문단)이 답
  - `Q. 질문?` 다음 줄 `A. 답`
  - 굵게도 아니고 `Q.`도 없는 줄은 물음표(?)로 끝나야 질문으로 봅니다. 답이 없는 질문은 빠집니다.
  - 참고: 구글은 2026-05-07부터 질문·답 리치 결과를 검색에 보여 주지 않습니다. 인공지능 답변·다른 검색엔진용입니다.
- 공유 이미지: 머리말 `image: "/columns/파일명.jpg"`(선택)가 있으면 공유 미리보기(og:image), 기사 구조화 데이터 image, 칼럼 목록 카드의 작은 그림에 씁니다. 없으면 한국용 기본 이미지 `og-ko.png`. 경로가 틀리거나 파일이 없으면 기본 이미지로 대신하고 빌드 기록에 경고만 남깁니다(배포는 멈추지 않음).
  - 권장: **1200×630px**(가로:세로 1.91:1) jpg 또는 webp, 300KB 안팎. 카카오톡·페이스북·LINE·스레드 미리보기가 이 비율로 잘립니다. 구글 기사 이미지는 가로 1200px 이상을 권장하므로 1200보다 작게 만들지 마세요. 글자는 가운데 쪽에 두면 잘림이 적습니다.
- `llms.txt`: `public/llms.txt`(손으로 쓰는 부분) 끝에 발행된(draft 아닌) 칼럼 제목·주소·설명이 `npm run build` 때 자동으로 붙습니다(`scripts/build-llms.mjs`, 결과는 `out/llms.txt`).

## 로컬 실행
```bash
npm ci
npm run dev   # http://localhost:3000
```

## 배포
`main` 브랜치에 올리면 GitHub Actions가 자동으로 빌드해 GitHub Pages에 배포합니다.

## 검색·통계 설정 (값만 넣으면 켜짐)

저장소 Settings → Secrets and variables → Actions → **Variables**에 아래 이름으로 값을 넣고 다시 배포하면 적용됩니다. 비어 있으면 아무것도 출력되지 않습니다.

| 이름 | 내용 |
|---|---|
| `GA_ID` | 구글 애널리틱스 측정 ID (`G-`로 시작) |
| `GOOGLE_VERIFICATION` | 구글 서치콘솔 HTML 태그 확인값 (content 값만) |
| `NAVER_VERIFICATION` | 네이버 서치어드바이저 HTML 태그 확인값 (content 값만) |

공유 미리보기 이미지: 첫 화면 `public/og.png`, 한국 `public/og-ko.png`, 대만 `public/og-tw.png` (1200×630). 설정은 `lib/meta.ts`.

최상위 틀이 셋(첫 화면 `app/(main)`, `app/ko`, `app/zh-tw`)이라 페이지 언어 표시가 각각 맞게 나옵니다. 없는 주소의 404는 `app/global-not-found.tsx`가 맡습니다.
