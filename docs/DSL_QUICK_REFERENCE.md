# DSL 빠른 참조

## ⚡ **자주 사용하는 DSL 패턴**

---

## 📖 **속성 사용법**

### **1. spacing 속성** (간결)

```dsl
m=3, mt=5, mb=4, mx=auto, my=3
p=4, pt=3, pb=5, px=4, py=3
```

### **2. class 속성** (유연)

```dsl
class="shadow text-center border border-primary rounded"
```

### **3. 조합** (최고!)

```dsl
ADD Card TO Main WITH
  title="카드",
  m=3,                          # spacing (간결)
  class="shadow text-center"    # 기타 클래스 (유연)
```

---

## 🎨 **자주 사용하는 클래스**

### Shadow

```dsl
class="shadow"       # 기본
class="shadow-sm"    # 작게
class="shadow-lg"    # 크게
```

### Text Alignment

```dsl
class="text-start"   # 좌측
class="text-center"  # 중앙
class="text-end"     # 우측
```

### Border

```dsl
class="border"                    # 기본 테두리
class="border border-primary"     # 파란색
class="rounded"                   # 둥근 모서리
class="rounded-pill"              # 알약 형태
```

### Size

```dsl
class="w-100"    # 너비 100%
class="h-100"    # 높이 100%
class="w-50"     # 너비 50%
```

### Typography

```dsl
class="fs-1"     # 큰 폰트
class="fs-5"     # 작은 폰트
class="fw-bold"  # 굵게
```

---

## 💡 **실전 패턴**

### 강조 카드

```dsl
ADD Card TO Main WITH
  title="중요!",
  m=3,
  class="border border-danger border-3 shadow-lg"
```

### 중앙 정렬 Alert

```dsl
ADD Alert TO Main WITH
  text="환영합니다",
  my=5,
  class="text-center fs-4 fw-bold"
```

### 큰 버튼

```dsl
ADD Button TO Main WITH
  text="시작하기",
  variant="primary",
  class="btn-lg w-100 rounded-pill"
```

---

## 📋 **빠른 복사**

```dsl
# 기본
ADD Card TO Main WITH title="제목"

# spacing
ADD Card TO Main WITH title="제목", m=3, my=4

# class
ADD Card TO Main WITH title="제목", class="shadow"

# 조합 (최고!)
ADD Card TO Main WITH title="제목", m=3, class="shadow text-center"
```

---

**상세 가이드:**

- `docs/DSL_GUIDE.md` - 전체 가이드
- `docs/CLASS_ATTRIBUTE_GUIDE.md` - class 속성 상세
- `docs/SPACING_GUIDE.md` - spacing 상세

