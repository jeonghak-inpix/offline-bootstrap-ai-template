# 컴포넌트 삭제 데모

# 먼저 여러 컴포넌트 추가
ADD Navbar TO Navbar WITH brand="Delete Demo", links="홈,테스트"
REPLACE Hero WITH Jumbotron(title="삭제 기능 데모", subtitle="REMOVE와 CLEAR 테스트")

# 여러 컴포넌트 추가
ADD Alert TO Main AS alert1 WITH variant="success", text="알림 1"
ADD Alert TO Main AS alert2 WITH variant="warning", text="알림 2"
ADD Card TO Main AS card1 WITH title="카드 1", body="내용 1"
ADD Card TO Main AS card2 WITH title="카드 2", body="내용 2"
ADD Table TO Main AS table1 WITH headers="ID,이름", rows=3

# 이제 삭제 테스트
# alert2만 제거 (ID로 정확히)
REMOVE alert2 FROM Main

# 첫 번째 카드 제거
REMOVE card1 FROM Main

# 결과: alert1, card2, table1만 남음

