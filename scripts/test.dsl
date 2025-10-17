# 테스트 페이지 DSL
# 요구사항: 네비, 카드 3개, 테이블

# 네비게이션 바
ADD Navbar TO Navbar WITH brand="Test Page", links="홈,소개,연락처"

# 히어로 섹션
REPLACE Hero WITH Jumbotron(title="테스트 페이지", subtitle="Bootstrap DSL 테스트")

# 카드 3개 (3열 그리드) - 클릭하면 모달 열림!
GROUP 3 IN Main USING [
  Card WITH title="카드 1" body="첫 번째 카드입니다" icon="bi-star-fill" action="자세히 보기" modal="modal1" ;
  Card WITH title="카드 2" body="두 번째 카드입니다" icon="bi-heart-fill" action="자세히 보기" modal="modal2" ;
  Card WITH title="카드 3" body="세 번째 카드입니다" icon="bi-trophy-fill" action="자세히 보기" modal="modal3"
]

# 각 카드에 대응하는 모달 3개
ADD Modal TO Main WITH id="modal1", title="카드 1 상세", body="첫 번째 카드의 상세 내용입니다.", btnText="", actionText="확인"
ADD Modal TO Main WITH id="modal2", title="카드 2 상세", body="두 번째 카드의 상세 내용입니다.", btnText="", actionText="확인"
ADD Modal TO Main WITH id="modal3", title="카드 3 상세", body="세 번째 카드의 상세 내용입니다.", btnText="", actionText="확인"

# 데이터 테이블
ADD Table TO Main WITH headers="ID,이름,상태,날짜", rows=8, striped=true, hover=true

