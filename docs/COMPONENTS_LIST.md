# Bootstrap 컴포넌트 전체 목록

## 🎯 **DSL에서 사용 가능한 모든 컴포넌트 (29개)**

---

## 📋 **전체 목록**

| #   | 컴포넌트           | 별칭                   | 주요 속성                             |
| --- | ------------------ | ---------------------- | ------------------------------------- |
| 1   | **Navbar**         | 네비, 헤더             | brand, links                          |
| 2   | **Jumbotron**      | Hero, 히어로           | title, subtitle                       |
| 3   | **Row**            | Grid, 그리드           | gap                                   |
| 4   | **Col**            | 열                     | span                                  |
| 5   | **Card**           | 카드, KPI              | title, body, img, icon, action, modal |
| 6   | **Table**          | 테이블, 표             | headers, rows, striped, hover         |
| 7   | **Button**         | 버튼                   | text, variant, size                   |
| 8   | **Alert**          | 알림, 경고             | text, title, variant, dismissible     |
| 9   | **Badge**          | 배지, 뱃지             | text, variant, pill                   |
| 10  | **Breadcrumb**     | 브레드크럼, 경로       | items                                 |
| 11  | **Accordion**      | 아코디언, 접기         | id, items                             |
| 12  | **ListGroup**      | 리스트, 목록           | items, flush, active                  |
| 13  | **Progress**       | 프로그레스, 진행바     | value, variant, striped, animated     |
| 14  | **Spinner**        | 스피너, 로딩           | type, variant                         |
| 15  | **Form**           | 폼, 입력폼             | fields, submitText, submitVariant     |
| 16  | **Pagination**     | 페이지네이션, 페이징   | pages, size                           |
| 17  | **Modal**          | 모달, 팝업             | id, title, body, btnText, actionText  |
| 18  | **Carousel**       | 캐러셀, 슬라이더       | id, images, captions, autoplay        |
| 19  | **Toast**          | 토스트, 알림팝업       | id, title, text, icon, trigger        |
| 20  | **ButtonGroup** ⭐ | 버튼그룹, BtnGroup     | buttons, variant, vertical            |
| 21  | **Dropdown** ⭐    | 드롭다운, Select       | text, items, variant                  |
| 22  | **NavTabs** ⭐     | Tabs, 탭               | tabs, style                           |
| 23  | **Offcanvas** ⭐   | 오프캔버스, 사이드패널 | id, title, body, placement            |
| 24  | **Collapse** ⭐    | 접기, 펼치기           | id, text, btnText                     |
| 25  | **Placeholder** ⭐ | 플레이스홀더, 스켈레톤 | -                                     |
| 26  | **Tooltip** ⭐     | 툴팁, 힌트             | text, title, placement                |
| 27  | **Popover** ⭐     | 팝오버                 | text, title, content, placement       |
| 28  | **Scrollspy** ⭐   | 스크롤스파이           | items                                 |
| 29  | -                  | -                      | -                                     |

---

## 🆕 **새로 추가된 컴포넌트 (10개)**

1. ⭐ **ButtonGroup** - 버튼 그룹
2. ⭐ **Dropdown** - 드롭다운 메뉴
3. ⭐ **NavTabs** - 탭 내비게이션
4. ⭐ **Offcanvas** - 사이드 패널
5. ⭐ **Collapse** - 접기/펼치기
6. ⭐ **Placeholder** - 스켈레톤 로딩
7. ⭐ **Tooltip** - 툴팁
8. ⭐ **Popover** - 팝오버
9. ⭐ **Scrollspy** - 스크롤 스파이
10. ⭐ **Close button** - (Alert, Modal 등에 자동 포함)

---

## 💡 **새 컴포넌트 사용 예시**

### **ButtonGroup**

```dsl
ADD ButtonGroup TO Main WITH buttons="저장,취소,삭제", variant="primary"
ADD ButtonGroup TO Main WITH buttons="위,아래", vertical=true
```

### **Dropdown**

```dsl
ADD Dropdown TO Main WITH text="메뉴 선택", items="메뉴1,메뉴2,메뉴3", variant="secondary"
```

### **NavTabs**

```dsl
ADD NavTabs TO Main WITH tabs="홈,프로필,설정", style="tabs"
ADD NavTabs TO Main WITH tabs="탭1,탭2", style="pills"
```

### **Offcanvas**

```dsl
ADD Offcanvas TO Main WITH id="sidebar", title="사이드바", body="내용", btnText="열기", placement="start"
# placement: start, end, top, bottom
```

### **Collapse**

```dsl
ADD Collapse TO Main WITH id="collapse1", btnText="더보기", text="숨겨진 내용입니다"
```

### **Placeholder**

```dsl
ADD Placeholder TO Main
```

→ 로딩 스켈레톤 카드

### **Tooltip**

```dsl
ADD Tooltip TO Main WITH text="호버하세요", title="툴팁 내용", placement="top"
# placement: top, bottom, left, right
```

### **Popover**

```dsl
ADD Popover TO Main WITH text="클릭하세요", title="제목", content="팝오버 내용", placement="right"
```

### **Scrollspy**

```dsl
ADD Scrollspy TO Main WITH items="소개,기능,가격"
```

---

## 📊 **컴포넌트 통계**

### **카테고리별**

| 카테고리        | 개수 | 컴포넌트                                            |
| --------------- | ---- | --------------------------------------------------- |
| **레이아웃**    | 4개  | Navbar, Jumbotron, Row, Col                         |
| **콘텐츠**      | 5개  | Card, Table, ListGroup, Accordion, Carousel         |
| **폼**          | 2개  | Form, Button                                        |
| **알림/피드백** | 6개  | Alert, Badge, Progress, Spinner, Modal, Toast       |
| **내비게이션**  | 4개  | Breadcrumb, Pagination, NavTabs, Scrollspy          |
| **인터랙션**    | 5개  | ButtonGroup, Dropdown, Collapse, Offcanvas, Tooltip |
| **기타**        | 3개  | Popover, Placeholder, (Close button)                |

### **업데이트 내역**

- **이전**: 19개 컴포넌트
- **현재**: **29개 컴포넌트** ⬆️ +10개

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

## 📚 **공통 속성**

### **모든 컴포넌트에서 사용 가능**

```dsl
# Spacing
m=3, mt=5, mb=4, mx=auto, my=3
p=4, pt=3, pb=5, px=4, py=3

# 커스텀 클래스
class="shadow text-center border rounded"
```

### **Variant 옵션**

```dsl
variant="primary"
variant="secondary"
variant="success"
variant="danger"
variant="warning"
variant="info"
variant="light"
variant="dark"
```

---

## 🎊 **완성!**

### **Bootstrap 5.3 컴포넌트 완전 지원!**

- ✅ **29개** 컴포넌트
- ✅ 모든 Bootstrap 공식 컴포넌트
- ✅ Spacing 지원
- ✅ class 속성 지원
- ✅ 위치 제어 (BEFORE/AFTER/INSIDE)

---

**이제 DSL로 모든 Bootstrap 컴포넌트를 사용할 수 있습니다!** 🎉

