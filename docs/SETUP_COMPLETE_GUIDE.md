# 완전 설정 가이드 - Bootstrap AI Template

## 🎯 3가지 AI 생성 방식 비교

| 방식             | 속도   | 정확도     | 준비 시간 | 추천 용도       |
| ---------------- | ------ | ---------- | --------- | --------------- |
| **ai-generator** | ⚡⚡⚡ | ⭐⭐⭐     | 0분       | 빠른 프로토타입 |
| **ai-auto**      | ⚡⚡⚡ | ⭐⭐⭐     | 0분       | 원스텝 완성     |
| **ai-rag**       | ⚡⚡   | ⭐⭐⭐⭐⭐ | 2분       | 정확한 프로덕션 |

---

## 📋 초기 설정 (한 번만)

### Step 1: Ollama 설치 및 모델 다운로드

```bash
# Ollama 설치 (Mac)
brew install ollama

# Ollama 서버 백그라운드 실행
ollama serve &

# 코드 생성 모델 다운로드 (필수)
ollama pull qwen2.5-coder:7b

# 임베딩 모델 다운로드 (RAG 사용 시만)
ollama pull nomic-embed-text
```

### Step 2: 프로젝트 의존성 설치

```bash
cd offline-bootstrap-ai-template

# Yarn 사용
yarn install

# 또는 npm
npm install
```

### Step 3: Bootstrap 자산 다운로드 (오프라인용)

```bash
# 방법 1: npm 사용
mkdir -p public/vendor
cp -r node_modules/bootstrap/dist public/vendor/bootstrap

# 방법 2: CDN에서 직접 다운로드
# https://getbootstrap.com/docs/5.3/getting-started/download/
# 다운로드 후 public/vendor/bootstrap/에 복사
```

### Step 4: RAG 문서 인덱싱 (선택사항)

```bash
# RAG를 사용하려면 (더 정확한 생성)
yarn docs:build

# 또는
node gen/doc-embedder.js build
```

---

## 🚀 사용 방법

### 방법 1: 기본 AI 생성 (가장 빠름)

```bash
# DSL 파일만 생성
node gen/ai-generator.js "관리자 대시보드" scripts/admin.dsl

# 생성된 DSL 확인
cat scripts/admin.dsl

# HTML에 적용
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
```

### 방법 2: 원스텝 자동화 (가장 간편)

```bash
# DSL 생성 + HTML 적용 한 번에
node gen/ai-auto.js "쇼핑몰 메인 페이지" public/shop.html

# 바로 미리보기
yarn serve
# http://localhost:5173/public/shop.html
```

### 방법 3: RAG 기반 생성 (가장 정확)

```bash
# Bootstrap 문서 참조하여 정확한 DSL 생성
node gen/ai-generator-rag.js "복잡한 폼과 검증" scripts/form.dsl

# HTML에 적용
node gen/cli.js --file public/form.html --script scripts/form.dsl
```

---

## 📖 실전 예시

### 예시 1: 대시보드 만들기

```bash
# 1. RAG로 정확한 DSL 생성
node gen/ai-generator-rag.js "
  관리자 대시보드.
  네비에 Admin Dashboard 브랜드와 대시보드/사용자/주문/설정 링크.
  히어로에 오늘의 통계 타이틀.
  메인에 4개 KPI 카드를 2x2 그리드로: 총 사용자 1,234명, 신규 가입 +56명, 총 매출 ₩1.2M, 오늘 주문 890건.
  그리고 최근 주문 테이블 15줄.
" scripts/dashboard.dsl

# 2. 생성된 DSL 확인 및 필요시 수정
nano scripts/dashboard.dsl

# 3. 여러 페이지에 적용
node gen/cli.js --file public/dashboard.html --script scripts/dashboard.dsl
node gen/cli.js --file public/dashboard-mobile.html --script scripts/dashboard.dsl

# 4. 미리보기
yarn serve
```

### 예시 2: FAQ 페이지

```bash
# 원스텝으로 빠르게
node gen/ai-auto.js "
  FAQ 페이지.
  경로: 홈 > 고객지원 > FAQ.
  아코디언으로 질문 5개.
  하단에 페이지네이션.
" public/faq.html
```

### 예시 3: 로그인 페이지

```bash
# RAG로 정확한 폼 생성
node gen/ai-generator-rag.js "
  로그인 페이지.
  중앙 정렬된 로그인 폼 (이메일, 비밀번호).
  상단에 환영 Alert.
  하단에 로딩 스피너.
  모달로 비밀번호 찾기.
" scripts/login.dsl

node gen/cli.js --file public/login.html --script scripts/login.dsl
```

---

## 🎨 워크플로우 추천

### 개발 초기 단계

```bash
# 빠르게 여러 버전 프로토타입
yarn ai-auto "버전1 아이디어" public/v1.html
yarn ai-auto "버전2 아이디어" public/v2.html
yarn ai-auto "버전3 아이디어" public/v3.html

# 비교 후 선택
```

### 프로덕션 준비

```bash
# RAG로 정확한 DSL 생성
yarn ai-rag "최종 확정 요구사항" scripts/final.dsl

# DSL 리뷰 및 수정
code scripts/final.dsl

# 적용 및 테스트
node gen/cli.js --file public/index.html --script scripts/final.dsl

# Git 커밋
git add scripts/final.dsl public/index.html
git commit -m "feat: 최종 페이지 완성"
```

---

## 🔄 문서 업데이트

새로운 Bootstrap 컴포넌트를 추가하려면:

### 1. 문서 추가

```bash
nano docs/bootstrap-components-reference.md
```

새 섹션 추가:

```markdown
## Offcanvas

### 기본 사용법

...
```

### 2. Registry 추가

```bash
nano gen/registry.js
```

새 컴포넌트 추가:

```javascript
{
  name: 'Offcanvas',
  aliases: ['Offcanvas', '사이드메뉴'],
  html: (p) => `...`
}
```

### 3. 인덱스 재생성

```bash
yarn docs:build
```

### 4. 프롬프트 업데이트

```bash
nano scripts/prompt.txt
```

컴포넌트 목록에 추가

---

## 📊 도구별 사용 시나리오

### `ai-generator.js` 사용 시기

- 🏃 빠른 프로토타입
- 📝 DSL을 Git에 저장하고 싶을 때
- 🔄 여러 페이지에 재사용할 때
- 👥 팀원과 DSL 공유

### `ai-auto.js` 사용 시기

- ⚡ 즉시 결과가 필요할 때
- 🎨 디자인 시안 여러 개 생성
- 🧪 A/B 테스트
- 💨 일회성 페이지

### `ai-generator-rag.js` 사용 시기

- 🎯 복잡한 컴포넌트 사용
- 📐 정확한 Bootstrap 문법 필요
- 🏢 프로덕션 레벨 코드
- 📚 새로운 컴포넌트 학습

---

## 🎉 완전 자동화 파이프라인

```bash
#!/bin/bash
# auto-build.sh

# 1. 요구사항 파일 읽기
REQUIREMENT=$(cat requirements.txt)

# 2. RAG로 DSL 생성
node gen/ai-generator-rag.js "$REQUIREMENT" scripts/auto-generated.dsl

# 3. 모든 페이지에 적용
for page in index admin shop; do
  node gen/cli.js --file public/$page.html --script scripts/auto-generated.dsl
done

# 4. 서버 시작
yarn serve
```

---

## 📚 참고 문서

- `docs/AI_PROMPT_IMPROVEMENTS.md` - AI 프롬프트 최적화
- `docs/RAG_SETUP_GUIDE.md` - RAG 상세 가이드 (이 문서)
- `scripts/components-spec.json` - 컴포넌트 JSON 스키마
- `docs/bootstrap-components-reference.md` - Bootstrap 레퍼런스

---

## 🚀 다음 단계

1. ✅ 기본 설정 완료
2. ✅ AI 생성 테스트
3. ✅ RAG 설정 (선택)
4. 🎨 실제 프로젝트에 적용
5. 📊 팀과 공유
6. 🔄 피드백 기반 개선

Happy coding! 🎉
