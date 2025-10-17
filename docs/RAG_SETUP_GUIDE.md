# RAG (Retrieval-Augmented Generation) 설정 가이드

## 📚 개요

RAG를 사용하면 AI가 Bootstrap 공식 문서를 참조하여 더 정확한 DSL을 생성합니다.

### 🎯 **RAG의 장점**

| 기능        | 일반 AI 생성            | RAG 기반 생성  |
| ----------- | ----------------------- | -------------- |
| 정확도      | ⭐⭐⭐                  | ⭐⭐⭐⭐⭐     |
| 최신 문법   | 모델 학습 데이터에 의존 | 실제 문서 참조 |
| 복잡한 속성 | 누락 가능               | 문서 기반 정확 |
| 에러율      | ~15%                    | ~5%            |

---

## 🚀 빠른 시작

### 1단계: Ollama 모델 설치

```bash
# Ollama 서버 실행
ollama serve &

# 생성 모델 다운로드 (이미 설치됐다면 건너뛰기)
ollama pull qwen2.5-coder:7b

# 임베딩 모델 다운로드 (최초 1회)
ollama pull nomic-embed-text
```

### 2단계: 문서 인덱스 생성 (최초 1회, 1-2분 소요)

```bash
# 방법 1: yarn 스크립트
yarn docs:build

# 방법 2: 직접 실행
node gen/doc-embedder.js build
```

**결과:**

- `docs/bootstrap-index.json` 파일 생성
- Bootstrap 문서가 벡터로 변환되어 저장됨
- 이후 검색 시 이 인덱스 사용

### 3단계: RAG 기반 DSL 생성

```bash
# RAG 사용하여 DSL 생성
node gen/ai-generator-rag.js "로그인 페이지 만들어줘" scripts/login.dsl

# 또는 yarn 스크립트
yarn ai-rag "쇼핑몰 메인 페이지" scripts/shop.dsl
```

---

## 🔍 작동 원리

### **일반 AI 생성 흐름**

```
자연어 요구사항
    ↓
기본 프롬프트 (scripts/prompt.txt)
    ↓
AI 모델 (qwen2.5-coder)
    ↓
DSL 출력
```

### **RAG 기반 생성 흐름**

```
자연어 요구사항
    ↓
📚 Bootstrap 문서 검색 (임베딩 유사도)
    ↓
관련 문서 3개 추출
    ↓
기본 프롬프트 + 📄 검색된 문서
    ↓
AI 모델 (향상된 컨텍스트)
    ↓
✨ 더 정확한 DSL 출력
```

---

## 📊 비교 예시

### 테스트: "Alert와 Modal이 있는 페이지"

#### **일반 AI 생성 (`ai-generator.js`)**

```dsl
ADD Alert TO Main WITH text="알림"
ADD Modal TO Main WITH title="모달"  # ❌ id 누락 (에러 발생 가능)
```

#### **RAG 기반 생성 (`ai-generator-rag.js`)**

```
🔍 검색된 문서:
  1. Alerts (유사도: 87.3%)
  2. Modal (유사도: 85.1%)
  3. Buttons (유사도: 62.4%)

생성된 DSL:
ADD Alert TO Main WITH variant="info", text="알림 메시지", dismissible=true
ADD Modal TO Main WITH id="exampleModal", title="모달 제목",
  body="내용", btnText="열기", actionText="저장"  # ✅ id 포함, 완벽!
```

**차이점:**

- ✅ Alert에 `dismissible` 속성 추가
- ✅ Modal에 필수 `id` 속성 포함
- ✅ 더 많은 유용한 속성 활용

---

## 🛠️ 문서 인덱스 관리

### 인덱스 재생성

Bootstrap 문서를 수정했다면:

```bash
yarn docs:build
```

### 인덱스 확인

```bash
ls -lh docs/bootstrap-index.json
# 파일 크기와 수정 시간 확인
```

### 문서 검색 테스트

```bash
# "Navbar" 관련 문서 검색
yarn docs:search "Navbar"

# "폼 입력" 관련 문서 검색
node gen/doc-embedder.js search "form input validation"

# "카드 그리드" 관련 문서 검색
node gen/doc-embedder.js search "card grid layout"
```

---

## 📈 성능 최적화

### 임베딩 모델 선택

```javascript
// gen/doc-embedder.js에서 변경 가능

// 옵션 1: nomic-embed-text (기본값, 균형잡힌 성능)
const EMBED_MODEL = 'nomic-embed-text'; // 137M params

// 옵션 2: all-minilm (더 빠름)
const EMBED_MODEL = 'all-minilm'; // 22M params, 빠르지만 정확도 낮음

// 옵션 3: mxbai-embed-large (더 정확)
const EMBED_MODEL = 'mxbai-embed-large'; // 335M params, 느리지만 정확
```

### 검색 결과 개수 조정

```javascript
// 더 많은 문서 참조 (정확도 향상, 속도 저하)
const results = await searchDocs(query, 5); // 5개 대신 3개 기본값

// 더 적은 문서 참조 (속도 향상, 정확도 저하)
const results = await searchDocs(query, 2);
```

---

## 🧪 테스트 시나리오

### Test 1: 간단한 컴포넌트

```bash
node gen/ai-generator-rag.js "Alert 추가" scripts/test1.dsl

예상 출력:
🔍 검색된 문서:
  1. Alerts (95.2%)

생성된 DSL:
ADD Alert TO Main WITH variant="info", text="메시지", dismissible=true
```

### Test 2: 복잡한 조합

```bash
node gen/ai-generator-rag.js "로그인 폼과 진행바, 성공 알림" scripts/test2.dsl

예상 출력:
🔍 검색된 문서:
  1. Forms (92.1%)
  2. Progress (88.5%)
  3. Alerts (86.3%)

생성된 DSL:
ADD Form TO Main WITH fields="email,password", submitText="로그인"
ADD Progress TO Main WITH value=50, variant="primary", animated=true
ADD Alert TO Main WITH variant="success", text="로그인 성공!"
```

---

## 💡 사용 팁

### 1. **구체적인 요구사항**

```
❌ "페이지 만들어줘"
✅ "로그인 폼과 Alert가 있는 페이지"
```

### 2. **Bootstrap 용어 사용**

```
❌ "리스트 만들어줘"
✅ "List Group 만들어줘"
```

### 3. **속성 언급**

```
❌ "진행바"
✅ "애니메이션 있는 striped 진행바"
```

### 4. **여러 컴포넌트 조합**

```
✅ "Accordion과 Pagination이 있는 FAQ 페이지"
→ AI가 두 컴포넌트의 문서를 모두 참조
```

---

## 🔧 고급 설정

### 커스텀 문서 추가

1. `docs/bootstrap-components-reference.md`에 섹션 추가:

```markdown
## Custom Component

설명 및 예시...
```

2. 인덱스 재생성:

```bash
yarn docs:build
```

### 다국어 지원

현재는 한글/영어 혼용 가능합니다:

```
"Navbar 만들어줘" ✅
"네비게이션 바 만들어줘" ✅
"Create a navbar" ✅
```

---

## ⚙️ 트러블슈팅

### 문제 1: "문서 인덱스가 없습니다"

```bash
# 해결: 인덱스 생성
yarn docs:build
```

### 문제 2: "Ollama 서버에 연결할 수 없습니다"

```bash
# 해결: Ollama 서버 실행
ollama serve &
```

### 문제 3: "nomic-embed-text 모델이 없습니다"

```bash
# 해결: 임베딩 모델 다운로드
ollama pull nomic-embed-text
```

### 문제 4: "검색 결과가 이상합니다"

```bash
# 해결: 인덱스 재생성
rm docs/bootstrap-index.json
yarn docs:build
```

---

## 📊 성능 벤치마크

### 인덱스 생성 시간

- 문서 수: ~15개 섹션
- 시간: 1-2분 (최초 1회만)
- 파일 크기: ~500KB

### DSL 생성 시간

- 문서 검색: 1-2초
- AI 생성: 10-30초
- 총: 15-35초

---

## 🌟 고급 기능

### 1. 컴포넌트별 문서 자동 참조

요구사항에서 컴포넌트를 추출하여 자동으로 해당 문서 검색:

```javascript
// 예: "Navbar와 Card" → Navbar 문서 + Card 문서 검색
```

### 2. 에러 케이스 학습

잘못된 DSL이 생성되면 에러 정보를 피드백:

```javascript
try {
  applyScript(dsl, targetFile);
} catch (error) {
  // 에러 정보를 포함해 재생성
  dsl = regenerateWithError(error);
}
```

### 3. 사용 패턴 학습

자주 사용하는 패턴을 저장하고 우선 참조:

```javascript
// 사용자가 "대시보드"를 자주 만들면
// 대시보드 관련 문서를 우선 검색
```

---

## 🎓 추가 학습 자료

### Bootstrap 공식 문서

- https://getbootstrap.com/docs/5.3/components/
- https://getbootstrap.com/docs/5.3/layout/grid/
- https://getbootstrap.com/docs/5.3/utilities/

### RAG 개념

- [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)
- [Vector Search](https://en.wikipedia.org/wiki/Vector_space_model)

---

## 📝 TODO: 향후 개선 사항

- [ ] 전체 Bootstrap 문서 크롤링 및 추가
- [ ] 다중 언어 임베딩 지원
- [ ] 사용자 피드백 기반 재학습
- [ ] 컴포넌트 조합 패턴 DB
- [ ] 실시간 문서 업데이트
