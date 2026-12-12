# PEH 개발 규칙
- 한국어 문서 및 간결한 한국어 커밋 메시지: 아이템:내용 (예: 기능:업무 접수 도구 추가).
- 작업 전 README, docs/ARCHITECTURE.md, docs/SESSION-HANDOFF.md 및 관련 코드 확인.
- Pi Core 수정 금지. 공식 Extension API 우선, 모델/Provider 독립성 유지.
- 단순 질의에 불필요한 계획을 강제하지 않는다. 복합 업무는 목표, 범위, TODO, 검증 조건을 명시한다.
- 구현 전 기존 동작 확인, 변경 후 단위시험/회귀시험. 미실행 시험을 PASS로 기록하지 않는다.
- 사용자 승인 없는 운영 변경, 삭제, 배포 금지. 프롬프트나 Hook을 보안 샌드박스로 간주하지 않는다.
- 변경 시 README, CHANGELOG, 관련 설계 및 인수인계 문서를 갱신한다.
- API 키, 사용자 경로, 비공개 로그 커밋 금지. 기존 변경 보존.

## 모든 에이전트 공통 재개 절차
- 이 파일 → CURRENT.md → task.md → docs/SESSION-HANDOFF.md → docs/IMPLEMENTATION-STATUS.md → 활성 implement_plan.md 순으로 읽고, README/REQUIREMENTS/ARCHITECTURE/ROADMAP 및 해당 연구 문서를 확인한다.
- [문서 표준](docs/DOCUMENTATION-STANDARD.md), [Git 규칙](docs/GIT-WORKFLOW.md), [결정 기록](docs/DECISIONS.md)을 준수한다. 외부 조사 인덱스는 docs/research/INDEX.md.
- Task를 순차 진행하며 실제 근거 없이 DONE/PASS를 표시하지 않는다. 미완료/차단 항목과 기존 분석을 보존한다.
- 작업 종료 시 관련 원장/계획/인수인계/누적 로그를 동기화하고 실제 원격 반영을 확인한다. 대화 기억이나 특정 에이전트 전용 상태에 의존하지 않는다.
