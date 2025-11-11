# class 속성 데모
# DSL에서 직접 Bootstrap 클래스 지정하기

# 네비게이션
ADD Navbar TO Navbar WITH brand="Class Demo", links="홈,테스트"

# 히어로
REPLACE Hero WITH Jumbotron(title="class 속성 데모", subtitle="원하는 Bootstrap 클래스를 자유롭게!")

# 1. 기본 카드 (class 속성 없음)
ADD Card TO Main WITH title="기본 카드", body="기본 스타일"

# 2. 카드 + 커스텀 클래스
ADD Card TO Main WITH title="Shadow 카드", body="shadow-lg 적용", class="shadow-lg"

# 3. 카드 + 여러 클래스
ADD Card TO Main WITH title="중앙 정렬 카드", body="text-center + shadow", class="text-center shadow"

# 4. spacing + class 조합
ADD Card TO Main WITH title="조합 카드", body="spacing + border", m=3, class="border border-primary"

# 5. Alert + class
ADD Alert TO Main WITH text="중앙 정렬 알림", variant="info", class="text-center"

# 6. Alert + spacing + class
ADD Alert TO Main WITH text="완전 커스텀", variant="success", mt=4, class="text-center shadow-sm"

# 7. Button + class
ADD Button TO Main WITH text="큰 버튼", variant="primary", class="btn-lg w-100"

# 8. Button + spacing + class
ADD Button TO Main WITH text="완전 커스텀 버튼", variant="success", m=2, class="shadow rounded-pill"

# 9. Badge + class
ADD Badge TO Main WITH text="큰 뱃지", variant="danger", class="fs-5"

# 결과:
# - class 속성으로 모든 Bootstrap 클래스 사용 가능
# - spacing 속성과 class 속성 조합 가능
# - 완전한 유연성!

