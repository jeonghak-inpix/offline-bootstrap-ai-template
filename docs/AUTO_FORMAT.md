# 자동 포맷팅 기능

## ✨ **파일 생성 후 자동으로 포맷팅됩니다!**

모든 HTML 파일이 생성될 때마다 **자동으로 Prettier 포맷팅**이 적용됩니다.

---

## 🎯 **작동 방식**

### **1. CLI로 HTML 생성**

```bash
node gen/cli.js --file public/my-page.html --script scripts/my-page.dsl
```

**출력:**

```
✓ Applied DSL to public/my-page.html
🎨 자동 포맷팅 중: public/my-page.html...
✨ 포맷팅 완료!
```

→ HTML 파일이 생성되고 **자동으로 깔끔하게 정리됨!** ✨

---

### **2. AI 자동 생성**

```bash
npm run ai-auto "관리자 대시보드" scripts/dashboard.dsl
```

**출력:**

```
✅ DSL 파일 생성: scripts/dashboard.dsl
✓ Applied DSL to public/index.html
🎨 자동 포맷팅 중: public/index.html...
✨ 포맷팅 완료!
```

→ DSL 생성 → HTML 생성 → **자동 포맷팅!** 🚀

---

## 📖 **포맷팅 효과**

### **Before (자동 포맷팅 전)**

```html
<nav class="navbar navbar-expand-lg bg-body-tertiary mb-4">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Brand</a
    ><button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#nav"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>
```

### **After (자동 포맷팅 후)**

```html
<nav class="navbar navbar-expand-lg bg-body-tertiary mb-4">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Brand</a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#nav"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>
```

---

## ⚙️ **설정**

### **자동 포맷팅 활성화됨 (기본)**

- ✅ `gen/cli.js` - CLI 생성 시 자동 포맷팅
- ✅ `gen/generator.js` - 모든 HTML 생성 시 자동 포맷팅
- ✅ `gen/format-helper.js` - 포맷팅 헬퍼 함수

---

## 🔧 **수동 포맷팅 (필요 시)**

### **특정 파일 포맷팅**

```bash
npx prettier --write public/my-page.html
```

### **모든 HTML 포맷팅**

```bash
npm run format:html
```

### **모든 문서 포맷팅**

```bash
npm run format:docs
```

### **모든 파일 포맷팅**

```bash
npm run format
```

---

## 🎨 **포맷팅 규칙**

`.prettierrc.json`:

```json
{
  "semi": true,
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false
}
```

### **HTML 전용 설정:**

```json
{
  "printWidth": 120,
  "tabWidth": 2
}
```

→ HTML은 한 줄 최대 120자, 들여쓰기 2칸

---

## ⚠️ **주의사항**

### **1. Prettier 미설치 시**

```bash
npm install
```

→ Prettier가 설치되지 않으면 경고만 표시하고 계속 진행됨

### **2. HTML 구문 오류 시**

```
⚠️  포맷팅 실패 (HTML 구문 오류)
```

→ HTML에 오류가 있으면 포맷팅이 실패하지만 파일은 정상 생성됨

### **3. 포맷팅 무시**

`.prettierignore`에 파일 추가:

```
# 특정 파일 제외
public/old-page.html
```

---

## 💡 **실전 사용**

### **시나리오 1: 새 페이지 생성**

```bash
# DSL 작성
cat > scripts/new-page.dsl << 'EOF'
ADD Navbar TO Navbar WITH brand="MyApp"
ADD Card TO Main WITH title="환영합니다"
EOF

# HTML 생성 (자동 포맷팅!)
node gen/cli.js --file public/new-page.html --script scripts/new-page.dsl

# 확인
cat public/new-page.html  # ✨ 깔끔하게 정리됨!
```

---

### **시나리오 2: AI로 페이지 생성**

```bash
# AI 자동 생성 (자동 포맷팅!)
npm run ai-auto "로그인 페이지" scripts/login.dsl

# 결과:
# - scripts/login.dsl ✅ (생성)
# - public/index.html ✅ (생성 및 자동 포맷팅)
```

---

### **시나리오 3: 기존 파일 재포맷팅**

```bash
# 기존 HTML 재포맷팅
npm run format:html

# 결과:
# ✓ public/index.html
# ✓ public/dashboard.html
# ✓ public/login.html
```

---

## 📊 **포맷팅 통계**

### **Before (한 줄로 작성)**

```html
<div class="card">
  <div class="card-body">
    <h5 class="card-title">Title</h5>
    <p class="card-text">Body</p>
  </div>
</div>
```

**길이:** 128자 (1줄)

### **After (포맷팅 후)**

```html
<div class="card">
  <div class="card-body">
    <h5 class="card-title">Title</h5>
    <p class="card-text">Body</p>
  </div>
</div>
```

**길이:** 128자 (6줄)  
**가독성:** ⭐⭐⭐⭐⭐

---

## 🎊 **완성!**

### **이제 모든 HTML 파일이 자동으로 깔끔하게 정리됩니다!**

```bash
# 생성만 하면 끝!
node gen/cli.js --file public/page.html --script scripts/page.dsl

# 자동으로:
# 1. HTML 생성
# 2. Prettier 포맷팅
# 3. 파일 저장
# → 완료! ✨
```

---

## 🚀 **추가 명령어**

| 명령어                 | 용도                    |
| ---------------------- | ----------------------- |
| `npm run format`       | 모든 파일 포맷팅        |
| `npm run format:html`  | HTML만 포맷팅           |
| `npm run format:docs`  | 문서만 포맷팅           |
| `npm run format:check` | 포맷팅 필요 여부만 확인 |
| `npm run lint:fix`     | JavaScript 자동 수정    |

---

## 📚 **관련 문서**

- ✅ `docs/FORMATTING_GUIDE.md` - 상세 포맷팅 가이드
- ✅ `docs/QUICK_FORMAT.md` - 빠른 참조
- ✅ `gen/format-helper.js` - 포맷팅 헬퍼 함수
- ✅ `.prettierrc.json` - 포맷팅 설정

---

**파일 생성 후 자동 포맷팅으로 항상 깔끔한 코드!** 🎉
