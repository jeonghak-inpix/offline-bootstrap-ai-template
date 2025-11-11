# 위치 제어 완전 가이드

## 🎯 **4가지 위치 제어 방법**

| 방법 | 관계 | 위치 | 문법 |
|------|------|------|------|
| **TO** | - | 슬롯 끝 | `ADD Card TO Main` |
| **BEFORE** | 형제 | 이전 | `ADD Alert BEFORE card1` |
| **AFTER** | 형제 | 다음 | `ADD Button AFTER card1` |
| **INSIDE** ⭐ | 자식 | 내부 | `ADD Button INSIDE card1` |

---

## 📖 **1. TO - 슬롯에 추가 (기본)**

```dsl
ADD Card TO Main WITH title="카드"
```

→ Main 슬롯의 **끝**에 추가

---

## 📖 **2. BEFORE - 이전에 추가 (형제)**

```dsl
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Alert TO Main BEFORE card1 WITH text="주의"
```

**결과:**
```
Alert → Card1
```

---

## 📖 **3. AFTER - 다음에 추가 (형제)**

```dsl
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Button TO Main AFTER card1 WITH text="더보기"
```

**결과:**
```
Card1 → Button
```

---

## 📖 **4. INSIDE - 내부에 추가 (자식)** ⭐

```dsl
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Button TO Main INSIDE card1 WITH text="클릭"
```

**결과:**
```
Card1 {
  Button
}
```

---

## 🎨 **실전 예시**

### **예시 1: 모든 위치 제어 사용**

```dsl
# 기준 카드
ADD Card TO Main AS centerCard WITH title="중심 카드"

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

### **예시 2: 카드에 액션 버튼**

```dsl
# 상품 카드
ADD Card TO Main AS product1 WITH title="상품 A", body="₩10,000"

# 카드 내부에 버튼 추가
ADD Button TO Main INSIDE product1 WITH text="장바구니", variant="primary"
ADD Button TO Main INSIDE product1 WITH text="구매하기", variant="success"
```

**HTML 결과:**
```html
<div class="card" id="product1">
  <div class="card-body">
    <h5 class="card-title">상품 A</h5>
    <p class="card-text">₩10,000</p>
  </div>
  
  <button class="btn btn-primary">장바구니</button>
  <button class="btn btn-success">구매하기</button>
</div>
```

---

### **예시 3: 대시보드 레이아웃**

```dsl
# KPI 카드들
ADD Card TO Main AS kpi1 WITH title="사용자", body="1,234명"
ADD Card TO Main AS kpi2 AFTER kpi1 WITH title="매출", body="₩1,230,000"
ADD Card TO Main AS kpi3 AFTER kpi2 WITH title="주문", body="56건"

# 각 카드에 상세보기 버튼
ADD Button TO Main INSIDE kpi1 WITH text="상세", variant="primary"
ADD Button TO Main INSIDE kpi2 WITH text="상세", variant="success"
ADD Button TO Main INSIDE kpi3 WITH text="상세", variant="info"

# kpi2에 NEW 뱃지
ADD Badge TO Main INSIDE kpi2 WITH text="NEW", variant="danger"
```

**결과:**
```
KPI1 { 상세 버튼 }
  ↓
KPI2 { NEW 뱃지, 상세 버튼 }
  ↓
KPI3 { 상세 버튼 }
```

---

## 📊 **비교표**

### **BEFORE vs AFTER vs INSIDE**

```dsl
ADD Card TO Main AS myCard WITH title="카드"
```

#### **BEFORE (이전/형제)**
```dsl
ADD Alert TO Main BEFORE myCard WITH text="이전"
```
→ **Alert** → myCard

#### **AFTER (다음/형제)**
```dsl
ADD Button TO Main AFTER myCard WITH text="다음"
```
→ myCard → **Button**

#### **INSIDE (내부/자식)**
```dsl
ADD Button TO Main INSIDE myCard WITH text="내부"
```
→ myCard { **Button** }

---

## 💡 **언제 사용하나?**

### **BEFORE/AFTER 사용 (형제 관계)**
- 순서가 중요한 경우
- 같은 레벨에 배치
- 예: 페이지네이션 전/후, 타이틀 전/후

```dsl
ADD Table TO Main AS dataTable WITH headers="ID,이름"
ADD Pagination TO Main AFTER dataTable WITH pages=5
```

### **INSIDE 사용 (부모-자식 관계)**
- 컴포넌트 안에 넣어야 할 때
- 의미적으로 포함 관계
- 예: 카드 안 버튼, 카드 안 뱃지

```dsl
ADD Card TO Main AS infoCard WITH title="정보"
ADD Button TO Main INSIDE infoCard WITH text="자세히"
```

---

## ⚠️ **주의사항**

### **1. ID 지정 필수 (BEFORE/AFTER/INSIDE)**

```dsl
# ❌ 잘못됨
ADD Card TO Main WITH title="카드"
ADD Button TO Main INSIDE Card  # Card를 못 찾음!

# ✅ 올바름
ADD Card TO Main AS myCard WITH title="카드"
ADD Button TO Main INSIDE myCard  # myCard를 정확히 찾음!
```

### **2. 순서 중요**

```dsl
# ❌ 잘못된 순서
ADD Button TO Main INSIDE card1  # card1이 아직 없음!
ADD Card TO Main AS card1

# ✅ 올바른 순서
ADD Card TO Main AS card1  # 먼저 생성
ADD Button TO Main INSIDE card1  # 그 다음 추가
```

---

## 🎊 **완성!**

### **4가지 위치 제어로 자유로운 레이아웃!**

```dsl
# 슬롯에
ADD Card TO Main

# 이전에
ADD Alert BEFORE card1

# 다음에
ADD Button AFTER card1

# 내부에
ADD Badge INSIDE card1
```

---

## 📚 **관련 문서**

- `docs/POSITION_CONTROL_GUIDE.md` - BEFORE/AFTER 상세
- `docs/INSIDE_GUIDE.md` - INSIDE 상세
- `docs/DSL_COMPLETE_REFERENCE.md` - 전체 레퍼런스

---

**모든 위치를 완벽하게 제어하세요!** 🎨

