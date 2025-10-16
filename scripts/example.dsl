# 예시 DSL 스크립트
ADD Navbar TO Navbar WITH brand="Store", links="Home,주문,설정"
REPLACE Hero WITH Jumbotron(title="대시보드", subtitle="오늘의 지표")
GROUP 2 IN Main USING [
  Card WITH title="신규 주문" body="1,240" icon="bi-cart" ;
  Card WITH title="매출" body="₩32.4M" icon="bi-currency-won"
]
ADD Table TO Main WITH striped=true, hover=true, headers="주문ID,고객,금액,상태", rows=8
