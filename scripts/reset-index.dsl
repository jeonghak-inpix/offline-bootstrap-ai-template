# index.html 초기화 및 재구성
# 기존 중복 컴포넌트 제거 후 깨끗하게 재구성

# 모든 슬롯 완전히 비우기
CLEAR Navbar
CLEAR Hero
CLEAR Main

# 새로운 구조로 재구성
ADD Navbar TO Navbar WITH brand="Bootstrap AI", links="홈,기능,문서,GitHub"

REPLACE Hero WITH Jumbotron(title="Bootstrap AI Template", subtitle="자연어로 Bootstrap 페이지를 생성하세요")

# 메인 콘텐츠
ADD Alert TO Main WITH variant="info", text="이 페이지는 DSL로 생성되었습니다", dismissible=true

GROUP 3 IN Main USING [
  Card WITH title="20개 컴포넌트", body="Navbar, Card, Alert, Modal 등", icon="bi-puzzle-fill" ;
  Card WITH title="7가지 AI", body="Cursor, Ollama, OpenAI, Claude, Gemini", icon="bi-robot" ;
  Card WITH title="완전 자동화", body="자연어 → DSL → HTML", icon="bi-lightning-fill"
]

ADD Table TO Main WITH headers="기능,설명,상태", rows=5, striped=true, hover=true

