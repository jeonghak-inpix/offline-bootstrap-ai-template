# ⚡ 빠른 시작 가이드

## 🎯 원하는 방식 선택

### **🆓 완전 무료로 시작** (추천!)

```bash
# Gemini 사용 (무료 티어, 빠름!)
cp env.example .env
# .env 파일에서 Gemini 설정 (API 키: https://aistudio.google.com/app/apikey)

source .env
yarn ai-online "관리자 대시보드" scripts/admin.dsl
node gen/cli.js --file public/admin.html --script scripts/admin.dsl
yarn serve
```

### **🏠 완전 오프라인**

```bash
# Ollama 사용 (인터넷 불필요)
ollama serve &
ollama pull qwen2.5-coder:7b

yarn ai-gen "쇼핑몰 메인 페이지" scripts/shop.dsl
node gen/cli.js --file public/shop.html --script scripts/shop.dsl
yarn serve
```

### **⚡ 가장 빠르고 정확** (유료)

```bash
# OpenAI GPT-4o-mini (저렴, ~$0.01/페이지)
cp env.example .env
# .env 파일에서 OpenAI 설정 (API 키: https://platform.openai.com/api-keys)

source .env
yarn ai-online "복잡한 대시보드" scripts/dashboard.dsl
node gen/cli.js --file public/dashboard.html --script scripts/dashboard.dsl
yarn serve
```

---

## 📋 전체 AI 방식 요약

| 명령어                    | AI        | 비용  | 속도    | 품질       | 인터넷 |
| ------------------------- | --------- | ----- | ------- | ---------- | ------ |
| `ai-gen`                  | Ollama    | 🆓    | 25초    | ⭐⭐⭐     | ❌     |
| `ai-auto`                 | Ollama    | 🆓    | 25초    | ⭐⭐⭐     | ❌     |
| `ai-rag`                  | Ollama    | 🆓    | 30초    | ⭐⭐⭐⭐   | ❌     |
| `ai-online` (Gemini)      | Google    | 🆓    | **3초** | ⭐⭐⭐⭐   | ✅     |
| `ai-online` (GPT-4o-mini) | OpenAI    | $0.01 | **4초** | ⭐⭐⭐⭐   | ✅     |
| `ai-online` (Claude 3.5)  | Anthropic | $0.04 | 7초     | ⭐⭐⭐⭐⭐ | ✅     |

---

## 🎉 결론

**네! 온라인 AI로 실행 가능합니다!**

이제 **총 7가지 방식**으로 DSL을 생성할 수 있습니다:

### **오프라인 (Ollama) - 3가지**

1. `ai-gen` - DSL 파일 생성
2. `ai-auto` - 원스텝 HTML 완성
3. `ai-rag` - Bootstrap 문서 기반

### **온라인 - 3가지 AI**

4. `ai-online` + Gemini (무료, 빠름) ⭐
5. `ai-online` + GPT-4o-mini (저렴, 고품질) ⭐
6. `ai-online` + GPT-4o (최신)
7. `ai-online` + Claude 3.5 (최고 품질) ⭐

---

## 📖 상세 가이드

- **온라인 AI 사용법**: `docs/ONLINE_AI_GUIDE.md`
- **AI 방식 비교**: `docs/AI_COMPARISON.md`
- **전체 설정**: `docs/SETUP_COMPLETE_GUIDE.md`
