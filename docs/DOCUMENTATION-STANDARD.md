# 영구 문서 및 에이전트 인수인계 표준

## 진입 및 권위
AGENTS.md는 모든 에이전트의 진입점이다. 최신 원격 브랜치/PR/커밋과 작업 브랜치 문서를 확인하고 로컬 변경을 보호한다. 사용자 최신 지시 및 승인 범위를 우선하며 충돌은 기록한다. 대화 기억은 증거를 대체하지 않는다.

| 문서 | 단일 책임 |
|---|---|
| AGENTS.md | 공통 개발 규칙 및 읽기 순서 |
| task.md | Task ID, 순서, 상태, 수용 조건 |
| CURRENT.md | 현재 Task, 브랜치, 재개 위치 |
| README.md | 프로젝트 소개와 사용법 |
| docs/REQUIREMENTS.md | 사용자 목표와 제약 |
| docs/ARCHITECTURE.md | 현재 구조 및 설계 방향 |
| docs/ROADMAP.md | 버전별 목표 |
| docs/IMPLEMENTATION-STATUS.md | 구현/시험/수용 판정 |
| docs/DECISIONS.md | 설계·채택 결정 및 이유 |
| docs/GIT-WORKFLOW.md | Git/PR/CI 정책 |
| docs/SESSION-HANDOFF.md | 다음 에이전트의 실행 체크포인트 |
| docs/SESSION-LOG.md | 시간순 작업 기록(누적) |
| docs/research/INDEX.md | 외부 연구 인덱스 |
| docs/tasks/<Task>/implement_plan.md | 단계별 작업 및 검증 계획 |
| CHANGELOG.md | 변경 이력 |

## 작업 절차
1. Git 상태 확인 및 현재 Task 수용 기준 검토.
2. 해당 implement_plan 갱신: 목표/범위/비범위/기준 SHA/파일/검증/위험/체크포인트.
3. 작업 후 실제 증거 기록. 소스 변경, 시험 작성, 실행, 운영 수용을 분리한다.
4. task.md, CURRENT.md, 관련 설계 및 상태 문서, SESSION-HANDOFF, SESSION-LOG, CHANGELOG를 같은 작업 단위에서 정합되게 갱신.
5. Git 커밋/PR 반영 여부와 CI를 확인하고 재개 위치를 명확히 한다.

완료/차단/미실행 항목을 임의 삭제하지 않는다. 변경된 결정은 이전 근거를 보존한다. 상세 분석은 연구 인덱스와 별도 문서로 나누고 문서마다 목적·기준 SHA·근거·한계·결론을 명시한다. 빈 분석 파일을 완료된 결과로 취급하지 않는다. 비밀·개인 경로·비공개 로그는 저장하지 않는다. 동일 내용을 여러 원장에 복제하지 말고 링크로 연결한다.

시험 판정: PASS/FAIL/NOT_RUN/BLOCKED/NOT_APPLICABLE. PASS에는 명령, 환경, 대상 SHA 또는 소스 동일성, 종료 코드와 출력 요약/CI 링크를 요구한다. 코드 리뷰는 시험과 별개다. 독립 리뷰와 자체 리뷰를 구분한다.
