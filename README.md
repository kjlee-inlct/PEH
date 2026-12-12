# PEH — Pi Engineering Harness

Pi Agent의 경량 구조를 유지하면서 업무 초기화, 프로젝트 탐색, 계획, TODO 및 검증을 지원하는 확장 패키지.

## v0.1.0 (개발판)
- 사용자 요청 시 업무 수행 지침 자동 주입
- 구조화된 업무 목표 및 TODO 등록 도구
- TODO 상태 조회 및 갱신, 터미널 위젯
- 업무 종료 시 미완료 항목 알림
- 업무 초기화 Skill

## 설치 및 시험
Pi가 설치된 환경에서:
```sh
git clone https://github.com/kjlee-inlct/PEH.git
cd PEH
node --test tests/*.test.mjs
pi -e ./extensions/index.ts
```
패키지 설치 후보: `pi install git:github.com/kjlee-inlct/PEH`.
실제 Pi 런타임 연동은 아직 검증되지 않았습니다. 현재 업무 상태는 메모리 기반이며 세션 영속화 및 강제 실행 게이트는 미구현입니다.
설계: [ARCHITECTURE](docs/ARCHITECTURE.md), [ROADMAP](docs/ROADMAP.md), [HANDOFF](docs/SESSION-HANDOFF.md).

## 개발 재개 및 영구 문서
어떤 에이전트든 [AGENTS.md](AGENTS.md)와 [CURRENT.md](CURRENT.md), [task.md](task.md)에서 시작한다. 현재는 오픈소스 소스 분석 및 채택 판단을 먼저 진행한다. [연구 인덱스](docs/research/INDEX.md), [요구사항](docs/REQUIREMENTS.md), [구현/검증 현황](docs/IMPLEMENTATION-STATUS.md), [문서 표준](docs/DOCUMENTATION-STANDARD.md)을 참조한다.
