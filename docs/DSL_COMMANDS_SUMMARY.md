# DSL 명령어 완전 요약

## 🎯 **전체 DSL 명령어 (8개)**

| #   | 명령어         | 문법                                            | 용도               |
| --- | -------------- | ----------------------------------------------- | ------------------ |
| 1   | **ADD**        | `ADD <Comp> TO <Slot> [AS <Id>] WITH ...`       | 컴포넌트 추가 (끝) |
| 2   | **ADD BEFORE** | `ADD <Comp> TO <Slot> BEFORE <Target> WITH ...` | 이전에 추가        |
| 3   | **ADD AFTER**  | `ADD <Comp> TO <Slot> AFTER <Target> WITH ...`  | 다음에 추가        |
| 4   | **REPLACE**    | `REPLACE <Slot> WITH <Comp>(...)`               | 슬롯 전체 교체     |
| 5   | **GROUP**      | `GROUP <cols> IN <Slot> USING [...]`            | 그리드 배치        |
| 6   | **REMOVE**     | `REMOVE <Comp\|Id> FROM <Slot>`                 | 컴포넌트 삭제      |
| 7   | **CLEAR**      | `CLEAR <Slot>`                                  | 슬롯 비우기        |
| 8   | **주석**       | `# 주석 내용`                                   | 설명 추가          |

---

## 📖 **1. ADD - 컴포넌트 추가**

### **기본**

```dsl
ADD Card TO Main WITH title="제목", body="내용"
```

### **ID 지정**

```dsl
ADD Card TO Main AS myCard WITH title="제목"
```

### **속성 없이**

```dsl
ADD Spinner TO Main
```

---

## 📖 **2. ADD BEFORE - 이전에 추가** ⭐

```dsl
# 기준 컴포넌트 (ID 필수!)
ADD Card TO Main AS card1 WITH title="카드 1"

# card1 이전에 추가
ADD Alert TO Main BEFORE card1 WITH text="주의!"

# 결과: Alert → Card
```

---

## 📖 **3. ADD AFTER - 다음에 추가** ⭐

```dsl
# 기준 컴포넌트 (ID 필수!)
ADD Card TO Main AS card1 WITH title="카드 1"

# card1 다음에 추가
ADD Button TO Main AFTER card1 WITH text="더보기"

# 결과: Card → Button
```

---

## 📖 **4. REPLACE - 슬롯 교체**

```dsl
# Hero 슬롯을 Jumbotron으로 완전히 교체
REPLACE Hero WITH Jumbotron(title="제목", subtitle="부제목")

# 속성 없이
REPLACE Hero WITH Jumbotron()
```

---

## 📖 **5. GROUP - 그리드 배치**

### **한 줄**

```dsl
GROUP 3 IN Main USING [ Card WITH title="A" ; Card WITH title="B" ; Card WITH title="C" ]
```

### **여러 줄**

```dsl
GROUP 2 IN Main USING [
  Card WITH title="카드 1", body="내용 1" ;
  Card WITH title="카드 2", body="내용 2"
]
```

---

## 📖 **6. REMOVE - 컴포넌트 삭제**

### **ID로 삭제**

```dsl
ADD Card TO Main AS oldCard WITH title="오래된 카드"
REMOVE oldCard FROM Main
```

### **타입으로 삭제** (첫 번째)

```dsl
REMOVE Card FROM Main
REMOVE Table FROM Main
REMOVE Alert FROM Main
```

---

## 📖 **7. CLEAR - 슬롯 비우기**

```dsl
# Main 슬롯의 모든 내용 제거
CLEAR Main

# 여러 슬롯 한 번에
CLEAR Navbar
CLEAR Hero
CLEAR Main
```

---

## 📖 **8. 주석**

```dsl
# 이것은 주석입니다
// 이것도 주석입니다

ADD Card TO Main WITH title="제목"  # 인라인 주석은 불가능
```

---

## 🎨 **실전 조합 예시**

### **예시 1: 페이지 전체 재구성**

```dsl
# 1. 모든 슬롯 초기화
CLEAR Navbar
CLEAR Hero
CLEAR Main

# 2. 새로운 구조
ADD Navbar TO Navbar WITH brand="MyApp", links="홈,소개"
REPLACE Hero WITH Jumbotron(title="환영합니다")

# 3. 순서 제어하여 추가
ADD Card TO Main AS card1 WITH title="첫 번째"
ADD Alert TO Main BEFORE card1 WITH text="공지사항"
ADD Button TO Main AFTER card1 WITH text="더보기"

# 결과: Alert → Card → Button
```

---

### **예시 2: 대시보드 구성**

```dsl
# KPI 카드 그룹
GROUP 4 IN Main USING [
  Card WITH title="사용자", body="1,234" ;
  Card WITH title="가입", body="56" ;
  Card WITH title="방문", body="345" ;
  Card WITH title="매출", body="₩1,230,000"
]

# 테이블 추가
ADD Table TO Main AS dataTable WITH headers="ID,이름,상태", rows=10

# 테이블 이전에 제목
ADD Alert TO Main BEFORE dataTable WITH variant="secondary", text="최근 주문"

# 테이블 다음에 페이지네이션
ADD Pagination TO Main AFTER dataTable WITH pages=5
```

---

### **예시 3: 동적 수정**

```dsl
# 기존 컴포넌트 제거
REMOVE oldCard FROM Main
REMOVE Alert FROM Main

# 새로운 컴포넌트 추가
ADD Card TO Main AS newCard WITH title="새 카드"

# 특정 위치에 추가
ADD Alert TO Main BEFORE newCard WITH variant="success", text="업데이트됨"
```

---

## 🔑 **핵심 규칙**

### **1. Slot 종류**

```
- Navbar: 네비게이션 바
- Hero: 히어로 섹션
- Main: 메인 콘텐츠
- Footer: 푸터
```

### **2. AS로 ID 지정 시**

```dsl
ADD Card TO Main AS myCard WITH title="제목"
```

→ HTML에 `id="myCard"` 속성 자동 추가
→ 다른 명령어에서 `myCard`로 참조 가능

### **3. 실행 순서**

```dsl
ADD Card TO Main AS card1 WITH title="1"    # 먼저 추가
ADD Alert TO Main BEFORE card1 WITH text="!" # 그 다음 위치 지정
```

→ 기준 컴포넌트가 먼저 존재해야 함!

### **4. 찾지 못할 경우**

```dsl
ADD Alert TO Main BEFORE nonExistent WITH text="알림"
```

→ 경고 출력 + Main의 끝에 추가됨

---

## 📊 **명령어 비교표**

| 명령어     | 추가 위치 | ID 필요 | Target 필요       |
| ---------- | --------- | ------- | ----------------- |
| ADD        | 끝        | 선택    | ❌                |
| ADD BEFORE | 이전      | 선택    | ✅                |
| ADD AFTER  | 다음      | 선택    | ✅                |
| REPLACE    | 전체 교체 | ❌      | ❌                |
| GROUP      | 그리드    | ❌      | ❌                |
| REMOVE     | 삭제      | -       | ✅ (ID 또는 타입) |
| CLEAR      | 전체 삭제 | ❌      | ❌                |

---

## 🎯 **빠른 참조**

```dsl
# 추가
ADD Card TO Main WITH title="제목"
ADD Card TO Main AS card1 WITH title="제목"

# 위치 제어
ADD Alert TO Main BEFORE card1 WITH text="이전"
ADD Button TO Main AFTER card1 WITH text="다음"

# 교체
REPLACE Hero WITH Jumbotron(title="제목")

# 그리드
GROUP 3 IN Main USING [ Card WITH ... ; ... ]

# 삭제
REMOVE card1 FROM Main
REMOVE Card FROM Main

# 초기화
CLEAR Main
```

---

## 📚 **관련 문서**

- `docs/DSL_COMPLETE_REFERENCE.md` - 전체 레퍼런스
- `docs/POSITION_CONTROL_GUIDE.md` - 위치 제어 상세
- `docs/DELETE_COMPONENT_GUIDE.md` - 삭제 가이드
- `scripts/dashboard-ordered.dsl` - 실전 예시

---

## 🚀 **사용법**

```bash
# 1. DSL 파일 작성
nano scripts/my-page.dsl

# 2. HTML 생성
node gen/cli.js --file public/my-page.html --script scripts/my-page.dsl

# 3. 미리보기
yarn serve
# http://localhost:5173/public/my-page.html
```

---

## 🎊 **완성!**

**21개 컴포넌트 × 8개 명령어 = 완벽한 Bootstrap 페이지 생성!**

```
Components: Navbar, Jumbotron, Card, Table, Alert, Badge,
            Breadcrumb, Button, Accordion, ListGroup, Progress,
            Spinner, Form, Pagination, Modal, Carousel, Toast, ...

Commands: ADD, ADD BEFORE, ADD AFTER, REPLACE, GROUP,
          REMOVE, CLEAR, # (주석)
```

**모든 것을 DSL로 제어할 수 있습니다!** 🚀
