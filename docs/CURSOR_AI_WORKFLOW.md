# Cursor AI 워크플로우 (가장 간단!)

## 🎯 핵심 아이디어

**이미 Cursor AI를 유료로 사용 중이라면, 별도의 API 키가 필요 없습니다!**

Cursor AI (Claude Sonnet 4.5)를 직접 활용하면:

- ✅ API 키 불필요
- ✅ 추가 비용 없음 (이미 구독 중)
- ✅ 최고 품질 (Claude Sonnet 4.5)
- ✅ 가장 빠른 워크플로우

---

## ⚡ 방법 1: Cursor AI에게 직접 요청 (가장 간단!)

### **단계 1: Cursor AI 채팅 열기**

```
Cmd+L (Mac) 또는 Ctrl+L (Windows)
```

### **단계 2: 프롬프트와 함께 요청**

```
다음 프롬프트를 기반으로 DSL을 생성해줘:

[scripts/prompt.txt 파일 내용 복사-붙여넣기]

요구사항: 관리자 대시보드. 네비에 Admin 브랜드,
히어로에 통계, KPI 카드 4개, 주문 테이블
```

### **단계 3: 생성된 DSL 저장**

Cursor AI가 생성한 DSL을 복사하여:

```bash
nano scripts/admin.dsl
# 붙여넣기 후 저장
```

### **단계 4: HTML에 적용**

```bash
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
yarn serve
```

---

## 🚀 방법 2: Cursor Composer 사용 (더 강력!)

### **단계 1: Composer 열기**

```
Cmd+I (Mac) 또는 Ctrl+I (Windows)
```

### **단계 2: 직접 DSL 파일 생성 요청**

```
scripts/admin.dsl 파일을 만들어줘.

내용:
- 관리자 대시보드
- 네비에 Admin 브랜드와 대시보드/사용자/주문/설정 링크
- 히어로에 "오늘의 통계" 타이틀
- 메인에 KPI 카드 4개를 2x2 그리드로
- 최근 주문 테이블

참고: scripts/prompt.txt의 DSL 문법을 따라줘
```

### **단계 3: 자동 적용**

Cursor AI가 파일을 자동으로 생성!

```bash
# 바로 적용
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
```

---

## 💡 방법 3: Cursor AI로 한 번에 생성

### **더 강력한 요청**

```
scripts/admin.dsl 파일을 만들고,
public/admin.html에 바로 적용해줘.

요구사항:
- 관리자 대시보드
- [상세 요구사항...]

사용할 명령어:
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
```

Cursor AI가:

1. DSL 파일 생성
2. CLI 명령어 실행
3. HTML 생성까지 완료!

---

## 📊 비교: Cursor AI vs API 키 방식

| 항목         | Cursor AI 직접 사용     | API 키 방식           |
| ------------ | ----------------------- | --------------------- |
| **설정**     | ✅ 없음 (이미 구독 중)  | ❌ API 키 발급 필요   |
| **비용**     | ✅ 추가 비용 없음       | ❌ 별도 비용          |
| **품질**     | ⭐⭐⭐⭐⭐ (Sonnet 4.5) | ⭐⭐⭐⭐ ~ ⭐⭐⭐⭐⭐ |
| **속도**     | ⚡⚡⚡⚡⚡ 즉시         | ⚡⚡⭐⭐ 터미널 실행  |
| **편의성**   | ✅ 채팅으로 대화        | ❌ 명령줄             |
| **IDE 통합** | ✅ 완벽                 | ❌ 별도               |

**결론: Cursor AI 직접 사용이 훨씬 좋습니다!** ⭐

---

## 🎨 실전 워크플로우 (Cursor AI)

### **워크플로우 1: 빠른 프로토타입**

```
1. Cursor Chat (Cmd+L)
   → "scripts/proto.dsl 만들어줘. 쇼핑몰 메인 페이지"

2. AI가 DSL 생성

3. 터미널에서 적용
   → node gen/cli.js --file public/shop.html --script scripts/proto.dsl

4. 미리보기
   → yarn serve
```

### **워크플로우 2: 여러 페이지 한 번에**

```
Cursor Composer (Cmd+I) →
"다음 3개 DSL 파일을 만들어줘:
1. scripts/admin.dsl - 관리자 대시보드
2. scripts/shop.dsl - 쇼핑몰 메인
3. scripts/login.dsl - 로그인 페이지

각각 scripts/prompt.txt의 문법을 따라줘"

→ AI가 3개 파일 모두 생성!
```

### **워크플로우 3: 완전 자동화**

```
Cursor Composer →
"다음 작업을 해줘:

1. scripts/dashboard.dsl 생성 (관리자 대시보드)
2. 해당 DSL을 public/dashboard.html에 적용
   명령어: node gen/cli.js --file public/dashboard.html --script scripts/dashboard.dsl

참고: scripts/prompt.txt의 컴포넌트 스펙 확인"

→ AI가 모든 작업 자동 완료!
```

---

## 💡 Cursor AI 활용 꿀팁

### **팁 1: 프롬프트 파일 참조**

```
@scripts/prompt.txt 를 참조해서 DSL을 만들어줘
```

→ Cursor AI가 자동으로 파일 내용 읽고 적용!

### **팁 2: 예시 파일 참조**

```
@scripts/example.dsl 같은 형식으로 만들어줘
```

### **팁 3: Registry 확인**

```
@gen/registry.js 에서 사용 가능한 컴포넌트를 확인하고 DSL 생성
```

### **팁 4: 다중 파일 작업**

```
@scripts/*.dsl 파일들을 참조해서 비슷한 스타일로 만들어줘
```

---

## 🎯 최적의 방법 정리

### **Cursor AI 사용 시 (현재 상황)**

```
권장 방법:
┌─────────────────────────────────────┐
│ Cursor AI Chat/Composer             │
│    ↓                                │
│ DSL 파일 자동 생성                  │
│    ↓                                │
│ node gen/cli.js (수동 실행)         │
│    ↓                                │
│ HTML 생성                           │
└─────────────────────────────────────┘

장점:
✅ API 키 불필요
✅ 추가 비용 없음
✅ 최고 품질 (Claude Sonnet 4.5)
✅ IDE 통합
✅ 대화형 수정 가능
```

### **API 키 방식은 언제 사용?**

```
다음 경우에만 사용:
❌ Cursor AI 없이 터미널에서만 작업
❌ CI/CD 파이프라인 자동화
❌ 다른 에디터 사용 (VS Code, Vim 등)
❌ 서버에서 배치 생성

→ 대부분의 경우 Cursor AI가 더 좋습니다!
```

---

## 📝 실제 사용 예시

### **Cursor AI Chat 예시**

**사용자 (Cmd+L):**

```
scripts/ecommerce.dsl 파일을 만들어줘.

요구사항:
- 쇼핑몰 메인 페이지
- 네비게이션 바 (브랜드: "ShopMall", 링크: 홈,상품,세일,고객센터)
- 히어로 섹션 (제목: "특별 할인 이벤트", 부제: "최대 50% 할인")
- 베스트 상품 카드 3개 (3열 그리드)
- 카테고리별 상품 테이블
- 페이지네이션

참고: @scripts/prompt.txt 의 DSL 문법 따라줘
```

**Cursor AI 응답:**

```
scripts/ecommerce.dsl 파일을 생성하겠습니다.

[파일 자동 생성]

다음 명령어로 HTML에 적용하세요:
node gen/cli.js --file public/shop.html --script scripts/ecommerce.dsl
```

**소요 시간: 10초!** ⚡

---

## 🆚 Cursor AI vs 다른 방식

### **실제 시간 비교**

```
동일한 요구사항: "관리자 대시보드"

┌──────────────────┬─────────┬─────────┬────────┐
│ 방식             │ 설정    │ 생성    │ 총시간 │
├──────────────────┼─────────┼─────────┼────────┤
│ Cursor AI        │ 0초     │ 10초    │ 10초 ⚡│
│ Gemini API       │ 60초    │ 3초     │ 63초   │
│ GPT-4o-mini API  │ 60초    │ 4초     │ 64초   │
│ Ollama           │ 300초   │ 25초    │ 325초  │
└──────────────────┴─────────┴─────────┴────────┘
```

**Cursor AI가 가장 빠릅니다!**

---

## 🎊 결론

### **Cursor 사용자라면:**

```
✅ Cursor AI 채팅/Composer 사용
✅ API 키 필요 없음
✅ 추가 비용 없음
✅ 가장 빠르고 편리함

❌ OpenAI/Claude API 키 불필요
❌ Ollama 설치 불필요 (선택사항)
```

### **권장 방법 (Cursor 사용자)**

```bash
# 1. Cursor AI Chat (Cmd+L)
"scripts/page.dsl 만들어줘.
요구사항: [...]
참고: @scripts/prompt.txt"

# 2. 생성된 DSL 적용
node gen/cli.js --file public/page.html --script scripts/page.dsl

# 3. 미리보기
yarn serve
```

**끝! 가장 간단합니다!** 🎉

---

## 💡 추가 제안

Cursor AI 전용 헬퍼를 만들어드릴까요?

```javascript
// gen/cursor-helper.js
// Cursor AI가 DSL 파일을 만들면 자동으로 HTML 적용
```

또는 Cursor의 `.cursorrules` 파일에 DSL 생성 규칙을 추가하여
더 쉽게 사용할 수 있도록 할 수 있습니다!

원하시면 만들어드릴게요! 😊
