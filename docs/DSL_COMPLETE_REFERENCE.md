# DSL 완전 레퍼런스

## 📖 전체 명령어 (5개)

| 명령어        | 용도           | 문법                                      |
| ------------- | -------------- | ----------------------------------------- |
| **ADD**       | 컴포넌트 추가  | `ADD <Comp> TO <Slot> [AS <Id>] WITH ...` |
| **REPLACE**   | 슬롯 전체 교체 | `REPLACE <Slot> WITH <Comp>(...)`         |
| **GROUP**     | 그리드 배치    | `GROUP <cols> IN <Slot> USING [...]`      |
| **REMOVE** ⭐ | 컴포넌트 삭제  | `REMOVE <Comp\|Id> FROM <Slot>`           |
| **CLEAR** ⭐  | 슬롯 비우기    | `CLEAR <Slot>`                            |

---

## 1️⃣ ADD - 컴포넌트 추가

### **기본 문법**

```dsl
ADD <Component> TO <Slot> WITH key=value, key2=value2, ...
```

### **ID 지정 (선택)**

```dsl
ADD <Component> TO <Slot> AS <Id> WITH key=value, ...
```

### **예시**

```dsl
# 기본
ADD Card TO Main WITH title="제목", body="내용"

# ID 지정 (나중에 삭제/수정 가능)
ADD Card TO Main AS myCard WITH title="제목", body="내용"

# 여러 속성
ADD Alert TO Main WITH variant="success", text="저장됨", dismissible=true

# 속성 없이 (기본값 사용)
ADD Button TO Main
```

---

## 2️⃣ REPLACE - 슬롯 전체 교체

### **기본 문법**

```dsl
REPLACE <Slot> WITH <Component>(key=value, ...)
```

### **예시**

```dsl
# Hero 슬롯을 Jumbotron으로 교체
REPLACE Hero WITH Jumbotron(title="제목", subtitle="부제목")

# 속성 없이
REPLACE Hero WITH Jumbotron()
```

---

## 3️⃣ GROUP - 그리드 배치

### **기본 문법**

```dsl
GROUP <cols> IN <Slot> USING [
  <Component> WITH ... ;
  <Component> WITH ... ;
  ...
]
```

### **예시**

```dsl
# 2열 그리드
GROUP 2 IN Main USING [
  Card WITH title="카드 1", body="내용" ;
  Card WITH title="카드 2", body="내용"
]

# 3열 그리드
GROUP 3 IN Main USING [
  Card WITH title="A", body="1" ;
  Card WITH title="B", body="2" ;
  Card WITH title="C", body="3"
]

# 4열 그리드
GROUP 4 IN Main USING [
  Card WITH title="1" ;
  Card WITH title="2" ;
  Card WITH title="3" ;
  Card WITH title="4"
]
```

---

## 4️⃣ REMOVE - 컴포넌트 삭제 ⭐

### **기본 문법**

```dsl
REMOVE <Component|Id> FROM <Slot>
```

### **예시**

#### **ID로 삭제 (정확)**

```dsl
# ID 지정하여 추가
ADD Card TO Main AS myCard WITH title="제목"
ADD Alert TO Main AS myAlert WITH text="알림"

# ID로 삭제
REMOVE myCard FROM Main
REMOVE myAlert FROM Main
```

#### **컴포넌트 타입으로 삭제**

```dsl
# Main에서 첫 번째 Card 삭제
REMOVE Card FROM Main

# Main에서 첫 번째 Table 삭제
REMOVE Table FROM Main

# Main에서 첫 번째 Alert 삭제
REMOVE Alert FROM Main
```

---

## 5️⃣ CLEAR - 슬롯 비우기 ⭐

### **기본 문법**

```dsl
CLEAR <Slot>
```

### **예시**

```dsl
# Main 슬롯의 모든 내용 제거
CLEAR Main

# Hero 슬롯 비우기
CLEAR Hero

# Navbar 슬롯 비우기
CLEAR Navbar

# Footer 슬롯 비우기
CLEAR Footer
```

---

## 🎯 실전 패턴

### **패턴 1: 페이지 완전 재구성**

```dsl
# 모든 슬롯 초기화
CLEAR Navbar
CLEAR Hero
CLEAR Main
CLEAR Footer

# 새로 구성
ADD Navbar TO Navbar WITH brand="NewApp", links="홈,기능"
REPLACE Hero WITH Jumbotron(title="새 페이지", subtitle="완전히 새롭게")
ADD Card TO Main WITH title="시작", body="새로운 내용"
```

### **패턴 2: 특정 컴포넌트만 교체**

```dsl
# 기존 Alert 제거
REMOVE Alert FROM Main

# 새로운 Alert 추가
ADD Alert TO Main WITH variant="success", text="업데이트됨"

# 나머지는 그대로 유지
```

### **패턴 3: 중복 제거**

```dsl
# 여러 개 추가된 Navbar 중 불필요한 것 제거
REMOVE Navbar FROM Navbar  # 첫 번째 제거
REMOVE Navbar FROM Navbar  # 두 번째 제거

# 새로운 Navbar 하나만 추가
ADD Navbar TO Navbar WITH brand="Clean", links="홈,소개"
```

---

## ⚠️ 주의사항

### **1. REMOVE는 첫 번째만 제거**

```dsl
# Card가 3개 있을 때
REMOVE Card FROM Main  # 첫 번째만 제거
REMOVE Card FROM Main  # 두 번째 제거
REMOVE Card FROM Main  # 세 번째 제거

# 또는 CLEAR로 한 번에
CLEAR Main
```

### **2. ID 사용 권장**

```dsl
# ❌ 불확실 (여러 카드 중 어느 것?)
ADD Card TO Main WITH title="A"
ADD Card TO Main WITH title="B"
REMOVE Card FROM Main  # A가 제거됨

# ✅ 정확 (ID로 명시)
ADD Card TO Main AS cardA WITH title="A"
ADD Card TO Main AS cardB WITH title="B"
REMOVE cardB FROM Main  # B를 정확히 제거
```

### **3. CLEAR는 되돌릴 수 없음**

```dsl
# 주의! Main의 모든 내용이 사라짐
CLEAR Main

# 복구 불가능
# Git 등으로 백업 권장
```

---

## 📋 **컴포넌트 삭제 치트시트**

```dsl
# 전체 초기화
CLEAR Main
CLEAR Hero
CLEAR Navbar

# 특정 타입 제거 (첫 번째)
REMOVE Card FROM Main
REMOVE Table FROM Main
REMOVE Alert FROM Main

# ID로 정확히 제거
REMOVE myCard FROM Main
REMOVE modal1 FROM Main
REMOVE toast1 FROM Main
```

---

## 🚀 **실제 사용 예시**

### **index.html 중복 제거**

```bash
# 1. 정리 DSL 작성
cat > scripts/cleanup.dsl << 'EOF'
# 중복된 Navbar 모두 제거
CLEAR Navbar

# 깨끗한 Navbar 하나만
ADD Navbar TO Navbar WITH brand="Bootstrap AI", links="홈,문서,GitHub"

# Main도 정리
CLEAR Main

# 새로운 내용
ADD Alert TO Main WITH text="깨끗하게 정리되었습니다", variant="success"
EOF

# 2. 적용
node gen/cli.js --file public/index.html --script scripts/cleanup.dsl

# 3. 확인
yarn serve
```

---

## 🎊 **완성!**

이제 **메인 페이지에서 컴포넌트를 삭제**할 수 있습니다!

### **방법 요약:**

```dsl
# 전체 삭제
CLEAR Main

# 특정 컴포넌트 삭제
REMOVE Card FROM Main

# ID로 정확히 삭제
ADD Card TO Main AS myCard WITH title="제목"
REMOVE myCard FROM Main
```

### **사용:**

```bash
node gen/cli.js --file public/page.html --script scripts/page.dsl
```

완벽하게 작동합니다! 🚀
