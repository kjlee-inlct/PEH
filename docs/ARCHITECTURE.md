# 아키텍처
Pi Core → Extension 이벤트/도구 → 업무 상태 Core → UI. Skill은 모델의 절차 지침이며 강제 정책과 구분한다.
v0.1: before_agent_start 지침 주입, session_start 초기화, agent_end 미완료 경고, 계획/TODO 도구. 모델의 자율 호출에 의존한다.
향후: 요구사항 구조화, 복잡도/위험도 분리, 상태 머신, 재계획, 검증 증거, 세션 복원, 독립 검토, 순차 Subagent.
보안: Hook은 샌드박스가 아니다. 명령 실행 제한과 OS 격리는 별도 설계한다.
참조: https://docs.pi.dev/latest/extensions

## 조사 이후 검토할 설계 후보
Pi Extension/Hook → PEH Runtime → Task Intake → Adaptive Workflow → Discovery/Planning/Task State → Execution Coordinator → Tools/Skills/Subagents → Verification/Review → Completion Gate → Persistence.
이는 책임 분리 초안이며 개별 프로세스나 추가 LLM 호출을 의미하지 않는다. 단일 Extension 내 작은 모듈로 시작하는 방향을 검토한다. 공식 API와 외부 후보 분석 후 채택 여부를 결정한다. 현재 실제 구현은 위 v0.1 설명에 한정된다. 요구사항: REQUIREMENTS.md, 결정: DECISIONS.md, 연구: research/INDEX.md.
