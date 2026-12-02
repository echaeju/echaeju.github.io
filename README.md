# 제이디com — 홈페이지 (초안)

매대 · VMD · POP · 집기 제작사 **제이디com**의 회사 소개 · 포트폴리오 사이트입니다.
쇼핑몰·결제 기능 없이, 대기업 거래처 담당자에게 보여 주는 B2B 소개용으로 만들었습니다.
빌드 도구 없이 순수 HTML / CSS / JS로 동작합니다.

---

## 1. 바로 보기

`index.html`을 브라우저로 열면 됩니다.
로컬 서버로 확인하려면 이 폴더에서 아래 명령을 실행하세요.

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

## 2. 파일 구조

```
jdcom-homepage/
├── index.html          페이지 구조 (헤더 · 히어로 · 회사소개 · 제작품목 · 프로세스 · FAQ · 문의 · 푸터 · 모달)
├── styles.css          전체 디자인 (색상/타이포 토큰은 파일 맨 위 :root에 모여 있음)
├── script.js           품목 데이터(ITEMS), 카드·탭·모달, 메뉴, 스크롤 효과
├── llms.txt            AI 에이전트·크롤러용 제이디com 요약 안내
├── robots.txt          크롤러 허용 설정(Sitemap 위치 포함)
├── sitemap.xml         검색엔진·AI 크롤러용 사이트맵
├── README.md           이 문서
└── assets/
    └── images/         ← 제작 사례 사진 (원본·카드용·썸네일 3종 × 20장) + og-image.jpg (1200×630 대표 이미지)
```

## 3. 제작 사진 (assets/images)

실제 제작 사례 사진 **20장**이 들어 있습니다. 사진 한 장마다 용도가 다른 파일 3개를 만들어 두었습니다.

| 파일 | 쓰이는 곳 | 크기 |
|---|---|---|
| `{slug}.jpg` | 상세 모달의 큰 사진 | 가로 최대 1200px (원본 비율 유지) |
| `{slug}-card.jpg` | 품목 카드 썸네일 | 800 × 800 (1:1 크롭) |
| `{slug}-thumb.jpg` | 모달 갤러리 썸네일 | 240 × 240 |

`script.js`의 `photos` 배열이 품목별로 어떤 사진이 어떤 순서로 보일지 정합니다.
**첫 번째 사진이 카드 대표 이미지**가 되고, 두 장 이상이면 상세 화면에 갤러리(썸네일·화살표·장수 표시)가 함께 나옵니다.

| 품목 | 사진 파일 (왼쪽부터 순서대로) |
|---|---|
| 포맥스 하우징매대 | `caprisun-bus-housing-emart-gimpo`, `caprisun-bus-housing-workshop` |
| 제품 모형매대 | `nongshim-shinramyun-cup-model-display`, `nongshim-shinramyun-cup-model-lotte-duty-free`, `nongshim-neoguri-udon-cup-model-trio`, `pororo-character-round-shelf` |
| 포맥스 원통형매대 | `nongshim-kaguri-round-shelf`, `nongshim-potatochip-round-bin` |
| 포맥스 선반매대 | `dongwon-greenmaeil-almond-oat-shelf`, `qone-sangchehwan-3tier-shelf` |
| 포맥스 조형매대 | `petit-paris-eiffel-sculpture-display` |
| 철재 조립식 집기 | `cass-nongshim-collab-display`, `bibigo-steel-mesh-assembly-rack` |
| 철재 선반매대 | `nongshim-multi-tier-steel-shelf`, `ice-coffee-3tier-steel-stand` |
| 이동식 시식매대 | `nongshim-mobile-tasting-stand-store`, `nongshim-baehongdong-mobile-tasting-stand` |
| 철재 이동식 카트매대 | `nongshim-snack-mobile-steel-cart` |
| 종이 선반매대 | `netflix-4tier-paper-shelf` |
| 종이 박스형 매대 | `pulmuone-box-display` |

사진이 아직 없는 품목(아크릴·배너·POP 등)은 도면 실루엣이 자리표시자로 보입니다.
사진을 추가하려면 `assets/images/`에 파일 3개를 넣고 `photos` 배열에 한 줄을 추가하면 됩니다.
(코드를 건드리지 않고 바꾸려면 아래 **4. 사진 편집 모드**를 쓰세요.)

**사진 준비 요령**
- 카드에서는 1:1로 잘려 보입니다. 제품이 잘리지 않게 가운데에 두고 위·아래 여백을 조금 남기는 편이 좋습니다.
- 장당 300KB 이하를 권장합니다(모바일 로딩 속도).
- 세로 사진과 가로 사진이 섞여도 됩니다. 카드용(`-card`)만 정사각으로 잘라 두면 됩니다.

## 4. 사진 편집 모드 (?edit=1) — 이 기기에서만 미리보기 교체

주소 뒤에 `?edit=1`을 붙이면 편집 모드가 켜집니다. (예: `https://echaeju.github.io/?edit=1`)
일반 방문자 주소에서는 더블클릭해도 아무 일도 일어나지 않습니다.

1. 화면 아래에 편집 모드 배너가 뜹니다.
2. **품목 카드 사진이나 상세 화면 사진을 더블클릭**하면 기기의 사진을 고를 수 있습니다.
3. 고른 사진은 브라우저(localStorage)에 저장되어 **새로고침해도 이 기기에서 유지**됩니다.
4. 배너의 **[초기화]** 를 누르면 원래 사진으로 되돌아갑니다. **[일반 보기]** 는 편집 모드를 끈 주소로 이동합니다.

- 교체본은 **그 브라우저에만** 저장됩니다. 방문자에게 보이는 실제 사이트 파일은 바뀌지 않습니다.
  마음에 드는 사진이 정해지면 같은 파일로 `assets/images/`의 원본을 바꿔 주세요.
- 시크릿 창, 다른 기기, 브라우저 데이터를 지운 뒤에는 교체본이 사라집니다.
- 브라우저 저장 공간(약 5MB)을 넘으면 저장되지 않는다는 안내가 뜹니다. 그때는 [초기화] 후 다시 시도하세요.

## 5. 품목 추가 · 수정

`script.js`의 `ITEMS` 배열을 고치면 카드와 상세 화면이 함께 바뀝니다.

```js
{
  id: "fomex-general",          // 고유 아이디 (도면 실루엣도 이 아이디로 찾음)
  cat: "fomex",                 // fomex | steel | acrylic | paper | banner | pop
  name: "포맥스 일반매대",
  desc: "카드에 보이는 한 줄 설명",
  tags: ["신제품 진열", "프로모션"],
  spec: [["규격 예시", "600 × 350 × 1,700mm"], ["소재", "포맥스 10T"]],
  points: ["제작 포인트 1", "제작 포인트 2"],
  photos: [                     // 첫 장이 카드 대표 사진, 두 장 이상이면 갤러리
    {
      slug: "fomex-general",    // assets/images/fomex-general.jpg (앞의 3종 파일 이름)
      caption: "포맥스 일반매대 · 매장 설치",   // 상세 사진 아래 설명
      alt: "제이디com 제작 포맥스 일반매대 매장 설치 사례"  // 검색·AI용 대체 텍스트
    }
  ]
}
```

- 새 `id`를 쓰면 도면 실루엣이 기본 형태로 나옵니다. (사진을 넣으면 바로 사진으로 표시)
- `photos`를 비워 두면 도면 실루엣이 자리표시자로 보입니다.
- 분류를 새로 만들려면 `CATEGORIES` 배열에 `{ id, label }`을 추가하고
  `styles.css`의 `.tab` 스타일은 그대로 두면 됩니다.
- 탭의 품목 개수는 자동으로 계산됩니다.

## 6. 연락처 · 사업자 정보 바꾸기

- **전화 `010-7207-0441`**: `index.html`에서 `tel:+821072070441`과 표시 번호를 함께 바꿔 주세요.
  (모달의 "이 품목으로 문의하기"는 메일로 연결됩니다.)
- **이메일 `echaeju@naver.com`**: `index.html`의 `mailto:` 링크 3곳과
  `script.js`의 `openModal()` 안 `mailto:` 1곳을 함께 바꿔 주세요.
- **사업자 정보(상호·대표·공장 주소·전화·업태·종목)**: `index.html` 푸터의 `.biz` 목록에서 수정합니다.
  공장 주소 `경기도 파주시 조리읍 비득바위길 83-28`은 다음 네 곳에 들어 있으니 함께 바꿔 주세요.
  ① 문의 섹션의 `공장 주소` 카드 ② 푸터 `.biz` 목록 ③ `<head>`의 JSON-LD `LocalBusiness.address.streetAddress` ④ FAQ의 납품 지역 답변(본문 + JSON-LD)
- 상호는 **제이디com**만 사용했습니다. 다른 상호를 넣지 않았습니다.

## 7. 디자인 색상 바꾸기

`styles.css` 맨 위 `:root`에서 바꿉니다.

```css
--navy-900: #0B1728;   /* 히어로·프로세스 배경 */
--accent:   #2B5CE6;   /* 포인트 컬러 (버튼, 링크, 강조) */
```

## 8. 배포 (무료 정적 호스팅)

빌드 과정이 없어서 폴더를 그대로 올리면 됩니다.

- **현재 배포**: GitHub Pages — 저장소 `echaeju/echaeju.github.io`, 브랜치 `main`, 경로 `/ (root)`
  - 라이브 주소: **https://echaeju.github.io/** (편집 모드: https://echaeju.github.io/?edit=1)
  - 소스 작업 폴더는 `deploy-jdcom/`, 배포는 `main` 브랜치에 커밋·푸시하면 자동 반영됩니다.
- **GitHub Pages (다른 저장소로 할 때)**: 저장소에 `jdcom-homepage` 폴더를 올리고 Settings → Pages에서 브랜치 지정.
  주소가 `아이디.github.io/저장소명/`이 되므로, 첫 화면을 루트로 쓰려면 폴더 안 파일을 저장소 루트에 두는 편이 간단합니다.
- **Cloudflare Pages / Netlify**: 빌드 명령 없이, 게시 디렉터리를 이 폴더로 지정.
- 커스텀 도메인을 연결하면 `index.html`의 `canonical`·`og:url`·`og:image`와 JSON-LD `url`도 그 주소로 함께 바꿔야 합니다.

## 9. AI 검색·SEO 최적화 (이미 반영됨)

- **구조화 데이터(JSON-LD, Schema.org)** — `index.html` `<head>` 안에 3종이 들어 있습니다.
  - `LocalBusiness`: 상호·대표(이채주)·공장 주소(경기도 파주시 조리읍 비득바위길 83-28)·전화·이메일·업종
  - `OfferCatalog`: 포맥스매대 / 철재매대 / 아크릴매대 / 종이매대 / 배너·현수막 / 폼보드·POP 6개 서비스
  - `FAQPage`: 페이지의 FAQ 6문항과 동일한 내용 (Google 리치 결과·AI 인용 대상)
- **FAQ 섹션** — 문의 섹션 위에 질문-답변 형태로 노출됩니다(최소 주문·소량 제작, 제작 기간, 시안 지원, 재질·공정, 납품 지역, 견적). 본문과 JSON-LD가 같은 내용이라 AI가 그대로 인용하기 좋습니다.
- **메타 태그** — `title`, `description`, `keywords`, `robots(index, follow)`, `canonical(https://echaeju.github.io/)`, Open Graph(`og:title`·`og:description`·`og:type`·`og:site_name`·`og:url`·`og:image`), Twitter Card 포함.
- **대표 이미지** — `assets/images/og-image.jpg` (1200×630, 제작 사례 3장 합성).
- **`llms.txt`** — AI 에이전트용 회사 요약(품목·재질·진행 방식·연락처). 사이트 루트에 올려 주세요.
- **`robots.txt`** — 전체 크롤링 허용, 하단에 `Sitemap: https://echaeju.github.io/sitemap.xml` 명시.
- **`sitemap.xml`** — 메인 페이지(priority 1.0)와 `llms.txt`를 담은 표준 XML 사이트맵.
- 시맨틱 구조(`header`·`main`·`section`·`article`·`footer`, `h1`→`h2`→`h3` 계층)와 품목별 재질·용도 텍스트 스펙은 모달·카드에 모두 들어 있어, 사진 없이도 내용이 이해됩니다.

**배포 후 확인 (완료)**
1. `index.html`의 `canonical`, `og:url`, `og:image`를 실제 주소(https://echaeju.github.io/)로 반영하고 주석 제거 — 완료
2. `og:image` 대표 이미지(1200×630) 업로드 — `assets/images/og-image.jpg` — 완료

## 10. 구현된 기능

- 상단 고정 헤더: 스크롤 시 흰 배경으로 전환, 현재 섹션 메뉴 강조
- 모바일 햄버거 메뉴 (열림 시 배경 스크롤 잠금, ESC·메뉴 선택 시 닫힘)
- 히어로: 매대 도면 일러스트(SVG), 핵심 정보 4항목
- 회사소개: 핵심 역량 3개 + 제작 키워드
- 제작품목: 6개 분류 탭 필터(개수 표시), 카드 26개, 스크롤 등장 애니메이션
- 카드 선택 시 **상세 모달**: 실제 제작 사진 갤러리(썸네일·화살표·키보드 좌우), 규격 예시·소재·마감·용도·제작 포인트, 품목이 채워진 메일 문의 링크
  (ESC·배경 클릭·닫기 버튼으로 닫힘, 포커스 복귀)
- 작업프로세스 4단계
- 견적문의: 전화·이메일 바로 연결, 문의 체크리스트, 메일 양식 자동 채우기
- 푸터: 사업자 정보, 연도 자동 표시
- 사진 편집 모드(`?edit=1`): 카드·상세 사진 더블클릭 교체, localStorage 저장, [초기화]·[일반 보기]
- 반응형(PC·태블릿·모바일), 키보드 접근성, 모션 최소화 설정 대응, 인쇄용 스타일
