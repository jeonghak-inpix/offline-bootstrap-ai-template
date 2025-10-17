# 누락된 컴포넌트 처리 가이드

## ❓ 질문: "DSL에 없는 기능을 요청하면?"

## ✅ 답변: 3가지 자동화 도구 제공!

---

## 🎯 **처리 방법 (난이도별)**

### **⭐ 가장 간단: Cursor AI에게 한 번에 요청**

```
Cursor Chat (Cmd+L):

"Toast 알림 페이지를 만들고 싶어.
1. gen/registry.js에 Toast 컴포넌트 추가
2. scripts/toast.dsl 파일 생성
참고: @docs/bootstrap-components-reference.md"

→ Cursor AI가 registry.js 수정 + DSL 생성!
→ 한 번에 완료! ✨
```

---

### **⚡ 스마트 AI: 자동 감지 및 안내**

```bash
yarn ai-smart "Toast 알림 페이지" scripts/toast.dsl
```

**출력 예시:**

```
✅ DSL 생성 완료!

생성된 DSL:
────────────────────────────────────
ADD Toast TO Main WITH title="알림", text="저장됨"
ADD Button TO Main WITH text="클릭"
────────────────────────────────────

⚠️  다음 컴포넌트가 registry.js에 없습니다:
   ❌ Toast

💡 해결 방법:

1️⃣ 자동 생성 (추천):
   node gen/auto-component-generator.js Toast --auto

2️⃣ 수동 추가:
   nano gen/registry.js

3️⃣ DSL 수정 (기존 컴포넌트로 대체):
   nano scripts/toast.dsl
```

---

### **🔧 컴포넌트 자동 생성기**

```bash
# Toast 컴포넌트 추가
yarn add-component Toast
```

**작동 과정:**

```
1. Bootstrap 문서 검색 (Toast)
   🔍 docs/bootstrap-components-reference.md

2. AI가 registry.js 코드 생성
   🤖 Bootstrap 문서 → JavaScript 코드

3. 생성된 코드 표시
   📝 사용자 확인

4. 확인 요청
   "추가하시겠습니까?"

5. --auto 옵션 시 자동 추가
   ✅ registry.js 업데이트
```

---

## 📊 **전체 플로우**

```
사용자 요청: "Toast 알림 추가"
         ↓
    ┌────────────────────────┐
    │ 방법 선택              │
    └─────┬─────┬────────┬───┘
          │     │        │
    ┌─────▼──┐  │        │
    │Cursor AI│  │        │
    │(가장 간단)│  │        │
    └─────┬──┘  │        │
          │     │        │
          ▼     ▼        ▼
    ┌──────────────────────────┐
    │ registry.js에 Toast 추가  │
    │ (자동 또는 수동)          │
    └──────────┬───────────────┘
               │
               ▼
    ┌──────────────────────────┐
    │ DSL 생성/사용             │
    │ ADD Toast TO Main ...     │
    └──────────┬───────────────┘
               │
               ▼
    ┌──────────────────────────┐
    │ gen/cli.js                │
    │ (Toast 찾기 성공!)        │
    └──────────┬───────────────┘
               │
               ▼
           HTML 생성 ✅
```

---

## 💡 **실제 사용 예시**

### **Toast 컴포넌트 추가 (완전 가이드)**

#### **Step 1: 스마트 AI로 시도**

```bash
yarn ai-smart "Toast 알림 페이지" scripts/toast.dsl
```

#### **Step 2: 안내 확인**

```
⚠️  Toast가 registry.js에 없습니다
💡 다음 명령어 실행:
   node gen/auto-component-generator.js Toast --auto
```

#### **Step 3: 자동 생성**

```bash
node gen/auto-component-generator.js Toast --auto
```

**또는 Cursor AI 사용:**

```
Cursor Chat:
"gen/registry.js에 Toast 컴포넌트를 추가해줘.
참고: @docs/bootstrap-components-reference.md의 Toast 섹션"
```

#### **Step 4: HTML 생성**

```bash
node gen/cli.js --file public/toast.html --script scripts/toast.dsl
```

---

## 🔄 **현재 시스템 vs 개선 시스템**

### **기존 (수동)**

```
자연어 → AI → DSL
           ↓
       gen/cli.js
           ↓
     ❌ Error: Unknown component
           ↓
   사용자가 수동으로 registry.js 수정
           ↓
       다시 실행
           ↓
          성공
```

### **개선 (자동)** ⭐

```
자연어 → ai-smart → DSL + 누락 컴포넌트 감지
                        ↓
                   해결 방법 제안:
                   1. 자동 생성 명령어
                   2. 수동 추가 방법
                   3. 대체 방법
                        ↓
        add-component → registry.js 자동 업데이트
                        ↓
                   gen/cli.js
                        ↓
                       성공 ✅
```

---

## 🎯 **핵심 정리**

### **현재 구현된 것:**

- ✅ `ai-smart` - 누락 컴포넌트 자동 감지
- ✅ `add-component` - 컴포넌트 자동 생성
- ✅ `smart-cli` - DSL 검증
- ✅ 해결 방법 자동 안내

### **동작 방식:**

```
1. AI가 DSL 생성 (새 컴포넌트 포함 가능)
2. 스마트 도구가 누락 감지
3. Bootstrap 문서 참조하여 자동 생성 제안
4. 사용자 승인 시 registry.js에 추가
5. 즉시 사용 가능!
```

### **Cursor AI 사용자는:**

```
더 간단!
"registry.js에 Toast 추가하고 DSL 만들어줘"
→ 끝! ✨
```

---

## 🚀 **지금 사용 가능한 명령어**

```bash
# 새 컴포넌트 사용 시
yarn ai-smart "Toast 페이지" scripts/toast.dsl
yarn add-component Toast --auto
node gen/cli.js --file public/toast.html --script scripts/toast.dsl

# 또는 Cursor AI에게
Cmd+L → "Toast 컴포넌트 추가하고 DSL 만들어줘"
```

**이제 registry.js에 없는 컴포넌트도 자동으로 처리됩니다!** 🎊
