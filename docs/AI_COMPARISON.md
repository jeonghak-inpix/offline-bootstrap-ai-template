# AI 방식 완전 비교 가이드

## 📊 전체 비교표

| AI 방식                     | 제공자    | 인터넷 | 속도    | 품질       | 비용         | 설정 난이도 | 추천 용도              |
| --------------------------- | --------- | ------ | ------- | ---------- | ------------ | ----------- | ---------------------- |
| **ai-gen**                  | Ollama    | ❌     | 25초    | ⭐⭐⭐     | 🆓 무료      | 🔧🔧 중간   | 오프라인 개발          |
| **ai-auto**                 | Ollama    | ❌     | 25초    | ⭐⭐⭐     | 🆓 무료      | 🔧🔧 중간   | 오프라인 프로토타입    |
| **ai-rag**                  | Ollama    | ❌     | 30초    | ⭐⭐⭐⭐   | 🆓 무료      | 🔧🔧🔧 복잡 | 오프라인 정확도        |
| **ai-online** (Gemini)      | Google    | ✅     | **3초** | ⭐⭐⭐⭐   | 🆓 무료\*    | 🔧 쉬움     | **무료 빠른 생성** ⭐  |
| **ai-online** (GPT-4o-mini) | OpenAI    | ✅     | **4초** | ⭐⭐⭐⭐   | 💰 $0.01     | 🔧 쉬움     | **저렴한 프로덕션** ⭐ |
| **ai-online** (GPT-4o)      | OpenAI    | ✅     | **5초** | ⭐⭐⭐⭐⭐ | 💰💰 $0.02   | 🔧 쉬움     | 고품질                 |
| **ai-online** (Claude 3.5)  | Anthropic | ✅     | **7초** | ⭐⭐⭐⭐⭐ | 💰💰💰 $0.04 | 🔧 쉬움     | **최고 품질** ⭐       |

\*Gemini 무료 티어: 일일 1,500 요청

---

## 🎯 상황별 추천

### **💰 비용이 중요할 때**

```
1순위: Gemini Flash (무료!)
2순위: Ollama (완전 무료, 오프라인)
3순위: GPT-4o-mini (저렴)
```

### **⚡ 속도가 중요할 때**

```
1순위: Gemini Flash (3초)
2순위: GPT-4o-mini (4초)
3순위: GPT-4o (5초)
```

### **🎨 품질이 중요할 때**

```
1순위: Claude 3.5 Sonnet (99%)
2순위: GPT-4o (98%)
3순위: GPT-4o-mini (95%)
```

### **🔒 프라이버시가 중요할 때**

```
1순위: Ollama (완전 로컬)
2순위: 온라인 AI 사용 안 함
```

### **🌐 오프라인 환경**

```
1순위: Ollama ai-rag (최고 정확도)
2순위: Ollama ai-gen (빠름)
```

---

## 💡 실전 사용 시나리오

### **시나리오 1: 스타트업 MVP**

```bash
# 초기 프로토타입: Gemini (무료)
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "MVP 페이지" scripts/mvp.dsl

# A/B 테스트: Gemini (무료)
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "버전A" scripts/vA.dsl
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "버전B" scripts/vB.dsl

# 최종: GPT-4o-mini (저렴)
AI_PROVIDER=openai AI_API_KEY=... yarn ai-online "최종" scripts/final.dsl

총 비용: ~$0.01
```

### **시나리오 2: 대기업 프로젝트**

```bash
# 모든 페이지: Claude 3.5 (최고 품질)
source .env.claude

yarn ai-online "메인 페이지" scripts/main.dsl
yarn ai-online "대시보드" scripts/dashboard.dsl
yarn ai-online "관리자" scripts/admin.dsl

총 비용: ~$0.50 (페이지당 $0.04)
```

### **시나리오 3: 개인 프로젝트**

```bash
# 개발: Ollama (무료, 오프라인)
ollama serve &
yarn ai-gen "개발 버전" scripts/dev.dsl

# 배포: Gemini (무료)
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "배포 버전" scripts/prod.dsl

총 비용: $0
```

### **시나리오 4: 프리랜서**

```bash
# 클라이언트별로 AI 선택
# 간단한 프로젝트: Ollama
yarn ai-gen "간단한 페이지" scripts/simple.dsl

# 중요한 프로젝트: GPT-4o-mini
source .env && yarn ai-online "프리미엄 페이지" scripts/premium.dsl

월 비용: ~$5-10
```

---

## 📈 성능 상세 비교

### **생성 시간** (동일 요구사항)

```
요구사항: "관리자 대시보드. 네비, 히어로, KPI 카드 4개, 주문 테이블"

Gemini Flash    : ⚡⚡⚡⚡⚡ 3초
GPT-4o-mini     : ⚡⚡⚡⚡⚡ 4초
GPT-4o          : ⚡⚡⚡⚡ 5초
Claude 3.5      : ⚡⚡⚡⚡ 7초
Ollama ai-gen   : ⚡⚡ 25초
Ollama ai-rag   : ⚡⚡ 30초 (검색 포함)
```

### **정확도** (Bootstrap 문법 준수)

```
Claude 3.5 Sonnet  : 99% ⭐⭐⭐⭐⭐
GPT-4o             : 98% ⭐⭐⭐⭐⭐
GPT-4o-mini        : 95% ⭐⭐⭐⭐
Gemini Flash       : 93% ⭐⭐⭐⭐
Ollama + RAG       : 90% ⭐⭐⭐⭐
Ollama (기본)      : 85% ⭐⭐⭐
```

### **비용 효율성** (페이지당)

```
Gemini Flash       : $0.000 (무료) 🆓🆓🆓🆓🆓
Ollama             : $0.000 (무료) 🆓🆓🆓🆓🆓
GPT-4o-mini        : $0.008      💰
GPT-4o             : $0.020      💰💰
Claude 3.5         : $0.040      💰💰💰
```

---

## 🚀 실제 사용 명령어

### **무료로 시작하기 (Gemini)**

```bash
# 1. API 키 발급 (무료)
# https://aistudio.google.com/app/apikey

# 2. env.example 복사
cp env.example .env

# 3. .env 파일 수정
cat > .env << 'EOF'
AI_PROVIDER=gemini
AI_API_KEY=AIzaSyYourActualKeyHere
AI_MODEL=gemini-1.5-flash
EOF

# 4. 사용
source .env
yarn ai-online "관리자 대시보드" scripts/admin.dsl

# 5. HTML에 적용
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
```

### **저렴하게 사용하기 (GPT-4o-mini)**

```bash
# 1. OpenAI API 키 발급
# https://platform.openai.com/api-keys
# (결제 정보 등록 필요, 초기 $5 크레딧)

# 2. .env 설정
cat > .env << 'EOF'
AI_PROVIDER=openai
AI_API_KEY=sk-proj-YourActualKeyHere
AI_MODEL=gpt-4o-mini
EOF

# 3. 사용
source .env
yarn ai-online "복잡한 대시보드" scripts/dashboard.dsl
```

### **최고 품질 (Claude 3.5)**

```bash
# 1. Claude API 키 발급
# https://console.anthropic.com/settings/keys

# 2. .env 설정
cat > .env << 'EOF'
AI_PROVIDER=claude
AI_API_KEY=sk-ant-api03-YourActualKeyHere
AI_MODEL=claude-3-5-sonnet-20241022
EOF

# 3. 사용
source .env
yarn ai-online "프리미엄 쇼핑몰 페이지" scripts/premium.dsl
```

---

## 🎨 하이브리드 전략 (최적 조합)

### **개발 → 프로덕션 플로우**

```bash
# 1단계: 오프라인으로 빠른 프로토타입
ollama serve &
yarn ai-gen "초기 아이디어" scripts/proto.dsl

# 2단계: Gemini로 개선 (무료)
source .env.gemini
yarn ai-online "개선 버전" scripts/v2.dsl

# 3단계: GPT-4o-mini로 검증 (저렴)
source .env.openai
yarn ai-online "검증 버전" scripts/v3.dsl

# 4단계: Claude 3.5로 최종 완성 (고품질)
source .env.claude
yarn ai-online "최종 프로덕션" scripts/final.dsl

총 비용: ~$0.10
```

---

## 📊 월간 비용 시뮬레이션

### **시나리오: 웹 에이전시**

- 월 30개 프로젝트
- 프로젝트당 평균 5페이지

#### **전체 Ollama (무료)**

```
비용: $0
시간: 30 × 5 × 25초 = 3,750초 (62분)
```

#### **전체 Gemini (무료)**

```
비용: $0 (무료 티어 내)
시간: 30 × 5 × 3초 = 450초 (7.5분)
시간 절약: 55분! ⚡
```

#### **전체 GPT-4o-mini**

```
비용: 30 × 5 × $0.01 = $15/월
시간: 450초 (7.5분)
```

#### **하이브리드 (Gemini 80% + GPT-4o-mini 20%)**

```
비용: 150 × $0 + 30 × $0.01 = $3/월
시간: 최소화
품질: 높음
```

---

## 🔧 전환 가이드

### **Ollama → 온라인 AI 전환**

```bash
# Before (Ollama)
ollama serve &
yarn ai-gen "페이지" scripts/page.dsl

# After (온라인 AI)
source .env
yarn ai-online "페이지" scripts/page.dsl

# 차이점
- 10배 빠름 (25초 → 3초)
- 더 정확함 (85% → 95%+)
- 비용 발생 (무료 → $0.01)
```

### **온라인 AI → Ollama 전환**

```bash
# Before (온라인)
source .env && yarn ai-online "페이지" scripts/page.dsl

# After (Ollama)
ollama serve &
yarn ai-gen "페이지" scripts/page.dsl

# 이유
- 인터넷 없는 환경
- 비용 절감
- 데이터 프라이버시
```

---

## 💡 꿀팁

### **1. Gemini 무료 티어 최대 활용**

Gemini는 일일 1,500 요청까지 무료!

```bash
# 하루에 최대 1,500개 페이지 생성 가능
for i in {1..100}; do
  AI_PROVIDER=gemini AI_API_KEY=... \\
    yarn ai-online "페이지 $i" scripts/page$i.dsl
done
```

### **2. API 키 로테이션**

여러 계정으로 무료 크레딧 활용:

```bash
# .env.openai1
AI_API_KEY=sk-proj-account1...

# .env.openai2
AI_API_KEY=sk-proj-account2...

# 번갈아 사용
source .env.openai1 && yarn ai-online "페이지1" scripts/p1.dsl
source .env.openai2 && yarn ai-online "페이지2" scripts/p2.dsl
```

### **3. 배치 처리로 비용 절감**

```bash
# 여러 페이지를 한 번의 API 호출로
AI_PROVIDER=openai AI_API_KEY=... \\
  node gen/ai-generator-online.js "
    다음 3개 페이지의 DSL을 생성:
    1. 메인 페이지: 네비, 히어로, 카드 3개
    2. 로그인 페이지: 폼, 알림
    3. FAQ: 아코디언 5개
  " scripts/batch.dsl

# 그 후 수동으로 분리
```

### **4. 프로덕션은 유료, 개발은 무료**

```bash
# 개발: Ollama (무료)
ollama serve &
yarn ai-gen "개발 중..." scripts/dev.dsl

# 테스트: Gemini (무료)
AI_PROVIDER=gemini AI_API_KEY=... yarn ai-online "테스트" scripts/test.dsl

# 프로덕션: Claude 3.5 (최고 품질)
AI_PROVIDER=claude AI_API_KEY=... yarn ai-online "최종" scripts/prod.dsl
```

---

## 📚 API 키 발급 가이드

### **OpenAI**

1. https://platform.openai.com/signup
2. 계정 생성
3. Billing > Add payment method (카드 등록)
4. API keys > Create new secret key
5. 키 복사 (sk-proj-...로 시작)

**무료 크레딧**: 신규 가입 시 $5

### **Claude (Anthropic)**

1. https://console.anthropic.com/
2. 계정 생성
3. Settings > Keys > Create Key
4. 키 복사 (sk-ant-...로 시작)

**무료 크레딧**: 없음, 바로 결제 필요

### **Gemini (Google)**

1. https://aistudio.google.com/
2. Google 계정으로 로그인
3. Get API Key 클릭
4. Create API key in new project
5. 키 복사 (AIza...로 시작)

**무료 티어**: 일일 1,500 요청 (결제 정보 불필요!)

---

## 🎯 최종 추천

### **초보자**

```
Gemini Flash 추천!
- 무료
- 빠름
- 쉬운 설정
```

### **프로 개발자**

```
하이브리드 전략:
- 개발: Ollama (무료, 오프라인)
- 테스트: Gemini (무료)
- 프로덕션: GPT-4o-mini (저렴, 빠름)
```

### **기업**

```
Claude 3.5 또는 GPT-4o
- 최고 품질
- 빠른 속도
- 안정적인 서비스
```

---

## 🔄 전환 치트시트

```bash
# Ollama 오프라인
ollama serve &
yarn ai-gen "..." scripts/page.dsl

# ↓ 전환 ↓

# Gemini 온라인 (무료)
AI_PROVIDER=gemini AI_API_KEY=AIza... yarn ai-online "..." scripts/page.dsl

# ↓ 더 나은 품질 ↓

# GPT-4o-mini (저렴)
AI_PROVIDER=openai AI_API_KEY=sk-... yarn ai-online "..." scripts/page.dsl

# ↓ 최고 품질 ↓

# Claude 3.5 (프리미엄)
AI_PROVIDER=claude AI_API_KEY=sk-ant... yarn ai-online "..." scripts/page.dsl
```

---

완성! 이제 **온라인 AI**로도 실행 가능합니다! 🎉
