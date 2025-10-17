# 모든 컴포넌트 테스트 DSL

# 네비게이션
ADD Navbar TO Navbar WITH brand="Bootstrap Demo", links="홈,컴포넌트,문서,소개"

# 히어로
REPLACE Hero WITH Jumbotron(title="Bootstrap 5.3 컴포넌트 쇼케이스", subtitle="20개의 컴포넌트를 모두 테스트합니다")

# 알림
ADD Alert TO Main WITH variant="success", title="성공!", text="모든 컴포넌트가 성공적으로 로드되었습니다", dismissible=true

# 브레드크럼
ADD Breadcrumb TO Main WITH items="홈,라이브러리,Bootstrap,컴포넌트"

# 카드 그룹
GROUP 3 IN Main USING [
  Card WITH title="카드 1" body="카드 내용입니다" icon="bi-star-fill" ;
  Card WITH title="카드 2" body="두 번째 카드" icon="bi-heart-fill" ;
  Card WITH title="카드 3" body="세 번째 카드" action="더보기"
]

# 아코디언
ADD Accordion TO Main WITH id="demo", items="자주 묻는 질문 1:여기에 답변이 들어갑니다|질문 2:두 번째 답변입니다|질문 3:세 번째 답변입니다"

# 리스트 그룹
ADD ListGroup TO Main WITH items="첫 번째 항목,두 번째 항목,세 번째 항목,네 번째 항목", active=true

# 진행 바
ADD Progress TO Main WITH value=75, variant="success", striped=true, animated=true, showLabel=true

# 테이블
ADD Table TO Main WITH striped=true, hover=true, headers="ID,이름,상태,액션", rows=5

# 페이지네이션
ADD Pagination TO Main WITH pages=7, size="sm"

# 로그인 폼
ADD Form TO Main WITH fields="email,password,name", submitText="회원가입", submitVariant="success"

# 버튼 그룹
ADD Button TO Main WITH text="기본 버튼", variant="primary", size="lg"
ADD Button TO Main WITH text="성공 버튼", variant="success"
ADD Button TO Main WITH text="위험 버튼", variant="danger"

# 뱃지
ADD Badge TO Main WITH text="New", variant="primary", pill=true

# 스피너
ADD Spinner TO Main WITH type="border", variant="primary"

# 모달
ADD Modal TO Main WITH id="demo", title="예시 모달", body="이것은 모달 창의 내용입니다", btnText="모달 열기", actionText="저장하기", size="lg"

