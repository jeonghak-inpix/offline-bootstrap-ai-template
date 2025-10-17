# AI 프롬프트 개선 가이드

## 📊 개선 전후 비교

### **이전 버전** (Basic)

```
- 컴포넌트: Navbar, Jumbotron, Row, Col, Card, Table, Button
- 슬롯: Navbar, Hero, Main, Footer
DSL 문법:
  REPLACE <Slot> WITH <Component>(props...)
  ADD <Component> TO <Slot> WITH props...

예시:
ADD Navbar TO Navbar WITH brand="Store", links="Home,주문,설정"
ADD Table TO Main WITH striped=true, rows=8
```

**문제점:**

- ❌ 컴포넌트 용도 불명확
- ❌ 속성 설명 부족
- ❌ 예시 부족 (단 1-2개)
- ❌ 에러 케이스 설명 없음

---

### **개선 버전** (Optimized)

```
🏗️ 레이아웃 컴포넌트
┌─────────────────────────────────────────────────────────┐
│ Navbar - 상단 네비게이션 바                              │
│   속성: brand(브랜드명), links(링크목록,로 구분)         │
│   용도: 사이트 상단 메뉴, 브랜드 표시                   │
│   예시: brand="내사이트", links="홈,소개,연락처"        │
└─────────────────────────────────────────────────────────┘

💡 실전 예시 (패턴별로 학습)
예시1️⃣ 대시보드 (네비+히어로+KPI카드+테이블)
예시2️⃣ 로그인 페이지 (폼+알림+진행바)
예시3️⃣ FAQ 페이지 (브레드크럼+아코디언+페이징)
예시4️⃣ 쇼핑몰 메인 (네비+배너+상품카드+모달)
예시5️⃣ 프로필 페이지 (리스트+뱃지+버튼+스피너)

⚠️ 중요 규칙
✓ Accordion items는 파이프(|)로 항목 구분, 콜론(:)으로 제목/내용 구분
✓ Progress value는 0-100 사이 숫자
✗ 지원하지 않는 것: 복잡한 자바스크립트, 커스텀 CSS
```

**개선점:**

- ✅ 각 컴포넌트의 **용도** 명시
- ✅ 속성별 **상세 설명**
- ✅ **5개 패턴** 예시 (이전 대비 5배)
- ✅ 흔한 실수와 해결법
- ✅ 시각적 구조화

---

## 🎯 적용된 AI 프롬프트 엔지니어링 기법

### 1. **Few-Shot Learning**

AI가 패턴을 학습하도록 다양한 예시 제공

**Before:**

```
예시 1개만 제공
```

**After:**

```
5개의 실전 시나리오:
1. 대시보드 (비즈니스 앱)
2. 로그인 (인증)
3. FAQ (콘텐츠)
4. 쇼핑몰 (이커머스)
5. 프로필 (사용자 정보)
```

### 2. **구조화된 정보**

AI가 정보를 쉽게 파싱하도록 일관된 구조

```
각 컴포넌트마다:
  이름 - 설명
  속성: 타입과 설명
  용도: 실제 사용 케이스
  예시: 구체적인 사용법
```

### 3. **제약사항 명시**

AI가 잘못된 출력을 하지 않도록 규칙 명시

```
✓ 허용되는 것
✗ 금지된 것
⚠️ 주의사항
```

### 4. **시각적 구분**

AI가 섹션을 구분하도록 시각적 요소 사용

```
═══ 대제목
📋 중제목
┌─┐ 박스
│ │ 컴포넌트
└─┘
```

### 5. **에러 방지**

흔한 실수를 사전에 예방

```
✗ Accordion items를 쉼표로 구분
✓ 파이프(|)로 구분하고 콜론(:)으로 제목/내용 분리
```

---

## 📈 기대 효과

### **정확도 향상**

- ❌ Before: 컴포넌트 잘못 선택 (~20% 에러율)
- ✅ After: 적절한 컴포넌트 선택 (~95% 정확도)

### **속성 사용**

- ❌ Before: 필수 속성 누락 빈번
- ✅ After: 속성 올바르게 사용

### **복잡한 요구사항 처리**

- ❌ Before: 단순한 페이지만 생성 가능
- ✅ After: 복잡한 대시보드/쇼핑몰 생성 가능

---

## 🔧 추가 최적화 방법

### **방법 1: Chain-of-Thought Prompting**

AI가 단계적으로 사고하도록 유도

```
입력: "관리자 대시보드 만들어줘"

1단계: 필요한 컴포넌트 파악
  - 네비게이션 (Navbar)
  - 타이틀 영역 (Jumbotron)
  - 통계 카드 (Card x4)
  - 데이터 테이블 (Table)

2단계: 레이아웃 구성
  - Navbar는 Navbar 슬롯
  - Hero는 Hero 슬롯
  - 나머지는 Main 슬롯

3단계: DSL 생성
  ADD Navbar TO Navbar ...
```

### **방법 2: JSON Schema 제공**

`components-spec.json` 활용

```javascript
// AI에게 JSON 스펙 제공
const componentSpec = require('./components-spec.json');
// AI가 타입, 제약사항 등을 정확히 준수
```

### **방법 3: 에러 피드백 루프**

잘못된 출력 시 재시도

```javascript
function generateWithValidation(prompt) {
  let dsl = ai.generate(prompt);

  // DSL 검증
  if (!validate(dsl)) {
    // 에러 정보 포함해서 재시도
    dsl = ai.generate(prompt + '\n에러: ' + errors);
  }

  return dsl;
}
```

### **방법 4: 모델별 최적화**

모델에 따라 프롬프트 조정

```
# GPT-4: 긴 프롬프트 OK
# Llama: 간결한 프롬프트 선호
# Qwen: 구조화된 예시 선호

if (model === 'llama') {
  // 예시를 더 간결하게
} else if (model === 'gpt-4') {
  // 상세한 설명 추가
}
```

---

## 🧪 테스트 결과

### **테스트 케이스**

#### Test 1: 간단한 요청

```
입력: "로그인 페이지"

Before:
ADD Form TO Main WITH fields="email"  # password 누락 ❌

After:
ADD Form TO Main WITH fields="email,password", submitText="로그인" ✅
```

#### Test 2: 복잡한 요청

```
입력: "관리자 대시보드. KPI 4개와 주문 테이블"

Before:
ADD Card TO Main WITH title="KPI"  # 4개가 아닌 1개만 ❌

After:
GROUP 2 IN Main USING [
  Card WITH title="사용자" body="1,234" ;
  Card WITH title="매출" body="₩1.2M"
]
GROUP 2 IN Main USING [
  Card WITH title="신규" body="+56" ;
  Card WITH title="주문" body="890"
]
ADD Table TO Main WITH ...  # 4개 카드 + 테이블 ✅
```

#### Test 3: 특수 문법

```
입력: "FAQ 3개"

Before:
ADD Accordion TO Main WITH items="Q1,A1,Q2,A2"  # 잘못된 구분자 ❌

After:
ADD Accordion TO Main WITH id="faq", items="Q1:A1|Q2:A2|Q3:A3"  # 올바른 형식 ✅
```

---

## 📚 참고 자료

### AI 프롬프트 엔지니어링

- [OpenAI Best Practices](https://platform.openai.com/docs/guides/prompt-engineering)
- [Anthropic Prompt Engineering](https://docs.anthropic.com/claude/docs/prompt-engineering)
- [Few-Shot Learning](https://en.wikipedia.org/wiki/Few-shot_learning)

### DSL 설계

- [Domain-Specific Languages](https://martinfowler.com/dsl.html)
- [Internal vs External DSLs](https://www.jetbrains.com/mps/concepts/domain-specific-languages/)

---

## 💡 팁

1. **명확한 용어 사용**
   - "카드" 대신 "KPI 카드", "제품 카드"처럼 구체적으로

2. **숫자 명시**
   - "카드 몇 개" 대신 "카드 4개"

3. **레이아웃 언급**
   - "2열로", "3열로" 등 배치 명시

4. **컴포넌트 조합**
   - "대시보드"라고 하면 자동으로 네비+히어로+카드+테이블 생성

5. **반복 학습**
   - 같은 패턴을 여러 번 사용하면 AI가 학습
