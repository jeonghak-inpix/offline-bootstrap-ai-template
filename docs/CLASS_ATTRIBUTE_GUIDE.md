# class 속성 가이드

## 🎯 **DSL에서 직접 Bootstrap 클래스 지정하기**

`class` 속성을 사용하여 **모든 Bootstrap 클래스**를 직접 추가할 수 있습니다!

---

## 📖 **기본 문법**

```dsl
ADD <Component> TO <Slot> WITH title="제목", class="클래스1 클래스2"
```

---

## 💡 **사용 예시**

### **예시 1: Shadow 추가**

```dsl
# 기본 카드
ADD Card TO Main WITH title="기본 카드"

# Shadow 추가
ADD Card TO Main WITH title="Shadow 카드", class="shadow"

# 큰 Shadow
ADD Card TO Main WITH title="큰 Shadow", class="shadow-lg"
```

**결과:**

```html
<div class="card h-100">...</div>
<div class="card h-100 shadow">...</div>
<div class="card h-100 shadow-lg">...</div>
```

---

### **예시 2: 텍스트 정렬**

```dsl
# 중앙 정렬
ADD Card TO Main WITH title="중앙 카드", body="중앙 정렬", class="text-center"

# 우측 정렬
ADD Alert TO Main WITH text="우측 정렬 알림", class="text-end"
```

**결과:**

```html
<div class="card h-100 text-center">...</div>
<div class="alert text-end">...</div>
```

---

### **예시 3: 여러 클래스 조합**

```dsl
# Shadow + 중앙 정렬
ADD Card TO Main WITH title="조합", class="shadow text-center"

# Border + Rounded
ADD Card TO Main WITH title="테두리", class="border border-primary rounded-3"

# 여러 유틸리티 조합
ADD Alert TO Main WITH text="조합", class="text-center shadow-sm fs-5 fw-bold"
```

**결과:**

```html
<div class="card h-100 shadow text-center">...</div>
<div class="card h-100 border border-primary rounded-3">...</div>
<div class="alert text-center shadow-sm fs-5 fw-bold">...</div>
```

---

### **예시 4: spacing + class 조합**

```dsl
# spacing 속성 + class 속성 함께 사용!
ADD Card TO Main WITH title="완전 커스텀", m=3, class="shadow-lg border border-success"

ADD Alert TO Main WITH text="알림", mt=4, class="text-center shadow"

ADD Button TO Main WITH text="버튼", me=2, class="btn-lg rounded-pill"
```

**결과:**

```html
<div class="card h-100 m-3 shadow-lg border border-success">...</div>
<div class="alert mt-4 text-center shadow">...</div>
<button class="btn me-2 btn-lg rounded-pill">...</button>
```

→ **spacing 자동 클래스 + 수동 클래스 모두 적용!**

---

## 🎨 **자주 사용하는 클래스**

### Shadow (그림자)

```dsl
class="shadow"       # 기본 그림자
class="shadow-sm"    # 작은 그림자
class="shadow-lg"    # 큰 그림자
class="shadow-none"  # 그림자 제거
```

### Text Alignment (텍스트 정렬)

```dsl
class="text-start"   # 좌측 정렬
class="text-center"  # 중앙 정렬
class="text-end"     # 우측 정렬
```

### Border (테두리)

```dsl
class="border"                    # 기본 테두리
class="border border-primary"     # 파란색 테두리
class="border-0"                  # 테두리 제거
class="rounded"                   # 둥근 모서리
class="rounded-3"                 # 더 둥근 모서리
class="rounded-circle"            # 원형
class="rounded-pill"              # 알약 형태
```

### Size (크기)

```dsl
class="w-25"    # 너비 25%
class="w-50"    # 너비 50%
class="w-75"    # 너비 75%
class="w-100"   # 너비 100%
class="h-100"   # 높이 100%
```

### Typography (타이포그래피)

```dsl
class="fs-1"          # 큰 폰트
class="fs-5"          # 작은 폰트
class="fw-bold"       # 굵게
class="fw-light"      # 얇게
class="text-decoration-none"  # 밑줄 제거
```

### Flexbox

```dsl
class="d-flex"                    # Flexbox 컨테이너
class="d-flex justify-content-center"  # 중앙 정렬
class="d-flex align-items-center"      # 세로 중앙
class="d-flex flex-column"             # 세로 방향
```

---

## 🚀 **실전 패턴**

### **패턴 1: 강조 카드**

```dsl
ADD Card TO Main WITH
  title="중요 알림",
  body="주목하세요!",
  m=3,
  class="border border-danger border-3 shadow-lg"
```

→ 붉은 테두리 + 큰 그림자

---

### **패턴 2: 큰 버튼**

```dsl
ADD Button TO Main WITH
  text="지금 시작하기",
  variant="primary",
  my=3,
  class="btn-lg w-100 shadow rounded-pill"
```

→ 큰 버튼 + 전체 너비 + 그림자 + 알약 모양

---

### **패턴 3: 중앙 정렬 섹션**

```dsl
ADD Alert TO Main WITH
  text="환영합니다",
  variant="success",
  my=5,
  class="text-center fs-4 fw-bold shadow"
```

→ 중앙 정렬 + 큰 폰트 + 굵게 + 그림자

---

### **패턴 4: 카드 그리드 (Flexbox)**

```dsl
# 커스텀 컨테이너가 필요할 때
ADD Card TO Main AS container WITH
  title="Flex 컨테이너",
  class="d-flex flex-wrap gap-3"
```

---

## 📊 **속성 조합 우선순위**

```dsl
ADD Card TO Main WITH title="카드", m=3, class="shadow text-center"
```

**결과 클래스 순서:**

```html
<div class="card h-100 m-3 shadow text-center">
  ↑ ↑ ↑ ↑ ↑ 기본 spacing class 속성
</div>
```

1. **기본 클래스** - `card h-100`
2. **Spacing 클래스** - `m-3` (자동 생성)
3. **class 속성** - `shadow text-center` (직접 지정)

---

## ⚠️ **주의사항**

### 1. 클래스 충돌

```dsl
# ⚠️ 주의: h-100과 h-50이 충돌 (h-50이 우선)
ADD Card TO Main WITH title="카드", class="h-50"
```

→ 기본 `h-100`이 무시될 수 있음

### 2. 따옴표 사용

```dsl
# ✅ 올바름 (따옴표 사용)
class="shadow text-center"

# ❌ 잘못됨 (따옴표 없음)
class=shadow text-center
```

### 3. 여러 클래스는 공백으로 구분

```dsl
# ✅ 올바름
class="shadow text-center border"

# ❌ 잘못됨 (쉼표 사용 불가)
class="shadow, text-center, border"
```

---

## 🎨 **완전한 예시**

### **프리미엄 상품 카드**

```dsl
ADD Card TO Main WITH
  title="프리미엄 상품",
  body="₩1,500,000",
  icon="bi-star-fill",
  m=3,
  mb=4,
  class="text-center shadow-lg border border-warning border-3 rounded-3"
```

**결과:**

```html
<div
  class="card h-100 m-3 mb-4 text-center shadow-lg border border-warning border-3 rounded-3"
>
  <div class="card-body">
    <h5 class="card-title">프리미엄 상품</h5>
    <p class="card-text">₩1,500,000</p>
    <i class="bi bi-star-fill"></i>
  </div>
</div>
```

---

## 📚 **사용 가능한 Bootstrap 클래스 (583개)**

모든 Bootstrap 5.3 클래스를 사용할 수 있습니다!

### 주요 카테고리

- **Spacing**: m-_, p-_, mt-_, px-_ (65개)
- **Layout**: container, row, col-_, d-flex, justify-_ (100개)
- **Colors**: text-_, bg-_, border-\* (100개)
- **Typography**: fs-_, fw-_, lh-\* (50개)
- **Components**: btn-_, card-_, alert-_, navbar-_ (200개)
- **Utilities**: shadow-_, rounded-_, w-_, h-_ (100개)

**전체 목록**: `docs/BOOTSTRAP_INTELLISENSE.md`

---

## 🎊 **완성!**

### **이제 모든 Bootstrap 클래스를 DSL에서 사용 가능!**

```dsl
# 기본 사용
ADD Card TO Main WITH title="카드", class="shadow"

# spacing과 조합
ADD Card TO Main WITH title="카드", m=3, class="shadow text-center"

# 여러 클래스
ADD Card TO Main WITH title="카드", class="shadow-lg border border-primary rounded-3"

# 모든 속성 조합
ADD Card TO Main WITH
  title="완전 커스텀",
  body="모든 것 가능!",
  m=3,
  mt=5,
  class="text-center shadow-lg border border-success rounded"
```

---

## 📊 **class 속성 vs spacing 속성**

| 방법             | 장점             | 단점           | 추천       |
| ---------------- | ---------------- | -------------- | ---------- |
| **spacing 속성** | 간결, 명확       | spacing만 가능 | ⭐⭐⭐⭐⭐ |
| **class 속성**   | 모든 클래스 가능 | 길어질 수 있음 | ⭐⭐⭐⭐   |
| **조합**         | 최고의 유연성    | -              | ⭐⭐⭐⭐⭐ |

---

## 💡 **추천 사용법**

```dsl
# Spacing은 속성으로
m=3, mt=5, px=4

# 나머지는 class로
class="shadow text-center border border-primary"

# 조합
ADD Card TO Main WITH
  title="카드",
  m=3,                    # spacing 속성 (간결)
  class="shadow text-center"  # 기타 클래스
```

---

**이제 DSL에서 모든 Bootstrap 클래스를 자유롭게 사용하세요!** 🎨✨

**테스트:** `node gen/cli.js --file public/class-demo.html --script scripts/class-demo.dsl`

