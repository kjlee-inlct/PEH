# 구현 및 검증 현황

기준 코드: 681d9182080f02cfd9dc1e37dafb9bfe540e38d4. v0.1.0 개발판.

| 기능 | 소스 상태 | 검증 상태 |
|---|---|---|
| core/task.mjs 목표/TODO 생성·갱신·remaining | 구현 | NOT_RUN (이번 작업) |
| extensions/index.ts session_start, before_agent_start, agent_end | 구현 | NOT_RUN (실제 Pi) |
| peh_plan/status/update 및 Widget | 구현 | NOT_RUN (실제 Pi) |
| skills/task-intake/SKILL.md 및 package.json | 작성 | NOT_RUN (설치/검색) |
| tests/task.test.mjs | 4개 시험 정의 확인 | NOT_RUN (재현 필요) |
| 신규/후속 업무 및 유형·복잡도·위험도 분류 | 미구현 | NOT_RUN |
| 구조화된 업무 계약 및 적응형 절차 | 미구현 | NOT_RUN |
| 상태 머신, 재계획, 계획 변경/취소 | 미구현 | NOT_RUN |
| 검증 증거, 독립 리뷰, 완료 Gate | 미구현 | NOT_RUN |
| 세션 영속화/복원, Subagent, 승인 Gate | 미구현 | NOT_RUN |
| CI | 미구성 | NOT_RUN |
| 실제 Pi/Windows/Linux/로컬 LLM 운영 수용 | 미검증 | NOT_RUN |

이전 대화에서는 Node v22.16.0 4/4 PASS 및 Pi API 소스 수준 확인이 보고되었으나 원본 출력·고정 upstream SHA가 저장소에 없다. 참고 이력으로만 보존하며 검증된 PASS로 승격하지 않는다.

재현 명령: npm test 또는 node --test tests/*.test.mjs. Pi 설치 환경에서 pi --version, pi -e ./extensions/index.ts. 설치 후보: pi install git:github.com/kjlee-inlct/PEH. 실제 호환 버전 및 설치 성공은 아직 확정하지 않았다.

현재 상태는 메모리 기반. 활성 계획 교체 불가, 종료 경고는 강제 완료 Gate가 아님. 모델의 TODO 상태 보고는 시험 통과 증거가 아니다. 운영 환경 변경 없음.

## P0.1 소스 조사 중간 결과
Pi v1.10.0 소스 기준 5인자 execute, TypeBox 및 widget/event API 일치 확인. 런타임 인증 NOT_RUN. Node >=22.19.0 요구; 이전 22.16.0은 Pi 기준 미달. 세부 근거 research/01-PI-CORE.md.
