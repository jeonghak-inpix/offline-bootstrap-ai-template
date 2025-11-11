# IntelliSense 파일 설명

## 📁 **프로젝트의 IntelliSense 관련 파일들**

---

## 1️⃣ **`.vscode/bootstrap-html.json`** ⭐

### 역할

**HTML 파일에서 Bootstrap 클래스 자동완성**

### 형식

```json
{
  "version": 1.1,
  "globalAttributes": [
    {
      "name": "class",
      "values": [
        { "name": "m-0", "description": "Margin: m-0" },
        { "name": "m-1", "description": "Margin: m-1" },
        ...
      ]
    }
  ]
}
```

### 생성 방법

```bash
npm run intellisense:build
```

→ `gen/extract-bootstrap-classes.js`가 `node_modules/bootstrap/dist/css/bootstrap.css`에서 **2,030개 클래스**를 자동 추출하여 **583개 주요 클래스**를 선별

### 작동 방식

HTML 파일에서:

```html
<div class="m-">↑ 자동완성: m-0, m-1, m-2, m-3, m-4, m-5</div>
```

### 포함 내용 (583개)

- ✅ Spacing: 65개 (m-_, p-_, mt-_, px-_ 등)
- ✅ Layout: 100개 (container, row, col-\*, d-flex 등)
- ✅ Colors: 100개 (text-_, bg-_, border-\* 등)
- ✅ Typography: 50개 (fs-_, fw-_, lh-\* 등)
- ✅ Components: 200개 (btn, card, alert, navbar 등)
- ✅ Utilities: 100개 (float-_, position-_, shadow 등)

---

## 2️⃣ **`.vscode/settings.json`**

### 역할

**VS Code/Cursor IDE 설정**

### 내용

```json
{
  "html.customData": [".vscode/bootstrap-html.json"],
  "editor.formatOnSave": true,
  "files.associations": {
    "*.dsl": "javascript"
  }
}
```

### 주요 설정

- ✅ `html.customData` - bootstrap-html.json 참조
- ✅ `editor.formatOnSave` - 저장 시 자동 포맷팅
- ✅ `files.associations` - DSL 파일을 JavaScript로 인식

---

## 3️⃣ **`.vscode/extensions.json`**

### 역할

**권장 VS Code 확장 프로그램 목록**

### 내용

```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "thekalinga.bootstrap5-vscode",
    "hossaini.bootstrap-v5-snippets",
    "zignd.html-css-class-completion"
  ]
}
```

### 효과

- 프로젝트를 열면 자동으로 확장 프로그램 설치 제안
- 팀 협업 시 모두 같은 도구 사용

---

## 4️⃣ **`gen/dsl-types.d.ts`**

### 역할

**TypeScript 타입 정의 (DSL 속성)**

### 내용

```typescript
interface CardProps extends BaseProps {
  title?: string;
  body?: string;
  m?: SpacingValue;  // 마진
  p?: SpacingValue;  // 패딩
  mt?: SpacingValue; // 상단 마진
  ...
}
```

### 작동 방식

DSL 파일 또는 JavaScript 파일에서:

```javascript
// registry.js 또는 DSL 파일
const cardProps = {
  title: '제목',
  m: '3', // ← 자동완성: "0", "1", "2", "3", "4", "5", "auto"
};
```

---

## 5️⃣ **`gen/extract-bootstrap-classes.js`**

### 역할

**Bootstrap CSS에서 클래스를 자동 추출하여 IntelliSense 설정 생성**

### 작동 과정

```
node_modules/bootstrap/dist/css/bootstrap.css (273KB)
  ↓ 파싱
2,030개 클래스 추출
  ↓ 분류
카테고리별 정리 (Spacing, Layout, Colors 등)
  ↓ 선별
583개 주요 클래스 선택
  ↓ 생성
.vscode/bootstrap-html.json (2,344줄)
```

### 실행 명령어

```bash
npm run intellisense:build
```

---

## 🔄 **파일 관계도**

```
gen/extract-bootstrap-classes.js
  ↓ 실행 (npm run intellisense:build)
  ↓ 읽기
node_modules/bootstrap/dist/css/bootstrap.css
  ↓ 추출
2,030개 클래스
  ↓ 생성
.vscode/bootstrap-html.json (583개 클래스)
  ↓ 참조
.vscode/settings.json
  ↓ 적용
VS Code/Cursor IntelliSense
  ↓ 사용
HTML 파일에서 자동완성!
```

---

## 📊 **파일별 역할 요약**

| 파일                             | 역할                  | 생성 방법       | 크기       |
| -------------------------------- | --------------------- | --------------- | ---------- |
| **bootstrap-html.json**          | HTML class 자동완성   | 자동 (스크립트) | 2,344줄    |
| ~~bootstrap-classes.json~~       | ~~CSS 속성 (불필요)~~ | ~~수동~~        | ~~삭제됨~~ |
| **settings.json**                | IDE 설정              | 수동            | 35줄       |
| **extensions.json**              | 권장 확장             | 수동            | 20줄       |
| **dsl-types.d.ts**               | TypeScript 타입       | 수동            | 226줄      |
| **extract-bootstrap-classes.js** | 클래스 추출 스크립트  | 수동            | 239줄      |

---

## ✅ **정리 완료**

### **이전 (중복)**

```
.vscode/
├── bootstrap-classes.json (불필요) ❌
└── bootstrap-html.json (유효) ✅
```

### **현재 (정리됨)**

```
.vscode/
├── bootstrap-html.json (583개 클래스) ✅
├── settings.json ✅
└── extensions.json ✅
```

---

## 🎯 **핵심 정리**

### **`.vscode/bootstrap-html.json`의 역할:**

1. **HTML class 속성에서 자동완성**

   ```html
   <div class="m-">↑ 자동완성 팝업</div>
   ```

2. **583개 Bootstrap 클래스 정의**
   - Spacing, Layout, Colors, Components 등

3. **자동 생성 가능**

   ```bash
   npm run intellisense:build
   ```

4. **Bootstrap 업데이트 시 재생성**
   ```bash
   npm update bootstrap
   npm run intellisense:build
   ```

---

**결론: `.vscode/bootstrap-html.json` 하나만 있으면 됩니다!** ✨

