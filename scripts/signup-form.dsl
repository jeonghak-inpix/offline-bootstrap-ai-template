# 회원가입 폼
# Form + Card + Alert + Button 조합

# 네비게이션
ADD Navbar TO Navbar WITH brand="MyApp", links="홈,로그인,회원가입"

# 히어로
REPLACE Hero WITH Jumbotron(title="회원가입", subtitle="새로운 계정을 만드세요")

# 안내 메시지
ADD Alert TO Main WITH text="환영합니다! 아래 정보를 입력하여 가입하세요.", variant="info", dismissible=true

# 회원가입 폼을 카드로 감싸기
ADD Card TO Main AS signupCard WITH title="회원 정보 입력", mx=auto, my=4, class="shadow" 

# 카드 안에 폼 추가
ADD Form TO Main INSIDE signupCard WITH fields="이름,이메일,비밀번호,비밀번호확인", submitText="가입하기", submitVariant="success"

# 폼 아래 추가 버튼들
ADD ButtonGroup TO Main INSIDE signupCard WITH buttons="Google로 가입,Facebook으로 가입", variant="outline-primary", class="gap-2 w-100"

# 약관 동의 체크박스 (Alert로 표시)
ADD Alert TO Main INSIDE signupCard WITH text="✓ 이용약관 및 개인정보처리방침에 동의합니다", variant="light", class="text-muted small"

# 이미 계정이 있으신가요?
ADD Alert TO Main WITH text="이미 계정이 있으신가요? 로그인", variant="secondary", class="text-center", my=3

