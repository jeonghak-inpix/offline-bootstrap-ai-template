# 간단한 중첩 레이아웃
# Container → 3 Columns → ButtonGroup

ADD Navbar TO Navbar WITH brand="Simple Nested", links="홈,예시"

REPLACE Hero WITH Jumbotron(title="3컬럼 버튼그룹", subtitle="GROUP AS로 ID 지정")

# 3개 div 컬럼 생성 (AS로 ID 지정)
GROUP 3 IN Main USING [
  Card AS col1 WITH title="컬럼 1" ;
  Card AS col2 WITH title="컬럼 2" ;
  Card AS col3 WITH title="컬럼 3"
]

# 이제 각 컬럼에 ButtonGroup 추가 (class="gap-2"로 버튼 간격)
ADD ButtonGroup TO Main INSIDE col1 WITH buttons="A,B", variant="primary", class="gap-2"
ADD ButtonGroup TO Main INSIDE col2 WITH buttons="C,D", variant="success", class="gap-3"
ADD ButtonGroup TO Main INSIDE col3 WITH buttons="E,F", variant="info", class="gap-2"

