/* =========================================================
   제이디com — script.js
   ---------------------------------------------------------
   · 제작 품목 데이터(ITEMS)와 카드/탭/모달 렌더링
   · 모바일 메뉴, 스크롤 상태, 섹션 하이라이트
   ---------------------------------------------------------
   [사진 교체 방법]
   각 품목의 photos 배열에 사진(slug)을 넣으면 카드와 상세 화면에
   실제 사진이 표시됩니다. (photos가 비어 있으면 도면 실루엣)
   파일은 assets/images/ 에 3종으로 준비합니다.
     {slug}.jpg        상세 모달 큰 사진 (가로 최대 1200px)
     {slug}-card.jpg   카드 썸네일 (800 × 800, 1:1)
     {slug}-thumb.jpg  모달 갤러리 썸네일 (240 × 240)
   코드를 건드리지 않고 바꾸려면 주소 끝에 ?edit=1 을 붙여 편집 모드로
   카드·상세 사진을 더블클릭(또는 '사진 교체' 버튼)해 교체할 수 있습니다.
   교체본은 이 브라우저(localStorage)에만 저장됩니다.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. 분류 ---------- */
  const CATEGORIES = [
    { id: "all", label: "전체" },
    { id: "fomex", label: "포맥스매대" },
    { id: "steel", label: "철재매대" },
    { id: "acrylic", label: "아크릴매대" },
    { id: "paper", label: "종이매대" },
    { id: "banner", label: "배너·현수막" },
    { id: "pop", label: "폼보드·POP" }
  ];

  /* ---------- 2. 품목 데이터 ----------
     photos: 실제 제작 사례 사진. 첫 번째 사진이 카드 대표 이미지가 됩니다.
       slug    — assets/images/{slug}.jpg / {slug}-card.jpg / {slug}-thumb.jpg
       caption — 상세 화면 사진 아래에 보이는 현장 설명
       alt     — 검색·AI 크롤러용 대체 텍스트
     사진이 없는 품목은 도면 실루엣 자리표시자가 보입니다.
     spec:  [항목, 내용] — 규격은 '예시'이며 현장 조건에 맞춰 조정됩니다. */

  const imgPath = (slug, suffix = "") => `assets/images/${slug}${suffix}.jpg`;

  const ITEMS = [
    /* ===== 포맥스매대 ===== */
    {
      id: "fomex-housing",
      cat: "fomex",
      name: "포맥스 하우징매대",
      desc: "상품을 감싸는 하우징 구조로 브랜드 존을 만드는 매대",
      tags: ["브랜드존", "매장 오픈", "신제품 런칭"],
      spec: [
        ["규격 예시", "900 × 400 × 1,800mm"],
        ["소재", "포맥스 10T / 5T, 아크릴 옵션"],
        ["마감·공정", "실사출력, 상단 로고 입체 마감, 조립 구조"],
        ["주요 용도", "브랜드 단독 코너, 오픈 기념 행사장"]
      ],
      points: [
        "상단 헤더에 로고와 캠페인 문구를 크게 배치합니다.",
        "상품이 보이는 창을 아크릴로 마감해 고급감을 더합니다.",
        "여러 대를 이어 붙일 수 있도록 모듈로 나눠 제작합니다."
      ],
      photos: [
        {
          slug: "caprisun-bus-housing-emart-gimpo",
          caption: "카프리썬 버스형 하우징매대 · 이마트 김포한강점 설치",
          alt: "제이디com 제작 카프리썬 버스 모양 포맥스 하우징매대 - 이마트 김포한강점 매장 설치 사례"
        },
        {
          slug: "caprisun-bus-housing-workshop",
          caption: "카프리썬 버스형 하우징매대 · 제작 현장",
          alt: "제이디com 제작 카프리썬 버스형 포맥스 하우징매대 제작 현장"
        }
      ]
    },
    {
      id: "model-display",
      cat: "fomex",
      name: "제품 모형매대",
      desc: "컵라면·음료 등 제품을 대형 모형으로 재현해 매장의 시선을 한 번에 끄는 매대",
      tags: ["임팩트 진열", "면세점·대형마트", "행사장"],
      spec: [
        ["규격 예시", "Ø600 ~ 900 × 1,300 ~ 1,700mm"],
        ["소재", "포맥스 10T, 원형 가공, 철재 바닥판"],
        ["마감·공정", "실사출력 합지, 원형 CNC 재단, 상·하 분리 조립"],
        ["주요 용도", "대형마트·면세점 임팩트 진열, 신제품 런칭, 행사장 포토존"]
      ],
      points: [
        "제품 패키지 그래픽을 원통 측면에 그대로 입혀 완성도를 높입니다.",
        "상단 뚜껑과 내부 공간을 활용해 시식·사은품 적재도 가능합니다.",
        "운반과 보관을 위해 상·하부 분리 조립 구조로 제작합니다."
      ],
      photos: [
        {
          slug: "nongshim-shinramyun-cup-model-display",
          caption: "농심 신라면 컵모형 원통형 시식매대",
          alt: "제이디com 제작 농심 신라면 컵라면 모형 원통형 시식매대"
        },
        {
          slug: "nongshim-shinramyun-cup-model-lotte-duty-free",
          caption: "롯데면세점 신라면 대형 컵모형 매대 · 매장 설치",
          alt: "제이디com 제작 농심 신라면 대형 컵모형 매대 - 롯데면세점 매장 설치 사례"
        },
        {
          slug: "nongshim-neoguri-udon-cup-model-trio",
          caption: "농심 너구리·우동 컵모형 원통형 매대 3종",
          alt: "제이디com 제작 농심 너구리·우동 컵모형 원통형 매대 3종"
        },
        {
          slug: "pororo-character-round-shelf",
          caption: "팔도 뽀로로 음료 모형 원통형 선반매대",
          alt: "제이디com 제작 팔도 뽀로로 캐릭터 모형 원통형 선반매대"
        }
      ]
    },
    {
      id: "fomex-round",
      cat: "fomex",
      name: "포맥스 원통형매대",
      desc: "원형 단면으로 어느 방향에서나 상품을 보여주는 매대",
      tags: ["행사장", "동선 중앙", "체험존"],
      spec: [
        ["규격 예시", "Ø600 × 1,500mm"],
        ["소재", "포맥스 10T, 원형 가공"],
        ["마감·공정", "원형 CNC 재단, 실사출력 합지"],
        ["주요 용도", "매장 중앙·행사장 체험 존, 시식 안내"]
      ],
      points: [
        "원형 단면을 따라 라운드 마감해 측면 마감선을 정리합니다.",
        "다단 선반을 넣어 사방에서 상품을 집을 수 있게 합니다.",
        "회전형이나 고정형 중 용도에 맞춰 구조를 선택합니다."
      ],
      photos: [
        {
          slug: "nongshim-kaguri-round-shelf",
          caption: "농심 카구리 원통형 선반매대 · 3연 구성",
          alt: "제이디com 제작 농심 카구리 원통형 포맥스 선반매대 3연 제작 사례"
        },
        {
          slug: "nongshim-potatochip-round-bin",
          caption: "농심 포테토칩 원통형 덤빈매대",
          alt: "제이디com 제작 농심 포테토칩 원통형 덤빈 진열매대"
        }
      ]
    },
    {
      id: "fomex-shelf",
      cat: "fomex",
      name: "포맥스 선반매대",
      desc: "선반 간격을 조정해 여러 상품을 단에 따라 진열하는 매대",
      tags: ["다품목 진열", "상시 매대", "매장 집기"],
      spec: [
        ["규격 예시", "600 × 350 × 1,600mm"],
        ["소재", "포맥스 10T / 5T"],
        ["마감·공정", "실사출력 합지, 선반 보강, CNC 재단"],
        ["주요 용도", "여러 SKU 동시 진열, 시즌 상품 정리"]
      ],
      points: [
        "상품 높이에 맞춰 선반 간격을 3~5단으로 조정합니다.",
        "선반 앞쪽에 가격·상품명 띠지를 함께 제작할 수 있습니다.",
        "무거운 상품은 선반 두께와 보강 구조를 키워 제작합니다."
      ],
      photos: [
        {
          slug: "dongwon-greenmaeil-almond-oat-shelf",
          caption: "동원 그린덴마크 아몬드·귀리 선반매대 · 대량 양산",
          alt: "제이디com 제작 동원 그린덴마크 아몬드·귀리 포맥스 선반매대 대량 양산 사례"
        },
        {
          slug: "qone-sangchehwan-3tier-shelf",
          caption: "큐원 상쾌환 3단 선반매대 · 다수 매장 납품",
          alt: "제이디com 제작 큐원 상쾌환 3단 포맥스 선반매대 양산 사례"
        }
      ]
    },
    {
      id: "fomex-sculpture",
      cat: "fomex",
      name: "포맥스 조형매대",
      desc: "브랜드 로고나 제품을 입체 조형으로 재현해 매장의 포인트가 되는 매대",
      tags: ["조형물", "런칭", "포토존"],
      spec: [
        ["규격 예시", "현장에 맞춰 설계 (가로 900 × 높이 1,900mm 내외)"],
        ["소재", "포맥스 5T / 10T, 폼보드"],
        ["마감·공정", "실사출력 합지, CNC 조형 재단, 조립 구조"],
        ["주요 용도", "신제품 런칭, 매장 포인트 조형물, 포토존"]
      ],
      points: [
        "브랜드 로고나 상징물을 여러 겹의 포맥스로 쌓아 입체감을 만듭니다.",
        "조형 안쪽에 선반을 넣어 상품을 함께 진열할 수 있게 설계합니다.",
        "운반과 조립을 고려해 큰 조형은 여러 조각으로 나눠 제작합니다."
      ],
      photos: [
        {
          slug: "petit-paris-eiffel-sculpture-display",
          caption: "쁘띠파리 롤브레드 에펠탑 조형매대 · 폼보드 조형 제작",
          alt: "제이디com 제작 쁘띠파리 롤브레드 에펠탑 모양 포맥스 조형매대"
        }
      ]
    },
    {
      id: "fomex-general",
      cat: "fomex",
      name: "포맥스 일반매대",
      desc: "브랜드 이미지를 입혀 매장 어디에나 세울 수 있는 기본형 진열 매대",
      tags: ["신제품 진열", "프로모션", "상시 매대"],
      spec: [
        ["규격 예시", "600 × 350 × 1,700mm (가로 × 깊이 × 높이)"],
        ["소재", "포맥스 10T / 5T"],
        ["마감·공정", "실사출력 합지, 무광 라미네이팅, CNC 재단"],
        ["주요 용도", "매장 입구·매대 앞 신제품 진열, 프로모션 존"]
      ],
      points: [
        "정면 그래픽과 선반 높이를 상품 크기에 맞춰 설계합니다.",
        "하단에 무게를 실어 안정감 있게 세울 수 있게 구성합니다.",
        "매장 진열 기준에 맞춰 폭과 깊이를 조정할 수 있습니다."
      ],
      photos: []
    },
    {
      id: "fomex-flat",
      cat: "fomex",
      name: "포맥스 평대",
      desc: "낮은 진열대로 매장 앞 프로모션 존을 만드는 평매대",
      tags: ["매장 앞", "대량 진열", "행사"],
      spec: [
        ["규격 예시", "900 × 450 × 600mm"],
        ["소재", "포맥스 10T, 보강 목재 옵션"],
        ["마감·공정", "실사출력 합지, 상판 무광 마감"],
        ["주요 용도", "입구 프로모션, 특가·행사 상품 적재 진열"]
      ],
      points: [
        "상판에 적재 하중을 고려해 하부 보강을 넣습니다.",
        "앞면 띠지에 브랜드 컬러를 넣어 멀리서도 눈에 띄게 합니다.",
        "낮은 시선에서 상품이 잘 보이도록 상판 높이를 조정합니다."
      ],
      photos: []
    },

    /* ===== 철재매대 ===== */
    {
      id: "steel-assembly",
      cat: "steel",
      name: "철재 조립식 집기",
      desc: "볼트 조립으로 이동과 보수가 쉬운 철재 매장 집기",
      tags: ["매장 집기", "장기 사용", "리뉴얼"],
      spec: [
        ["규격 예시", "900 × 450 × 1,800mm"],
        ["소재", "철재 각관·메쉬, 분체 도장"],
        ["마감·공정", "용접·볼트 조립, 분체 도장, 목재 상판 옵션"],
        ["주요 용도", "상시 진열 집기, 매장 리뉴얼, 창고 이동 설치"]
      ],
      points: [
        "볼트 조립 구조로 매장 이동과 부분 교체가 쉽습니다.",
        "브랜드 컬러에 맞춘 분체 도장 색상을 지정할 수 있습니다.",
        "바닥 수평과 흔들림을 잡는 조절 발을 적용합니다."
      ],
      photos: [
        {
          slug: "cass-nongshim-collab-display",
          caption: "카스×농심 콜라보 철재·포맥스 선반 집기",
          alt: "제이디com 제작 카스×농심 콜라보 철재·포맥스 복합 선반 집기"
        },
        {
          slug: "bibigo-steel-mesh-assembly-rack",
          caption: "비비고 철재 메쉬 조립식 진열 집기",
          alt: "제이디com 제작 비비고 철재 메쉬·선반 조립식 진열 집기"
        }
      ]
    },
    {
      id: "steel-shelf",
      cat: "steel",
      name: "철재 선반매대",
      desc: "다단 선반으로 대량 상품을 안정적으로 쌓는 철재 매대",
      tags: ["대량 진열", "상시 집기", "물류"],
      spec: [
        ["규격 예시", "1,200 × 500 × 1,800mm"],
        ["소재", "철재 각관, 선반 철판·메쉬"],
        ["마감·공정", "용접 조립, 분체 도장, 논슬립 마감 옵션"],
        ["주요 용도", "대형마트 상시 진열, 창고형 매장, 행사 적재"]
      ],
      points: [
        "선반 단수를 3~5단으로 조정하고 단별 높이를 지정합니다.",
        "하중이 큰 경우 각관 두께와 보강재를 키워 제작합니다.",
        "가격 띠지와 브랜드 사인을 선반 앞에 부착할 수 있습니다."
      ],
      photos: [
        {
          slug: "nongshim-multi-tier-steel-shelf",
          caption: "농심 다단 철재 선반매대 · 3연 구성",
          alt: "제이디com 제작 농심 다단 철재 선반매대 3연 제작 사례"
        },
        {
          slug: "ice-coffee-3tier-steel-stand",
          caption: "아이스커피 3단 철재 스탠드 매대",
          alt: "제이디com 제작 아이스커피 3단 철재 스탠드 매대"
        }
      ]
    },
    {
      id: "tasting-mobile",
      cat: "steel",
      name: "이동식 시식매대",
      desc: "바퀴와 상판을 갖춰 매장·행사장 어디서든 쓸 수 있는 이동형 시식대",
      tags: ["시식·시음", "행사", "이동 설치"],
      spec: [
        ["규격 예시", "600 × 450 × 900mm (상판 700~900mm)"],
        ["소재", "철재 프레임, 포맥스 패널"],
        ["마감·공정", "분체 도장, 실사출력 패널, 캐스터 부착"],
        ["주요 용도", "매장 시식 코너, 행사장 시식·시음, 시식원 대기대"]
      ],
      points: [
        "매장 안에서 밀어 옮길 수 있도록 바퀴와 손잡이를 함께 설계합니다.",
        "상판은 시식 도구를 올려도 흔들리지 않게 보강합니다.",
        "앞면 패널만 교체해 시즌·캠페인에 맞춰 다시 쓸 수 있습니다."
      ],
      photos: [
        {
          slug: "nongshim-mobile-tasting-stand-store",
          caption: "농심 이동식 시식대 · 매장 설치",
          alt: "제이디com 제작 농심 이동식 시식대 - 매장 설치 사례"
        },
        {
          slug: "nongshim-baehongdong-mobile-tasting-stand",
          caption: "농심 배홍동 이동식 시식대 · 카트형",
          alt: "제이디com 제작 농심 배홍동 이동식 시식대 카트형"
        }
      ]
    },
    {
      id: "steel-cart",
      cat: "steel",
      name: "철재 이동식 카트매대",
      desc: "바퀴를 달아 매장 안 어디로든 옮겨 세우는 철재 진열 카트",
      tags: ["이동 설치", "매장 행사", "철재 집기"],
      spec: [
        ["규격 예시", "800 × 500 × 900mm"],
        ["소재", "철재 각관·메쉬, 분체 도장"],
        ["마감·공정", "용접·볼트 조립, 분체 도장, 캐스터"],
        ["주요 용도", "매장 행사·프로모션 진열, 상품 보충 카트"]
      ],
      points: [
        "메쉬 패널로 상품이 떨어지지 않으면서 안이 들여다보입니다.",
        "캐스터에 브레이크를 달아 진열 중에는 고정되게 합니다.",
        "브랜드 띠지를 앞뒤로 넣어 어느 방향에서도 보이게 합니다."
      ],
      photos: [
        {
          slug: "nongshim-snack-mobile-steel-cart",
          caption: "농심 스낵 이동식 철재 카트매대",
          alt: "제이디com 제작 농심 스낵 이동식 철재 카트 평대"
        }
      ]
    },
    {
      id: "steel-round-tasting",
      cat: "steel",
      name: "철재 원통형 시식매대",
      desc: "시식·시음 행사에 쓰는 원형 스탠드형 시식대",
      tags: ["시식·시음", "행사", "체험"],
      spec: [
        ["규격 예시", "Ø800 × 1,100mm"],
        ["소재", "철재 원형 프레임, 상판 마감"],
        ["마감·공정", "원형 절곡, 분체 도장, 상판 라미네이트"],
        ["주요 용도", "시식 코너, 시음 행사, 체험 부스"]
      ],
      points: [
        "시식 도구와 컵을 올릴 상판 지름을 행사 규모에 맞춥니다.",
        "위생 가드와 컵 홀더를 함께 구성할 수 있습니다.",
        "행사 후 보관·이동을 고려해 분리 조립이 되게 제작합니다."
      ],
      photos: []
    },

    /* ===== 아크릴매대 ===== */
    {
      id: "acrylic-tasting",
      cat: "acrylic",
      name: "아크릴 시식대",
      desc: "위생 가드와 진열 선반을 함께 구성한 시식 카운터",
      tags: ["시식대", "위생", "매장 행사"],
      spec: [
        ["규격 예시", "900 × 500 × 1,400mm"],
        ["소재", "아크릴 5T / 8T, 포맥스 하부"],
        ["마감·공정", "아크릴 절곡·접착, 실사 그래픽 부착"],
        ["주요 용도", "식품 시식·시음, 매장 체험 존"]
      ],
      points: [
        "상품이 잘 보이도록 가드 각도와 높이를 조정합니다.",
        "컵·냅킨 수납 공간을 하부에 함께 설계합니다.",
        "세척을 고려해 접착면과 모서리를 라운드 처리합니다."
      ],
      photos: []
    },
    {
      id: "acrylic-guard",
      cat: "acrylic",
      name: "아크릴 보호대",
      desc: "카운터와 진열대에 세우는 투명 아크릴 가드",
      tags: ["카운터", "위생", "안내"],
      spec: [
        ["규격 예시", "600 × 700mm (폭 × 높이), 두께 5T"],
        ["소재", "투명 아크릴 5T"],
        ["마감·공정", "레이저 재단, 모서리 연마, 하부 브래킷"],
        ["주요 용도", "계산대·안내 데스크, 시식 카운터"]
      ],
      points: [
        "투명도를 살리기 위해 모서리를 연마해 마감합니다.",
        "하부 브래킷으로 세워 두거나 카운터에 고정할 수 있습니다.",
        "안내 문구는 별도 스티커나 인쇄로 부착합니다."
      ],
      photos: []
    },
    {
      id: "acrylic-box",
      cat: "acrylic",
      name: "아크릴 진열박스",
      desc: "투명 박스 안에 상품을 넣어 강조하는 진열 케이스",
      tags: ["진열 케이스", "프리미엄", "소품"],
      spec: [
        ["규격 예시", "300 × 300 × 400mm"],
        ["소재", "아크릴 3T / 5T (투명·컬러·미러)"],
        ["마감·공정", "레이저 재단, 접착, 조명 옵션"],
        ["주요 용도", "소형 상품 강조 진열, 프리미엄 라인"]
      ],
      points: [
        "박스 안쪽에 LED 조명을 넣어 상품을 강조할 수 있습니다.",
        "앞면 도어나 개폐 구조로 진열과 교체가 편하게 제작합니다.",
        "컬러·미러 아크릴로 배면 마감을 다르게 가져갈 수 있습니다."
      ],
      photos: []
    },
    {
      id: "acrylic-mini",
      cat: "acrylic",
      name: "아크릴 미니랙",
      desc: "좁은 카운터 위에 올리는 계단형 미니 진열대",
      tags: ["카운터", "소량 진열", "계산대"],
      spec: [
        ["규격 예시", "300 × 200 × 350mm"],
        ["소재", "아크릴 5T (투명·화이트)"],
        ["마감·공정", "절곡·접착, 계단형 단 구성"],
        ["주요 용도", "계산대 앞 소량 진열, 신제품 소개"]
      ],
      points: [
        "단 높이를 조정해 상품이 서로 가리지 않게 배치합니다.",
        "접이식으로 제작하면 행사 후 보관이 간편합니다.",
        "작은 로고판을 앞면에 부착할 수 있습니다."
      ],
      photos: []
    },

    /* ===== 종이매대 ===== */
    {
      id: "paper-shelf",
      cat: "paper",
      name: "종이 선반매대",
      desc: "가볍고 조립이 빨라 행사·단기 프로모션에 맞는 매대",
      tags: ["단기 프로모션", "행사", "이동 설치"],
      spec: [
        ["규격 예시", "500 × 300 × 1,200mm"],
        ["소재", "골판지(서체), 인쇄 합지"],
        ["마감·공정", "옵셋·실사 인쇄, 도무송 재단, 조립 구조"],
        ["주요 용도", "매장 행사, 시식회, 팝업, 단기 진열"]
      ],
      points: [
        "접어서 납품해 매장에서 바로 조립할 수 있게 합니다.",
        "한 겹을 더 보강해 상품 무게를 견디도록 설계합니다.",
        "폐기·재활용이 쉬워 단기 행사에 적합합니다."
      ],
      photos: [
        {
          slug: "netflix-4tier-paper-shelf",
          caption: "넷플릭스 4단 종이 선반매대",
          alt: "제이디com 제작 넷플릭스 4단 종이 선반매대"
        }
      ]
    },
    {
      id: "paper-box",
      cat: "paper",
      name: "종이 박스형 매대",
      desc: "박스 형태로 상품을 받쳐 보여주는 진열 매대",
      tags: ["대량 진열", "적재형", "매장 행사"],
      spec: [
        ["규격 예시", "600 × 400 × 900mm"],
        ["소재", "이중 골판지 또는 포맥스 5T, 인쇄 합지"],
        ["마감·공정", "인쇄, 도무송, 하중 보강"],
        ["주요 용도", "대량 특가 진열, 행사장 적재 진열"]
      ],
      points: [
        "상품을 위에서 채워 넣는 구조로 보충이 빠릅니다.",
        "바닥면을 이중으로 보강해 대량 적재에도 형태가 유지됩니다.",
        "박스 겉면 전체를 브랜드 그래픽으로 마감합니다."
      ],
      photos: [
        {
          slug: "pulmuone-box-display",
          caption: "풀무원 박스형 진열대",
          alt: "제이디com 제작 풀무원 박스형 진열대"
        }
      ]
    },
    {
      id: "paper-tray",
      cat: "paper",
      name: "종이 트레이",
      desc: "납작하게 접혀 운반과 보관이 쉬운 진열 트레이",
      tags: ["진열 트레이", "행사", "대량 배포"],
      spec: [
        ["규격 예시", "400 × 300 × 150mm"],
        ["소재", "골판지, 인쇄 합지"],
        ["마감·공정", "도무송, 접이 조립, 무광 코팅 옵션"],
        ["주요 용도", "행사 상품 배포, 매장 소량 진열, 세트 구성"]
      ],
      points: [
        "여러 개를 쌓아 올릴 수 있는 구조로 제작합니다.",
        "매장별로 대량 배포할 때 조립 설명을 함께 넣을 수 있습니다.",
        "상품 로고와 캠페인 문구를 인쇄로 넣습니다."
      ],
      photos: []
    },
    {
      id: "paper-rrp",
      cat: "paper",
      name: "종이 RRP 디스플레이",
      desc: "상품을 세워 보여주는 매장 진열 완제품형 디스플레이",
      tags: ["매장 진열", "런칭", "완제품형"],
      spec: [
        ["규격 예시", "450 × 350 × 1,300mm"],
        ["소재", "골판지, 인쇄 합지"],
        ["마감·공정", "인쇄, 도무송, 조립 구조, 헤더 마감"],
        ["주요 용도", "신제품 런칭, 매장 입구 진열"]
      ],
      points: [
        "상품 낱개를 세워 꽂는 구조로 매장 진열을 줄여 줍니다.",
        "상단 헤더에 브랜드 로고와 캠페인 카피를 배치합니다.",
        "물류 적재와 매장 진열을 함께 고려해 사이즈를 잡습니다."
      ],
      photos: []
    },

    /* ===== 배너·현수막 ===== */
    {
      id: "banner-indoor",
      cat: "banner",
      name: "실내용 배너",
      desc: "X배너·이젤형으로 매장 안에서 메시지를 전하는 배너",
      tags: ["매장 안내", "행사", "이동형"],
      spec: [
        ["규격 예시", "600 × 1,600mm (X배너 기준)"],
        ["소재", "배너 원단, 알루미늄·철재 거치대"],
        ["마감·공정", "실사출력, 사방 재봉·타공, 거치대 조립"],
        ["주요 용도", "매장 입구 안내, 행사 안내, 신제품 소개"]
      ],
      points: [
        "거치대를 포함해 매장에서 바로 세울 수 있게 납품합니다.",
        "원단이 휘지 않도록 사방 마감 방식을 지정합니다.",
        "교체용 원단만 따로 제작해 재사용할 수 있습니다."
      ],
      photos: []
    },
    {
      id: "banner-outdoor",
      cat: "banner",
      name: "실외용 현수막",
      desc: "매장 외부와 행사장에서 쓰는 대형 현수막",
      tags: ["외부 홍보", "행사장", "대형"],
      spec: [
        ["규격 예시", "현장 크기에 맞춰 제작 (기본 폭 900mm~)"],
        ["소재", "현수막 원단(방수), 미싱·아일렛"],
        ["마감·공정", "실사출력, 사방 미싱, 아일렛·로프"],
        ["주요 용도", "매장 외벽, 행사장, 공사·오픈 안내"]
      ],
      points: [
        "바람에 찢기지 않도록 사방 미싱과 아일렛으로 마감합니다.",
        "설치 위치의 가시거리를 기준으로 글자 크기를 잡습니다.",
        "장기 게시 시 색 빠짐을 줄이는 출력 방식을 선택합니다."
      ],
      photos: []
    },

    /* ===== 폼보드·POP ===== */
    {
      id: "pop-standee",
      cat: "pop",
      name: "등신대",
      desc: "실물 크기 인물·제품 컷아웃으로 시선을 끄는 POP",
      tags: ["포토존", "매장 입구", "런칭"],
      spec: [
        ["규격 예시", "600 × 1,700mm (실물 비율 기준)"],
        ["소재", "포맥스 10T / 5T, 거치대"],
        ["마감·공정", "실사출력, CNC 컷팅, 무광 마감"],
        ["주요 용도", "매장 입구, 포토존, 신제품 홍보"]
      ],
      points: [
        "얼굴과 로고 위치를 기준으로 컷팅선을 잡아 어색함을 줄입니다.",
        "바닥 거치대와 뒷면 지지대로 세워 두는 구조를 함께 만듭니다.",
        "양면 출력으로 매장 안팎 어디서나 보이게 제작할 수 있습니다."
      ],
      photos: []
    },
    {
      id: "pop-wobbler",
      cat: "pop",
      name: "와블러",
      desc: "진열대 앞에서 흔들려 시선을 끄는 미니 POP",
      tags: ["진열대", "특가 안내", "소형"],
      spec: [
        ["규격 예시", "150 × 120mm 내외"],
        ["소재", "포맥스 3T / 5T 또는 인쇄 카드"],
        ["마감·공정", "인쇄, 도무송, 연결 고리"],
        ["주요 용도", "선반 앞 특가·신제품 표시, 매장 POP"]
      ],
      points: [
        "선반에 걸리는 고리와 흔들림 축을 함께 제작합니다.",
        "매장에서 바로 끼울 수 있게 조립된 상태로 납품합니다.",
        "가격·문구를 매장에서 바꿀 수 있게 여백을 둡니다."
      ],
      photos: []
    },
    {
      id: "pop-showcard",
      cat: "pop",
      name: "쇼카드",
      desc: "가격과 프로모션을 알리는 탁상용 카드",
      tags: ["가격 표시", "탁상", "매장 POP"],
      spec: [
        ["규격 예시", "150 × 200mm 내외 (A5 기준)"],
        ["소재", "포맥스 3T / 5T, 인쇄 카드"],
        ["마감·공정", "인쇄 합지, 이젤형 재단, 무광 코팅"],
        ["주요 용도", "매대 앞 가격·행사 안내, 시식 안내"]
      ],
      points: [
        "세워 두는 이젤형과 꽂이형 중 매장에 맞게 선택합니다.",
        "매장에서 문구를 바꿀 수 있도록 여백과 폰트 크기를 조정합니다.",
        "세트로 묶어 여러 매장에 같은 디자인으로 배포할 수 있습니다."
      ],
      photos: []
    },
    {
      id: "pop-print",
      cat: "pop",
      name: "실사출력",
      desc: "매장 벽면과 유리면을 채우는 대형 그래픽 출력",
      tags: ["벽면 그래픽", "유리면", "대형"],
      spec: [
        ["규격 예시", "현장 크기에 맞춰 제작 (분할 출력 가능)"],
        ["소재", "실사 원단, 점착지, 포맥스 부착"],
        ["마감·공정", "실사출력, 라미네이팅, 재단·부착"],
        ["주요 용도", "매장 벽면 그래픽, 유리 데코, 행사 배경"]
      ],
      points: [
        "벽면 재질과 곡률을 확인해 출력 소재를 정합니다.",
        "대형 사이즈는 이음선이 눈에 덜 띄게 분할 위치를 잡습니다.",
        "부착과 철거가 쉬운 점착·흡착 소재를 선택할 수 있습니다."
      ],
      photos: []
    }
  ];

  /* ---------- 3. 도면 실루엣(SVG) ----------
     카테고리별로 형태를 구분해, 사진이 들어오기 전에도
     어떤 품목인지 알아볼 수 있게 만든 자리표시자입니다. */
  const ART = {
    "fomex-general": `
      <g class="art-line">
        <path d="M58 140V36h84v104"/>
        <path d="M58 70h84M58 100h84"/>
        <path d="M48 140h104"/>
        <path d="M68 46h28M68 54h16"/>
        <path d="M66 76h28v18H66zM106 76h28v18h-28z"/>
        <path d="M66 106h28v28H66zM106 106h28v28h-28z"/>
      </g>
      <g class="art-dim"><path d="M42 36v104M38 36h8M38 140h8"/><path d="M58 152h84M58 148v8M142 148v8"/></g>`,
    "fomex-shelf": `
      <g class="art-line">
        <path d="M56 140V50h88v90"/>
        <path d="M50 50h100M56 50l8-12h72l8 12"/>
        <path d="M58 76h84M58 104h84M58 130h84"/>
        <path d="M68 58h24v10H68zM104 58h20v10h-20z"/>
        <path d="M70 82h20v16H70zM100 82h28v16h-28z"/>
        <path d="M66 110h30v14H66zM104 110h22v14h-22z"/>
        <path d="M48 140h104"/>
      </g>
      <g class="art-dim"><path d="M150 50v90M146 50h8M146 140h8"/></g>`,
    "fomex-housing": `
      <g class="art-line">
        <path d="M52 140V40h96v100"/>
        <path d="M52 62h96"/>
        <circle cx="100" cy="51" r="6"/>
        <path d="M62 74h76v54H62z"/>
        <path d="M70 92h22v24H70zM108 92h22v24h-22z"/>
        <path d="M46 140h108"/>
      </g>
      <g class="art-fill"><path d="M70 92h22v24H70zM108 92h22v24h-22z"/></g>
      <g class="art-dim"><path d="M158 40v100M154 40h8M154 140h8"/></g>`,
    "fomex-round": `
      <g class="art-line">
        <path d="M64 46v66a36 11 0 0 0 72 0V46"/>
        <ellipse cx="100" cy="46" rx="36" ry="11"/>
        <ellipse cx="100" cy="82" rx="36" ry="11"/>
        <path d="M64 112a36 11 0 0 0 72 0"/>
        <path d="M84 36h32M84 30h18"/>
        <path d="M44 140h112"/>
      </g>
      <g class="art-dim"><path d="M46 46v66M42 46h8M42 112h8"/><path d="M64 150h72"/></g>`,
    "fomex-flat": `
      <g class="art-line">
        <path d="M44 106h112l-12-12H56z"/>
        <path d="M56 106v28M144 106v28"/>
        <path d="M56 120h88"/>
        <path d="M66 108h30v8H66zM110 108h24v8h-24z"/>
        <path d="M48 140h104"/>
      </g>
      <g class="art-dim"><path d="M162 94v46M158 94h8M158 140h8"/></g>`,
    "steel-assembly": `
      <g class="art-line">
        <path d="M56 140V40M144 140V40"/>
        <path d="M56 56h88M56 92h88M56 128h88"/>
        <path d="M56 40h88"/>
        <path d="M48 140h16M136 140h16"/>
        <path d="M60 96h80"/>
      </g>
      <g class="art-fill">
        <circle cx="56" cy="56" r="3"/><circle cx="144" cy="56" r="3"/>
        <circle cx="56" cy="92" r="3"/><circle cx="144" cy="92" r="3"/>
        <circle cx="56" cy="128" r="3"/><circle cx="144" cy="128" r="3"/>
      </g>
      <g class="art-dim"><path d="M36 40v100M32 40h8M32 140h8"/></g>`,
    "steel-shelf": `
      <g class="art-line">
        <path d="M54 140V42h92v98"/>
        <path d="M54 66h92M54 90h92M54 114h92M54 138h92"/>
        <path d="M100 42v98"/>
        <path d="M62 58h30M108 58h30M62 82h30M108 82h30"/>
      </g>
      <g class="art-dim"><path d="M158 42v98M154 42h8M154 140h8"/><path d="M54 150h92"/></g>`,
    "steel-round-tasting": `
      <g class="art-line">
        <path d="M68 52v66a32 10 0 0 0 64 0V52"/>
        <ellipse cx="100" cy="52" rx="32" ry="10"/>
        <path d="M74 100a26 8 0 0 0 52 0"/>
        <path d="M90 78h20l-3 14H93z"/>
        <path d="M94 68c-2-3 2-5 0-8M104 68c-2-3 2-5 0-8"/>
        <path d="M46 140h108"/>
      </g>
      <g class="art-dim"><path d="M50 52v66M46 52h8M46 118h8"/></g>`,
    "acrylic-tasting": `
      <g class="art-line">
        <path d="M44 118h112"/>
        <path d="M58 118v22M142 118v22"/>
        <path d="M64 118l12-46h48l12 46"/>
        <path d="M80 96h40"/>
        <path d="M92 82h16l-2 12H94z"/>
        <path d="M48 140h104"/>
      </g>
      <g class="art-fill"><path d="M76 72h48l9 35H67z"/></g>
      <g class="art-dim"><path d="M170 72v46M166 72h8M166 118h8"/></g>`,
    "acrylic-guard": `
      <g class="art-line">
        <path d="M70 40h60v72H70z"/>
        <path d="M60 112h80M60 118h80"/>
        <path d="M84 112l6-12M116 112l-6-12"/>
        <path d="M46 140h108"/>
      </g>
      <g class="art-fill"><path d="M70 40h60v72H70z"/></g>
      <g class="art-dim"><path d="M146 40v72M142 40h8M142 112h8"/></g>`,
    "acrylic-box": `
      <g class="art-line">
        <path d="M58 74h68v60H58z"/>
        <path d="M58 74l14-14h68v60l-14 14"/>
        <path d="M126 74l14-14"/>
        <path d="M50 140h104"/>
      </g>
      <g class="art-fill"><circle cx="92" cy="104" r="12"/></g>
      <g class="art-dim"><path d="M166 60v74M162 60h8M162 134h8"/></g>`,
    "acrylic-mini": `
      <g class="art-line">
        <path d="M56 140V112h28V86h28V60h32"/>
        <path d="M56 112h28M84 86h28M112 60h32"/>
        <path d="M56 140h32M84 140h26M110 140h34"/>
        <path d="M64 100h14v8H64zM92 74h14v8H92zM120 48h16v8h-16z"/>
      </g>
      <g class="art-dim"><path d="M152 60v80M148 60h8M148 140h8"/></g>`,
    "paper-shelf": `
      <g class="art-line">
        <path d="M58 140V46h84v94"/>
        <path d="M50 46h100"/>
        <path d="M58 78h84M58 108h84"/>
        <path d="M66 56h30M66 88h22M66 118h26"/>
        <path d="M100 88h30v20h-30z"/>
        <path d="M48 140h104"/>
      </g>
      <g class="art-fill"><path d="M100 88h30v20h-30z"/></g>
      <g class="art-dim"><path d="M154 46v94M150 46h8M150 140h8"/></g>`,
    "paper-tray": `
      <g class="art-line">
        <path d="M54 92h92l-10 40H64z"/>
        <path d="M54 92l10-16h72l10 16"/>
        <path d="M64 116h72"/>
        <path d="M46 140h108"/>
      </g>
      <g class="art-dim"><path d="M64 132h72"/></g>`,
    "paper-rrp": `
      <g class="art-line">
        <path d="M64 140V54h72v86"/>
        <path d="M56 54h88"/>
        <path d="M56 70l-8-16M144 70l8-16"/>
        <path d="M64 86h72M64 114h72"/>
        <path d="M72 92h20v20H72zM102 92h26v20h-26z"/>
        <path d="M48 140h104"/>
      </g>
      <g class="art-fill"><path d="M72 92h20v20H72zM102 92h26v20h-26z"/></g>`,
    "paper-box": `
      <g class="art-line">
        <path d="M58 64h84v76H58z"/>
        <path d="M58 76h84M58 64l10-10h84v10"/>
        <path d="M74 86h40v34H74z"/>
        <path d="M50 140h104"/>
      </g>
      <g class="art-fill"><path d="M74 86h40v34H74z"/></g>
      <g class="art-dim"><path d="M152 64v72M148 64h8M148 136h8"/></g>`,
    "banner-indoor": `
      <g class="art-line">
        <path d="M64 30h72v72H64z"/>
        <path d="M64 30l64 108M136 30L72 138"/>
        <path d="M58 138h84"/>
        <path d="M76 46h48M76 58h32"/>
      </g>
      <g class="art-dim"><path d="M46 30v72M42 30h8M42 102h8"/></g>`,
    "banner-outdoor": `
      <g class="art-line">
        <path d="M28 50h144"/>
        <path d="M52 64h96v60H52z"/>
        <path d="M52 64l-8-12M148 64l8-12"/>
        <path d="M64 88h72M64 100h48"/>
      </g>
      <g class="art-fill"><path d="M52 64h96v60H52z"/><circle cx="52" cy="64" r="3.4"/><circle cx="148" cy="64" r="3.4"/><circle cx="52" cy="124" r="3.4"/><circle cx="148" cy="124" r="3.4"/></g>
      <g class="art-dim"><path d="M52 138h96"/></g>`,
    "pop-standee": `
      <g class="art-line">
        <circle cx="100" cy="44" r="13"/>
        <path d="M100 57v44"/>
        <path d="M78 74l22-9 22 9"/>
        <path d="M92 101l8 22 8-22"/>
        <path d="M100 123v15M74 140h52M84 140l16-15M116 140l-16-15"/>
      </g>
      <g class="art-dim"><path d="M50 31v100M46 31h8M46 131h8"/><path d="M74 150h52"/></g>`,
    "pop-wobbler": `
      <g class="art-line">
        <path d="M34 44h132"/>
        <path d="M100 44v10"/>
        <path d="M72 54h56v42H72z"/>
        <path d="M84 68h32M84 80h20"/>
      </g>
      <g class="art-fill"><path d="M72 54h56v42H72z"/></g>
      <g class="art-dim"><path d="M72 54a34 34 0 0 1-8 24"/></g>`,
    "pop-showcard": `
      <g class="art-line">
        <path d="M64 52h72v52H64z"/>
        <path d="M64 52l-6 10v42h78"/>
        <path d="M100 104v30M78 134h44"/>
        <path d="M78 68h44M78 82h26"/>
      </g>
      <g class="art-fill"><path d="M64 52h72v52H64z"/></g>
      <g class="art-dim"><path d="M150 52v52M146 52h8M146 104h8"/></g>`,
    "pop-print": `
      <g class="art-line">
        <path d="M46 40h108v76H46z"/>
        <path d="M58 100l24-26 18 20 14-12 18 18"/>
        <path d="M40 124h120"/>
        <path d="M46 124a8 8 0 0 1 16 0M134 124a8 8 0 0 1 16 0"/>
      </g>
      <g class="art-fill"><circle cx="126" cy="60" r="7"/></g>
      <g class="art-dim"><path d="M166 40v76M162 40h8M162 116h8"/></g>`
  };

  const FALLBACK_ART = `
    <g class="art-line">
      <path d="M58 140V44h84v96"/>
      <path d="M58 78h84M58 110h84"/>
      <path d="M48 140h104"/>
    </g>`;

  function artSVG(id) {
    const inner = ART[id] || FALLBACK_ART;
    return `<svg viewBox="0 0 200 160" aria-hidden="true" focusable="false">${inner}</svg>`;
  }

  /* ---------- 4. 렌더링 ---------- */
  const grid = document.getElementById("productGrid");
  const tabsBox = document.querySelector(".tabs");
  const status = document.getElementById("filterStatus");
  const dialog = document.getElementById("itemDialog");
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || "";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const photoCount = (item) => (item.photos ? item.photos.length : 0);

  // 카드 대표 사진 (교체본이 있으면 교체본)
  function cardPhoto(item) {
    const saved = getSavedPhoto(item.id, 0);
    const first = item.photos && item.photos[0];
    if (saved) return { src: saved, alt: first ? first.alt : `${item.name} 제작 사례` };
    return first ? { src: imgPath(first.slug, "-card"), alt: first.alt } : null;
  }

  function cardHTML(item) {
    const photo = cardPhoto(item);
    const count = photoCount(item);
    return `
      <article class="card" data-cat="${item.cat}" data-item="${item.id}">
        <div class="card__media">
          <div class="card__art">${artSVG(item.id)}</div>
          ${photo ? `<img class="card__photo" src="${photo.src}" alt="${esc(photo.alt)}" width="800" height="800" loading="lazy" decoding="async" />` : ""}
          <span class="card__label">제작 사례 이미지</span>
          ${count > 1 ? `<span class="card__count" aria-label="사진 ${count}장"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1.6"/><path d="m4.6 10.4 2.2-2.6 1.7 1.9L10.6 7l2 2.4"/></svg>${count}</span>` : ""}
          ${EDIT_MODE ? `<button class="card__edit" type="button" data-edit-item="${item.id}">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5h2L6 4h4l1.5 1.5h2v7h-11z"/><circle cx="8" cy="9" r="2.2"/></svg>사진 교체
          </button>` : ""}
        </div>
        <div class="card__body">
          <span class="card__cat">${catLabel(item.cat)}</span>
          <h3 class="card__title">
            <button class="card__link" type="button" data-item="${item.id}">${item.name}</button>
          </h3>
          <p class="card__desc">${item.desc}</p>
          <ul class="card__tags">${item.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
          <span class="card__more" aria-hidden="true">
            상세 보기
            <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </span>
        </div>
      </article>`;
  }

  function markPhotoLoaded(media) {
    const img = media.querySelector(".card__photo");
    if (!img) return;
    const done = () => {
      if (img.naturalWidth > 0) {
        media.classList.add("has-photo");
      } else {
        media.classList.remove("has-photo");
        img.style.display = "none";
      }
    };
    if (img.complete) done();
    img.addEventListener("load", () => { if (img.naturalWidth > 0) media.classList.add("has-photo"); });
    img.addEventListener("error", () => { media.classList.remove("has-photo"); img.style.display = "none"; });
  }

  function renderCards() {
    grid.innerHTML = ITEMS.map(cardHTML).join("");
    grid.querySelectorAll(".card__media").forEach(markPhotoLoaded);
    grid.querySelectorAll(".card__link").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.item));
    });
    grid.querySelectorAll(".card__edit").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openFilePicker(btn.dataset.editItem, 0);
      });
    });
  }

  function renderTabs() {
    tabsBox.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === "all" ? ITEMS.length : ITEMS.filter((i) => i.cat === c.id).length;
      return `<button class="tab" type="button" data-filter="${c.id}"
        aria-pressed="${c.id === "all"}" tabindex="${c.id === "all" ? "0" : "-1"}">
        ${c.label}<span class="tab__count">${count}</span>
      </button>`;
    }).join("");

    const tabs = Array.from(tabsBox.querySelectorAll(".tab"));
    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        selectTab(tab);
        filterCards(tab.dataset.filter);
      });
      tab.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });
  }

  function selectTab(target) {
    tabsBox.querySelectorAll(".tab").forEach((t) => {
      const on = t === target;
      t.setAttribute("aria-pressed", String(on));
      t.tabIndex = on ? 0 : -1;
    });
  }

  function filterCards(cat) {
    let shown = 0;
    grid.querySelectorAll(".card").forEach((card) => {
      const match = cat === "all" || card.dataset.cat === cat;
      card.hidden = !match;
      card.classList.remove("card--in");
      if (match) {
        // 다시 보일 때 짧게 순차 등장
        void card.offsetWidth;
        card.style.animationDelay = `${Math.min(shown, 8) * 35}ms`;
        card.classList.add("card--in");
        shown += 1;
      }
    });
    grid.dataset.empty = shown === 0 ? "true" : "false";
    const label = (CATEGORIES.find((c) => c.id === cat) || {}).label || "";
    if (status) status.textContent = `${label} ${shown}개 품목을 표시했습니다.`;
  }

  /* ---------- 5. 상세 모달 · 사진 갤러리 ---------- */
  let currentItem = null;
  let currentIndex = 0;
  let lastFocused = null;
  let dialogOpenedAt = 0;

  function photoAt(item, index) {
    const saved = getSavedPhoto(item.id, index);
    const p = item.photos && item.photos[index];
    if (saved) return { src: saved, alt: p ? p.alt : `${item.name} 제작 사례`, caption: p ? p.caption : "" };
    return p ? { src: imgPath(p.slug), alt: p.alt, caption: p.caption } : null;
  }

  function renderGallery() {
    const media = document.getElementById("modalMedia");
    const item = currentItem;
    if (!media || !item) return;
    const list = item.photos || [];
    const total = list.length;
    const p = photoAt(item, currentIndex);

    const nav = total > 1
      ? `<button class="gallery-nav gallery-nav--prev" type="button" data-step="-1" aria-label="이전 사진">
           <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>
         </button>
         <button class="gallery-nav gallery-nav--next" type="button" data-step="1" aria-label="다음 사진">
           <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
         </button>
         <span class="gallery-count">${currentIndex + 1} / ${total}</span>`
      : "";

    media.innerHTML = `
      <div class="modal__stage${p ? " has-photo" : ""}">
        ${p
          ? `<img class="modal__photo" src="${p.src}" alt="${esc(p.alt)}" decoding="async" />`
          : `<div class="card__art">${artSVG(item.id)}</div>`}
        ${nav}
      </div>
      <div class="modal__media-bar">
        <p class="modal__caption" id="modalCaption">${p && p.caption ? esc(p.caption) : "제작 사례 이미지를 준비 중입니다."}</p>
        ${EDIT_MODE ? `<button class="modal__editbtn" type="button" data-edit-current>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5h2L6 4h4l1.5 1.5h2v7h-11z"/><circle cx="8" cy="9" r="2.2"/></svg>이 사진 교체
          </button>` : ""}
      </div>
      ${total > 1
        ? `<div class="modal__thumbs" role="group" aria-label="제작 사례 사진">${list.map((ph, i) => {
            const thumb = getSavedPhoto(item.id, i) || imgPath(ph.slug, "-thumb");
            return `<button class="modal__thumb${i === currentIndex ? " is-active" : ""}" type="button" data-index="${i}" aria-label="${esc(ph.caption)}" aria-pressed="${i === currentIndex}">
              <img src="${thumb}" alt="" loading="lazy" decoding="async" />
            </button>`;
          }).join("")}</div>`
        : ""}
    `;
  }

  function stepGallery(dir) {
    const total = currentItem && currentItem.photos ? currentItem.photos.length : 0;
    if (total < 2) return;
    currentIndex = (currentIndex + dir + total) % total;
    renderGallery();
  }

  function openModal(id, index) {
    const item = ITEMS.find((i) => i.id === id);
    if (!item || !dialog) return;
    currentItem = item;
    currentIndex = Number(index) || 0;
    lastFocused = document.activeElement;

    renderGallery();

    document.getElementById("modalCat").textContent = catLabel(item.cat);
    document.getElementById("modalTitle").textContent = item.name;
    document.getElementById("modalDesc").textContent = item.desc;
    document.getElementById("modalSpecs").innerHTML = item.spec
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    document.getElementById("modalPoints").innerHTML = item.points
      .map((p) => `<li>${p}</li>`)
      .join("");
    document.getElementById("modalTags").innerHTML = item.tags
      .map((t) => `<li>${t}</li>`)
      .join("");

    const subject = encodeURIComponent(`[제이디com] ${item.name} 제작 문의`);
    const body = encodeURIComponent(
      `품목 : ${item.name}\n용도 : \n규격(가로 × 깊이 × 높이, mm) : \n수량 : \n희망 납기일 : \n설치 장소 : \n\n가이드 및 참고 이미지 : `
    );
    document.getElementById("modalInquiry").href =
      `mailto:echaeju@naver.com?subject=${subject}&body=${body}`;

    document.activeElement.blur && document.activeElement.blur();
    dialogOpenedAt = Date.now();
    dialog.showModal();
    document.body.classList.add("modal-open");
    const stage = dialog.querySelector(".modal__stage");
    if (stage) stage.scrollTop = 0;
    const bodyEl = dialog.querySelector(".modal__body");
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function closeModal() {
    if (!dialog || !dialog.open) return;
    dialog.close();
  }

  if (dialog) {
    const modalMedia = document.getElementById("modalMedia");
    if (modalMedia) {
      modalMedia.addEventListener("click", (e) => {
        const step = e.target.closest("[data-step]");
        if (step) { stepGallery(Number(step.dataset.step)); return; }
        const thumb = e.target.closest(".modal__thumb");
        if (thumb) { currentIndex = Number(thumb.dataset.index); renderGallery(); return; }
        if (e.target.closest("[data-edit-current]") && currentItem) {
          openFilePicker(currentItem.id, currentIndex);
        }
      });
    }

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalClose2").addEventListener("click", closeModal);
    document.getElementById("modalInquiry").addEventListener("click", () => {
      // 메일 앱이 열린 뒤 모달을 닫아 문의 섹션으로 넘어갈 수 있게 함
      setTimeout(closeModal, 400);
    });
    dialog.addEventListener("click", (e) => {
      // 카드를 더블클릭했을 때 두 번째 클릭으로 바로 닫히지 않게 함
      if (Date.now() - dialogOpenedAt < 350) return;
      if (e.target === dialog) closeModal();
    });
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); stepGallery(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepGallery(-1); }
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });
    dialog.addEventListener("cancel", () => {
      document.body.classList.remove("modal-open");
    });
  }

  /* ---------- 6. 편집 모드 (?edit=1) ----------
     주소 끝에 ?edit=1 을 붙였을 때만 켜집니다.
     카드나 상세 사진을 더블클릭하면 기기에서 사진을 골라
     이 브라우저(localStorage)에만 저장합니다. 서버·파일은 바뀌지 않습니다. */
  const EDIT_MODE = new URLSearchParams(window.location.search).get("edit") === "1";
  const STORE_KEY = "jdcom-photo-edits-v1";
  let savedPhotos = loadSavedPhotos();
  let editTarget = null;
  let fileInput = null;

  function loadSavedPhotos() {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function getSavedPhoto(itemId, index) {
    return savedPhotos[`${itemId}|${index}`] || "";
  }

  function persistPhotos() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(savedPhotos));
      return true;
    } catch (e) {
      window.alert("사진을 저장하지 못했습니다. 브라우저 저장 공간이 부족하니 [초기화]로 되돌린 뒤 다시 시도해 주세요.");
      return false;
    }
  }

  function initEditMode() {
    if (!EDIT_MODE) return;
    document.body.classList.add("is-edit");

    const bar = document.createElement("div");
    bar.className = "editbar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "편집 모드");
    bar.innerHTML = `
      <span class="editbar__label">편집 모드</span>
      <p class="editbar__text">카드나 상세 사진을 <strong>더블클릭</strong>하면 이 기기에서만 사진을 교체할 수 있습니다.</p>
      <button class="editbar__btn" type="button" id="editReset">초기화</button>
      <a class="editbar__link" href="${esc(window.location.pathname)}">일반 보기</a>`;
    document.body.appendChild(bar);

    document.getElementById("editReset").addEventListener("click", () => {
      if (!Object.keys(savedPhotos).length) {
        window.alert("바꾼 사진이 없습니다.");
        return;
      }
      if (!window.confirm("이 기기에 저장한 사진 교체를 모두 되돌릴까요?")) return;
      savedPhotos = {};
      try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* 저장소를 못 쓰는 환경 */ }
      window.location.reload();
    });

    fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.hidden = true;
    fileInput.id = "editFileInput";
    document.body.appendChild(fileInput);
    fileInput.addEventListener("change", onFileChosen);
  }

  function openFilePicker(itemId, index) {
    if (!EDIT_MODE || !fileInput) return;
    editTarget = { itemId, index };
    fileInput.value = "";
    fileInput.click();
  }

  function onFileChosen() {
    const file = fileInput.files && fileInput.files[0];
    if (!file || !editTarget) return;
    const target = editTarget;
    editTarget = null;
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const MAX = 1400;
        const scale = Math.min(1, MAX / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

        const key = `${target.itemId}|${target.index}`;
        const before = savedPhotos[key];
        savedPhotos[key] = canvas.toDataURL("image/jpeg", 0.82);
        if (!persistPhotos()) {
          if (before) savedPhotos[key] = before;
          else delete savedPhotos[key];
          return;
        }
        refreshItemPhotos(target.itemId);
      };
      image.onerror = () => window.alert("이미지를 읽지 못했습니다. 다른 사진 파일로 다시 시도해 주세요.");
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function refreshItemPhotos(itemId) {
    const item = ITEMS.find((i) => i.id === itemId);
    const card = grid.querySelector(`.card[data-item="${itemId}"]`);
    if (item && card) {
      const media = card.querySelector(".card__media");
      const photo = cardPhoto(item);
      let img = media.querySelector(".card__photo");
      if (photo) {
        if (!img) {
          img = document.createElement("img");
          img.className = "card__photo";
          img.width = 800;
          img.height = 800;
          img.decoding = "async";
          const label = media.querySelector(".card__label");
          media.insertBefore(img, label);
        }
        img.style.display = "";
        img.src = photo.src;
        img.alt = photo.alt;
        media.classList.add("has-photo");
      }
    }
    if (dialog && dialog.open && currentItem && currentItem.id === itemId) renderGallery();
  }

  document.addEventListener("dblclick", (e) => {
    if (!EDIT_MODE) return;
    const media = e.target.closest(".card__media");
    if (media) {
      const card = media.closest(".card");
      if (card) {
        e.preventDefault();
        openFilePicker(card.dataset.item, 0);
      }
      return;
    }
    if (e.target.closest(".modal__media") && currentItem) {
      e.preventDefault();
      openFilePicker(currentItem.id, currentIndex);
    }
  });

  /* ---------- 7. 헤더 · 모바일 메뉴 ---------- */
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  const mqMobile = window.matchMedia("(max-width: 940px)");

  function setScrolled() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function closeNav() {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
    document.body.style.removeProperty("overflow");
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const open = !header.classList.contains("is-open");
      header.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      if (mqMobile.matches) document.body.style.overflow = open ? "hidden" : "";
      setScrolled();
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) closeNav();
  });

  window.addEventListener("resize", () => {
    if (!mqMobile.matches) closeNav();
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setScrolled();
      ticking = false;
    });
  }, { passive: true });

  setScrolled();

  /* ---------- 8. 스크롤 등장 · 섹션 하이라이트 ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spyIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach((s) => spyIO.observe(s));
  }

  /* ---------- 9. 기타 ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderTabs();
  renderCards();
  initEditMode();
})();
