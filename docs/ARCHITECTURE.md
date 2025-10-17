# 시스템 아키텍처

## 🏗️ 전체 구조

```
┌─────────────────────────────────────────────────────────────┐
│                    사용자 자연어 입력                        │
│          "관리자 대시보드 만들어줘. 네비와 카드..."          │
└────────────────────────┬────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
         ▼               ▼               ▼
   ┌─────────┐    ┌──────────┐    ┌──────────┐
   │ ai-gen  │    │ ai-auto  │    │ ai-rag   │
   │  (DSL)  │    │ (HTML)   │    │ (RAG+DSL)│
   └────┬────┘    └────┬─────┘    └────┬─────┘
        │              │               │
        │              │         ┌─────▼──────┐
        │              │         │ 문서 검색   │
        │              │         │ Embedding  │
        │              │         └─────┬──────┘
        │              │               │
        │              │         ┌─────▼──────────┐
        │              │         │ Bootstrap Docs │
        │              │         │ (벡터 DB)      │
        │              │         └─────┬──────────┘
        │              │               │
        ▼              ▼               ▼
   ┌────────────────────────────────────────┐
   │       Ollama (qwen2.5-coder:7b)        │
   │    + 시스템 프롬프트 (prompt.txt)      │
   │    + (선택) 검색된 Bootstrap 문서      │
   └────────────────┬───────────────────────┘
                    │
                    ▼
            ┌───────────────┐
            │  DSL 코드     │
            └───────┬───────┘
                    │
                    ▼
            ┌───────────────┐
            │  DSL Parser   │
            │ (commands.js) │
            └───────┬───────┘
                    │
                    ▼
            ┌───────────────┐
            │  Registry     │
            │ (컴포넌트 매핑)│
            └───────┬───────┘
                    │
                    ▼
            ┌───────────────┐
            │  Generator    │
            │ (HTML 생성)   │
            └───────┬───────┘
                    │
                    ▼
            ┌───────────────┐
            │  HTML 파일    │
            │ (Bootstrap)   │
            └───────────────┘
```

---

## 📁 파일 구조

```
offline-bootstrap-ai-template/
│
├─ 📂 gen/                      # 코드 생성 엔진
│  ├─ cli.js                   # CLI 진입점
│  ├─ commands.js              # DSL 파서
│  ├─ registry.js              # 컴포넌트 레지스트리 (20개)
│  ├─ generator.js             # HTML 생성기
│  ├─ ai-generator.js          # AI DSL 생성 (기본)
│  ├─ ai-auto.js               # AI 원스텝 자동화
│  ├─ ai-generator-rag.js      # AI + RAG (문서 검색)
│  └─ doc-embedder.js          # 문서 임베딩 및 검색
│
├─ 📂 scripts/                  # DSL 스크립트
│  ├─ prompt.txt               # AI 시스템 프롬프트 (201줄)
│  ├─ components-spec.json     # 컴포넌트 JSON 스키마
│  ├─ example.dsl              # 예시 DSL
│  └─ *.dsl                    # 사용자 생성 DSL 파일들
│
├─ 📂 docs/                     # 문서
│  ├─ bootstrap-components-reference.md  # Bootstrap 레퍼런스
│  ├─ bootstrap-index.json     # 임베딩 인덱스 (자동 생성)
│  ├─ AI_PROMPT_IMPROVEMENTS.md
│  ├─ RAG_SETUP_GUIDE.md
│  ├─ SETUP_COMPLETE_GUIDE.md
│  └─ ARCHITECTURE.md          # 이 문서
│
├─ 📂 public/                   # 웹 자산
│  ├─ index.html               # 기본 템플릿
│  ├─ *.html                   # 생성된 페이지들
│  └─ vendor/                  # Bootstrap 오프라인 자산
│     ├─ bootstrap/
│     └─ bootstrap-icons/
│
├─ package.json                # 프로젝트 설정
├─ .gitignore                  # Git 제외 목록
└─ README.md                   # 메인 문서

```

---

## 🔄 데이터 플로우

### 1. 일반 DSL 적용 (수동)

```
scripts/example.dsl
       ↓
  [DSL Parser]
       ↓
  [Registry 매핑]
       ↓
  [HTML Generator]
       ↓
public/index.html
```

### 2. AI 기본 생성

```
"관리자 대시보드"
       ↓
  [prompt.txt 로드]
       ↓
  [Ollama AI]
       ↓
  DSL 코드
       ↓
scripts/admin.dsl
```

### 3. RAG 기반 생성 (고급)

```
"복잡한 폼 페이지"
       ↓
  [요구사항 임베딩]
       ↓
  [문서 검색: Form, Modal, Progress]
       ↓
  [검색된 Bootstrap 문서]
       +
  [prompt.txt]
       ↓
  [향상된 프롬프트]
       ↓
  [Ollama AI]
       ↓
  ✨ 더 정확한 DSL
```

---

## 🧩 컴포넌트 상호작용

### DSL Parser (commands.js)

```javascript
parse(dsl) → [
  { t: 'ADD', component: 'Navbar', slot: 'Navbar', props: {...} },
  { t: 'REPLACE', component: 'Jumbotron', slot: 'Hero', props: {...} },
  { t: 'GROUP', cols: 2, slot: 'Main', items: [...] }
]
```

### Registry (registry.js)

```javascript
Registry.find('Navbar') → {
  name: 'Navbar',
  aliases: ['네비', '헤더'],
  html: (props) => `<nav>...</nav>`
}
```

### Generator (generator.js)

```javascript
applyScript(dsl, 'public/index.html')
  → HTML 파일에 SLOT 마커 찾기
  → 컴포넌트 HTML 생성
  → SLOT에 삽입/교체
  → 파일 저장
```

---

## 🤖 AI 모델 통합

### Ollama API 사용

#### 1. 텍스트 생성 (DSL 생성)

```javascript
fetch('http://localhost:11434/api/generate', {
  model: 'qwen2.5-coder:7b',
  prompt: systemPrompt + userRequest,
  stream: true,
});
```

#### 2. 임베딩 생성 (RAG용)

```javascript
fetch('http://localhost:11434/api/embeddings', {
  model: 'nomic-embed-text',
  prompt: documentText
})
→ [0.123, -0.456, 0.789, ...]  # 768차원 벡터
```

#### 3. 유사도 검색

```javascript
cosineSimilarity(queryVector, docVector)
→ 0.87  # 87% 유사도
```

---

## 📊 RAG 시스템 상세

### 문서 임베딩 프로세스

```
1. 문서 로드
   bootstrap-components-reference.md
         ↓

2. 청크 분할
   ## Alerts → Chunk 1
   ## Accordion → Chunk 2
   ## Cards → Chunk 3
   ...
         ↓

3. 임베딩 생성
   Chunk 1 → [0.12, -0.34, ...]  # 768차원 벡터
   Chunk 2 → [0.45, 0.67, ...]
   Chunk 3 → [-0.23, 0.89, ...]
         ↓

4. 인덱스 저장
   docs/bootstrap-index.json
   {
     title: "Alerts",
     content: "## Alerts...",
     embedding: [...]
   }
```

### 검색 프로세스

```
1. 쿼리 임베딩
   "Alert와 Modal 페이지"
         ↓
   [0.34, -0.12, 0.56, ...]
         ↓

2. 유사도 계산
   Query vs Alerts Chunk   → 0.92 (92%)
   Query vs Modal Chunk    → 0.88 (88%)
   Query vs Cards Chunk    → 0.45 (45%)
   ...
         ↓

3. Top-K 선택
   1. Alerts (92%)
   2. Modal (88%)
   3. Forms (67%)
         ↓

4. 문서 반환
   Alerts 전체 내용 +
   Modal 전체 내용 +
   Forms 전체 내용
```

---

## 🎯 성능 특성

### 시간 복잡도

| 작업        | 시간    | 빈도        |
| ----------- | ------- | ----------- |
| 문서 인덱싱 | 1-2분   | 1회         |
| 문서 검색   | 1-2초   | 매 생성마다 |
| AI DSL 생성 | 10-30초 | 매 생성마다 |
| HTML 적용   | <1초    | 매 적용마다 |

### 공간 복잡도

| 항목                 | 크기   |
| -------------------- | ------ |
| Bootstrap 문서       | ~50KB  |
| 임베딩 인덱스        | ~500KB |
| Ollama 모델 (생성)   | ~4.7GB |
| Ollama 모델 (임베딩) | ~274MB |

---

## 🔧 확장 포인트

### 1. 새 컴포넌트 추가

```javascript
// gen/registry.js
{
  name: 'Toast',
  aliases: ['토스트', '알림팝업'],
  html: (p) => `<div class="toast">...</div>`
}
```

### 2. 새 DSL 명령어 추가

```javascript
// gen/commands.js
if ((m = l.match(/^UPDATE\s+(\w+)\s+SET\s+(.*)$/i))) {
  cmds.push({ t: 'UPDATE', ... });
}
```

### 3. 새 문서 소스 추가

```javascript
// gen/doc-embedder.js
function loadDocs() {
  const bootstrap = loadBootstrapDocs();
  const tailwind = loadTailwindDocs(); // 다른 프레임워크
  return [...bootstrap, ...tailwind];
}
```

### 4. 다른 AI 모델 통합

```javascript
// GPT-4, Claude 등
const OLLAMA_API = process.env.USE_OPENAI
  ? 'https://api.openai.com/v1/chat/completions'
  : 'http://localhost:11434/api/generate';
```

---

## 📈 향후 로드맵

### Phase 1: 기본 기능 ✅

- [x] DSL 파서
- [x] Bootstrap 컴포넌트 레지스트리
- [x] HTML 생성기
- [x] AI 통합 (Ollama)

### Phase 2: AI 최적화 ✅

- [x] 시스템 프롬프트 최적화
- [x] Few-shot learning
- [x] 컴포넌트 스펙 문서화
- [x] RAG 시스템 구축

### Phase 3: 고급 기능 (제안)

- [ ] 웹 UI 에디터
- [ ] 실시간 미리보기
- [ ] 컴포넌트 드래그 앤 드롭
- [ ] 템플릿 마켓플레이스
- [ ] 버전 관리 (DSL diff)
- [ ] 다중 페이지 관리
- [ ] 테마 시스템
- [ ] 반응형 미리보기

### Phase 4: 확장성

- [ ] Tailwind CSS 지원
- [ ] React/Vue 컴포넌트 생성
- [ ] 데이터 바인딩
- [ ] API 통합
- [ ] 배포 자동화

---

## 🔐 보안 고려사항

### 오프라인 환경

- ✅ 모든 AI 처리가 로컬에서 실행
- ✅ 데이터가 외부로 전송되지 않음
- ✅ 인터넷 없이 완전 작동

### 생성된 HTML

- ⚠️ 사용자 입력이 그대로 HTML에 포함됨
- ⚠️ XSS 방지를 위한 sanitization 필요 (프로덕션 시)
- 💡 현재는 프로토타입/데모용으로 설계됨

---

## 💾 저장소 구조

### Git에 포함되는 것

```
✅ gen/              # 코드 생성 엔진
✅ scripts/          # DSL 스크립트 (수동 작성)
✅ docs/             # 문서 (*.md)
✅ public/index.html # 기본 템플릿
✅ package.json      # 설정
✅ .gitignore        # 제외 목록
✅ README.md         # 문서
```

### Git에서 제외되는 것

```
❌ node_modules/           # npm 패키지
❌ public/vendor/          # Bootstrap 자산 (용량 큼)
❌ public/*.html           # 자동 생성된 HTML (index 제외)
❌ scripts/*-generated.dsl # AI 생성 DSL
❌ docs/bootstrap-index.json # 임베딩 인덱스
❌ .DS_Store               # OS 파일
```

---

## 🌐 배포 옵션

### 정적 호스팅

```bash
# GitHub Pages
git subtree push --prefix public origin gh-pages

# Netlify
netlify deploy --dir=public

# Vercel
vercel --prod
```

### Docker

```dockerfile
FROM nginx:alpine
COPY public /usr/share/nginx/html
EXPOSE 80
```

---

## 📚 기술 스택

### 런타임

- Node.js (ES Modules)
- Python 3 (HTTP 서버)

### AI/ML

- Ollama (로컬 LLM 서버)
- qwen2.5-coder:7b (코드 생성 7B 모델)
- nomic-embed-text (임베딩 137M 모델)

### 프론트엔드

- Bootstrap 5.3.8 (CSS 프레임워크)
- Bootstrap Icons
- Vanilla JavaScript

### 도구

- Git (버전 관리)
- Yarn/npm (패키지 관리)

---

## 🧪 테스트 전략

### 단위 테스트 (제안)

```javascript
// tests/commands.test.js
test('DSL 파싱', () => {
  const dsl = 'ADD Navbar TO Navbar WITH brand="Test"';
  const result = parse(dsl);
  expect(result[0].component).toBe('Navbar');
});
```

### 통합 테스트

```javascript
// tests/generator.test.js
test('HTML 생성', () => {
  const dsl = 'ADD Card TO Main WITH title="Test"';
  const html = applyScript(dsl, testFile);
  expect(html).toContain('card-title');
});
```

### AI 테스트

```javascript
// tests/ai.test.js
test('RAG 검색', async () => {
  const results = await searchDocs('Alert', 1);
  expect(results[0].title).toBe('Alerts');
});
```

---

## 📊 메트릭

### 현재 상태

- 컴포넌트: 20개
- DSL 명령어: 3개 (ADD, REPLACE, GROUP)
- 슬롯: 4개 (Navbar, Hero, Main, Footer)
- 프롬프트 크기: 201줄
- 문서 청크: ~15개
- 지원 언어: 한국어, 영어

### 목표

- 컴포넌트: 50개+
- DSL 명령어: 10개+
- 다국어 지원
- 실시간 협업
