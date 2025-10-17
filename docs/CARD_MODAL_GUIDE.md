# 카드-모달 연결 가이드

## 🎯 카드 클릭 시 모달 띄우기

### ✅ 해결 완료!

Card 컴포넌트에 `modal` 속성을 추가하여 버튼 클릭 시 모달을 열 수 있습니다.

---

## 📖 DSL 문법

### **기본 구조**

```dsl
# 1. 카드에 action과 modal 속성 추가
Card WITH title=제목, body=내용, action=버튼텍스트, modal=모달ID

# 2. 해당 모달 생성 (btnText 없음)
ADD Modal TO Main WITH id=모달ID, title=모달제목, body=모달내용
```

### **핵심 속성**

#### **Card 컴포넌트**

- `action` - 버튼에 표시할 텍스트
- `modal` - 연결할 모달의 ID (이 속성이 있으면 버튼이 모달 트리거가 됨)

#### **Modal 컴포넌트**

- `id` - 모달 고유 ID (필수!)
- `title` - 모달 제목
- `body` - 모달 내용
- `btnText` - 생략 시 별도 트리거 버튼 생성 안 함 (카드 버튼이 트리거)

---

## 💡 실제 예시

### **예시 1: 제품 카드 3개 + 상세 모달**

```dsl
# 카드 3개 (3열 그리드)
GROUP 3 IN Main USING [
  Card WITH title=제품A, body=설명, action=상세보기, modal=modalA ;
  Card WITH title=제품B, body=설명, action=상세보기, modal=modalB ;
  Card WITH title=제품C, body=설명, action=상세보기, modal=modalC
]

# 모달 3개
ADD Modal TO Main WITH id=modalA, title=제품A상세, body=상세정보입니다
ADD Modal TO Main WITH id=modalB, title=제품B상세, body=상세정보2입니다
ADD Modal TO Main WITH id=modalC, title=제품C상세, body=상세정보3입니다
```

**결과:**

- 각 카드에 "상세보기" 버튼 생성
- 버튼 클릭 → 해당 모달 팝업
- 모달에는 별도 "열기" 버튼 없음

---

### **예시 2: KPI 카드 + 상세 통계 모달**

```dsl
GROUP 2 IN Main USING [
  Card WITH title=총매출, body=₩1.2M, icon=bi-cash, action=상세통계, modal=salesModal ;
  Card WITH title=신규가입, body=+234명, icon=bi-people, action=상세통계, modal=usersModal
]

ADD Modal TO Main WITH id=salesModal, title=매출상세,
  body=일별매출그래프와상세데이터가여기표시됩니다, size=lg

ADD Modal TO Main WITH id=usersModal, title=가입자상세,
  body=가입자목록과통계가여기표시됩니다, size=lg
```

---

### **예시 3: 포트폴리오 카드 + 프로젝트 상세**

```dsl
GROUP 3 IN Main USING [
  Card WITH title=프로젝트1, body=웹사이트, img=proj1.jpg, action=자세히, modal=proj1 ;
  Card WITH title=프로젝트2, body=모바일앱, img=proj2.jpg, action=자세히, modal=proj2 ;
  Card WITH title=프로젝트3, body=대시보드, img=proj3.jpg, action=자세히, modal=proj3
]

ADD Modal TO Main WITH id=proj1, title=프로젝트1상세,
  body=기술스택:React|기간:3개월|성과:사용자1000명, actionText=GitHub보기

ADD Modal TO Main WITH id=proj2, title=프로젝트2상세,
  body=기술스택:Flutter|기간:4개월|성과:다운로드5000, actionText=스토어보기

ADD Modal TO Main WITH id=proj3, title=프로젝트3상세,
  body=기술스택:Vue+D3|기간:2개월|성과:일일사용자500, actionText=데모보기
```

---

## 🎨 생성되는 HTML 구조

### **Card 부분**

```html
<div class="card h-100">
  <div class="card-body">
    <h5 class="card-title">제품A</h5>
    <p class="card-text">설명</p>
    <i class="bi bi-star-fill"></i>
    <!-- 모달 트리거 버튼 -->
    <button
      class="btn btn-primary"
      data-bs-toggle="modal"
      data-bs-target="#modalA"
    >
      상세보기
    </button>
  </div>
</div>
```

### **Modal 부분**

```html
<!-- btnText 없으므로 트리거 버튼 생성 안 함 -->
<div class="modal fade" id="modalA" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">제품A상세</h5>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>
      <div class="modal-body">상세정보입니다</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
          닫기
        </button>
        <button type="button" class="btn btn-primary">저장</button>
      </div>
    </div>
  </div>
</div>
```

---

## ⚠️ 주의사항

### **1. ID는 고유해야 함**

```dsl
# ❌ 잘못된 예 (중복 ID)
modal=modal1
modal=modal1  # 중복!

# ✅ 올바른 예
modal=modal1
modal=modal2  # 고유
```

### **2. 따옴표 사용 주의**

```dsl
# ✅ 간단한 값은 따옴표 없이
Card WITH title=제품A, body=설명, modal=modalA

# ✅ 공백이나 특수문자 있으면 따옴표
Card WITH title="제품 A (신상)", body="설명입니다", modal=modalA
```

### **3. Modal의 btnText는 비워두기**

```dsl
# ✅ 올바른 예 (카드가 트리거)
ADD Modal TO Main WITH id=modal1, title=제목, body=내용

# ❌ 잘못된 예 (불필요한 "모달 열기" 버튼 생성됨)
ADD Modal TO Main WITH id=modal1, title=제목, body=내용, btnText=열기
```

---

## 🚀 실전 사용

### **완성된 예시 (test-modal.dsl)**

```bash
# 생성된 파일 확인
cat scripts/test-modal.dsl

# HTML 적용
node gen/cli.js --file public/test-modal.html --script scripts/test-modal.dsl

# 미리보기
yarn serve
# → http://localhost:5173/public/test-modal.html
```

### **카드 클릭 테스트**

1. 브라우저에서 페이지 열기
2. 카드의 "상세보기" 버튼 클릭
3. 모달 팝업 확인 ✅

---

## 📝 요약

### **DSL 작성 방법**

```dsl
# 패턴:
Card WITH title=제목, body=내용, action=버튼텍스트, modal=모달ID
ADD Modal TO Main WITH id=모달ID, title=모달제목, body=모달내용
```

### **핵심 포인트**

- ✅ Card에 `modal` 속성 추가
- ✅ Modal의 `id`와 Card의 `modal` 값을 일치시킴
- ✅ Modal의 `btnText`는 생략 (카드 버튼이 트리거 역할)

---

완성! 이제 카드 클릭 시 모달이 열립니다! 🎊
