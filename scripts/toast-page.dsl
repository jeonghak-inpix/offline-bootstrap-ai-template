# Toast 알림 페이지
# Toast 컴포넌트를 사용한 알림 시스템

# 네비게이션
ADD Navbar TO Navbar WITH brand="Toast Demo", links="홈,알림,설정"

# 히어로
REPLACE Hero WITH Jumbotron(title="Toast 알림 테스트", subtitle="버튼을 클릭하여 알림을 확인하세요")

# Toast 알림 3개 (다양한 스타일)
ADD Toast TO Main WITH id="success", title="성공", text="작업이 성공적으로 완료되었습니다", icon="bi-check-circle-fill", trigger="성공 알림 보기", triggerVariant="success"

ADD Toast TO Main WITH id="warning", title="경고", text="주의가 필요합니다", icon="bi-exclamation-triangle-fill", time="방금 전", trigger="경고 알림 보기", triggerVariant="warning"

ADD Toast TO Main WITH id="info", title="정보", text="새로운 업데이트가 있습니다", icon="bi-info-circle-fill", trigger="정보 알림 보기", triggerVariant="info"

# 설명 카드
ADD Card TO Main WITH title="Toast 알림이란?", body="Bootstrap Toast는 가볍고 쉽게 커스터마이징 가능한 알림 메시지입니다. 모바일 푸시 알림과 비슷한 UI를 제공합니다."

