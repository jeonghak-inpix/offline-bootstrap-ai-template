# DSL 파일 에디터 설정

## 🎯 **DSL 파일에서 구문 오류 제거하기**

DSL 파일(`.dsl`)은 커스텀 문법이므로 IDE에서 오류 표시가 나올 수 있습니다. 이를 해결하는 방법입니다.

---

## ✅ **자동 설정 완료!**

다음 파일들이 이미 설정되어 있습니다:

```
.vscode/
├── settings.json           # *.dsl을 plaintext로 인식
├── dsl.configuration.json  # DSL 편집 설정
└── dsl.tmLanguage.json     # DSL 구문 강조

.prettierignore             # Prettier가 DSL 무시
.eslintignore               # ESLint가 DSL 무시
```

---

## 📖 **설정 내용**

### **1. `.vscode/settings.json`**

```json
{
  "files.associations": {
    "*.dsl": "plaintext"
  }
}
```

→ DSL 파일을 일반 텍스트로 인식하여 구문 오류 없음

---

### **2. `.prettierignore`**

```
*.dsl
scripts/*.dsl
```

→ Prettier가 DSL 파일 건너뜀

---

### **3. `.eslintignore`**

```
*.dsl
scripts/*.dsl
```

→ ESLint가 DSL 파일 건너뜀

---

## 🎨 **DSL 구문 강조 (선택사항)**

### **`.vscode/dsl.tmLanguage.json`**

DSL 키워드에 색상 적용:

- **Commands**: `ADD`, `REPLACE`, `GROUP`, `REMOVE`, `CLEAR` (파란색)
- **Components**: `Card`, `Alert`, `Button` 등 (주황색)
- **Slots**: `Main`, `Hero`, `Navbar`, `Footer` (보라색)
- **Comments**: `# 주석` (회색)

---

## 💡 **VS Code/Cursor 재시작**

설정 적용을 위해 IDE를 재시작하세요:

```
Command Palette (Cmd+Shift+P)
→ "Developer: Reload Window"
```

---

## ✅ **확인**

### **이전 (오류 표시)**

```dsl
ADD Card TO Main WITH title="카드"
^^^ 빨간 밑줄 (JavaScript 구문 오류)
```

### **현재 (오류 없음)**

```dsl
ADD Card TO Main WITH title="카드"
✓ 구문 오류 없음!
```

---

## 🔧 **문제 해결**

### **여전히 오류가 표시되면?**

#### **방법 1: IDE 재시작**

```
Command Palette (Cmd+Shift+P)
→ "Developer: Reload Window"
```

#### **방법 2: 파일 언어 모드 수동 변경**

DSL 파일을 열고:

```
1. 우측 하단 언어 모드 클릭 (JavaScript 또는 다른 언어)
2. "Plain Text" 선택
3. 구문 오류 사라짐!
```

#### **방법 3: 설정 확인**

`.vscode/settings.json`:

```json
{
  "files.associations": {
    "*.dsl": "plaintext" // 또는 "dsl"
  }
}
```

---

## 📚 **DSL 편집 팁**

### **1. 주석 사용**

```dsl
# 이것은 주석입니다
// 이것도 주석입니다

ADD Card TO Main WITH title="카드"  # 인라인 주석도 가능
```

### **2. 여러 줄 작성**

```dsl
ADD Card TO Main WITH
  title="긴 제목입니다",
  body="긴 내용입니다",
  m=3,
  class="shadow text-center"
```

→ 한 줄이 길어지면 여러 줄로 나눠서 작성 가능

### **3. GROUP 블록**

```dsl
GROUP 3 IN Main USING [
  Card WITH title="A" ;
  Card WITH title="B" ;
  Card WITH title="C"
]
```

→ 들여쓰기로 가독성 향상

---

## 🎊 **완료!**

### **DSL 파일 편집 환경:**

- ✅ 구문 오류 표시 없음
- ✅ 주석 강조 (회색)
- ✅ 키워드 강조 (색상)
- ✅ Prettier/ESLint 무시
- ✅ 편안한 편집 환경

---

**이제 DSL 파일을 편안하게 작성할 수 있습니다!** 📝✨
