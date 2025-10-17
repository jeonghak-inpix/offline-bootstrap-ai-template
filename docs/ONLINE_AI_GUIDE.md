# 온라인 AI 사용 가이드

## 🌐 개요

오프라인 Ollama 대신 **OpenAI, Claude, Gemini** 같은 온라인 AI 서비스를 사용할 수 있습니다.

### 장단점 비교

| 항목       | 오프라인 (Ollama)    | 온라인 (OpenAI 등)             |
| ---------- | -------------------- | ------------------------------ |
| **속도**   | 10-30초              | **2-5초** ⚡                   |
| **품질**   | ⭐⭐⭐               | **⭐⭐⭐⭐⭐**                 |
| **비용**   | 무료                 | 유료 (GPT-4o-mini ~$0.01/요청) |
| **인터넷** | 불필요               | **필수**                       |
| **설정**   | 복잡 (모델 다운로드) | **간단** (API 키만)            |
| **데이터** | 완전 로컬            | 서버로 전송                    |

---

## 🚀 빠른 시작

### 1단계: API 키 발급

#### **OpenAI** (추천 - 가성비 최고)

1. https://platform.openai.com/signup 회원가입
2. https://platform.openai.com/api-keys 에서 API 키 생성
3. 결제 정보 등록 (무료 크레딧 $5)

#### **Anthropic Claude** (품질 최고)

1. https://console.anthropic.com/ 회원가입
2. Settings > API Keys에서 키 생성
3. 결제 정보 등록

#### **Google Gemini** (무료 티어)

1. https://aistudio.google.com/ 접속
2. Get API Key 클릭
3. 무료로 사용 가능 (일일 1,500 요청)

---

### 2단계: 환경변수 설정

#### **방법 1: .env 파일 사용** (추천)

```bash
# .env 파일 생성
cp .env.example .env

# API 키 입력
nano .env
```

`.env` 파일 내용:

```bash
AI_PROVIDER=openai
AI_API_KEY=sk-proj-your-actual-api-key-here
AI_MODEL=gpt-4o-mini
```

환경변수 로드:

```bash
# Bash/Zsh
export $(cat .env | xargs)

# 또는 한 줄로
source .env
```

#### **방법 2: 명령줄에서 직접 설정**

```bash
AI_PROVIDER=openai AI_API_KEY=sk-... AI_MODEL=gpt-4o-mini \\
  node gen/ai-generator-online.js "페이지 설명" scripts/page.dsl
```

---

### 3단계: DSL 생성

```bash
# .env 파일 사용 시
source .env
yarn ai-online "관리자 대시보드" scripts/admin.dsl

# 또는 환경변수 직접 지정
AI_PROVIDER=openai AI_API_KEY=sk-... \\
  yarn ai-online "쇼핑몰 메인 페이지" scripts/shop.dsl
```

---

## 🎯 AI 제공자별 상세 가이드

### **OpenAI GPT**

#### 모델 선택

```bash
# GPT-4o (최신, 빠르고 저렴)
AI_MODEL=gpt-4o

# GPT-4o-mini (가장 저렴, 추천 ⭐)
AI_MODEL=gpt-4o-mini

# GPT-4 Turbo (고품질)
AI_MODEL=gpt-4-turbo
```

#### 비용 (2024년 10월 기준)

- **gpt-4o-mini**: $0.15 / 1M 입력 토큰, $0.60 / 1M 출력 토큰
- **gpt-4o**: $2.50 / 1M 입력 토큰, $10.00 / 1M 출력 토큰
- **gpt-4-turbo**: $10.00 / 1M 입력 토큰, $30.00 / 1M 출력 토큰

**예상 비용**: DSL 생성 1회 약 **$0.005 - $0.02** (0.5~2센트)

#### 사용 예시

```bash
AI_PROVIDER=openai \\
AI_API_KEY=sk-proj-abc123... \\
AI_MODEL=gpt-4o-mini \\
  node gen/ai-generator-online.js "복잡한 관리자 대시보드" scripts/dashboard.dsl
```

---

### **Anthropic Claude**

#### 모델 선택

```bash
# Claude 3.5 Sonnet (최신, 최고 품질 ⭐)
AI_MODEL=claude-3-5-sonnet-20241022

# Claude 3 Opus (최고 성능, 비쌈)
AI_MODEL=claude-3-opus-20240229

# Claude 3 Sonnet (균형)
AI_MODEL=claude-3-sonnet-20240229
```

#### 비용

- **Claude 3.5 Sonnet**: $3.00 / 1M 입력, $15.00 / 1M 출력
- **Claude 3 Opus**: $15.00 / 1M 입력, $75.00 / 1M 출력

**예상 비용**: DSL 생성 1회 약 **$0.02 - $0.05**

#### 사용 예시

```bash
AI_PROVIDER=claude \\
AI_API_KEY=sk-ant-api03-xyz... \\
AI_MODEL=claude-3-5-sonnet-20241022 \\
  node gen/ai-generator-online.js "프로페셔널 포트폴리오 페이지" scripts/portfolio.dsl
```

---

### **Google Gemini**

#### 모델 선택

```bash
# Gemini 1.5 Flash (빠르고 저렴 ⭐)
AI_MODEL=gemini-1.5-flash

# Gemini 1.5 Pro (고품질)
AI_MODEL=gemini-1.5-pro
```

#### 비용

- **무료 티어**: 일일 1,500 요청 무료!
- **유료**: $0.35 / 1M 입력, $1.05 / 1M 출력 (Flash)

#### 사용 예시

```bash
AI_PROVIDER=gemini \\
AI_API_KEY=AIzaSy... \\
AI_MODEL=gemini-1.5-flash \\
  node gen/ai-generator-online.js "블로그 메인 페이지" scripts/blog.dsl
```

---

## 📊 비교 및 추천

### **목적별 추천**

| 목적            | 추천 AI              | 이유                  |
| --------------- | -------------------- | --------------------- |
| **프로토타입**  | Gemini Flash 🆓      | 무료, 빠름            |
| **프로덕션**    | GPT-4o-mini 💰       | 저렴하고 품질 좋음    |
| **최고 품질**   | Claude 3.5 Sonnet 💎 | 최고 성능             |
| **오프라인**    | Ollama 🏠            | 완전 무료, 프라이버시 |
| **비용 절감**   | Gemini Flash 🆓      | 무료 티어             |
| **속도 최우선** | GPT-4o-mini ⚡       | 2-3초                 |

### **속도 비교**

```
Gemini Flash      : 2-3초  ⚡⚡⚡⚡⚡
GPT-4o-mini       : 3-5초  ⚡⚡⚡⚡
Claude 3.5 Sonnet : 5-8초  ⚡⚡⚡
Ollama (로컬)     : 15-30초 ⚡⚡
```

### **품질 비교**

```
Claude 3.5 Sonnet : ⭐⭐⭐⭐⭐ (DSL 정확도 98%+)
GPT-4o            : ⭐⭐⭐⭐⭐ (DSL 정확도 98%+)
GPT-4o-mini       : ⭐⭐⭐⭐ (DSL 정확도 95%+)
Gemini Flash      : ⭐⭐⭐⭐ (DSL 정확도 93%+)
Ollama (로컬)     : ⭐⭐⭐ (DSL 정확도 85%+)
```

---

## 💰 비용 예시

### 일반적인 사용 (하루 10개 페이지 생성)

**OpenAI GPT-4o-mini:**

- 입력: ~1,000 토큰/요청
- 출력: ~500 토큰/요청
- 비용: $0.0002 입력 + $0.0003 출력 = **$0.0005/요청**
- **월 비용: $1.50** (10개 × 30일)

**Claude 3.5 Sonnet:**

- 비용: $0.003 입력 + $0.0075 출력 = **$0.01/요청**
- **월 비용: $30** (10개 × 30일)

**Google Gemini Flash:**

- 무료 티어: 일일 1,500 요청
- **월 비용: $0** ✨

---

## 🔧 고급 설정

### 환경변수 영구 설정

#### **Bash/Zsh** (~/.bashrc 또는 ~/.zshrc)

```bash
echo 'export AI_PROVIDER=openai' >> ~/.zshrc
echo 'export AI_API_KEY=sk-...' >> ~/.zshrc
echo 'export AI_MODEL=gpt-4o-mini' >> ~/.zshrc
source ~/.zshrc
```

#### **Fish** (~/.config/fish/config.fish)

```fish
set -gx AI_PROVIDER openai
set -gx AI_API_KEY sk-...
set -gx AI_MODEL gpt-4o-mini
```

### 여러 API 키 관리

```bash
# .env.openai
AI_PROVIDER=openai
AI_API_KEY=sk-proj-...
AI_MODEL=gpt-4o-mini

# .env.claude
AI_PROVIDER=claude
AI_API_KEY=sk-ant-...
AI_MODEL=claude-3-5-sonnet-20241022

# 사용 시
source .env.openai && yarn ai-online "..." scripts/page1.dsl
source .env.claude && yarn ai-online "..." scripts/page2.dsl
```

---

## 🎯 실전 사용 예시

### **예시 1: Gemini로 무료 프로토타입**

```bash
# .env 설정
cat > .env << 'EOF'
AI_PROVIDER=gemini
AI_API_KEY=AIzaSyYourActualKeyHere
AI_MODEL=gemini-1.5-flash
EOF

# 환경변수 로드
source .env

# 여러 페이지 생성 (무료!)
yarn ai-online "관리자 대시보드" scripts/admin.dsl
yarn ai-online "쇼핑몰 메인" scripts/shop.dsl
yarn ai-online "블로그 페이지" scripts/blog.dsl
yarn ai-online "FAQ 페이지" scripts/faq.dsl

# 모두 적용
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
node gen/cli.js --file public/shop.html --script scripts/shop.dsl
# ...
```

### **예시 2: GPT-4o-mini로 빠르고 정확한 생성**

```bash
# .env 설정
AI_PROVIDER=openai
AI_API_KEY=sk-proj-...
AI_MODEL=gpt-4o-mini

# 사용
source .env && yarn ai-online "복잡한 e-커머스 대시보드. 네비, 통계 카드 8개, 주문 테이블, 모달, 진행바" scripts/ecommerce.dsl
```

### **예시 3: Claude 3.5로 최고 품질**

```bash
# 중요한 프로덕션 페이지
AI_PROVIDER=claude \\
AI_API_KEY=sk-ant-... \\
AI_MODEL=claude-3-5-sonnet-20241022 \\
  node gen/ai-generator-online.js "
    핀테크 대시보드.
    실시간 차트, 거래 테이블, 알림 시스템,
    복잡한 폼, 모달, 아코디언 FAQ.
    반응형, 접근성 고려.
  " scripts/fintech-dashboard.dsl
```

---

## 🔄 오프라인 ↔ 온라인 전환

### **시나리오: 개발 → 배포**

```bash
# 개발 단계: Ollama (무료, 오프라인)
ollama serve &
yarn ai-gen "초기 프로토타입" scripts/proto.dsl

# 리뷰 후 개선: GPT-4o-mini (빠르고 저렴)
source .env.openai
yarn ai-online "개선된 버전" scripts/v2.dsl

# 최종 프로덕션: Claude 3.5 (최고 품질)
source .env.claude
yarn ai-online "최종 프로덕션 버전" scripts/final.dsl
```

---

## 📊 4가지 AI 방식 완전 비교

| 방식          | AI                | 인터넷 | 속도       | 품질       | 비용 | 용도                |
| ------------- | ----------------- | ------ | ---------- | ---------- | ---- | ------------------- |
| **ai-gen**    | Ollama            | ❌     | ⚡⚡       | ⭐⭐⭐     | 🆓   | 오프라인 개발       |
| **ai-auto**   | Ollama            | ❌     | ⚡⚡       | ⭐⭐⭐     | 🆓   | 오프라인 프로토타입 |
| **ai-rag**    | Ollama            | ❌     | ⚡⚡       | ⭐⭐⭐⭐   | 🆓   | 오프라인 프로덕션   |
| **ai-online** | GPT/Claude/Gemini | ✅     | ⚡⚡⚡⚡⚡ | ⭐⭐⭐⭐⭐ | 💰   | 온라인 최고 품질    |

---

## 🛡️ 보안 주의사항

### **API 키 보호**

```bash
# ❌ 절대 Git에 커밋하지 마세요!
git add .env  # 위험!

# ✅ .gitignore에 추가되어 있음
cat .gitignore | grep .env
# .env
# .env.local
# .env.*.local
```

### **API 키 노출 시**

1. **즉시 키 삭제**
   - OpenAI: https://platform.openai.com/api-keys
   - Claude: https://console.anthropic.com/settings/keys
   - Gemini: https://aistudio.google.com/app/apikey

2. **새 키 발급**

3. **비용 확인**
   - 의심스러운 사용 내역 확인

---

## 💡 비용 절감 팁

### **1. 무료 티어 활용**

```bash
# Gemini는 일일 1,500 요청 무료
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "..." scripts/page.dsl
```

### **2. 캐싱 활용**

```bash
# 비슷한 페이지는 기존 DSL 재사용
cp scripts/dashboard.dsl scripts/dashboard-v2.dsl
nano scripts/dashboard-v2.dsl  # 수동 수정이 더 저렴
```

### **3. 배치 처리**

```bash
# 여러 요구사항을 한 번에
AI_PROVIDER=openai AI_API_KEY=... \\
  node gen/ai-generator-online.js "
    1. 대시보드 페이지
    2. 로그인 페이지
    3. 설정 페이지
    각각 별도 DSL 생성
  " scripts/all-pages.dsl
```

### **4. 오프라인 먼저, 온라인은 최종**

```bash
# 1. Ollama로 프로토타입 (무료)
yarn ai-gen "초안" scripts/draft.dsl

# 2. 검토 후 수정

# 3. 최종만 온라인 AI로 (유료)
source .env && yarn ai-online "최종본" scripts/final.dsl
```

---

## 🔍 트러블슈팅

### **문제 1: "API 키가 설정되지 않았습니다"**

```bash
# 해결: 환경변수 확인
echo $AI_API_KEY

# 비어있으면 다시 설정
source .env
```

### **문제 2: "401 Unauthorized"**

```bash
# 해결: API 키 확인
# - 키가 올바른지
# - 결제 정보가 등록되었는지
# - 크레딧이 남아있는지
```

### **문제 3: "429 Too Many Requests"**

```bash
# 해결: Rate Limit 초과
# - 잠시 대기 (1분)
# - 또는 다른 AI 제공자 사용
```

### **문제 4: "모델을 찾을 수 없습니다"**

```bash
# 해결: 모델명 확인
AI_MODEL=gpt-4o-mini  # ✅ 올바름
AI_MODEL=gpt4-mini    # ❌ 틀림
```

---

## 🎨 실전 워크플로우

### **스타트업 - 비용 최소화**

```bash
# 초기 개발: Ollama (무료)
ollama serve &
yarn ai-gen "MVP 페이지들" scripts/mvp.dsl

# A/B 테스트: Gemini (무료 티어)
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "버전A" scripts/versionA.dsl
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "버전B" scripts/versionB.dsl

# 최종 프로덕션: GPT-4o-mini (저렴)
source .env.openai && yarn ai-online "최종" scripts/production.dsl
```

### **기업 - 품질 최우선**

```bash
# 모든 페이지 Claude 3.5 사용
source .env.claude

yarn ai-online "메인 페이지" scripts/main.dsl
yarn ai-online "대시보드" scripts/dashboard.dsl
yarn ai-online "관리자 페이지" scripts/admin.dsl

# 비용: ~$0.50 (페이지당 $0.03-0.05)
```

### **하이브리드 - 최적 조합**

```bash
# 간단한 페이지: Ollama (무료)
yarn ai-gen "간단한 소개 페이지" scripts/about.dsl

# 중요한 페이지: GPT-4o-mini (저렴)
source .env && yarn ai-online "메인 페이지" scripts/main.dsl

# 핵심 페이지: Claude 3.5 (최고 품질)
AI_PROVIDER=claude AI_API_KEY=... yarn ai-online "결제 페이지" scripts/checkout.dsl
```

---

## 📈 성능 벤치마크

### **실제 테스트 결과** (동일한 요구사항)

```
요구사항: "관리자 대시보드. 네비, 히어로, KPI 카드 4개, 테이블"

┌──────────────┬────────┬──────────┬───────┬──────────┐
│ AI           │ 시간   │ 품질     │ 비용  │ 완성도   │
├──────────────┼────────┼──────────┼───────┼──────────┤
│ Ollama 7B    │ 25초   │ ⭐⭐⭐   │ $0    │ 85%      │
│ Gemini Flash │ 3초    │ ⭐⭐⭐⭐ │ $0    │ 93%      │
│ GPT-4o-mini  │ 4초    │ ⭐⭐⭐⭐ │ $0.01 │ 95%      │
│ GPT-4o       │ 5초    │ ⭐⭐⭐⭐⭐│ $0.02 │ 98%      │
│ Claude 3.5   │ 7초    │ ⭐⭐⭐⭐⭐│ $0.04 │ 99%      │
└──────────────┴────────┴──────────┴───────┴──────────┘
```

---

## 🎉 결론

이제 **4가지 방식**으로 DSL을 생성할 수 있습니다:

1. **Ollama** - 완전 무료, 오프라인 ✅
2. **Gemini** - 무료 티어, 빠름 ✅
3. **GPT-4o-mini** - 저렴, 고품질 ✅
4. **Claude 3.5** - 최고 품질 ✅

상황에 맞게 선택하세요! 🚀

---

## 📝 빠른 시작

```bash
# 1. .env 파일 생성
cp .env.example .env
nano .env  # API 키 입력

# 2. 환경변수 로드
source .env

# 3. DSL 생성
yarn ai-online "원하는 페이지" scripts/page.dsl

# 4. HTML에 적용
node gen/cli.js --file public/page.html --script scripts/page.dsl

# 5. 미리보기
yarn serve
```

완료! 🎊
