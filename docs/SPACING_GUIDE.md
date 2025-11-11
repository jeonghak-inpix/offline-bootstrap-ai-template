# Spacing (패딩/마진) 가이드

DSL에서 Bootstrap spacing 유틸리티 클래스를 사용하여 컴포넌트의 패딩과 마진을 제어할 수 있습니다!

---

## 📖 **Spacing 속성**

### Bootstrap Spacing 값
- `0` - 0
- `1` - 0.25rem (4px)
- `2` - 0.5rem (8px)
- `3` - 1rem (16px)
- `4` - 1.5rem (24px)
- `5` - 3rem (48px)
- `auto` - auto

---

## 🎨 **Margin (마진)**

### 전체 마진
```dsl
ADD Card TO Main WITH title="카드", m=3
```
→ `class="card m-3"` (전체 마진 1rem)

### 개별 방향

| 속성 | 방향 | 예시 | 결과 클래스 |
|------|------|------|-------------|
| `mt` | Top (상단) | `mt=3` | `mt-3` |
| `mb` | Bottom (하단) | `mb=5` | `mb-5` |
| `ms` | Start (좌측) | `ms=2` | `ms-2` |
| `me` | End (우측) | `me=4` | `me-4` |
| `mx` | Horizontal (좌우) | `mx=auto` | `mx-auto` |
| `my` | Vertical (상하) | `my=4` | `my-4` |

---

## 🎨 **Padding (패딩)**

### 전체 패딩
```dsl
ADD Alert TO Main WITH text="알림", p=5
```
→ `class="alert p-5"` (전체 패딩 3rem)

### 개별 방향

| 속성 | 방향 | 예시 | 결과 클래스 |
|------|------|------|-------------|
| `pt` | Top (상단) | `pt=3` | `pt-3` |
| `pb` | Bottom (하단) | `pb=5` | `pb-5` |
| `ps` | Start (좌측) | `ps=2` | `ps-2` |
| `pe` | End (우측) | `pe=4` | `pe-4` |
| `px` | Horizontal (좌우) | `px=3` | `px-3` |
| `py` | Vertical (상하) | `py=4` | `py-4` |

---

## 💡 **사용 예시**

### 예시 1: 카드에 마진 추가

```dsl
# 기본 카드 (spacing 없음)
ADD Card TO Main WITH title="기본 카드"

# 전체 마진
ADD Card TO Main WITH title="마진 카드", m=3

# 상하 마진
ADD Card TO Main WITH title="세로 마진", my=4

# 개별 지정
ADD Card TO Main WITH title="커스텀", mt=3, mb=5, px=4
```

**HTML 결과:**
```html
<div class="card">...</div>
<div class="card m-3">...</div>
<div class="card my-4">...</div>
<div class="card mt-3 mb-5 px-4">...</div>
```

---

### 예시 2: Alert에 spacing 추가

```dsl
# 상단 마진
ADD Alert TO Main WITH text="알림", variant="info", mt=4

# 패딩 크게
ADD Alert TO Main WITH text="큰 패딩", variant="success", p=5

# 상하 마진, 좌우 패딩
ADD Alert TO Main WITH text="조합", my=3, px=4
```

---

### 예시 3: 버튼 spacing

```dsl
# 버튼 사이 간격
ADD Button TO Main WITH text="버튼 1", me=2
ADD Button TO Main WITH text="버튼 2", me=2
ADD Button TO Main WITH text="버튼 3"

# 상하 마진
ADD Button TO Main WITH text="마진 버튼", my=3

# 여러 spacing 조합
ADD Button TO Main WITH text="조합", mt=2, mb=3, mx=auto
```

---

### 예시 4: 카드 그리드 spacing

```dsl
GROUP 3 IN Main USING [
  Card WITH title="카드 1", body="내용", mb=4 ;
  Card WITH title="카드 2", body="내용", mb=4 ;
  Card WITH title="카드 3", body="내용", mb=4
]
```

---

## 🎯 **실전 패턴**

### 패턴 1: 섹션 구분

```dsl
# 첫 번째 섹션
ADD Alert TO Main WITH text="섹션 1 제목", variant="primary", mb=4

GROUP 3 IN Main USING [
  Card WITH title="A" ;
  Card WITH title="B" ;
  Card WITH title="C"
]

# 두 번째 섹션 (상단 마진으로 구분)
ADD Alert TO Main WITH text="섹션 2 제목", variant="secondary", mt=5, mb=4

ADD Table TO Main WITH headers="ID,이름", rows=5
```

---

### 패턴 2: 카드 간격 조절

```dsl
# 카드 사이 간격
ADD Card TO Main AS card1 WITH title="카드 1", mb=3
ADD Card TO Main AS card2 AFTER card1 WITH title="카드 2", mb=3
ADD Card TO Main AS card3 AFTER card2 WITH title="카드 3"
```

---

### 패턴 3: 버튼 그룹 spacing

```dsl
# 버튼 그룹 (오른쪽 마진)
ADD Button TO Main WITH text="저장", variant="primary", me=2
ADD Button TO Main WITH text="취소", variant="secondary", me=2
ADD Button TO Main WITH text="삭제", variant="danger"
```

---

### 패턴 4: 중앙 정렬 카드

```dsl
# 카드를 중앙 정렬 (좌우 auto 마진)
ADD Card TO Main WITH title="중앙 카드", body="내용", mx=auto, my=5
```

---

## 📊 **Spacing 값 참고표**

| 값 | rem | px | 사용 예 |
|----|-----|----|----|
| `0` | 0 | 0 | 간격 제거 |
| `1` | 0.25rem | 4px | 아주 작은 간격 |
| `2` | 0.5rem | 8px | 작은 간격 |
| `3` | 1rem | 16px | 기본 간격 |
| `4` | 1.5rem | 24px | 중간 간격 |
| `5` | 3rem | 48px | 큰 간격 |
| `auto` | auto | auto | 중앙 정렬 등 |

---

## 🎨 **조합 예시**

### 전체 마진 + 개별 패딩
```dsl
ADD Card TO Main WITH title="조합", m=3, pt=5, pb=2
```
→ `class="card m-3 pt-5 pb-2"`

### 세로 마진 + 가로 패딩
```dsl
ADD Alert TO Main WITH text="알림", my=4, px=5
```
→ `class="alert my-4 px-5"`

### 개별 지정
```dsl
ADD Button TO Main WITH text="버튼", mt=2, mb=3, ms=4, me=0
```
→ `class="btn mt-2 mb-3 ms-4 me-0"`

---

## ⚠️ **주의사항**

### 1. 기본값 확인

일부 컴포넌트는 기본 spacing이 있을 수 있습니다:
```html
<!-- Navbar에는 기본 mb-4 -->
<nav class="navbar mb-4">

<!-- 추가 spacing 지정 시 함께 적용됨 -->
<nav class="navbar mb-4 mt-3">  <!-- mb-4와 mt-3 모두 적용 -->
```

### 2. Spacing 충돌

같은 방향에 여러 값을 지정하면 마지막 값이 우선됩니다:
```dsl
# ⚠️ mt=3과 my=5가 충돌 (my-5가 우선)
ADD Card WITH title="카드", mt=3, my=5
```

### 3. Negative Margin

음수 마진은 Bootstrap에서 `n` 접두사 사용:
```dsl
# 아직 지원 안 됨 (향후 추가 예정)
# ADD Card WITH mt=n3  # mt--3
```

---

## 🚀 **테스트**

```bash
# spacing 데모 실행
node gen/cli.js --file public/spacing-demo.html --script scripts/spacing-demo.dsl

# 미리보기
yarn serve
# http://localhost:5173/public/spacing-demo.html
```

---

## 📚 **관련 문서**

- Bootstrap Spacing: https://getbootstrap.com/docs/5.3/utilities/spacing/
- `docs/DSL_GUIDE.md` - DSL 완전 가이드
- `gen/registry.js` - 컴포넌트 정의

---

**이제 모든 컴포넌트에 완벽한 spacing 제어!** 🎨


