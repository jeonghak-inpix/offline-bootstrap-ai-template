# 빠른 포맷팅 가이드

## ⚡ **3단계로 문서 자동 정리**

### **1단계: 설치 (최초 1회)**

```bash
npm install
```

### **2단계: 문서 작성**

```bash
nano docs/my-new-doc.md
# 자유롭게 작성 (포맷 신경 안 써도 됨!)
```

### **3단계: 자동 정리**

```bash
npm run format:docs
```

**끝! 🎉**

---

## 📋 **주요 명령어**

```bash
# 모든 파일 포맷팅
npm run format

# 문서만 (추천!)
npm run format:docs

# HTML만
npm run format:html

# 체크만 (변경 안 함)
npm run format:check

# JavaScript 린트
npm run lint:fix
```

---

## 🎯 **실전 예시**

### **Before (포맷팅 전)**

```javascript
const x = { a: 1, b: 2, c: 3 };
function test(a, b) {
  return a + b;
}
```

### **After (포맷팅 후)**

```javascript
const x = { a: 1, b: 2, c: 3 };
function test(a, b) {
  return a + b;
}
```

---

## 💡 **자주 사용하는 패턴**

```bash
# 문서 작성 → 포맷팅
nano docs/NEW_GUIDE.md
npm run format:docs

# 코드 수정 → 린트 → 포맷팅
nano gen/my-script.js
npm run lint:fix
npm run format

# 커밋 전 정리
npm run format
git add .
git commit -m "docs: 업데이트 및 포맷팅"
```

---

## ✅ **자동 포맷팅 설정 (VS Code)**

`.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

**저장만 하면 자동 포맷팅!** 🚀

---

상세 가이드: `docs/FORMATTING_GUIDE.md`
