# 스마트 워크플로우 - 자동 컴포넌트 처리

## 🎯 문제 상황

```
사용자: "Toast 알림 추가해줘"
    ↓
AI: ADD Toast TO Main WITH text="알림"
    ↓
gen/cli.js 실행
    ↓
❌ Error: Unknown component: Toast
    ↓
😞 실패...
```

**registry.js에 Toast가 없어서 실패!**

---

## ✨ 해결책: 스마트 워크플로우

### **방법 1: 스마트 AI 생성기** (추천! ⭐)

```bash
# 자동으로 누락 컴포넌트 감지 및 안내
yarn ai-smart "Toast 알림이 있는 페이지" scripts/toast-page.dsl
```

**작동 방식:**

```
1. AI가 DSL 생성
2. 자동으로 컴포넌트 체크
3. 누락된 컴포넌트 발견 → 해결 방법 제안!
   - 자동 생성 명령어 제공
   - 수동 추가 방법 안내
   - 대체 컴포넌트 제안
```

### **방법 2: 자동 컴포넌트 생성기**

```bash
# 새 컴포넌트 추가 (Bootstrap 문서 기반)
yarn add-component Toast

# 또는
node gen/auto-component-generator.js Toast

# 확인 후 추가
node gen/auto-component-generator.js Toast --auto
```

**작동 방식:**

```
1. Bootstrap 문서에서 "Toast" 검색
2. AI가 registry.js 코드 자동 생성
3. 사용자 확인 (또는 --auto로 자동 추가)
4. registry.js에 추가
5. 바로 사용 가능!
```

### **방법 3: 스마트 CLI**

```bash
# DSL 적용 전 컴포넌트 체크
yarn smart-cli --file public/page.html --script scripts/page.dsl

# 또는
node gen/smart-cli.js --file public/page.html --script scripts/page.dsl
```

**작동 방식:**

```
1. DSL 파일 읽기
2. 사용된 컴포넌트 추출
3. registry.js와 비교
4. 누락 시 해결 방법 안내
5. 모두 있으면 HTML 생성
```

---

## 🚀 **실전 시나리오**

### **시나리오 1: Toast 알림 추가**

```bash
# 1단계: 스마트 AI로 DSL 생성
yarn ai-smart "Toast 알림과 버튼이 있는 페이지" scripts/toast.dsl

출력:
─────────────────────────────────────
생성된 DSL:
ADD Toast TO Main WITH title="알림", text="저장됨"
ADD Button TO Main WITH text="버튼"

⚠️  다음 컴포넌트가 registry.js에 없습니다:
   ❌ Toast

💡 해결 방법:
방법 1: 자동 생성
  node gen/auto-component-generator.js Toast --auto
─────────────────────────────────────

# 2단계: Toast 컴포넌트 자동 생성
node gen/auto-component-generator.js Toast --auto

출력:
─────────────────────────────────────
🔍 "Toast" 검색...
✅ Bootstrap 문서 발견!
🤖 AI가 코드 생성 중...
✅ registry.js에 추가됨!
─────────────────────────────────────

# 3단계: 이제 HTML 생성 가능!
node gen/cli.js --file public/toast.html --script scripts/toast.dsl
✅ 성공!
```

---

### **시나리오 2: 여러 새 컴포넌트 한 번에**

```bash
# 1. Dropdown, Offcanvas 사용하는 페이지 요청
yarn ai-smart "Dropdown 메뉴와 Offcanvas 사이드바" scripts/advanced.dsl

출력:
─────────────────────────────────────
⚠️  누락된 컴포넌트:
   ❌ Dropdown
   ❌ Offcanvas

💡 해결 방법:
  node gen/auto-component-generator.js Dropdown --auto
  node gen/auto-component-generator.js Offcanvas --auto
─────────────────────────────────────

# 2. 모두 추가
node gen/auto-component-generator.js Dropdown --auto
node gen/auto-component-generator.js Offcanvas --auto

# 3. HTML 생성
node gen/cli.js --file public/advanced.html --script scripts/advanced.dsl
✅ 성공!
```

---

## 📊 **도구별 비교**

| 도구              | 기능                        | 사용 시기           |
| ----------------- | --------------------------- | ------------------- |
| **ai-gen**        | DSL만 생성                  | 간단한 경우         |
| **ai-smart**      | DSL 생성 + 컴포넌트 체크 ⭐ | 새 컴포넌트 사용 시 |
| **add-component** | 컴포넌트만 추가             | 수동으로 추가할 때  |
| **smart-cli**     | 기존 DSL 체크               | DSL 적용 전 검증    |

---

## 🎯 **전체 플로우**

### **완전 자동화 워크플로우**

```
자연어: "Dropdown과 Toast가 있는 페이지"
    ↓
yarn ai-smart "Dropdown과 Toast가 있는 페이지" scripts/page.dsl
    ↓
✅ DSL 생성됨
⚠️  누락: Dropdown, Toast
💡 해결: node gen/auto-component-generator.js Dropdown --auto
    ↓
node gen/auto-component-generator.js Dropdown --auto
node gen/auto-component-generator.js Toast --auto
    ↓
✅ registry.js에 추가됨
    ↓
node gen/cli.js --file public/page.html --script scripts/page.dsl
    ↓
✅ HTML 생성 완료!
```

---

## 💡 **권장 워크플로우**

### **Cursor AI 사용자** (당신!)

```
# 방법 A: Cursor AI에게 직접 요청 (가장 간단)
Cursor Chat (Cmd+L):
"scripts/page.dsl 만들어줘. Toast 알림 포함.
만약 Toast가 registry.js에 없다면,
gen/registry.js에도 Toast 컴포넌트를 추가해줘.
참고: @docs/bootstrap-components-reference.md"

→ Cursor AI가 registry.js도 수정! ✅
→ DSL도 생성! ✅
→ 한 번에 완료! 🎉
```

### **Ollama 사용자**

```bash
# 방법 B: 스마트 AI 사용
yarn ai-smart "Toast 알림 페이지" scripts/page.dsl

# 누락 컴포넌트 자동 생성
node gen/auto-component-generator.js Toast --auto

# HTML 생성
node gen/cli.js --file public/page.html --script scripts/page.dsl
```

---

## 🎊 **결론**

### **질문:** "자연어로 DSL에 없는 기능을 요청하면 어떻게 처리?"

### **답변:**

**현재 시스템:**

```
1. AI가 DSL 생성 (registry에 없어도 생성함)
2. gen/cli.js 실행 시 에러
3. 수동으로 registry.js 수정 필요
```

**새로운 스마트 시스템:** ⭐

```
1. AI가 DSL 생성
2. 자동으로 누락 컴포넌트 감지
3. 해결 방법 제안:
   ✅ 자동 생성 명령어
   ✅ 수동 추가 방법
   ✅ 대체 컴포넌트
4. (선택) 자동으로 컴포넌트 생성 및 추가
```

**Cursor AI 사용자:** (가장 간단!)

```
Cursor AI에게 한 번에 요청:
"Toast 컴포넌트를 registry.js에 추가하고
DSL도 만들어줘"

→ 모든 것 자동 처리! ✅
```

---

## 📚 **사용 가이드**

```bash
# 스마트 AI (누락 컴포넌트 자동 감지)
yarn ai-smart "Toast 페이지" scripts/page.dsl

# 컴포넌트 자동 생성
yarn add-component Toast --auto

# HTML 생성
node gen/cli.js --file public/page.html --script scripts/page.dsl
```

**완전 자동화되었습니다!** 🚀
