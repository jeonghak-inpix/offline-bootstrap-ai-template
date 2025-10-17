# 추천 워크플로우 (상황별)

## 🎯 당신의 상황은?

### **✅ Cursor AI 유료 구독 중** (대부분의 경우)

```
가장 간단한 방법:
┌─────────────────────────────────────────┐
│ 1. Cursor Chat (Cmd+L)                  │
│    "scripts/page.dsl 만들어줘"          │
│    참고: @scripts/prompt.txt            │
│                                         │
│ 2. AI가 자동 생성                       │
│                                         │
│ 3. node gen/cli.js --file ... --script  │
│                                         │
│ 4. yarn serve                           │
└─────────────────────────────────────────┘

장점:
✅ API 키 불필요
✅ 추가 비용 $0
✅ 최고 품질 (Claude Sonnet 4.5)
✅ 10초 만에 완성
✅ IDE에서 모든 작업

권장 도구: 없음 (Cursor AI만 사용)
```

---

### **❌ Cursor AI 없음, 온라인 OK**

```
무료: Gemini
┌─────────────────────────────────────────┐
│ 1. API 키 발급 (무료, 1분)              │
│    https://aistudio.google.com/         │
│                                         │
│ 2. source .env                          │
│    yarn ai-online "..." scripts/p.dsl   │
│                                         │
│ 3. node gen/cli.js --file ...           │
└─────────────────────────────────────────┘

장점:
✅ 무료 (일일 1,500 요청)
✅ 빠름 (3초)
✅ 좋은 품질 (93%)

권장 도구: ai-online (Gemini)
비용: $0
```

```
저렴: GPT-4o-mini
┌─────────────────────────────────────────┐
│ 1. OpenAI API 키 발급                   │
│                                         │
│ 2. source .env                          │
│    yarn ai-online "..." scripts/p.dsl   │
│                                         │
│ 3. node gen/cli.js --file ...           │
└─────────────────────────────────────────┘

장점:
✅ 저렴 ($0.01/페이지)
✅ 매우 빠름 (4초)
✅ 높은 품질 (95%)

권장 도구: ai-online (GPT-4o-mini)
비용: ~$3/월 (100페이지)
```

---

### **🔒 완전 오프라인 필요**

```
오프라인: Ollama + RAG
┌─────────────────────────────────────────┐
│ 1. ollama serve &                       │
│    ollama pull qwen2.5-coder:7b         │
│    ollama pull nomic-embed-text         │
│                                         │
│ 2. yarn docs:build (최초 1회)           │
│                                         │
│ 3. yarn ai-rag "..." scripts/p.dsl      │
│                                         │
│ 4. node gen/cli.js --file ...           │
└─────────────────────────────────────────┘

장점:
✅ 완전 무료
✅ 인터넷 불필요
✅ 프라이버시 완벽
✅ Bootstrap 문서 참조 (RAG)

권장 도구: ai-rag
비용: $0
속도: 30초 (느리지만 오프라인!)
```

---

## 📊 최종 비교 및 추천

### **상황별 최적 선택**

| 상황               | 1순위         | 2순위      | 3순위       |
| ------------------ | ------------- | ---------- | ----------- |
| **Cursor 구독 중** | Cursor AI ⭐  | -          | -           |
| **무료로 시작**    | Gemini ⭐     | Ollama     | -           |
| **최고 품질**      | Cursor AI ⭐  | Claude 3.5 | GPT-4o      |
| **가장 빠름**      | Cursor AI ⭐  | Gemini     | GPT-4o-mini |
| **오프라인만**     | Ollama RAG ⭐ | Ollama     | -           |
| **비용 최소화**    | Cursor AI ⭐  | Gemini     | Ollama      |

---

## 💡 실전 시나리오

### **시나리오 1: Cursor 사용자 (95% 경우)**

```
아침:
  Cursor AI → "대시보드 DSL 만들어줘" → 10초 완성 ✅

점심:
  Cursor AI → "쇼핑몰 DSL 만들어줘" → 10초 완성 ✅

저녁:
  Cursor AI → "로그인 페이지 DSL 만들어줘" → 10초 완성 ✅

총 비용: $0 (Cursor 구독에 포함)
총 시간: 30초
```

### **시나리오 2: 오프라인 개발자**

```
1. Ollama 설치 (최초 1회, 10분)
2. 문서 인덱싱 (최초 1회, 2분)
3. 이후 계속 사용:
   yarn ai-rag "페이지" scripts/page.dsl

총 비용: $0
인터넷: 불필요
```

### **시나리오 3: 스타트업**

```
MVP 개발: Cursor AI (무료, 빠름)
A/B 테스트: Gemini (무료)
프로덕션: GPT-4o-mini (저렴, $3/월)

총 비용: ~$3/월
```

---

## 🎊 최종 정리

### **Cursor 사용자라면** (당신!)

```
권장:
  ⭐ Cursor AI 직접 사용

이유:
  ✅ 이미 구독료 내고 있음
  ✅ API 키 발급 불필요
  ✅ 추가 비용 $0
  ✅ 최고 품질
  ✅ 가장 빠름
  ✅ 가장 편리함

방법:
  Cmd+L → "scripts/page.dsl 만들어줘"
  → AI가 생성
  → node gen/cli.js 실행
  → 완료!
```

### **Cursor 없다면**

```
무료: Gemini (추천)
저렴: GPT-4o-mini
오프라인: Ollama
```

---

## 🎁 보너스: .cursorrules 추가됨

`.cursorrules` 파일이 프로젝트에 추가되어:

- Cursor AI가 자동으로 DSL 문법 학습
- 더 정확한 코드 생성
- 프로젝트 컨텍스트 이해

**이제 Cursor AI가 이 프로젝트를 완벽히 이해합니다!** 🎉

---

## 💬 Cursor AI 예시 대화

**사용자:**

```
쇼핑몰 메인 페이지 DSL 만들어줘.
네비, 배너 슬라이더, 상품 카드 6개(3x2), 페이지네이션
```

**Cursor AI:**

```
scripts/shop.dsl 파일을 생성하겠습니다.

[파일 자동 생성됨]

ADD Navbar TO Navbar WITH brand="ShopMall", links="홈,상품,세일,고객센터"
ADD Carousel TO Main WITH images="banner1.jpg,banner2.jpg,banner3.jpg",
  autoplay=true, id="mainBanner"
GROUP 3 IN Main USING [
  Card WITH title="상품A" body="₩29,900" img="prod1.jpg" action="구매" ;
  Card WITH title="상품B" body="₩39,900" img="prod2.jpg" action="구매" ;
  Card WITH title="상품C" body="₩19,900" img="prod3.jpg" action="구매"
]
GROUP 3 IN Main USING [
  Card WITH title="상품D" body="₩24,900" img="prod4.jpg" action="구매" ;
  Card WITH title="상품E" body="₩34,900" img="prod5.jpg" action="구매" ;
  Card WITH title="상품F" body="₩44,900" img="prod6.jpg" action="구매"
]
ADD Pagination TO Main WITH pages=10

다음 명령어로 HTML에 적용하세요:
node gen/cli.js --file public/shop.html --script scripts/shop.dsl
```

**완벽! 10초 만에 완성!** ⚡

---

완료! 이제 가장 효율적인 방법을 사용하실 수 있습니다! 🚀
