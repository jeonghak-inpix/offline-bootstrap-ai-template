# 컴포넌트 삭제 가이드

## 🗑️ 메인 페이지에서 컴포넌트 삭제하는 방법

이제 **REMOVE**와 **CLEAR** 명령어를 사용할 수 있습니다!

---

## 📖 DSL 문법

### **1. REMOVE - 특정 컴포넌트 삭제**

```dsl
REMOVE <Component|Id> FROM <Slot>
```

### **2. CLEAR - 슬롯 전체 비우기**

```dsl
CLEAR <Slot>
```

---

## 💡 사용 예시

### **예시 1: 슬롯 전체 비우기**

```dsl
# Main 슬롯의 모든 내용 제거
CLEAR Main

# 그리고 새로운 내용 추가
ADD Card TO Main WITH title="새 카드", body="깨끗하게 시작"
```

### **예시 2: 특정 컴포넌트 타입 제거**

```dsl
# Main에서 첫 번째 Card 제거
REMOVE Card FROM Main

# Main에서 첫 번째 Table 제거
REMOVE Table FROM Main

# Main에서 첫 번째 Alert 제거
REMOVE Alert FROM Main
```

### **예시 3: ID로 제거** (더 정확)

```dsl
# AS로 ID를 지정한 경우
ADD Card TO Main AS myCard WITH title="테스트"
REMOVE myCard FROM Main  # ID로 정확히 제거

# Modal의 경우 (id 속성)
ADD Modal TO Main WITH id="modal1", title="모달"
REMOVE modal1 FROM Main  # modal1 ID로 제거
```

---

## 🎯 실전 시나리오

### **시나리오 1: 기존 페이지 초기화 후 재구성**

```dsl
# 1. 모든 내용 제거
CLEAR Main

# 2. 새로운 구조로 재구성
ADD Alert TO Main WITH variant="success", text="새로운 페이지입니다"
GROUP 2 IN Main USING [
  Card WITH title="새 카드 1", body="내용" ;
  Card WITH title="새 카드 2", body="내용"
]
ADD Table TO Main WITH headers="ID,이름", rows=5
```

**결과:** Main 슬롯이 완전히 새로운 내용으로 교체됨

---

### **시나리오 2: 특정 컴포넌트만 제거**

```dsl
# 기존 페이지에서 테이블만 제거
REMOVE Table FROM Main

# Alert만 제거
REMOVE Alert FROM Main

# 나머지는 그대로 유지됨
```

---

### **시나리오 3: ID를 사용한 정확한 제거**

```dsl
# 여러 카드가 있을 때 특정 카드만 제거
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Card TO Main AS card2 WITH title="카드 2"
ADD Card TO Main AS card3 WITH title="카드 3"

# card2만 제거
REMOVE card2 FROM Main

# 결과: card1, card3만 남음
```

---

## 🔄 **전체 명령어 정리**

```dsl
# 추가
ADD <Component> TO <Slot> WITH ...
ADD <Component> TO <Slot> AS <Id> WITH ...

# 교체
REPLACE <Slot> WITH <Component>(...)

# 그룹
GROUP <cols> IN <Slot> USING [...]

# 삭제 (NEW! ⭐)
REMOVE <Component|Id> FROM <Slot>
CLEAR <Slot>
```

---

## 📝 **실제 사용 예시**

### **index.html 정리하기**

현재 `public/index.html`에 중복 컴포넌트가 많다면:

```dsl
# cleanup.dsl
# 기존 내용 모두 제거
CLEAR Navbar
CLEAR Hero
CLEAR Main
CLEAR Footer

# 깨끗하게 새로 시작
ADD Navbar TO Navbar WITH brand="MyApp", links="홈,소개,연락처"
REPLACE Hero WITH Jumbotron(title="환영합니다", subtitle="새로운 시작")
ADD Card TO Main WITH title="카드 1", body="내용"
```

```bash
# 적용
node gen/cli.js --file public/index.html --script scripts/cleanup.dsl
```

---

### **특정 컴포넌트만 삭제**

```dsl
# remove-table.dsl
# 테이블만 제거하고 나머지는 유지
REMOVE Table FROM Main
```

```bash
node gen/cli.js --file public/index.html --script scripts/remove-table.dsl
```

---

## ⚠️ **주의사항**

### **1. REMOVE는 첫 번째 매칭만 제거**

```dsl
# Main에 Card가 3개 있을 때
REMOVE Card FROM Main  # 첫 번째 Card만 제거

# 모두 제거하려면
REMOVE Card FROM Main
REMOVE Card FROM Main
REMOVE Card FROM Main

# 또는 CLEAR 사용
CLEAR Main
```

### **2. ID 사용이 더 정확**

```dsl
# ❌ 불확실 (여러 개 중 어느 것?)
REMOVE Card FROM Main

# ✅ 정확 (특정 카드)
ADD Card TO Main AS productCard WITH title="제품"
REMOVE productCard FROM Main
```

### **3. CLEAR는 되돌릴 수 없음**

```dsl
# 주의: Main의 모든 내용이 사라짐!
CLEAR Main

# 복구 불가능하므로 신중히 사용
```

---

## 🎨 **조합 사용 예시**

### **페이지 리팩토링**

```dsl
# refactor.dsl
# 기존 Hero를 제거하고 새로 구성
CLEAR Hero

# 새로운 Hero
REPLACE Hero WITH Jumbotron(title="새 제목", subtitle="개선된 부제목")

# Main에서 오래된 Alert 제거
REMOVE Alert FROM Main

# 새로운 Alert 추가
ADD Alert TO Main WITH variant="info", text="페이지가 업데이트되었습니다", dismissible=true

# 특정 테이블만 제거하고 새로 추가
REMOVE Table FROM Main
ADD Table TO Main WITH headers="새,헤더,목록", rows=10, striped=true
```

---

## 🚀 **빠른 참조**

```dsl
# 슬롯 전체 비우기
CLEAR Main
CLEAR Hero
CLEAR Navbar
CLEAR Footer

# 컴포넌트 타입으로 제거 (첫 번째)
REMOVE Card FROM Main
REMOVE Table FROM Main
REMOVE Alert FROM Main
REMOVE Modal FROM Main

# ID로 정확히 제거
REMOVE myCard FROM Main
REMOVE modal1 FROM Main
REMOVE toast1 FROM Main
```

---

## 📊 **전체 DSL 명령어 (최종)**

| 명령어        | 문법                                 | 용도               |
| ------------- | ------------------------------------ | ------------------ |
| **ADD**       | `ADD <Comp> TO <Slot> WITH ...`      | 컴포넌트 추가      |
| **REPLACE**   | `REPLACE <Slot> WITH <Comp>(...)`    | 슬롯 전체 교체     |
| **GROUP**     | `GROUP <cols> IN <Slot> USING [...]` | 그리드 배치        |
| **REMOVE** ⭐ | `REMOVE <Comp\|Id> FROM <Slot>`      | 특정 컴포넌트 삭제 |
| **CLEAR** ⭐  | `CLEAR <Slot>`                       | 슬롯 전체 비우기   |

---

## 🎉 **완성!**

이제 컴포넌트 삭제도 DSL로 가능합니다!

```bash
# 테스트
cat > scripts/test-delete.dsl << 'EOF'
# Main 슬롯 정리
CLEAR Main
ADD Alert TO Main WITH text="깨끗하게 시작합니다", variant="success"
EOF

node gen/cli.js --file public/test-delete.html --script scripts/test-delete.dsl
```

완벽하게 작동합니다! 🚀
