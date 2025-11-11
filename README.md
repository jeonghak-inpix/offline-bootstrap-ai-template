# Offline Bootstrap + AI (Mac) — Minimal Template

이 템플릿은 인터넷 없이 **로컬 LLM(Ollama/llama.cpp)** + **DSL → Bootstrap HTML 생성기**를 사용하여
페이지를 자동으로 구성하는 최소 구현입니다.

## 구성
```
offline-bootstrap-ai-template/
  package.json
  README.md
  public/
    index.html                # SLOT 마커 포함
    vendor/                   # 부트스트랩 자산 위치 (직접 넣어주세요)
      bootstrap/...
      bootstrap-icons/...
  gen/
    cli.js                    # CLI 엔트리: DSL 적용
    commands.js               # DSL 파서
    registry.js               # Bootstrap 컴포넌트 매핑
    generator.js              # SLOT 삽입/치환 로직
  scripts/
    example.dsl               # 예시 DSL
    prompt.txt                # 자연어→DSL 변환용 시스템 프롬프트(오프라인 LLM)
```

## 준비
1) **Bootstrap 자산 복사(오프라인)**  
   - 아래 파일들을 `public/vendor/`에 복사합니다.
     - `public/vendor/bootstrap/bootstrap.min.css`
     - `public/vendor/bootstrap/bootstrap.bundle.min.js`
     - (선택) `public/vendor/bootstrap-icons/bootstrap-icons.css` 및 `fonts/*`

2) **Node 의존성 설치 (없음)**  
   - 이 템플릿은 외부 패키지에 의존하지 않는 순수 Node 스크립트입니다.

3) **예시 페이지 미리보기**
```bash
# macOS
cd offline-bootstrap-ai-template
# 간단 http 서버(파이썬 내장, 오프라인 가능)
python3 -m http.server 5173
# 브라우저에서 http://localhost:5173/public/ 접속
```

## DSL 적용
```bash
# 예시 DSL을 index.html에 적용
node gen/cli.js --file public/index.html --script scripts/example.dsl

# 새 파일 자동 생성 (파일이 없으면 자동으로 생성됨!)
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
node gen/cli.js --file public/shop.html --script scripts/shop.dsl
```

**적용 전/후**를 Git 등으로 diff 확인하는 것을 권장합니다.

**주의**: 파일이 존재하지 않으면 기본 Bootstrap 템플릿을 자동 생성한 후 DSL을 적용합니다.

## 자연어 → DSL (AI 기반)

### 🎯 Cursor AI 사용 중이라면? (가장 간단! ⭐)

**이미 Cursor를 유료로 사용 중이시면, API 키가 필요 없습니다!**

```
1. Cursor AI Chat 열기 (Cmd+L 또는 Ctrl+L)

2. 다음과 같이 요청:
   "scripts/admin.dsl 파일을 만들어줘.
   
   요구사항: 관리자 대시보드
   참고: @scripts/prompt.txt 의 DSL 문법"

3. AI가 DSL 파일 자동 생성!

4. HTML에 적용:
   node gen/cli.js --file public/admin.html --script scripts/admin.dsl

5. 미리보기:
   yarn serve
```

**장점:**
- ✅ API 키 불필요 (이미 구독 중)
- ✅ 추가 비용 없음
- ✅ 최고 품질 (Claude Sonnet 4.5)
- ✅ 가장 빠르고 편리함
- ✅ IDE 완벽 통합

**상세 가이드**: `docs/CURSOR_AI_WORKFLOW.md`

---

### 오프라인 AI (Ollama) - 별도 설정 필요

#### 초기 설정 (한 번만)

```bash
# Ollama 설치
brew install ollama

# Ollama 서버 실행
ollama serve &

# 생성 모델 다운로드
ollama pull qwen2.5-coder:7b

# 임베딩 모델 다운로드 (RAG 사용 시)
ollama pull nomic-embed-text

# 문서 인덱스 생성 (RAG 사용 시, 최초 1회)
yarn docs:build
```

### 오프라인 AI - 3가지 방식 (Ollama 사용)

#### **방법 1: ai-generator** - DSL 파일 생성 📝
```bash
# DSL 파일만 생성 (검토 및 재사용 가능)
node gen/ai-generator.js "관리자 대시보드" scripts/admin.dsl

# 또는 yarn
yarn ai-gen "포트폴리오 페이지" scripts/portfolio.dsl

# 생성된 DSL 확인 후 적용
cat scripts/admin.dsl
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
```

#### **방법 2: ai-auto** - 원스텝 완성 ⚡
```bash
# DSL 생성 + HTML 적용 한 번에!
node gen/ai-auto.js "쇼핑몰 메인 페이지" public/shop.html

# 또는 yarn
yarn ai-auto "블로그 페이지" public/blog.html

# 바로 확인
yarn serve
```

#### **방법 3: ai-rag** - Bootstrap 문서 기반 정확 생성 🎯
```bash
# Bootstrap 공식 문서를 참조하여 더 정확한 DSL 생성
node gen/ai-generator-rag.js "복잡한 폼과 모달" scripts/form.dsl

# 또는 yarn
yarn ai-rag "고급 컴포넌트 페이지" scripts/advanced.dsl

# HTML에 적용
node gen/cli.js --file public/advanced.html --script scripts/advanced.dsl
```

**비교:**
- `ai-generator`: 빠름, 간단한 페이지 적합
- `ai-auto`: 가장 빠름, 프로토타입 적합
- `ai-rag`: 가장 정확, 복잡한 페이지/프로덕션 적합

### 온라인 AI - OpenAI, Claude, Gemini 지원 🌐

```bash
# 1. API 키 설정 (.env 파일)
cp env.example .env
nano .env  # API 키 입력

# 2. 환경변수 로드
source .env

# 3. DSL 생성 (빠르고 정확!)
yarn ai-online "관리자 대시보드" scripts/admin.dsl

# 또는 환경변수 직접 지정
AI_PROVIDER=openai AI_API_KEY=sk-... AI_MODEL=gpt-4o-mini \\
  node gen/ai-generator-online.js "쇼핑몰 페이지" scripts/shop.dsl
```

**지원 AI:**
- **OpenAI**: gpt-4o-mini (저렴, 추천), gpt-4o (최신)
- **Claude**: claude-3-5-sonnet (최고 품질)
- **Gemini**: gemini-1.5-flash (무료 티어!)

**온라인 vs 오프라인:**
- 온라인: ⚡ 2-5초, 정확도 95-99%, 비용 ~$0.01/요청
- 오프라인: ⚡ 15-30초, 정확도 85-95%, 완전 무료

**상세 가이드**: `docs/ONLINE_AI_GUIDE.md` 참조

### 방법 5: 대화형 변환 (전통 방식)
```bash
# prompt.txt 내용을 사용하여 대화 시작
ollama run qwen2.5-coder:7b < scripts/prompt.txt
```

## AI 프롬프트 최적화

`scripts/prompt.txt`는 AI가 컴포넌트를 정확히 이해하도록 설계되었습니다:

### 🎯 **최적화 기법**

1. **구조화된 스펙**
   - 각 컴포넌트의 용도, 속성, 예시를 명확히 제시
   - 카테고리별 분류 (레이아웃, 콘텐츠, 폼, 알림, 내비게이션)

2. **Few-shot Learning**
   - 5개의 실전 패턴 예시 제공
   - 대시보드, 로그인, FAQ, 쇼핑몰, 프로필 페이지

3. **제약사항 명시**
   - 지원하는/하지 않는 기능 명확히 구분
   - 흔한 실수와 올바른 방법 설명

4. **시각적 구조**
   - 박스 형태로 컴포넌트 정보 구분
   - 이모지로 카테고리 표시
   - 구분선으로 섹션 명확히 분리

### 📊 **구조화된 스펙 파일**

`scripts/components-spec.json`에는 JSON 형식의 상세 스펙이 있습니다:
- 각 컴포넌트의 속성 타입 정의
- 사용 사례 및 예시
- 일반적인 실수 목록
- UI 패턴 정의

이 파일은 향후 다른 AI 모델이나 도구와 통합 시 사용할 수 있습니다.

## DSL 문법
```
REPLACE <Slot> WITH <Layout>(props...)
ADD <Component> TO <Slot> [AS <Id>] WITH key=value, ...
GROUP <cols> IN <Slot> USING [ <Component> WITH ... ; <Component> WITH ... ]
REMOVE <Id|Component> FROM <Slot>   # (초기버전: 미구현/무시됨)
```

## 지원 컴포넌트 (20개)

### 레이아웃 (4개)
- **Navbar**: 네비게이션 바 - `brand`, `links`
- **Jumbotron/Hero**: 히어로 섹션 - `title`, `subtitle`
- **Row**: 그리드 행 - `gap`
- **Col**: 그리드 열 - `span`

### 콘텐츠 (5개)
- **Card**: 카드 컴포넌트 - `title`, `body`, `img`, `icon`, `action`
- **Table**: 테이블 - `headers`, `rows`, `striped`, `hover`
- **ListGroup**: 목록 - `items`, `flush`, `active`
- **Accordion**: 아코디언 - `items`, `id` (items 형식: "제목:내용|제목:내용")
- **Carousel**: 캐러셀 - `images`, `captions`, `autoplay`, `id`

### 폼 (2개)
- **Form**: 입력 폼 - `fields`, `submitText`, `submitVariant`
- **Button**: 버튼 - `text`, `variant`, `size`

### 알림/피드백 (5개)
- **Alert**: 알림 - `text`, `title`, `variant`, `dismissible`
- **Badge**: 뱃지 - `text`, `variant`, `pill`
- **Progress**: 진행 바 - `value`, `variant`, `striped`, `animated`, `showLabel`
- **Spinner**: 로딩 스피너 - `type`, `variant`
- **Modal**: 모달 팝업 - `title`, `body`, `btnText`, `actionText`, `id`, `size`

### 내비게이션 (2개)
- **Breadcrumb**: 경로 탐색 - `items`
- **Pagination**: 페이지네이션 - `pages`, `size`

### Variant 옵션
`primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark`

더 많은 컴포넌트를 추가하려면 `gen/registry.js` 에서 매핑을 확장하세요.

## Git 사용
```bash
# Git 초기화
git init

# .gitignore 확인 (이미 생성되어 있음)
cat .gitignore

# 첫 커밋
git add .
git commit -m "Initial commit: Bootstrap AI template"

# 원격 저장소 연결 (선택사항)
git remote add origin <your-repo-url>
git push -u origin main
```

**주의사항:**
- `public/vendor/` (Bootstrap 자산)는 `.gitignore`에 포함됨
  - 용량이 크므로 각 환경에서 별도 다운로드 권장
  - 또는 CDN 사용 고려
- 자동 생성된 HTML 파일 (`admin.html`, `shop.html` 등)도 제외됨
  - DSL 파일만 저장하고 필요 시 재생성
- `public/index.html`은 기본 템플릿으로 포함됨

---

## 📚 문서 가이드

### 🎯 핵심 문서 (시작하기)
- **📖 DSL 완전 가이드**: `docs/DSL_GUIDE.md` ⭐⭐⭐
  - 모든 DSL 명령어 통합 (ADD, BEFORE, AFTER, INSIDE, REPLACE, GROUP, REMOVE, CLEAR)
  - 실전 예시 포함
  - **가장 먼저 읽어야 할 문서!**
- **🚀 빠른 시작**: `docs/QUICK_START.md`
- **⚙️ 전체 설정**: `docs/SETUP_COMPLETE_GUIDE.md`

### 🤖 AI 사용 가이드
- **Cursor AI**: `docs/CURSOR_AI_WORKFLOW.md` (가장 간단!)
- **온라인 AI**: `docs/ONLINE_AI_GUIDE.md` (OpenAI, Claude, Gemini)
- **RAG 시스템**: `docs/RAG_SETUP_GUIDE.md`
- **AI 비교**: `docs/AI_COMPARISON.md`

### 🛠️ 기타 문서
- **자동 포맷팅**: `docs/AUTO_FORMAT.md`
- **아키텍처**: `docs/ARCHITECTURE.md`
- **컴포넌트 스펙**: `scripts/prompt.txt`
- **카드-모달 연동**: `docs/CARD_MODAL_GUIDE.md`
- **아카이브**: `docs/archive/` (이전 분산된 문서들)
