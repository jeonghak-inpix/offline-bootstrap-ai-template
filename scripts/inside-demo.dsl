# INSIDE 기능 데모
# 컴포넌트 내부에 다른 컴포넌트 추가하기

# 네비게이션
ADD Navbar TO Navbar WITH brand="INSIDE Demo", links="홈,테스트"

# 히어로
REPLACE Hero WITH Jumbotron(title="INSIDE 기능 데모", subtitle="컴포넌트 안에 컴포넌트 추가하기")

# 1. 기본 카드 추가 (ID 지정)
ADD Card TO Main AS parentCard WITH title="부모 카드", body="이 카드 안에 버튼을 추가할 예정입니다"

# 2. 카드 내부에 버튼 추가 (INSIDE 사용!)
ADD Button TO Main INSIDE parentCard WITH text="카드 내부 버튼", variant="primary"

# 3. 또 다른 카드
ADD Card TO Main AS card2 WITH title="카드 2", body="이 카드에도 뭔가 추가"

# 4. card2 내부에 Alert 추가
ADD Alert TO Main INSIDE card2 WITH variant="warning", text="이 알림은 카드 안에 있습니다!"

# 5. card2 내부에 Badge도 추가
ADD Badge TO Main INSIDE card2 WITH text="NEW", variant="danger"

# 비교를 위해 일반 추가 (카드 다음)
ADD Button TO Main AFTER card2 WITH text="카드 밖 버튼", variant="secondary"

# 결과:
# - parentCard (내부에 Button)
# - card2 (내부에 Alert, Badge)
# - Button (card2 밖)


