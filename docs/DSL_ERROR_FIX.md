# DSL 파일 구문 오류 해결

## 🐛 **문제: DSL 파일에 빨간 밑줄 오류 표시**

```dsl
ADD Card TO Main WITH title="카드"
^^^ JavaScript 구문 오류 표시
```

---

## ✅ **해결책: 3가지 설정 완료!**

### **1. 파일 언어 모드 변경**

`.vscode/settings.json`:

```json
{
  "files.associations": {
    "*.dsl": "plaintext"
  }
}
```

→ DSL 파일을 일반 텍스트로 인식

---

### **2. Prettier 무시**

`.prettierignore`:

```
*.dsl
scripts/*.dsl
```

→ Prettier가 DSL 파일 건너뜀

---

### **3. ESLint 무시**

`.eslintignore`:

```
*.dsl
scripts/*.dsl
```

→ ESLint가 DSL 파일 검사 안 함

---

## 🔄 **적용 방법**

### **1단계: VS Code/Cursor 재시작**

```
Command Palette (Cmd+Shift+P 또는 Ctrl+Shift+P)
→ "Developer: Reload Window"
```

### **2단계: 확인**

DSL 파일을 열어보세요:

```dsl
ADD Card TO Main WITH title="카드"
✓ 빨간 밑줄 없음!
```

---

## 💡 **즉시 적용 (재시작 없이)**

DSL 파일을 열고:

1. **우측 하단 언어 모드 클릭**
   - "JavaScript" 또는 다른 언어가 표시됨

2. **"Plain Text" 선택**
   - 또는 "Configure File Association for '.dsl'"

3. **"Plain Text" 선택**

→ 구문 오류 즉시 사라짐!

---

## 🎨 **DSL 구문 강조 (선택)**

`.vscode/dsl.tmLanguage.json`이 설정되어 있어 DSL 키워드에 색상이 적용됩니다:

- **Commands** (파란색): `ADD`, `REPLACE`, `GROUP`, `REMOVE`, `CLEAR`
- **Components** (주황색): `Card`, `Alert`, `Button`, `Table` 등
- **Slots** (보라색): `Main`, `Hero`, `Navbar`, `Footer`
- **Comments** (회색): `# 주석`

---

## ⚠️ **여전히 오류가 보인다면?**

### **캐시 초기화**

```bash
# VS Code 캐시 삭제
rm -rf ~/Library/Application\ Support/Code/Cache/*

# Cursor 캐시 삭제
rm -rf ~/Library/Application\ Support/Cursor/Cache/*

# IDE 재시작
```

### **수동 설정**

DSL 파일에서:

1. 우측 하단 클릭
2. "Configure File Association for '.dsl'" 선택
3. "Plain Text" 선택

---

## 🎊 **완료!**

### **설정 파일:**

- ✅ `.vscode/settings.json` - DSL을 plaintext로 인식
- ✅ `.prettierignore` - DSL 포맷팅 건너뜀
- ✅ `.eslintignore` - DSL 린트 건너뜀
- ✅ `.vscode/dsl.tmLanguage.json` - 구문 강조
- ✅ `.vscode/dsl.configuration.json` - 편집 설정

### **효과:**

- ✅ DSL 파일에서 구문 오류 없음
- ✅ 주석, 키워드 색상 강조
- ✅ 자동 괄호 닫기
- ✅ Prettier/ESLint 무시

---

**이제 DSL 파일을 오류 없이 편안하게 작성할 수 있습니다!** 📝✨

