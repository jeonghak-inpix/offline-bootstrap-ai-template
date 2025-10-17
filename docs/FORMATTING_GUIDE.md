# 코드 포맷팅 가이드

## 📝 **문서 작성 시 코드 포맷터 사용하기**

Prettier와 ESLint를 사용하여 모든 코드를 깔끔하게 정리할 수 있습니다!

---

## 🚀 **설치**

```bash
# Prettier와 ESLint 설치
npm install --save-dev prettier eslint

# 또는 yarn
yarn add -D prettier eslint
```

---

## 📖 **사용법**

### **1. 모든 파일 포맷팅**

```bash
# 모든 코드 자동 정리 (JS, JSON, MD, HTML, CSS)
npm run format
```

**정리되는 파일:**

- ✅ JavaScript (`.js`)
- ✅ JSON (`.json`)
- ✅ Markdown (`.md`)
- ✅ HTML (`.html`)
- ✅ CSS (`.css`)

---

### **2. 문서만 포맷팅**

```bash
# docs/ 폴더의 모든 .md 파일 정리
npm run format:docs
```

**예시:**

```bash
npm run format:docs

# 결과:
# ✓ docs/README.md
# ✓ docs/SETUP_GUIDE.md
# ✓ docs/DSL_COMPLETE_REFERENCE.md
# ✓ docs/POSITION_CONTROL_GUIDE.md
```

---

### **3. HTML 파일만 포맷팅**

```bash
# public/ 폴더의 모든 .html 파일 정리
npm run format:html
```

**예시:**

```bash
npm run format:html

# 결과:
# ✓ public/index.html
# ✓ public/dashboard.html
# ✓ public/toast-page.html
```

---

### **4. 변경 없이 체크만**

```bash
# 파일을 변경하지 않고 포맷팅 필요 여부만 확인
npm run format:check
```

**출력 예시:**

```
Checking formatting...
All matched files use Prettier code style!
```

또는:

```
Checking formatting...
docs/README.md
gen/cli.js
2 files need formatting
```

---

### **5. JavaScript 린팅**

```bash
# gen/ 폴더의 모든 JS 파일 검사
npm run lint

# 자동 수정 가능한 문제 수정
npm run lint:fix
```

**검사 항목:**

- ✅ 들여쓰기 (2칸)
- ✅ 따옴표 (작은따옴표)
- ✅ 세미콜론
- ✅ 미사용 변수
- ✅ 코딩 규칙

---

## ⚙️ **설정**

### **Prettier 설정 (`.prettierrc.json`)**

```json
{
  "semi": true, // 세미콜론 사용
  "trailingComma": "es5", // ES5 트레일링 쉼표
  "singleQuote": true, // 작은따옴표 사용
  "printWidth": 100, // 한 줄 최대 길이
  "tabWidth": 2, // 들여쓰기 2칸
  "useTabs": false, // 스페이스 사용
  "arrowParens": "always", // 화살표 함수 괄호
  "endOfLine": "lf" // 줄바꿈 LF
}
```

### **파일별 커스텀 설정**

```json
{
  "overrides": [
    {
      "files": "*.md",
      "options": {
        "printWidth": 80,
        "proseWrap": "preserve"
      }
    },
    {
      "files": "*.html",
      "options": {
        "printWidth": 120,
        "tabWidth": 2
      }
    }
  ]
}
```

---

## 🎯 **실전 사용**

### **시나리오 1: 새 문서 작성 후**

```bash
# 1. 문서 작성
nano docs/NEW_FEATURE.md

# 2. 자동 포맷팅
npm run format:docs

# 3. 확인
git diff docs/NEW_FEATURE.md
```

---

### **시나리오 2: JavaScript 코드 수정 후**

```bash
# 1. 코드 수정
nano gen/my-script.js

# 2. 린트 체크
npm run lint

# 3. 자동 수정
npm run lint:fix

# 4. 포맷팅
npm run format

# 5. 최종 확인
git status
```

---

### **시나리오 3: HTML 생성 후 정리**

```bash
# 1. DSL로 HTML 생성
node gen/cli.js --file public/new-page.html --script scripts/new-page.dsl

# 2. HTML 자동 정리
npm run format:html

# 3. 결과 확인
cat public/new-page.html
```

---

### **시나리오 4: 커밋 전 전체 정리**

```bash
# 1. 모든 파일 체크
npm run format:check

# 2. 포맷팅 필요 시
npm run format

# 3. JS 린팅
npm run lint:fix

# 4. Git 커밋
git add .
git commit -m "docs: 문서 업데이트 및 포맷팅"
```

---

## 📋 **명령어 요약**

| 명령어                 | 용도                    | 대상                    |
| ---------------------- | ----------------------- | ----------------------- |
| `npm run format`       | 모든 파일 포맷팅        | JS, JSON, MD, HTML, CSS |
| `npm run format:check` | 포맷팅 체크 (변경 없음) | 모든 파일               |
| `npm run format:docs`  | 문서 포맷팅             | `docs/**/*.md`          |
| `npm run format:html`  | HTML 포맷팅             | `public/**/*.html`      |
| `npm run lint`         | JS 린트 체크            | `gen/**/*.js`           |
| `npm run lint:fix`     | JS 자동 수정            | `gen/**/*.js`           |

---

## 🎨 **포맷팅 전후 비교**

### **Before (포맷팅 전)**

```javascript
// gen/example.js
const x = { a: 1, b: 2, c: 3 };
function test(a, b) {
  return a + b;
}
const arr = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
```

### **After (포맷팅 후)**

```javascript
// gen/example.js
const x = { a: 1, b: 2, c: 3 };

function test(a, b) {
  return a + b;
}

const arr = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
```

---

### **Markdown 예시**

**Before:**

````markdown
# Title

Some text here that is really really really really really really really really long and needs to be wrapped properly.

- item1
- item2
  -item3

```code
const x=1
```
````

````

**After:**
```markdown
# Title

Some text here that is really really really really really really really really
long and needs to be wrapped properly.

- item1
- item2
- item3

```code
const x = 1;
````

````

---

## 🔧 **VS Code 통합**

### **자동 포맷팅 설정**

`.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[markdown]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
````

### **필요한 확장 프로그램**

1. **Prettier - Code formatter** (`esbenp.prettier-vscode`)
2. **ESLint** (`dbaeumer.vscode-eslint`)

---

## ⚠️ **주의사항**

### **1. 포맷팅 전 백업**

```bash
# Git으로 변경사항 확인
git status

# 커밋되지 않은 변경사항이 있으면 먼저 커밋
git add .
git commit -m "backup: 포맷팅 전 백업"

# 이제 포맷팅
npm run format
```

### **2. 특정 파일 제외**

`.prettierignore`:

```
# 포맷팅 제외
node_modules/
dist/
*.min.js
*.min.css
```

### **3. 부분 제외 (인라인)**

```javascript
// prettier-ignore
const uglyCode = { a:1,b:2,c:3 }

// 이 코드는 정상적으로 포맷팅됨
const cleanCode = { x: 1, y: 2 };
```

```markdown
<!-- prettier-ignore -->
| Ugly | Table |
|---|---|
|a|b|

정상적으로 포맷팅되는 테이블:
| Clean | Table |
| ----- | ----- |
| a | b |
```

---

## 🎊 **완성!**

이제 **모든 문서와 코드를 자동으로 깔끔하게 정리**할 수 있습니다!

### **빠른 시작:**

```bash
# 1. 설치
npm install

# 2. 모든 파일 정리
npm run format

# 3. 확인
git diff
```

### **일상적인 사용:**

```bash
# 문서 작성 후
npm run format:docs

# 코드 수정 후
npm run lint:fix && npm run format

# 커밋 전
npm run format:check && npm run lint
```

**깔끔한 코드와 문서로 프로젝트 품질 향상!** 🚀
