# 대시보드 페이지 예시
# 자연어 요구사항: "관리자 대시보드 만들어줘. 네비에 Admin 브랜드, 
# 히어로에 오늘의 통계, 메인에 4개 KPI 카드(2x2), 그리고 최근 거래 테이블"

ADD Navbar TO Navbar WITH brand="Admin Dashboard", links="대시보드,사용자,설정,로그아웃"
REPLACE Hero WITH Jumbotron(title="오늘의 통계", subtitle="2025년 10월 16일")
GROUP 2 IN Main USING [
  Card WITH title="총 사용자" body="1,234명" icon="bi-people-fill" ;
  Card WITH title="신규 가입" body="+56명" icon="bi-person-plus-fill"
]
GROUP 2 IN Main USING [
  Card WITH title="총 매출" body="₩1,234,567" icon="bi-cash-stack" ;
  Card WITH title="오늘 매출" body="₩123,456" icon="bi-graph-up-arrow"
]
ADD Table TO Main WITH striped=true, hover=true, headers="거래ID,사용자,금액,시간,상태", rows=10

