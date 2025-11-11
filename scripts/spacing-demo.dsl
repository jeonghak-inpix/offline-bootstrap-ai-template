# Spacing (Padding/Margin) 데모
# DSL에서 Bootstrap spacing 클래스 사용하기

# 네비게이션
ADD Navbar TO Navbar WITH brand="Spacing Demo", links="홈,테스트"

# 히어로
REPLACE Hero WITH Jumbotron(title="Spacing 데모", subtitle="패딩과 마진 제어")

# 카드 - 다양한 spacing
ADD Card TO Main WITH title="기본 카드", body="spacing 없음"

ADD Card TO Main WITH title="마진 카드", body="m=3 (전체 마진)", m=3

ADD Card TO Main WITH title="패딩 카드", body="p=4 (전체 패딩)", p=4

ADD Card TO Main WITH title="마진 top/bottom", body="my=5", my=5

ADD Card TO Main WITH title="패딩 horizontal", body="px=5", px=5

ADD Card TO Main WITH title="개별 지정", body="mt=3, mb=5, px=4", mt=3, mb=5, px=4

# Alert - spacing 적용
ADD Alert TO Main WITH text="상단 마진", variant="info", mt=4

ADD Alert TO Main WITH text="패딩 큰 알림", variant="success", p=5

# Button - spacing 적용
ADD Button TO Main WITH text="마진 있는 버튼", variant="primary", m=3

ADD Button TO Main WITH text="여러 spacing", variant="success", mt=2, mb=3, mx=4

# 결과:
# - 각 컴포넌트에 Bootstrap spacing 클래스 자동 추가
# - m-3, p-4, my-5, px-5, mt-3, mb-5 등

