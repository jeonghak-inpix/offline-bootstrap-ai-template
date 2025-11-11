# 중첩 레이아웃 예시
# Container → Row (3 Columns) → ButtonGroup (각 2개 버튼)

# 네비게이션
ADD Navbar TO Navbar WITH brand="Nested Layout", links="홈,예시"

# 히어로
REPLACE Hero WITH Jumbotron(title="중첩 레이아웃 데모", subtitle="컨테이너 → 컬럼 → 버튼그룹")

# 방법 1: GROUP으로 3개 컬럼 만들고 INSIDE로 버튼그룹 추가
# ===========================================================

# 1. 3개 컬럼을 카드로 생성 (ID 지정!)
GROUP 3 IN Main USING [
  Card WITH title="컬럼 1" AS col1 ;
  Card WITH title="컬럼 2" AS col2 ;
  Card WITH title="컬럼 3" AS col3
]

# 2. 각 카드(컬럼) 안에 ButtonGroup 추가
ADD ButtonGroup TO Main INSIDE col1 WITH buttons="저장,취소", variant="primary"
ADD ButtonGroup TO Main INSIDE col2 WITH buttons="편집,삭제", variant="success"
ADD ButtonGroup TO Main INSIDE col3 WITH buttons="위,아래", variant="secondary", vertical=true

# 결과:
# ┌─────────┬─────────┬─────────┐
# │ 컬럼 1  │ 컬럼 2  │ 컬럼 3  │
# │ [저장]  │ [편집]  │ [위]    │
# │ [취소]  │ [삭제]  │ [아래]  │
# └─────────┴─────────┴─────────┘

# 구분선
ADD Alert TO Main WITH text="──────────────────", variant="light", my=4

# 방법 2: 더 복잡한 중첩 (카드 안에 여러 요소)
# ===========================================================

GROUP 3 IN Main USING [
  Card WITH title="대시보드" AS dashboard ;
  Card WITH title="설정" AS settings ;
  Card WITH title="도움말" AS help
]

# dashboard 카드 안에 여러 요소
ADD Alert TO Main INSIDE dashboard WITH text="실시간 데이터", variant="info", mb=2
ADD ButtonGroup TO Main INSIDE dashboard WITH buttons="새로고침,내보내기", variant="outline-primary"
ADD Badge TO Main INSIDE dashboard WITH text="LIVE", variant="danger"

# settings 카드 안에
ADD Alert TO Main INSIDE settings WITH text="사용자 설정", variant="secondary", mb=2
ADD ButtonGroup TO Main INSIDE settings WITH buttons="저장,초기화", variant="success"
ADD Dropdown TO Main INSIDE settings WITH text="언어 선택", items="한국어,English,日本語"

# help 카드 안에
ADD Alert TO Main INSIDE help WITH text="자주 묻는 질문", variant="warning", mb=2
ADD ButtonGroup TO Main INSIDE help WITH buttons="문서,예시", variant="info"
ADD Collapse TO Main INSIDE help WITH id="faq", btnText="FAQ 보기", text="자주 묻는 질문들..."

# 결과: 각 카드 안에 다양한 컴포넌트가 중첩됨!

