# index.html 정리 예시
# 기존 중복 컴포넌트를 모두 제거하고 깨끗하게 재구성

# 모든 슬롯 초기화
CLEAR Navbar
CLEAR Hero  
CLEAR Main

# 새롭게 시작
ADD Navbar TO Navbar WITH brand="Clean Page", links="홈,소개,서비스,연락처"

REPLACE Hero WITH Jumbotron(title="깨끗한 페이지", subtitle="새롭게 시작합니다")

# 메인 콘텐츠
ADD Alert TO Main WITH variant="success", text="페이지가 깨끗하게 정리되었습니다!", dismissible=true

GROUP 3 IN Main USING [
  Card WITH title="서비스 1", body="설명", icon="bi-star-fill" ;
  Card WITH title="서비스 2", body="설명", icon="bi-heart-fill" ;
  Card WITH title="서비스 3", body="설명", icon="bi-trophy-fill"
]

ADD Table TO Main WITH headers="항목,설명,상태", rows=5, striped=true, hover=true

