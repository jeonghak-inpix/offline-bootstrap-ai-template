# 새로 추가된 컴포넌트 (10개)

## 🆕 **Bootstrap 컴포넌트 완전 지원!**

**28개 → 29개 컴포넌트로 확장!**

---

## 📋 **새 컴포넌트 목록**

| #   | 컴포넌트        | 용도          | 주요 속성                       |
| --- | --------------- | ------------- | ------------------------------- |
| 1   | **ButtonGroup** | 버튼 그룹     | buttons, variant, vertical      |
| 2   | **Dropdown**    | 드롭다운 메뉴 | text, items, variant            |
| 3   | **NavTabs**     | 탭 내비게이션 | tabs, style                     |
| 4   | **Offcanvas**   | 사이드 패널   | id, title, body, placement      |
| 5   | **Collapse**    | 접기/펼치기   | id, text, btnText               |
| 6   | **Placeholder** | 스켈레톤 로딩 | -                               |
| 7   | **Tooltip**     | 툴팁          | text, title, placement          |
| 8   | **Popover**     | 팝오버        | text, title, content, placement |
| 9   | **Scrollspy**   | 스크롤 스파이 | items                           |
| 10  | Close button    | 닫기 버튼     | (자동 포함)                     |

---

## 💡 **사용 예시**

### **1. ButtonGroup - 버튼 그룹**

```dsl
# 가로 버튼 그룹
ADD ButtonGroup TO Main WITH buttons="저장,취소,삭제", variant="primary"

# 세로 버튼 그룹
ADD ButtonGroup TO Main WITH buttons="옵션1,옵션2,옵션3", vertical=true, variant="outline-secondary"
```

**HTML 결과:**

```html
<div class="btn-group" role="group">
  <button class="btn btn-primary">저장</button>
  <button class="btn btn-primary">취소</button>
  <button class="btn btn-primary">삭제</button>
</div>
```

---

### **2. Dropdown - 드롭다운 메뉴**

```dsl
ADD Dropdown TO Main WITH text="메뉴 선택", items="프로필,설정,로그아웃", variant="secondary"
```

**HTML 결과:**

```html
<div class="dropdown">
  <button
    class="btn btn-secondary dropdown-toggle"
    type="button"
    data-bs-toggle="dropdown"
  >
    메뉴 선택
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">프로필</a></li>
    <li><a class="dropdown-item" href="#">설정</a></li>
    <li><a class="dropdown-item" href="#">로그아웃</a></li>
  </ul>
</div>
```

---

### **3. NavTabs - 탭 내비게이션**

```dsl
# 기본 탭
ADD NavTabs TO Main WITH tabs="홈,프로필,설정", style="tabs"

# Pills 스타일
ADD NavTabs TO Main WITH tabs="탭1,탭2,탭3", style="pills"
```

**HTML 결과:**

```html
<ul class="nav nav-tabs">
  <li class="nav-item">
    <a class="nav-link active" href="#tab1">홈</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" href="#tab2">프로필</a>
  </li>
  ...
</ul>
```

---

### **4. Offcanvas - 사이드 패널**

```dsl
# 왼쪽에서 열림
ADD Offcanvas TO Main WITH id="sidebar", title="사이드바", body="메뉴 내용", btnText="메뉴 열기", placement="start"

# 오른쪽에서 열림
ADD Offcanvas TO Main WITH id="panel", title="패널", body="내용", placement="end"

# 상단/하단
# placement: start, end, top, bottom
```

---

### **5. Collapse - 접기/펼치기**

```dsl
ADD Collapse TO Main WITH id="details", btnText="더보기", text="접혀있는 상세 내용입니다"
```

---

### **6. Placeholder - 스켈레톤 로딩**

```dsl
# 로딩 중 표시
ADD Placeholder TO Main
```

**HTML 결과:**

```html
<div class="card">
  <div class="card-body">
    <h5 class="card-title placeholder-glow">
      <span class="placeholder col-6"></span>
    </h5>
    <p class="card-text placeholder-glow">
      <span class="placeholder col-7"></span>
      <span class="placeholder col-4"></span>
    </p>
  </div>
</div>
```

---

### **7. Tooltip - 툴팁**

```dsl
ADD Tooltip TO Main WITH text="마우스 올리기", title="도움말 내용", placement="top"

# placement: top, bottom, left, right
```

---

### **8. Popover - 팝오버**

```dsl
ADD Popover TO Main WITH text="클릭하세요", title="팝오버 제목", content="상세 설명이 여기 표시됩니다", placement="right"
```

---

### **9. Scrollspy - 스크롤 스파이**

```dsl
ADD Scrollspy TO Main WITH items="소개,기능,가격,문의"
```

→ 스크롤 위치에 따라 내비게이션 활성화

---

## 📊 **전체 컴포넌트 (28개)**

### **업데이트 내역**

| 버전     | 컴포넌트 수 | 변경사항         |
| -------- | ----------- | ---------------- |
| v1.0     | 7개         | 초기 버전        |
| v2.0     | 21개        | +14개 추가       |
| **v2.1** | **28개**    | **+7개 추가** ⭐ |

### **완전 지원 목록**

```
Navbar, Jumbotron, Row, Col, Card, Table, Button, Alert, Badge,
Breadcrumb, Accordion, ListGroup, Progress, Spinner, Form,
Pagination, Modal, Carousel, Toast, ButtonGroup, Dropdown,
NavTabs, Offcanvas, Collapse, Placeholder, Tooltip, Popover, Scrollspy
```

---

## 🚀 **테스트**

```bash
# 모든 컴포넌트 테스트
node gen/cli.js --file public/all-components.html --script scripts/all-components.dsl

# 미리보기
yarn serve
# http://localhost:5173/public/all-components.html
```

---

## 🎊 **완성!**

### **이제 모든 Bootstrap 5.3 컴포넌트를 DSL로 사용할 수 있습니다!**

```dsl
# 28개 컴포넌트 + spacing + class 속성 + 위치 제어
ADD <Any Bootstrap Component> TO <Slot> WITH
  <속성들>,
  m=3,
  class="shadow text-center"
```

---

**전체 목록:** `docs/COMPONENTS_LIST.md`

