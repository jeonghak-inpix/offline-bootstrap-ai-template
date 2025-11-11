# INSIDE 기능 가이드

## 🎯 **컴포넌트 안으로 들어가는 구문**

**INSIDE** 키워드를 사용하여 컴포넌트 **내부**에 다른 컴포넌트를 추가할 수 있습니다!

---

## 📖 **문법**

```dsl
ADD <Component> TO <Slot> INSIDE <ParentId> WITH ...
```

---

## 💡 **위치 제어 비교**

### **BEFORE - 이전 (형제 요소)**
```dsl
ADD Alert TO Main BEFORE card1 WITH text="이전"
```
→ Alert → **card1**

### **AFTER - 다음 (형제 요소)**
```dsl
ADD Button TO Main AFTER card1 WITH text="다음"
```
→ **card1** → Button

### **INSIDE - 내부 (자식 요소)** ⭐
```dsl
ADD Button TO Main INSIDE card1 WITH text="내부"
```
→ **card1** { Button }

---

## 🎨 **실전 예시**

### **예시 1: 카드에 버튼 추가**

```dsl
# 1. 카드 추가
ADD Card TO Main AS productCard WITH title="상품", body="상품 설명"

# 2. 카드 내부에 버튼 추가
ADD Button TO Main INSIDE productCard WITH text="구매하기", variant="primary"
```

**결과:**
```html
<div class="card" id="productCard">
  <div class="card-body">
    <h5 class="card-title">상품</h5>
    <p class="card-text">상품 설명</p>
  </div>
  
  <button class="btn btn-primary">구매하기</button>
</div>
```

---

### **예시 2: 카드에 여러 요소 추가**

```dsl
# 카드 생성
ADD Card TO Main AS infoCard WITH title="정보", body="중요한 정보"

# 내부에 Alert 추가
ADD Alert TO Main INSIDE infoCard WITH variant="warning", text="주의하세요"

# 내부에 Badge 추가
ADD Badge TO Main INSIDE infoCard WITH text="NEW", variant="danger"

# 내부에 Button 추가
ADD Button TO Main INSIDE infoCard WITH text="자세히 보기"
```

**결과:**
```html
<div class="card" id="infoCard">
  <div class="card-body">
    <h5 class="card-title">정보</h5>
    <p class="card-text">중요한 정보</p>
  </div>
  
  <div class="alert alert-warning">주의하세요</div>
  
  <span class="badge text-bg-danger">NEW</span>
  
  <button class="btn btn-default">자세히 보기</button>
</div>
```

---

### **예시 3: INSIDE vs AFTER 비교**

```dsl
# 카드 생성
ADD Card TO Main AS myCard WITH title="테스트"

# 카드 내부에 추가
ADD Button TO Main INSIDE myCard WITH text="내부 버튼", variant="primary"

# 카드 다음에 추가 (외부)
ADD Button TO Main AFTER myCard WITH text="외부 버튼", variant="secondary"
```

**결과:**
```html
<div class="card" id="myCard">
  <div class="card-body">
    <h5 class="card-title">테스트</h5>
  </div>
  
  <button class="btn btn-primary">내부 버튼</button>
</div>

<button class="btn btn-secondary">외부 버튼</button>
```

---

## 🎯 **실전 패턴**

### **패턴 1: 액션 버튼이 있는 카드**

```dsl
ADD Card TO Main AS actionCard WITH title="작업", body="작업 설명"
ADD Button TO Main INSIDE actionCard WITH text="실행", variant="success"
ADD Button TO Main INSIDE actionCard WITH text="취소", variant="danger"
```

---

### **패턴 2: 알림이 포함된 카드**

```dsl
ADD Card TO Main AS noticeCard WITH title="공지사항"
ADD Alert TO Main INSIDE noticeCard WITH variant="info", text="업데이트가 있습니다"
ADD Badge TO Main INSIDE noticeCard WITH text="중요", variant="warning"
```

---

### **패턴 3: 중첩된 구조**

```dsl
# 외부 카드
ADD Card TO Main AS outer WITH title="외부"

# 외부 카드 안에 내부 카드
ADD Card TO Main INSIDE outer AS inner WITH title="내부"

# 내부 카드 안에 버튼
ADD Button TO Main INSIDE inner WITH text="깊은 버튼"
```

---

## 📋 **전체 위치 제어 명령어**

| 명령어 | 관계 | 위치 | 예시 |
|--------|------|------|------|
| **TO** | - | 슬롯 끝 | `ADD Card TO Main` |
| **BEFORE** | 형제 | 이전 | `ADD Alert BEFORE card1` |
| **AFTER** | 형제 | 다음 | `ADD Button AFTER card1` |
| **INSIDE** ⭐ | 자식 | 내부 끝 | `ADD Button INSIDE card1` |

---

## ⚠️ **주의사항**

### **1. ID 지정 필수**

```dsl
# ❌ 잘못됨 (ID 없음)
ADD Card TO Main WITH title="카드"
ADD Button TO Main INSIDE Card WITH text="버튼"  # Card를 찾을 수 없음!

# ✅ 올바름 (ID 지정)
ADD Card TO Main AS myCard WITH title="카드"
ADD Button TO Main INSIDE myCard WITH text="버튼"  # myCard를 정확히 찾음!
```

### **2. 닫는 태그가 있어야 함**

```dsl
# ✅ 작동함 (Card는 </div>로 닫힘)
ADD Button TO Main INSIDE card1

# ⚠️ 자기 닫는 태그는 AFTER처럼 동작
# (예: <img />, <br /> 등)
```

### **3. 순서 중요**

```dsl
# ❌ 잘못된 순서 (card1이 아직 없음)
ADD Button TO Main INSIDE card1 WITH text="버튼"
ADD Card TO Main AS card1 WITH title="카드"  # 너무 늦음!

# ✅ 올바른 순서
ADD Card TO Main AS card1 WITH title="카드"  # 먼저 생성
ADD Button TO Main INSIDE card1 WITH text="버튼"  # 그 다음 추가
```

---

## 🔄 **실전 워크플로우**

### **대시보드 카드 구성**

```dsl
# 1. KPI 카드들 생성
ADD Card TO Main AS kpi1 WITH title="사용자", body="1,234명"
ADD Card TO Main AS kpi2 WITH title="매출", body="₩1,230,000"

# 2. 각 카드에 액션 버튼 추가
ADD Button TO Main INSIDE kpi1 WITH text="상세보기", variant="primary"
ADD Button TO Main INSIDE kpi2 WITH text="상세보기", variant="success"

# 3. kpi2에 NEW 뱃지도 추가
ADD Badge TO Main INSIDE kpi2 WITH text="NEW", variant="danger"
```

**결과:**
- kpi1: 사용자 정보 + 상세보기 버튼
- kpi2: 매출 정보 + NEW 뱃지 + 상세보기 버튼

---

### **프로필 카드**

```dsl
# 프로필 카드
ADD Card TO Main AS profile WITH title="홍길동", body="개발자"

# 카드 안에 연락처
ADD Alert TO Main INSIDE profile WITH variant="light", text="📧 hong@example.com"

# 카드 안에 소셜 버튼들
ADD Button TO Main INSIDE profile WITH text="GitHub", variant="dark"
ADD Button TO Main INSIDE profile WITH text="LinkedIn", variant="primary"
ADD Button TO Main INSIDE profile WITH text="Twitter", variant="info"
```

---

## 🎊 **완성!**

### **이제 컴포넌트 안에 자유롭게 추가할 수 있습니다!**

```dsl
# 기본 사용법
ADD Card TO Main AS myCard WITH title="제목"
ADD Button TO Main INSIDE myCard WITH text="클릭"

# 여러 개 추가
ADD Alert TO Main INSIDE myCard WITH text="알림"
ADD Badge TO Main INSIDE myCard WITH text="NEW"
```

---

## 📊 **명령어 요약**

```dsl
# 슬롯에 추가
ADD Card TO Main WITH title="카드"

# 이전/다음 (형제)
ADD Alert TO Main BEFORE card1 WITH text="이전"
ADD Button TO Main AFTER card1 WITH text="다음"

# 내부 (자식) ⭐
ADD Button TO Main INSIDE card1 WITH text="내부"

# 조합
ADD Card TO Main AS card1 WITH title="카드"
ADD Button TO Main INSIDE card1 WITH text="버튼"
ADD Alert TO Main AFTER card1 WITH text="알림"
```

---

## 🚀 **테스트**

```bash
# 데모 실행
node gen/cli.js --file public/inside-demo.html --script scripts/inside-demo.dsl

# 미리보기
yarn serve
# http://localhost:5173/public/inside-demo.html
```

**컴포넌트 안에 자유롭게 추가하세요!** 🎨

