# 카드-모달 연결 테스트
# 방법: Card에 action과 modal 속성 추가

ADD Navbar TO Navbar WITH brand="Modal Test", links="홈,테스트,문서"

REPLACE Hero WITH Jumbotron(title="카드-모달 테스트", subtitle="카드 버튼을 클릭하면 모달이 열립니다")

# 카드 3개 - 각각 모달과 연결
GROUP 3 IN Main USING [
  Card WITH title=제품D, body=설명입니다, icon=bi-star-fill, action=상세보기, modal=modalA ;
  Card WITH title=제품B, body=설명2입니다, icon=bi-heart-fill, action=상세보기, modal=modalB ;
  Card WITH title=제품C, body=설명3입니다, icon=bi-trophy-fill, action=상세보기, modal=modalC
]

# 모달 3개 (btnText 없음 = 트리거 버튼 생성 안 함, 카드 버튼이 트리거 역할)
ADD Modal TO Main WITH id=modalA, title=제품A상세, body=제품A의 상세 정보입니다, actionText=구매하기
ADD Modal TO Main WITH id=modalB, title=제품B상세, body=제품B의 상세 정보입니다, actionText=구매하기
ADD Modal TO Main WITH id=modalC, title=제품C상세, body=제품C의 상세 정보입니다, actionText=구매하기

