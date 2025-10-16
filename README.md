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

## 자연어 → DSL (선택, 오프라인)
- Ollama 설치 후(한 번만 온라인이면 이후 완전 오프라인 사용 가능):
```bash
brew install ollama
ollama serve &
ollama pull qwen2.5-coder:7b
```

### 방법 1: AI 자동 생성 (추천 ⚡)
```bash
# DSL 파일 자동 생성
node gen/ai-generator.js "관리자 대시보드 만들어줘" scripts/admin.dsl

# 또는 한 번에 HTML까지 자동 생성!
node gen/ai-auto.js "쇼핑몰 메인 페이지" public/shop.html

# yarn 스크립트 사용
yarn ai-gen "포트폴리오 페이지" scripts/portfolio.dsl
yarn ai-auto "블로그 페이지" public/blog.html
```

### 방법 2: 대화형 변환
```bash
# prompt.txt 내용을 사용하여 대화 시작
ollama run qwen2.5-coder:7b < scripts/prompt.txt
```

모델 응답으로 생성된 DSL을 `scripts/example.dsl` 같은 파일에 붙여 넣고,
`node gen/cli.js --file public/index.html --script ...` 으로 반영하세요.

## DSL 문법
```
REPLACE <Slot> WITH <Layout>(props...)
ADD <Component> TO <Slot> [AS <Id>] WITH key=value, ...
GROUP <cols> IN <Slot> USING [ <Component> WITH ... ; <Component> WITH ... ]
REMOVE <Id|Component> FROM <Slot>   # (초기버전: 미구현/무시됨)
```

## 지원 컴포넌트 (초기 버전)
- Navbar, Jumbotron(Hero), Row(Grid), Col, Card, Table, Button

추가 컴포넌트는 `gen/registry.js` 에서 매핑을 확장하세요.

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
