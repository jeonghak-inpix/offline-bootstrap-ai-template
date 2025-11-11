# 중첩 레이아웃 가이드

## 🎯 **컨테이너 → 컬럼 → 컴포넌트 중첩하기**

DSL로 복잡한 중첩 레이아웃을 만드는 방법입니다.

---

## 📖 **기본 패턴**

### **1단계: GROUP으로 컬럼 생성 + AS로 ID 지정**

```dsl
GROUP 3 IN Main USING [
  Card AS col1 WITH title="컬럼 1" ;
  Card AS col2 WITH title="컬럼 2" ;
  Card AS col3 WITH title="컬럼 3"
]
```

### **2단계: INSIDE로 각 컬럼에 컴포넌트 추가**

```dsl
ADD ButtonGroup TO Main INSIDE col1 WITH buttons="A,B"
ADD ButtonGroup TO Main INSIDE col2 WITH buttons="C,D"
ADD ButtonGroup TO Main INSIDE col3 WITH buttons="E,F"
```

---

## 💡 **실전 예시**

### **예시 1: 3컬럼 버튼 그룹**

```dsl
# 컬럼 생성
GROUP 3 IN Main USING [
  Card AS col1 WITH title="저장/취소" ;
  Card AS col2 WITH title="편집/삭제" ;
  Card AS col3 WITH title="위/아래"
]

# 각 컬럼에 버튼그룹 추가
ADD ButtonGroup TO Main INSIDE col1 WITH buttons="저장,취소", variant="primary"
ADD ButtonGroup TO Main INSIDE col2 WITH buttons="편집,삭제", variant="success"
ADD ButtonGroup TO Main INSIDE col3 WITH buttons="위,아래", variant="secondary", vertical=true
```

**결과:**

```
┌───────────┬───────────┬───────────┐
│ 저장/취소 │ 편집/삭제 │   위/아래 │
│ [저장]    │ [편집]    │   [위]    │
│ [취소]    │ [삭제]    │   [아래]  │
└───────────┴───────────┴───────────┘
```

---

### **예시 2: 대시보드 (카드 안에 여러 요소)**

```dsl
# 3개 대시보드 카드
GROUP 3 IN Main USING [
  Card AS dashboard WITH title="대시보드" ;
  Card AS settings WITH title="설정" ;
  Card AS help WITH title="도움말"
]

# dashboard 카드 안에 여러 컴포넌트
ADD Alert TO Main INSIDE dashboard WITH text="실시간 데이터", variant="info"
ADD ButtonGroup TO Main INSIDE dashboard WITH buttons="새로고침,내보내기"
ADD Badge TO Main INSIDE dashboard WITH text="LIVE", variant="danger"

# settings 카드 안에
ADD Alert TO Main INSIDE settings WITH text="사용자 설정", variant="secondary"
ADD ButtonGroup TO Main INSIDE settings WITH buttons="저장,초기화"
ADD Dropdown TO Main INSIDE settings WITH text="언어", items="한국어,English"

# help 카드 안에
ADD Alert TO Main INSIDE help WITH text="FAQ", variant="warning"
ADD ButtonGroup TO Main INSIDE help WITH buttons="문서,예시"
ADD Collapse TO Main INSIDE help WITH id="faq", btnText="더보기", text="자주 묻는 질문..."
```

**결과:** 각 카드에 3-4개의 다른 컴포넌트가 중첩됨!

---

### **예시 3: 상품 카드 (이미지 + 버튼)**

```dsl
# 3개 상품 카드
GROUP 3 IN Main USING [
  Card AS product1 WITH title="상품 A", body="₩10,000", img="product1.jpg" ;
  Card AS product2 WITH title="상품 B", body="₩20,000", img="product2.jpg" ;
  Card AS product3 WITH title="상품 C", body="₩30,000", img="product3.jpg"
]

# 각 상품에 구매 버튼
ADD ButtonGroup TO Main INSIDE product1 WITH buttons="장바구니,구매"
ADD ButtonGroup TO Main INSIDE product2 WITH buttons="장바구니,구매"
ADD ButtonGroup TO Main INSIDE product3 WITH buttons="장바구니,구매"
```

---

## 🎨 **고급 패턴**

### **패턴 1: 다단계 중첩**

```dsl
# Level 1: 2개 컬럼
GROUP 2 IN Main USING [
  Card AS left WITH title="왼쪽" ;
  Card AS right WITH title="오른쪽"
]

# Level 2: 왼쪽에 Alert + ButtonGroup
ADD Alert TO Main INSIDE left WITH text="공지사항"
ADD ButtonGroup TO Main INSIDE left WITH buttons="확인,취소"

# Level 2: 오른쪽에 Table + Pagination
ADD Table TO Main INSIDE right AS table1 WITH headers="ID,이름", rows=5
ADD Pagination TO Main INSIDE right AFTER table1 WITH pages=3
```

---

### **패턴 2: 4컬럼 그리드**

```dsl
# 4개 KPI 카드
GROUP 4 IN Main USING [
  Card AS kpi1 WITH title="사용자", body="1,234" ;
  Card AS kpi2 WITH title="매출", body="₩1.2M" ;
  Card AS kpi3 WITH title="주문", body="56" ;
  Card AS kpi4 WITH title="리뷰", body="234"
]

# 각 KPI에 상세 보기 버튼
ADD Button TO Main INSIDE kpi1 WITH text="상세", variant="primary", size="sm"
ADD Button TO Main INSIDE kpi2 WITH text="상세", variant="success", size="sm"
ADD Button TO Main INSIDE kpi3 WITH text="상세", variant="info", size="sm"
ADD Button TO Main INSIDE kpi4 WITH text="상세", variant="warning", size="sm"
```

---

## 🔑 **핵심 규칙**

### **1. GROUP에서 AS 사용**

```dsl
GROUP 3 IN Main USING [
  Card AS id1 WITH title="제목" ;
  Card AS id2 WITH title="제목" ;
  Card AS id3 WITH title="제목"
]
```

→ 각 컴포넌트에 `id="id1"`, `id="id2"`, `id="id3"` 자동 추가

### **2. INSIDE로 중첩**

```dsl
ADD ButtonGroup TO Main INSIDE id1 WITH buttons="A,B"
```

→ id1 요소 안에 ButtonGroup 삽입

### **3. 순서 중요**

```dsl
# ✅ 올바름 (GROUP 먼저, INSIDE 나중)
GROUP 3 IN Main USING [ Card AS col1 ; ... ]
ADD ButtonGroup INSIDE col1 WITH ...

# ❌ 잘못됨 (col1이 아직 없음)
ADD ButtonGroup INSIDE col1 WITH ...
GROUP 3 IN Main USING [ Card AS col1 ; ... ]
```

---

## 📊 **지원하는 중첩**

| 외부          | 내부 가능 컴포넌트                                                      |
| ------------- | ----------------------------------------------------------------------- |
| **Card**      | ButtonGroup, Button, Alert, Badge, Dropdown, Collapse, 등 모든 컴포넌트 |
| **Container** | Row, Col, 모든 컴포넌트                                                 |
| **Col**       | 모든 컴포넌트                                                           |

---

## 🚀 **테스트**

```bash
# 예시 실행
node gen/cli.js --file public/simple-nested.html --script scripts/simple-nested.dsl

# 미리보기
yarn serve
# http://localhost:5173/public/simple-nested.html
```

---

## 🎊 **완성!**

### **중첩 레이아웃 DSL:**

```dsl
# 3컬럼 생성 (AS로 ID 지정!)
GROUP 3 IN Main USING [
  Card AS col1 WITH title="컬럼 1" ;
  Card AS col2 WITH title="컬럼 2" ;
  Card AS col3 WITH title="컬럼 3"
]

# 각 컬럼 안에 ButtonGroup (INSIDE 사용!)
ADD ButtonGroup TO Main INSIDE col1 WITH buttons="A,B"
ADD ButtonGroup TO Main INSIDE col2 WITH buttons="C,D"
ADD ButtonGroup TO Main INSIDE col3 WITH buttons="E,F"
```

**Container → Columns → ButtonGroup 완벽 구현!** 🎨✨

