# 오픈소스 연구 인덱스

2026-12-12 정리. 아래는 이전 공개 자료 중심 후보 발굴 결과이며, 현재 세션에서 각 후보의 존재·기능·라이선스·SHA를 독립 검증하지 않았다. P0.1은 IN_PROGRESS, 나머지는 TODO. 기능 설명은 조사 가설이지 검증된 사실이 아니다.

| Task | 후보 및 URL | 분석 목표 | 결과 문서(예정) |
|---|---|---|---|
| P0.1 | https://github.com/earendil-works/pi ; https://docs.pi.dev/latest/extensions | 공식 이벤트·Tool·Widget·Session·Package·Skill·Plan/Subagent 예제 | [01-PI-CORE.md](01-PI-CORE.md) — IN_PROGRESS |
| P0.2 | https://github.com/MuseLinn/pi-muselinn-harness | Goal/Plan/Task/TODO/Hook/Permission/Swarm/Cron/UI 후보 | 02-PI-MUSELINN-HARNESS.md |
| P0.3 | https://github.com/1aboveio/pi-better-harness | Goal/TODO/Review/Sandbox/Background/SSH 후보 | 03-PI-BETTER-HARNESS.md |
| P0.4 | https://github.com/Kilo-Org/kilocode | 최초 요청, 프롬프트, Tool, 업무 위임, 규칙, 권한 | 04-KILO-CODE.md |
| P0.5 | https://github.com/anomalyco/opencode (주소 확인 필요) | Agent/Context/Tool/Session | 05-OPENCODE.md |
| P0.6 | https://github.com/harms-haus/pi-tasks ; https://github.com/Soleone/pi-tasks ; https://github.com/code-yeongyu/pi-todotools | 단계별 Workflow, 저장소 추상화, TODO schema/UI/영속화 | 06-TASK-MANAGEMENT.md |
| P0.7 | https://github.com/HenryLach/taskplane ; https://github.com/thestuntcoder/pi-long-task ; pi-agent-harness (소유자 미확인) | Worker, 업무 분해, 리뷰, 격리, 재시도, Git | 07-TASK-ORCHESTRATION.md |
| P0.8 | https://github.com/cgilldev/agent-workflow ; https://github.com/gyuha/forge ; https://github.com/maplezzk/pi-extensions (주소 확인 필요) | 상태 머신, 체크포인트, 검증, 회고 및 반복 실행 | 08-WORKFLOW-ENGINE.md |
| P0.9 | https://github.com/liulilittle/planning-with-files-skills ; Pi 공식 Session 예제 | 파일 기반 계획, 압축 이후 복구, 상태 저장 | 09-PERSISTENCE.md |
| P0.10 | 위 전체 | 라이선스/의존성/호환성 비교 | 10-LICENSE-COMPARISON.md |
| P0.11~12 | 위 전체 | 기능 매트릭스, 채택 판단, 아키텍처 변경 | FEATURE-MATRIX.md, ADOPTION-DECISIONS.md |

우선 비교 대상: pi-muselinn-harness, Pi 공식 소스, Kilo Code, pi-better-harness, agent-workflow. 이 순서는 이전 대화의 참고 가치 가설이며 실측 순위가 아니다. 후보가 없거나 접근 불가이면 대체 프로젝트를 조사하고 원래 항목과 차단 근거를 보존한다.

## 분석 규칙
- repo URL, 기본 브랜치, 분석 일시, 고정 SHA/tag, 라이선스 파일과 의존성, 근거 permalink를 기록.
- 파일 구조, 핵심 클래스/함수, 호출 흐름, 실제 강제 로직과 모델 지침 구분, 예외/복원/보안 경계 분석.
- 테스트 존재와 실제 실행을 분리. 가능한 경우 환경과 결과 기록.
- 전체 코드를 복제하지 않는다. 라이선스 확인 전 직접 재사용 금지.
- 직접 활용/Extension 조합/부분 재사용/패턴 참고/독립 구현/보류 중 근거 기반 결정.
- 로컬 LLM 비용, 단일 DGX 순차 실행, 플랫폼 및 모델 독립성 평가.
- 분석 파일이 길어지면 하위 파일로 분리하고 이 인덱스에서 추적한다.

## 버전별 참고 매핑 (가설)
v0.1 Kilo/Pi/TODO; v0.2 muselinn/pi-tasks/agent-workflow; v0.3 Kilo/OpenCode; v0.4 better-harness/Taskplane/agent-workflow; v0.5 Pi/planning-with-files; v0.6 Taskplane/long-task; v0.7 muselinn/better-harness; v0.8 Kilo/Forge/pi-tasks; v0.9 Pi/OpenCode; v1.0 Pi Package.
