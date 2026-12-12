# P0 실행 계획

기준 PEH SHA: 681d9182080f02cfd9dc1e37dafb9bfe540e38d4. 목적: 중복 개발을 피하고 Pi 공식 API에 기반한 채택 결정을 확보한다. 범위: 공개 소스 분석/비교 및 영구 문서. 비범위: 외부 코드 도입, Pi Core 수정, 운영 변경, 배포, 안정 릴리스 선언.

## 현재 체크포인트
P0.0 DONE: main 및 기존 코드/문서 확인. P0.1 TODO: 다음 에이전트는 Pi 공식 저장소의 최신 릴리스/태그/커밋 및 실제 배포 패키지 버전을 먼저 확인한다.

## 순서
1. docs/research/INDEX.md의 P0.1~P0.9를 순차 수행.
2. 각 후보마다 공식 저장소/릴리스/라이선스, 고정 SHA, 관련 파일 및 심볼, 실제 호출 흐름을 확인한다.
3. 상세 문서 작성 및 인덱스 상태 갱신. 분석할 수 없는 부분은 명시한다.
4. P0.10 라이선스·의존성·유지보수·호환성 표 작성.
5. P0.11 기능 매트릭스 및 채택 대안 비교.
6. P0.12 현재 설계/로드맵과 비교해 결정 기록 갱신. 필요 시 Task 재배치 이유 기록.
7. 각 소단계 종료 시 task.md/CURRENT/SESSION-HANDOFF/SESSION-LOG 갱신 후 Git 반영 확인.

## 검증
분석 대상 고정 SHA 및 근거 링크, 실제 파일/함수 증거, 분석 범위, 미검증 사항, 적용 판단을 자체 검토한다. 소스 확인과 실제 시험 결과는 구분한다. 접근 실패는 BLOCKED. P0.12 전 제품 구현을 시작하지 않는다. P1의 기존 코드 재현 시험은 명시적으로 별도 Task로 유지한다.

## P0.1 세부 조사
공식 package.json 및 Extension API 타입·로더·before_agent_start/session_start/agent_end 및 세션 교체/복원 이벤트, registerTool execute 시그니처, TypeBox 의존성, setWidget/appendEntry, Skill/Package 발견 경로, 공식 TODO/plan-mode/subagent 예제를 실제 파일 기준 조사. 최신 태그와 PEH 지원 후보를 구분하고 미확정 사유를 기록한다. 결과: docs/research/01-PI-CORE.md.

## P0.1 체크포인트 (2026-12-12)
Pi v1.10.0 tag SHA 23b38e60d3506a7fefc2b31db65e680f4d7a8350 고정. 주요 API/loader/resource/session 및 예제 소스 검토 일부 완료. research/01-PI-CORE.md의 남은 항목(실제 npm 배포, manifest parser, session/compaction, plan/subagent 상세)부터 진행. P0.1 IN_PROGRESS; P0.2 미착수.
