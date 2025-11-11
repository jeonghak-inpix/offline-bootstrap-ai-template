# IntelliSense 설정 가이드

Bootstrap 클래스와 DSL 속성에 대한 자동완성(IntelliSense)을 설정하는 방법입니다.

---

## 🎯 **3가지 IntelliSense 방법**

### 1. VS Code/Cursor 확장 프로그램 (가장 간단!) ⭐

### 2. 프로젝트 설정 파일 (이미 설정됨!)

### 3. Cursor AI 컨텍스트 참조

---

## 📦 **방법 1: 확장 프로그램 설치**

### 필수 확장 프로그램

VS Code/Cursor에서 다음 확장 프로그램을 설치하세요:

1. **Bootstrap 5 IntelliSense** (`thekalinga.bootstrap5-vscode`)
   - Bootstrap 클래스 자동완성
   - 실시간 문서 표시
2. **Bootstrap v5 Snippets** (`hossaini.bootstrap-v5-snippets`)
   - Bootstrap 코드 스니펫
   - 빠른 컴포넌트 삽입

3. **HTML CSS Support** (`zignd.html-css-class-completion`)
   - HTML에서 CSS 클래스 자동완성
   - 프로젝트의 모든 CSS 클래스 인식

4. **CSS Peek** (`pranaygp.vscode-css-peek`)
   - 클래스 정의로 빠르게 이동
   - 호버 시 CSS 미리보기

### 설치 방법

#### VS Code/Cursor Command Palette

```
Cmd+Shift+P (Mac) 또는 Ctrl+Shift+P (Windows)
→ "Extensions: Install Extensions" 검색
→ 확장 프로그램 이름 입력 후 설치
```

#### 자동 설치 (권장)

```bash
# 프로젝트에 권장 확장 프로그램이 설정되어 있음
# .vscode/extensions.json 확인
cat .vscode/extensions.json

# Cursor/VS Code 재시작 시 자동으로 설치 제안
```

---

## ⚙️ **방법 2: 프로젝트 설정 (이미 완료!)**

### 생성된 파일

#### `.vscode/settings.json`

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",

  // Bootstrap IntelliSense
  "css.customData": [".vscode/bootstrap-classes.json"],
  "html.customData": [".vscode/bootstrap-html.json"],

  // DSL 파일 연관
  "files.associations": {
    "*.dsl": "javascript"
  }
}
```

#### `.vscode/bootstrap-classes.json`

- Bootstrap spacing 클래스 정의
- m-_, p-_, mt-_, px-_ 등

#### `.vscode/bootstrap-html.json`

- Bootstrap HTML 속성 정의
- 클래스 값 자동완성

#### `gen/dsl-types.d.ts`

- TypeScript 타입 정의
- DSL 속성 자동완성
- 타입 안전성

---

## 🤖 **방법 3: Cursor AI 컨텍스트**

### Cursor AI에게 Bootstrap 문서 참조시키기

#### 방법 A: @mention 사용 (가장 간단!)

```
Cursor Chat (Cmd+L):

"Card 컴포넌트에 spacing을 추가하고 싶어
참고: @docs/bootstrap-components-reference.md
참고: @docs/SPACING_GUIDE.md"

→ Cursor AI가 문서를 참조하여 정확한 클래스 제안!
```

#### 방법 B: .cursorrules 활용

`.cursorrules` 파일에 이미 설정되어 있음:

```
# Cursor AI Rules for Bootstrap DSL Generator

## 프로젝트 개요
이 프로젝트는 자연어로 Bootstrap HTML 페이지를 생성하는 DSL 시스템입니다.

## DSL 생성 시 규칙

### 1. 항상 참조할 파일
- `scripts/prompt.txt` - 전체 DSL 문법과 컴포넌트 스펙
- `scripts/example.dsl` - 예시 DSL
- `gen/registry.js` - 사용 가능한 컴포넌트 목록
```

→ Cursor AI가 자동으로 이 파일들을 참조!

---

## 🎨 **IntelliSense 사용 예시**

### HTML 파일에서

1. **클래스 입력 시 자동완성**

   ```html
   <div class="m-"></div>
   ```

   → `m-0`, `m-1`, `m-2`, `m-3`, `m-4`, `m-5`, `m-auto` 제안

2. **호버 시 설명 표시**

   ```html
   <div class="mt-3"></div>
   ```

   → `Margin Top: 1rem (16px)` 표시

3. **빠른 스니펫**
   ```
   bs5-card → Tab
   ```
   → Card HTML 자동 생성

---

### DSL 파일에서

```dsl
ADD Card TO Main WITH
```

→ `title`, `body`, `m`, `p`, `mt`, `mb` 등 속성 제안

---

## 🔧 **고급 설정**

### Bootstrap CSS 직접 링크

`.vscode/settings.json`에 추가:

```json
{
  "css.styleSheets": ["public/vendor/bootstrap/bootstrap.min.css"]
}
```

→ 프로젝트의 Bootstrap CSS에서 클래스 읽어옴

---

### Emmet Bootstrap Snippets

`.vscode/settings.json`:

```json
{
  "emmet.variables": {
    "lang": "ko",
    "charset": "UTF-8"
  },
  "emmet.includeLanguages": {
    "html": "html",
    "javascript": "javascriptreact"
  }
}
```

**사용:**

```
.container>.row>.col-4*3
```

→ Tab 키로 확장

---

## 📊 **IntelliSense 비교**

| 방법              | 설치 | 범위                  | 품질       |
| ----------------- | ---- | --------------------- | ---------- |
| **확장 프로그램** | 필요 | 전체 Bootstrap        | ⭐⭐⭐⭐⭐ |
| **프로젝트 설정** | 자동 | Spacing + 주요 클래스 | ⭐⭐⭐⭐   |
| **Cursor AI**     | 없음 | 모든 클래스 + 문맥    | ⭐⭐⭐⭐⭐ |

---

## 🚀 **추천 워크플로우**

### 초기 설정 (한 번만)

```bash
# 1. 프로젝트 열기
code . 또는 cursor .

# 2. 권장 확장 프로그램 설치
# (자동으로 제안됨)

# 3. 설정 확인
cat .vscode/settings.json
```

### 일상 사용

```html
<!-- HTML 파일 -->
<div class="card m-3">↑ 자동완성: m-0, m-1, m-2, m-3, m-4, m-5</div>
```

```dsl
# DSL 파일
ADD Card TO Main WITH title="제목", m=
                                    ↑ 자동완성: 0, 1, 2, 3, 4, 5, auto
```

---

## 💡 **Cursor AI 활용**

### 패턴 1: 클래스 제안 요청

```
Cursor Chat:

"Card 컴포넌트를 중앙 정렬하고 위아래 간격을 주고 싶어.
어떤 Bootstrap 클래스를 사용해야 해?"

→ AI가 추천: mx-auto my-5
```

### 패턴 2: 문서 참조

```
Cursor Chat:

"Alert 컴포넌트의 모든 variant 옵션을 알려줘
참고: @docs/bootstrap-components-reference.md"

→ AI가 문서에서 정확한 정보 제공
```

### 패턴 3: DSL 생성 시 자동 적용

```
Cursor Chat:

"대시보드 DSL을 만들어줘.
카드들 사이에 간격을 주고, 중앙 정렬해줘.
참고: @docs/DSL_GUIDE.md
참고: @docs/SPACING_GUIDE.md"

→ AI가 spacing 속성을 자동으로 포함한 DSL 생성!
```

---

## 🎊 **완성!**

### **설정된 IntelliSense:**

1. ✅ **Bootstrap 클래스 자동완성**
   - HTML에서 `class="m-"` 입력 시 제안
2. ✅ **DSL 속성 자동완성**
   - DSL 파일에서 `m=`, `p=` 등 제안
3. ✅ **TypeScript 타입 정의**
   - `gen/dsl-types.d.ts`로 타입 안전성
4. ✅ **Cursor AI 통합**
   - `.cursorrules`로 자동 참조
   - @mention으로 문서 참조

---

## 📚 **추가 자료**

- Bootstrap 5.3 공식 문서: https://getbootstrap.com/docs/5.3/
- `.vscode/settings.json` - 프로젝트 설정
- `gen/dsl-types.d.ts` - 타입 정의
- `docs/SPACING_GUIDE.md` - Spacing 상세 가이드

---

**이제 모든 Bootstrap 클래스를 IntelliSense로 쉽게 사용할 수 있습니다!** 🎉

