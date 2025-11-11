# 순서 제어를 활용한 대시보드
# BEFORE/AFTER로 정확한 레이아웃 구성

# 네비게이션
ADD Navbar TO Navbar WITH brand="Dashboard Pro", links="대시보드,통계,설정"

# 히어로
REPLACE Hero WITH Jumbotron(title="실시간 대시보드", subtitle="오늘의 성과를 한눈에")

# Main 깨끗하게 시작
CLEAR Main

# 1. 페이지 제목
ADD Alert TO Main AS pageTitle WITH variant="primary", text="📊 주요 지표", dismissible=false

# 2. KPI 카드들 (제목 다음)
ADD Card TO Main AS kpi1 AFTER pageTitle WITH title="총 사용자", body="1,234명", icon="bi-people-fill"
ADD Card TO Main AS kpi2 INSIDE kpi1 WITH title="신규 가입", body="56명", icon="bi-person-plus-fill"


