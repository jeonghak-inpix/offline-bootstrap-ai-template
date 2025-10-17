# BEFORE/AFTER 위치 제어 데모

# 네비게이션
ADD Navbar TO Navbar WITH brand="Position Demo", links="홈,테스트"

# 히어로
REPLACE Hero WITH Jumbotron(title="위치 제어 데모", subtitle="BEFORE/AFTER로 순서 조정")

# 기준 컴포넌트들 추가 (ID 지정)
ADD Card TO Main AS card1 WITH title="카드 1 (기준)", body="첫 번째 카드"
ADD Card TO Main AS card2 WITH title="카드 2 (기준)", body="두 번째 카드"
ADD Card TO Main AS card3 WITH title="카드 3 (기준)", body="세 번째 카드"

# card2 이전에 Alert 추가
ADD Alert TO Main BEFORE card2 WITH variant="warning", text="이 알림은 '카드 2' 이전에 추가됩니다"

# card2 다음에 Button 추가
ADD Button TO Main AFTER card2 WITH text="클릭", variant="primary"

# card1 이전에 Badge 추가
ADD Badge TO Main BEFORE card1 WITH text="NEW", variant="danger"

# card3 다음에 Table 추가
ADD Table TO Main AFTER card3 WITH headers="ID,이름,상태", rows=3, striped=true

# 결과 순서:
# 1. Badge (card1 이전)
# 2. Card1 (기준)
# 3. Alert (card2 이전)
# 4. Card2 (기준)
# 5. Button (card2 다음)
# 6. Card3 (기준)
# 7. Table (card3 다음)

