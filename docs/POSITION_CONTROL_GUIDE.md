# 컴포넌트 위치 제어 가이드

## 🎯 **특정 컴포넌트 이전/다음에 추가하는 방법**

**BEFORE**와 **AFTER** 키워드로 컴포넌트 순서를 정확히 제어할 수 있습니다!

---

## 📖 **새로운 문법**

### **기존 ADD (순서 제어 없음)**

```dsl
ADD <Component> TO <Slot> WITH ...
```

→ 슬롯의 **끝**에 추가됨

### **BEFORE - 특정 컴포넌트 이전에 추가** ⭐

```dsl
ADD <Component> TO <Slot> BEFORE <Target> WITH ...
```

→ Target **이전**에 추가됨

### **AFTER - 특정 컴포넌트 다음에 추가** ⭐

```dsl
ADD <Component> TO <Slot> AFTER <Target> WITH ...
```

→ Target **다음**에 추가됨

---

## 💡 **사용 예시**

### **예시 1: 기본 순서 제어**

```dsl
# 1. 기준 컴포넌트 추가 (ID 지정 필수!)
ADD Card TO Main AS mainCard WITH title="메인 카드", body="중요한 내용"

# 2. 메인 카드 이전에 Alert 추가
ADD Alert TO Main BEFORE mainCard WITH variant="warning", text="주의!"

# 3. 메인 카드 다음에 Button 추가
ADD Button TO Main AFTER mainCard WITH text="더보기", variant="primary"

# 결과 순서:
# Alert → Card → Button
```

---

### **예시 2: 복잡한 순서 제어**

```dsl
# 여러 카드 추가
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Card TO Main AS card2 WITH title="카드 2"
ADD Card TO Main AS card3 WITH title="카드 3"

# card2 앞에 Badge 추가
ADD Badge TO Main BEFORE card2 WITH text="NEW", variant="danger"

# card2 뒤에 Alert 추가
ADD Alert TO Main AFTER card2 WITH text="중요 공지"

# 결과 순서:
# card1 → Badge → card2 → Alert → card3
```

---

### **예시 3: 테이블 위에 설명 추가**

```dsl
# 테이블 추가 (ID 지정)
ADD Table TO Main AS orderTable WITH headers="주문ID,고객,금액", rows=10

# 테이블 이전에 설명 추가
ADD Alert TO Main BEFORE orderTable WITH variant="info", text="최근 주문 내역입니다"

# 결과:
# Alert (설명) → Table (데이터)
```

---

### **예시 4: 버튼 사이에 구분선 추가**

```dsl
# 버튼들 추가
ADD Button TO Main AS btnSave WITH text="저장", variant="primary"
ADD Button TO Main AS btnCancel WITH text="취소", variant="secondary"

# btnCancel 이전에 구분선 추가 (HR 컴포넌트 필요시)
ADD Alert TO Main BEFORE btnCancel WITH variant="light", text="---"

# 결과:
# 저장 버튼 → 구분선 → 취소 버튼
```

---

## 🔑 **핵심 규칙**

### **1. AS로 ID 지정 필수**

```dsl
# ❌ 잘못된 방법 (ID 없음)
ADD Card TO Main WITH title="카드"
ADD Alert TO Main BEFORE Card WITH text="알림"  # Card를 찾을 수 없음!

# ✅ 올바른 방법 (ID 지정)
ADD Card TO Main AS myCard WITH title="카드"
ADD Alert TO Main BEFORE myCard WITH text="알림"  # myCard를 정확히 찾음!
```

### **2. 기준 컴포넌트가 먼저 추가되어야 함**

```dsl
# ❌ 잘못된 순서 (card1이 아직 없음)
ADD Alert TO Main BEFORE card1 WITH text="알림"
ADD Card TO Main AS card1 WITH title="카드"  # 너무 늦음!

# ✅ 올바른 순서
ADD Card TO Main AS card1 WITH title="카드"  # 먼저 추가
ADD Alert TO Main BEFORE card1 WITH text="알림"  # 그 다음 위치 지정
```

### **3. Target을 찾지 못하면 끝에 추가됨**

```dsl
ADD Card TO Main AS card1 WITH title="카드 1"
ADD Alert TO Main BEFORE card999 WITH text="알림"  # card999가 없음

# 결과: Alert가 Main의 끝에 추가됨 (경고 메시지 출력)
```

---

## 📊 **전체 ADD 문법 정리**

### **1. 기본 추가 (끝에 추가)**

```dsl
ADD Card TO Main WITH title="제목"
```

### **2. ID 지정 추가**

```dsl
ADD Card TO Main AS myCard WITH title="제목"
```

### **3. BEFORE (이전에 추가)**

```dsl
ADD Alert TO Main BEFORE myCard WITH text="알림"
```

### **4. AFTER (다음에 추가)**

```dsl
ADD Button TO Main AFTER myCard WITH text="클릭"
```

### **5. ID + BEFORE 조합**

```dsl
ADD Alert TO Main AS myAlert BEFORE myCard WITH text="알림"
```

### **6. ID + AFTER 조합**

```dsl
ADD Button TO Main AS myBtn AFTER myCard WITH text="클릭"
```

---

## 🎨 **실전 패턴**

### **패턴 1: 목록 + 페이지네이션**

```dsl
# 테이블 추가
ADD Table TO Main AS dataTable WITH headers="ID,이름,상태", rows=10

# 테이블 이전에 검색
ADD Form TO Main BEFORE dataTable WITH placeholder="검색..."

# 테이블 다음에 페이지네이션
ADD Pagination TO Main AFTER dataTable WITH pages=5

# 결과: 검색 → 테이블 → 페이지네이션
```

---

### **패턴 2: 카드 그룹 + 제목**

```dsl
# 카드 그룹 (GROUP도 ID 지정 가능!)
ADD Card TO Main AS cardGroup WITH title="그룹"

# 카드 그룹 이전에 제목
ADD Alert TO Main BEFORE cardGroup WITH variant="secondary", text="## 서비스 소개"

# 결과: 제목 → 카드 그룹
```

---

### **패턴 3: 단계별 프로세스**

```dsl
# 3단계 프로세스
ADD Card TO Main AS step1 WITH title="1단계", body="회원가입"
ADD Card TO Main AS step2 WITH title="2단계", body="정보입력"
ADD Card TO Main AS step3 WITH title="3단계", body="완료"

# 각 단계 사이에 화살표 추가
ADD Badge TO Main AFTER step1 WITH text="→"
ADD Badge TO Main AFTER step2 WITH text="→"

# 결과: step1 → → step2 → → step3
```

---

## ⚠️ **주의사항**

### **1. HTML 구조를 유지하세요**

```dsl
# ⚠️ 주의: 컴포넌트 내부에는 추가할 수 없음
ADD Card TO Main AS myCard WITH title="카드"
ADD Button TO myCard WITH text="버튼"  # ❌ 불가능 (Slot이 아님)

# ✅ 올바른 방법: Card의 action 속성 사용
ADD Card TO Main WITH title="카드", action="버튼"
```

### **2. GROUP 내부는 위치 제어 불가**

```dsl
# GROUP은 독립적인 단위
GROUP 3 IN Main USING [
  Card WITH title="A" ;
  Card WITH title="B" ;
  Card WITH title="C"
]

# GROUP 전체를 기준으로 위치 제어는 불가능
```

### **3. 다른 Slot의 컴포넌트는 참조 불가**

```dsl
ADD Card TO Main AS mainCard WITH title="메인 카드"
ADD Alert TO Hero BEFORE mainCard WITH text="알림"  # ❌ 불가능 (다른 Slot)

# ✅ 같은 Slot 내에서만 가능
ADD Alert TO Main BEFORE mainCard WITH text="알림"
```

---

## 🚀 **완전한 예시**

### **대시보드 페이지 (순서 제어 활용)**

```dsl
# cleanup-and-rebuild.dsl

# 깨끗하게 시작
CLEAR Main

# 1. 제목 추가
ADD Alert TO Main AS pageTitle WITH variant="primary", text="# 대시보드"

# 2. KPI 카드 그룹 (pageTitle 다음)
ADD Card TO Main AS kpi1 AFTER pageTitle WITH title="총 사용자", body="1,234명"
ADD Card TO Main AS kpi2 AFTER kpi1 WITH title="신규 가입", body="56명"
ADD Card TO Main AS kpi3 AFTER kpi2 WITH title="매출", body="₩1,230,000"

# 3. 데이터 테이블 (kpi3 다음)
ADD Alert TO Main AS tableTitle AFTER kpi3 WITH variant="secondary", text="## 최근 주문"
ADD Table TO Main AS orderTable AFTER tableTitle WITH headers="주문ID,고객,금액,상태", rows=10

# 4. 페이지네이션 (테이블 다음)
ADD Pagination TO Main AS tablePagination AFTER orderTable WITH pages=5

# 결과 순서:
# 제목 → KPI1 → KPI2 → KPI3 → 테이블제목 → 테이블 → 페이지네이션
```

```bash
node gen/cli.js --file public/dashboard.html --script scripts/cleanup-and-rebuild.dsl
```

---

## 📋 **치트시트**

```dsl
# 기본
ADD Card TO Main WITH title="제목"

# ID 지정
ADD Card TO Main AS card1 WITH title="제목"

# 위치 제어
ADD Alert TO Main BEFORE card1 WITH text="이전"
ADD Button TO Main AFTER card1 WITH text="다음"

# 조합
ADD Alert TO Main AS alert1 BEFORE card1 WITH text="이전"
ADD Button TO Main AS btn1 AFTER card1 WITH text="다음"
```

---

## 🎊 **완성!**

이제 **특정 컴포넌트 이전/다음에 정확히 추가**할 수 있습니다!

### **사용:**

```bash
# 1. DSL 작성
nano scripts/my-page.dsl

# 2. 적용
node gen/cli.js --file public/my-page.html --script scripts/my-page.dsl

# 3. 확인
yarn serve
```

---

## 🆕 **업데이트된 전체 DSL 명령어**

| 명령어            | 문법                                            | 용도          |
| ----------------- | ----------------------------------------------- | ------------- |
| **ADD**           | `ADD <Comp> TO <Slot> WITH ...`                 | 끝에 추가     |
| **ADD (ID)**      | `ADD <Comp> TO <Slot> AS <Id> WITH ...`         | ID 지정 추가  |
| **ADD BEFORE** ⭐ | `ADD <Comp> TO <Slot> BEFORE <Target> WITH ...` | 이전에 추가   |
| **ADD AFTER** ⭐  | `ADD <Comp> TO <Slot> AFTER <Target> WITH ...`  | 다음에 추가   |
| **REPLACE**       | `REPLACE <Slot> WITH <Comp>(...)`               | 슬롯 교체     |
| **GROUP**         | `GROUP <cols> IN <Slot> USING [...]`            | 그리드 배치   |
| **REMOVE**        | `REMOVE <Comp\|Id> FROM <Slot>`                 | 컴포넌트 삭제 |
| **CLEAR**         | `CLEAR <Slot>`                                  | 슬롯 비우기   |

**총 8가지 명령어로 완벽한 레이아웃 제어!** 🚀
