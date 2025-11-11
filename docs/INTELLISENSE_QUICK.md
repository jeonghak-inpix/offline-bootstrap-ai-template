# IntelliSense 빠른 시작

## ⚡ **3가지 방법으로 Bootstrap 클래스 자동완성**

---

## 1️⃣ **Cursor AI 사용 (가장 간단!)** ⭐

```
Cursor Chat (Cmd+L):

"Card 컴포넌트에 spacing을 추가하고 싶어.
참고: @docs/SPACING_GUIDE.md
참고: @docs/bootstrap-components-reference.md"

→ AI가 정확한 클래스 제안!
```

**장점:**

- ✅ 설치 불필요
- ✅ 문맥 이해
- ✅ 최고 정확도

---

## 2️⃣ **VS Code 확장 프로그램**

### 설치 (한 번만)

VS Code/Cursor Command Palette:

```
Cmd+Shift+P → "Install Extensions"
```

검색 및 설치:

- `Bootstrap 5 IntelliSense`
- `Bootstrap v5 Snippets`
- `HTML CSS Support`

### 사용

HTML에서:

```html
<div class="m-">↑ 자동완성: m-0, m-1, m-2, m-3, m-4, m-5</div>
```

---

## 3️⃣ **프로젝트 설정 (이미 완료!)** ✅

### 포함된 파일

- `.vscode/settings.json` - IDE 설정
- `.vscode/bootstrap-classes.json` - Bootstrap 클래스 정의
- `.vscode/bootstrap-html.json` - HTML 속성 정의
- `.vscode/extensions.json` - 권장 확장 프로그램
- `gen/dsl-types.d.ts` - TypeScript 타입 정의

### 사용

프로젝트를 열면 자동으로 작동:

```dsl
ADD Card TO Main WITH m=
                       ↑ 자동완성: 0, 1, 2, 3, 4, 5
```

---

## 🎨 **IntelliSense 범위**

### HTML 파일 (.html)

- ✅ Bootstrap 클래스명
- ✅ Spacing (m-_, p-_)
- ✅ Flexbox (d-flex, justify-content-\*)
- ✅ Color (text-_, bg-_)

### DSL 파일 (.dsl)

- ✅ 컴포넌트 속성
- ✅ Spacing 값
- ✅ Variant 옵션

---

## 📚 **상세 가이드**

`docs/INTELLISENSE_SETUP.md`

---

**Bootstrap 클래스 자동완성 설정 완료!** 🎉

