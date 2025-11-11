# 모든 Bootstrap 컴포넌트 테스트
# 29개 컴포넌트 전체 사용 예시

# 네비게이션
ADD Navbar TO Navbar WITH brand="All Components", links="홈,컴포넌트,문서"

# 히어로
REPLACE Hero WITH Jumbotron(title="Bootstrap 모든 컴포넌트", subtitle="29개 컴포넌트 완전 지원!")

# 1. Alert
ADD Alert TO Main WITH text="모든 컴포넌트를 테스트합니다", variant="info", dismissible=true

# 2. Badge
ADD Badge TO Main WITH text="NEW", variant="danger", me=2

# 3. Breadcrumb
ADD Breadcrumb TO Main WITH items="홈,카테고리,페이지"

# 4. Button
ADD Button TO Main WITH text="기본 버튼", variant="primary", me=2

# 5. ButtonGroup (NEW!)
ADD ButtonGroup TO Main WITH buttons="버튼1,버튼2,버튼3", variant="outline-primary", mb=3

# 6. Card
ADD Card TO Main AS card1 WITH title="카드", body="카드 내용", m=3

# 7. Collapse (NEW!)
ADD Collapse TO Main WITH id="collapse1", btnText="펼치기/접기", text="접을 수 있는 내용입니다", mb=3

# 8. Dropdown (NEW!)
ADD Dropdown TO Main WITH text="드롭다운 메뉴", items="메뉴1,메뉴2,메뉴3", variant="secondary", mb=3

# 9. ListGroup
ADD ListGroup TO Main WITH items="항목1,항목2,항목3", mb=3

# 10. Modal
ADD Modal TO Main WITH id="modal1", title="모달", body="모달 내용", btnText="모달 열기"

# 11. NavTabs (NEW!)
ADD NavTabs TO Main WITH tabs="탭1,탭2,탭3", style="tabs", mb=3

# 12. Offcanvas (NEW!)
ADD Offcanvas TO Main WITH id="offcanvas1", title="사이드 패널", body="오프캔버스 내용", btnText="패널 열기", placement="start"

# 13. Pagination
ADD Pagination TO Main WITH pages=5, mb=3

# 14. Placeholder (NEW!)
ADD Placeholder TO Main WITH mb=3

# 15. Popover (NEW!)
ADD Popover TO Main WITH text="팝오버 클릭", title="팝오버 제목", content="팝오버 내용입니다", me=2

# 16. Progress
ADD Progress TO Main WITH value=75, variant="success", mb=3

# 17. Spinner
ADD Spinner TO Main WITH type="border", variant="primary", me=2

# 18. Table
ADD Table TO Main WITH headers="ID,이름,상태", rows=5, striped=true, hover=true

# 19. Toast
ADD Toast TO Main WITH id="toast1", title="토스트", text="알림 메시지", trigger="토스트 보기"

# 20. Tooltip (NEW!)
ADD Tooltip TO Main WITH text="툴팁 호버", title="툴팁 힌트입니다", placement="top", me=2

# 21. Scrollspy (NEW!) - 복잡하므로 별도 페이지 권장
# ADD Scrollspy TO Main WITH items="섹션1,섹션2,섹션3"

# 22. Accordion
ADD Accordion TO Main WITH id="acc1", items="질문1:답변1|질문2:답변2|질문3:답변3"

# 23. Carousel
ADD Carousel TO Main WITH id="car1", images="img1.jpg,img2.jpg,img3.jpg", captions=true

# 결과: 29개 컴포넌트 중 19개 사용
# (Navbar, Jumbotron, Row, Col은 레이아웃 컴포넌트)


