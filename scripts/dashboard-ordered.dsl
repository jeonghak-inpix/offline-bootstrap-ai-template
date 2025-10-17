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
ADD Card TO Main AS kpi2 AFTER kpi1 WITH title="신규 가입", body="56명", icon="bi-person-plus-fill"
ADD Card TO Main AS kpi3 AFTER kpi2 WITH title="오늘 방문", body="345명", icon="bi-eye-fill"
ADD Card TO Main AS kpi4 AFTER kpi3 WITH title="총 매출", body="₩1,230,000", icon="bi-cash-stack"

# 3. 테이블 섹션 제목 (kpi4 다음)
ADD Alert TO Main AS tableHeader AFTER kpi4 WITH variant="secondary", text="📋 최근 주문 내역"

# 4. 테이블 필터 (테이블 제목 다음)
ADD Badge TO Main AS filterAll AFTER tableHeader WITH text="전체", variant="primary"
ADD Badge TO Main AS filterPending AFTER filterAll WITH text="대기중", variant="warning"
ADD Badge TO Main AS filterComplete AFTER filterPending WITH text="완료", variant="success"

# 5. 데이터 테이블 (필터 다음)
ADD Table TO Main AS orderTable AFTER filterComplete WITH headers="주문ID,고객명,금액,상태", rows=10, striped=true, hover=true

# 6. 페이지네이션 (테이블 다음)
ADD Pagination TO Main AS tablePagination AFTER orderTable WITH pages=5

# 7. 액션 버튼 (페이지네이션 다음)
ADD Button TO Main AS btnExport AFTER tablePagination WITH text="Excel 내보내기", variant="success"
ADD Button TO Main AS btnRefresh AFTER btnExport WITH text="새로고침", variant="secondary"

# 결과 순서:
# pageTitle → kpi1 → kpi2 → kpi3 → kpi4 
# → tableHeader → filterAll → filterPending → filterComplete 
# → orderTable → tablePagination → btnExport → btnRefresh

