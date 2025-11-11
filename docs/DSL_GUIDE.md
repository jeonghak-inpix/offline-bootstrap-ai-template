# DSL 완전 가이드

Bootstrap 페이지를 만들기 위한 DSL(Domain Specific Language) 완전 가이드입니다.

---

## 📚 **목차**

1. [전체 명령어 요약](#전체-명령어-요약)
2. [ADD - 컴포넌트 추가](#add---컴포넌트-추가)
3. [위치 제어 (BEFORE/AFTER/INSIDE)](#위치-제어)
4. [Spacing (패딩/마진)](#spacing-패딩마진) ⭐
5. [class 속성 (커스텀 클래스)](#class-속성-커스텀-클래스) ⭐
6. [REPLACE - 슬롯 교체](#replace---슬롯-교체)
7. [GROUP - 그리드 배치](#group---그리드-배치)
8. [REMOVE - 컴포넌트 삭제](#remove---컴포넌트-삭제)
9. [CLEAR - 슬롯 비우기](#clear---슬롯-비우기)
10. [실전 예시](#실전-예시)

---

## 📖 전체 명령어 요약

| #   | 명령어      | 문법                                  | 용도          |
| --- | ----------- | ------------------------------------- | ------------- |
| 1   | **ADD**     | `ADD <Comp> TO <Slot> WITH ...`       | 컴포넌트 추가 |
| 2   | **BEFORE**  | `ADD <Comp> BEFORE <Target> WITH ...` | 이전에 추가   |
| 3   | **AFTER**   | `ADD <Comp> AFTER <Target> WITH ...`  | 다음에 추가   |
| 4   | **INSIDE**  | `ADD <Comp> INSIDE <Target> WITH ...` | 내부에 추가   |
| 5   | **REPLACE** | `REPLACE <Slot> WITH <Comp>(...)`     | 슬롯 교체     |
| 6   | **GROUP**   | `GROUP <cols> IN <Slot> USING [...]`  | 그리드 배치   |
| 7   | **REMOVE**  | `REMOVE <Id> FROM <Slot>`             | 컴포넌트 삭제 |
| 8   | **CLEAR**   | `CLEAR <Slot>`                        | 슬롯 비우기   |

---

## 1. ADD - 컴포넌트 추가

### 기본 문법

```dsl
ADD <Component> TO <Slot> WITH key=value, key2=value2
```

### ID 지정 (선택)

```dsl
ADD <Component> TO <Slot> AS <Id> WITH key=value
```

### 예시

```dsl
# 기본 사용
ADD Card TO Main WITH title="제목", body="내용"

# ID 지정 (나중에 참조 가능)
ADD Card TO Main AS myCard WITH title="제목"

# 여러 속성
ADD Alert TO Main WITH variant="success", text="저장됨", dismissible=true

# 속성 없이
ADD Button TO Main
```

### 사용 가능한 Slot

- **Navbar** - 네비게이션 바
- **Hero** - 히어로 섹션
- **Main** - 메인 콘텐츠
- **Footer** - 푸터

---

## 2. 위치 제어

### 📍 위치 제어 옵션

| 명령어 | 관계 | 위치    | 예시                      |
| ------ | ---- | ------- | ------------------------- |
| TO     | -    | 슬롯 끝 | `ADD Card TO Main`        |
| BEFORE | 형제 | 이전    | `ADD Alert BEFORE card1`  |
| AFTER  | 형제 | 다음    | `ADD Button AFTER card1`  |
| INSIDE | 자식 | 내부    | `ADD Button INSIDE card1` |

---

### 2.1 BEFORE - 이전에 추가

```dsl
# 기준 컴포넌트 생성 (ID 필수!)
ADD Card TO Main AS card1 WITH title="카드 1"

# card1 이전에 추가
ADD Alert TO Main BEFORE card1 WITH text="주의!"

# 결과: Alert → Card1
```

**용도:**

- 제목 앞에 뱃지
- 테이블 앞에 검색
- 특정 요소 전에 알림

---

### 2.2 AFTER - 다음에 추가

```dsl
# 기준 컴포넌트 생성 (ID 필수!)
ADD Card TO Main AS card1 WITH title="카드 1"

# card1 다음에 추가
ADD Button TO Main AFTER card1 WITH text="더보기"

# 결과: Card1 → Button
```

**용도:**

- 테이블 뒤에 페이지네이션
- 콘텐츠 뒤에 액션 버튼
- 순차적 배치

---

### 2.3 INSIDE - 내부에 추가

```dsl
# 부모 컴포넌트 생성 (ID 필수!)
ADD Card TO Main AS card1 WITH title="상품"

# card1 내부에 추가
ADD Button TO Main INSIDE card1 WITH text="구매하기"

# 결과: Card1 { Button }
```

**HTML 결과:**

```html
<div class="card" id="card1">
  <div class="card-body">
    <h5 class="card-title">상품</h5>
  </div>

  <button class="btn">구매하기</button>
</div>
```

**용도:**

- 카드에 버튼 추가
- 카드에 뱃지/알림 추가
- 중첩 구조 만들기

---

### 위치 제어 종합 예시

```dsl
# 중심 카드
ADD Card TO Main AS centerCard WITH title="중심"

# 이전에 (형제)
ADD Alert TO Main BEFORE centerCard WITH text="이전 알림"

# 다음에 (형제)
ADD Button TO Main AFTER centerCard WITH text="다음 버튼"

# 내부에 (자식)
ADD Badge TO Main INSIDE centerCard WITH text="NEW"
```

**결과:**

```
Alert (이전)
  ↓
CenterCard {
  Badge (내부)
}
  ↓
Button (다음)
```

---

## 3. Spacing (패딩/마진)

### Bootstrap Spacing 클래스

모든 컴포넌트에 **m(margin)**, **p(padding)** 속성을 사용할 수 있습니다!

### 📖 Spacing 값

| 값     | rem     | px   | 사용 예        |
| ------ | ------- | ---- | -------------- |
| `0`    | 0       | 0    | 간격 제거      |
| `1`    | 0.25rem | 4px  | 아주 작은 간격 |
| `2`    | 0.5rem  | 8px  | 작은 간격      |
| `3`    | 1rem    | 16px | 기본 간격 ⭐   |
| `4`    | 1.5rem  | 24px | 중간 간격      |
| `5`    | 3rem    | 48px | 큰 간격        |
| `auto` | auto    | auto | 중앙 정렬      |

### 🎨 Margin 속성

| 속성 | 방향              | 예시      | 결과 클래스 |
| ---- | ----------------- | --------- | ----------- |
| `m`  | 전체              | `m=3`     | `m-3`       |
| `mt` | Top (상단)        | `mt=3`    | `mt-3`      |
| `mb` | Bottom (하단)     | `mb=5`    | `mb-5`      |
| `ms` | Start (좌)        | `ms=2`    | `ms-2`      |
| `me` | End (우)          | `me=4`    | `me-4`      |
| `mx` | Horizontal (좌우) | `mx=auto` | `mx-auto`   |
| `my` | Vertical (상하)   | `my=4`    | `my-4`      |

### 🎨 Padding 속성

| 속성 | 방향              | 예시   | 결과 클래스 |
| ---- | ----------------- | ------ | ----------- |
| `p`  | 전체              | `p=5`  | `p-5`       |
| `pt` | Top (상단)        | `pt=3` | `pt-3`      |
| `pb` | Bottom (하단)     | `pb=5` | `pb-5`      |
| `ps` | Start (좌)        | `ps=2` | `ps-2`      |
| `pe` | End (우)          | `pe=4` | `pe-4`      |
| `px` | Horizontal (좌우) | `px=3` | `px-3`      |
| `py` | Vertical (상하)   | `py=4` | `py-4`      |

### 💡 사용 예시

#### 기본 spacing

```dsl
# 카드에 전체 마진
ADD Card TO Main WITH title="카드", m=3

# Alert에 전체 패딩
ADD Alert TO Main WITH text="알림", p=5

# 버튼에 마진
ADD Button TO Main WITH text="버튼", m=2
```

#### 개별 방향 spacing

```dsl
# 상하 마진
ADD Card TO Main WITH title="카드", my=4

# 좌우 패딩
ADD Alert TO Main WITH text="알림", px=5

# 상단 마진만
ADD Button TO Main WITH text="버튼", mt=3
```

#### 여러 spacing 조합

```dsl
# 상단 마진 + 하단 마진 + 좌우 패딩
ADD Card TO Main WITH title="카드", mt=3, mb=5, px=4

# 세로 마진 + 가로 패딩
ADD Alert TO Main WITH text="알림", my=4, px=5

# 모든 방향 개별 지정
ADD Button TO Main WITH text="버튼", mt=2, mb=3, ms=4, me=0
```

#### 중앙 정렬

```dsl
# 카드를 중앙 정렬
ADD Card TO Main WITH title="중앙 카드", mx=auto, my=5
```

---

## 4. class 속성 (커스텀 클래스)

### class 속성으로 모든 Bootstrap 클래스 추가

`class` 속성을 사용하여 **583개의 모든 Bootstrap 클래스**를 직접 지정할 수 있습니다!

### 📖 기본 문법

```dsl
ADD <Component> TO <Slot> WITH title="제목", class="클래스1 클래스2"
```

### 💡 사용 예시

#### Shadow 추가

```dsl
ADD Card TO Main WITH title="Shadow 카드", class="shadow-lg"
```

→ `<div class="card h-100 shadow-lg">...</div>`

#### 텍스트 정렬

```dsl
ADD Card TO Main WITH title="중앙 카드", class="text-center"
ADD Alert TO Main WITH text="우측 정렬", class="text-end"
```

#### 여러 클래스 조합

```dsl
ADD Card TO Main WITH title="조합", class="shadow text-center border border-primary"
```

→ `<div class="card h-100 shadow text-center border border-primary">...</div>`

#### spacing + class 조합

```dsl
ADD Card TO Main WITH title="완전 커스텀", m=3, class="shadow-lg text-center"
```

→ `<div class="card h-100 m-3 shadow-lg text-center">...</div>`
→ spacing 자동 클래스 + 수동 클래스 모두 적용!

### 🎨 자주 사용하는 클래스

| 카테고리       | 클래스 예시                                              |
| -------------- | -------------------------------------------------------- |
| **Shadow**     | `shadow`, `shadow-sm`, `shadow-lg`                       |
| **Alignment**  | `text-start`, `text-center`, `text-end`                  |
| **Border**     | `border`, `border-primary`, `rounded`, `rounded-pill`    |
| **Size**       | `w-25`, `w-50`, `w-100`, `h-100`                         |
| **Typography** | `fs-1~6`, `fw-bold`, `fw-light`                          |
| **Flexbox**    | `d-flex`, `justify-content-center`, `align-items-center` |

---

## 5. REPLACE - 슬롯 교체

### 기본 문법

```dsl
REPLACE <Slot> WITH <Component>(key=value, ...)
```

### 예시

```dsl
# Hero 슬롯을 Jumbotron으로 교체
REPLACE Hero WITH Jumbotron(title="환영합니다", subtitle="부제목")

# 속성 없이
REPLACE Hero WITH Jumbotron()
```

### 주의사항

- 슬롯의 **모든 내용**이 교체됨
- 기존 내용은 사라짐

---

## 4. GROUP - 그리드 배치

### 기본 문법

```dsl
GROUP <cols> IN <Slot> USING [
  <Component> WITH ... ;
  <Component> WITH ... ;
  ...
]
```

### 예시

#### 2열 그리드

```dsl
GROUP 2 IN Main USING [
  Card WITH title="카드 1", body="내용 1" ;
  Card WITH title="카드 2", body="내용 2"
]
```

#### 3열 그리드 (대시보드 KPI)

```dsl
GROUP 3 IN Main USING [
  Card WITH title="사용자", body="1,234명", icon="bi-people-fill" ;
  Card WITH title="매출", body="₩1,230,000", icon="bi-cash-stack" ;
  Card WITH title="주문", body="56건", icon="bi-cart-fill"
]
```

#### 4열 그리드

```dsl
GROUP 4 IN Main USING [
  Card WITH title="A" ;
  Card WITH title="B" ;
  Card WITH title="C" ;
  Card WITH title="D"
]
```

---

## 5. REMOVE - 컴포넌트 삭제

### 기본 문법

```dsl
REMOVE <ComponentId> FROM <Slot>
```

### 예시

#### ID로 삭제 (정확)

```dsl
# ID 지정하여 추가
ADD Card TO Main AS oldCard WITH title="오래된 카드"
ADD Alert TO Main AS oldAlert WITH text="오래된 알림"

# ID로 삭제
REMOVE oldCard FROM Main
REMOVE oldAlert FROM Main
```

#### 컴포넌트 타입으로 삭제 (첫 번째)

```dsl
# Main에서 첫 번째 Card 삭제
REMOVE Card FROM Main

# Main에서 첫 번째 Table 삭제
REMOVE Table FROM Main
```

### 주의사항

- REMOVE는 **첫 번째 매칭**만 제거
- **ID 사용 권장** (정확한 삭제)

---

## 6. CLEAR - 슬롯 비우기

### 기본 문법

```dsl
CLEAR <Slot>
```

### 예시

```dsl
# Main 슬롯의 모든 내용 제거
CLEAR Main

# 여러 슬롯 초기화
CLEAR Navbar
CLEAR Hero
CLEAR Main
```

### 사용 시나리오

```dsl
# 1. 기존 내용 모두 제거
CLEAR Main

# 2. 새로운 내용으로 재구성
ADD Card TO Main WITH title="새 카드"
```

---

## 10. 실전 예시

### 예시 1: 쇼핑몰 메인 페이지

```dsl
# 네비게이션
ADD Navbar TO Navbar WITH brand="ShopMall", links="홈,상품,장바구니,로그인"

# 히어로
REPLACE Hero WITH Jumbotron(title="특가 세일", subtitle="최대 50% 할인!")

# 상품 카드 (3열)
GROUP 3 IN Main USING [
  Card WITH title="상품 A", body="₩10,000", icon="bi-star-fill" ;
  Card WITH title="상품 B", body="₩20,000", icon="bi-heart-fill" ;
  Card WITH title="상품 C", body="₩30,000", icon="bi-trophy-fill"
]
```

---

### 예시 2: 관리자 대시보드

```dsl
# 네비게이션
ADD Navbar TO Navbar WITH brand="Admin", links="대시보드,사용자,설정"

# 제목
REPLACE Hero WITH Jumbotron(title="대시보드", subtitle="실시간 통계")

# 페이지 제목
ADD Alert TO Main AS pageTitle WITH variant="primary", text="📊 주요 지표"

# KPI 카드들 (제목 다음)
ADD Card TO Main AS kpi1 AFTER pageTitle WITH title="총 사용자", body="1,234명"
ADD Card TO Main AS kpi2 AFTER kpi1 WITH title="신규 가입", body="56명"
ADD Card TO Main AS kpi3 AFTER kpi2 WITH title="매출", body="₩1,230,000"

# 각 카드에 버튼 추가
ADD Button TO Main INSIDE kpi1 WITH text="상세", variant="primary"
ADD Button TO Main INSIDE kpi2 WITH text="상세", variant="success"
ADD Button TO Main INSIDE kpi3 WITH text="상세", variant="info"

# 테이블
ADD Table TO Main AS dataTable AFTER kpi3 WITH headers="ID,이름,상태", rows=10

# 페이지네이션
ADD Pagination TO Main AFTER dataTable WITH pages=5
```

---

### 예시 3: 로그인 페이지

```dsl
# 네비게이션
ADD Navbar TO Navbar WITH brand="MyApp", links="홈,회원가입"

# 히어로
REPLACE Hero WITH Jumbotron(title="로그인", subtitle="계정에 로그인하세요")

# 알림
ADD Alert TO Main WITH variant="info", text="테스트 계정: admin / password"

# 로그인 폼
ADD Form TO Main WITH placeholder="이메일을 입력하세요"

# 버튼
ADD Button TO Main WITH text="로그인", variant="primary"
ADD Button TO Main WITH text="회원가입", variant="secondary"
```

---

### 예시 4: 카드에 여러 요소 추가 (INSIDE)

```dsl
# 상품 카드
ADD Card TO Main AS product1 WITH title="노트북", body="₩1,500,000"

# 카드 내부에 Alert
ADD Alert TO Main INSIDE product1 WITH variant="success", text="재고 있음"

# 카드 내부에 Badge
ADD Badge TO Main INSIDE product1 WITH text="NEW", variant="danger"

# 카드 내부에 버튼들
ADD Button TO Main INSIDE product1 WITH text="장바구니", variant="primary"
ADD Button TO Main INSIDE product1 WITH text="구매", variant="success"
```

---

### 예시 5: 페이지 재구성

```dsl
# 기존 내용 모두 제거
CLEAR Main

# 새로운 구조
ADD Alert TO Main WITH variant="success", text="페이지가 업데이트되었습니다"

GROUP 2 IN Main USING [
  Card WITH title="공지사항", body="새로운 기능이 추가되었습니다" ;
  Card WITH title="업데이트", body="버전 2.0 출시"
]

ADD Table TO Main WITH headers="날짜,제목,작성자", rows=5
```

---

## 8. 팁과 주의사항

### ✅ 권장 사항

1. **ID 지정**

   ```dsl
   ADD Card TO Main AS myCard WITH title="제목"
   ```

   → 나중에 BEFORE/AFTER/INSIDE/REMOVE에서 참조 가능

2. **순서 주의**

   ```dsl
   # ✅ 올바름
   ADD Card TO Main AS card1 WITH title="카드"
   ADD Button TO Main AFTER card1 WITH text="버튼"

   # ❌ 잘못됨 (card1이 아직 없음)
   ADD Button TO Main AFTER card1 WITH text="버튼"
   ADD Card TO Main AS card1 WITH title="카드"
   ```

3. **명확한 변수명**

   ```dsl
   # ✅ 좋음
   ADD Card TO Main AS userCard
   ADD Card TO Main AS productCard

   # ❌ 나쁨
   ADD Card TO Main AS card1
   ADD Card TO Main AS card2
   ```

---

### ⚠️ 주의사항

1. **CLEAR는 되돌릴 수 없음**

   ```dsl
   CLEAR Main  # Main의 모든 내용 삭제 (복구 불가)
   ```

2. **REMOVE는 첫 번째만 제거**

   ```dsl
   # Card가 3개 있을 때
   REMOVE Card FROM Main  # 첫 번째만 제거

   # 모두 제거하려면
   CLEAR Main
   ```

3. **위치 제어는 ID 필요**

   ```dsl
   # ❌ 작동 안 함
   ADD Button AFTER Card

   # ✅ 작동함
   ADD Card AS myCard
   ADD Button AFTER myCard
   ```

---

## 9. 빠른 참조

### 기본 패턴

```dsl
# 추가
ADD Card TO Main WITH title="제목"

# ID 지정
ADD Card TO Main AS card1 WITH title="제목"

# 위치 제어
ADD Alert BEFORE card1 WITH text="이전"
ADD Button AFTER card1 WITH text="다음"
ADD Badge INSIDE card1 WITH text="내부"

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

## 📚 관련 문서

- `README.md` - 프로젝트 개요
- `scripts/prompt.txt` - 전체 컴포넌트 스펙
- `gen/registry.js` - 사용 가능한 컴포넌트 목록

---

## 🚀 사용법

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

**이 하나의 문서로 모든 DSL 기능을 마스터하세요!** 🎉
