# 아키텍처
Pi Core → Extension 이벤트/도구 → 업무 상태 Core → UI. Skill은 모델의 절차 지침이며 강제 정책과 구분한다.
v0.1: before_agent_start 지침 주입, session_start 초기화, agent_end 미완료 경고, 계획/TODO 도구. 모델의 자율 호출에 의존한다.
향후: 요구사항 구조화, 복잡도/위험도 분리, 상태 머신, 재계획, 검증 증거, 세션 복원, 독립 검토, 순차 Subagent.
보안: Hook은 샌드박스가 아니다. 명령 실행 제한과 OS 격리는 별도 설계한다.
참조: https://docs.pi.dev/latest/extensions
