# PEH 개발 Task — 단일 업무 원장

상태: TODO / IN_PROGRESS / BLOCKED / DONE / CANCELLED. DONE은 각 수용 조건과 증거가 충족된 경우만 허용한다. 체크박스는 DONE과 일치해야 한다. 구현과 시험의 판정은 별도 관리한다. 순서 변경은 docs/DECISIONS.md에 이유를 남긴다.

## P0 — 기준 확보 및 오픈소스 조사
- [x] P0.0 기존 PEH 기준 소스·문서·main 확인 (DONE; 기준 681d9182080f02cfd9dc1e37dafb9bfe540e38d4)
- [ ] P0.1 Pi 공식 Core/API/Package/Skill/Session 예제 분석 및 지원 버전 고정 (IN_PROGRESS; research/01-PI-CORE.md)
- [ ] P0.2 pi-muselinn-harness 소스 분석 (TODO)
- [ ] P0.3 pi-better-harness 소스 분석 (TODO)
- [ ] P0.4 Kilo Code 최초 요청 및 계획·도구·권한 흐름 분석 (TODO)
- [ ] P0.5 OpenCode 요청 처리·컨텍스트·세션 분석 (TODO)
- [ ] P0.6 pi-tasks 두 후보 및 pi-todotools 비교 (TODO)
- [ ] P0.7 Taskplane, pi-long-task, pi-agent-harness 분석 (TODO)
- [ ] P0.8 agent-workflow, Forge, maplezzk/pi-extensions 분석 (TODO)
- [ ] P0.9 planning-with-files-skills 및 세션 복원 비교 (TODO)
- [ ] P0.10 라이선스·의존성·유지보수·플랫폼·Pi 버전 비교 (TODO)
- [ ] P0.11 기능 매트릭스, 직접 채택/조합/부분 재사용/독립 구현 비교 (TODO)
- [ ] P0.12 아키텍처 및 로드맵 재검토, 채택 결정 기록 (TODO)

P0.1~P0.9 각각의 완료 조건: 실제 저장소 존재·기준 SHA·라이선스 확인, 관련 파일/심볼과 호출 흐름 분석, 근거 링크, 장단점·미확인 사항·PEH 적용 판단을 docs/research/에 기록. 접근 실패는 BLOCKED, 후보 설명만으로 DONE 금지. P0.10~12는 비교표와 결정 근거 및 변경 범위 문서화가 수용 조건이다. P1 이후 구현은 P0.12 결과에 따라 조정하되 기존 목표 삭제 금지.

## P1 — 기존 구현 검증
- [ ] P1.1 Package Manifest, TypeBox, import, 이벤트/Tool/Widget API 및 Skill 경로 확인
- [ ] P1.2 기존 Node 시험 재실행, 실패 재현 및 결함 수정
- [ ] P1.3 CPU CI 구성 및 실제 결과 확인
- [ ] P1.4 고정 Pi 버전 Extension 로딩, Tool Calling, UI 스모크 시험
- [ ] P1.5 설치/호환성/검증 기록 갱신

수용: 소스 변경과 시험 증거를 분리하고 정확한 버전·SHA·실행 명령·결과를 기록한다. 환경 부족은 BLOCKED 또는 NOT_RUN으로 유지한다.

## P2 — Task Intake Engine (v0.1)
- [ ] P2.1 신규/후속/단순 질의/분석/변경/검증 업무의 의미 판단 계약
- [ ] P2.2 복잡도와 위험도 독립 분류, 탐색/계획/검증 수준 결정
- [ ] P2.3 구조화된 intake Core 및 Tool/Hook 통합
- [ ] P2.4 활성 업무 보호, 단순 질의 우회, 추가 요청 처리 회귀시험
수용: 별도 분류 LLM 호출 없이 의미 판단을 위임하고 Core에서 입력 및 절차를 검증한다. 키워드 단독 확정 금지.

## P3 — 구조화된 업무 정보 (v0.1~0.2)
- [ ] P3.1 ID·목표·유형·복잡도·위험도·범위·제약·금지·가정·미확인·선행조건·완료조건·검증방법·Skill·상태·시간 필드 계약
- [ ] P3.2 기존 TODO와의 호환성·입력 검증·시험
- [ ] P3.3 계획 변경·취소·재계획 및 상태 머신 (v0.2)

## P4 — 적응형 실행 절차
- [ ] P4.1 Level 0~3 절차 결정 및 최소 개입
- [ ] P4.2 상태 전이·재계획·검증 무효화·재시도 제한
- [ ] P4.3 고위험 업무 별도 승인 정책 설계 (실제 강제는 v0.7)

## P5 — Kilo 스타일 초기 행동 통합 검증
- [ ] P5.1 프로젝트/환경/규칙/관련 코드·시험의 필요한 범위 탐색
- [ ] P5.2 요구사항·변경 영향·가정·미확인·작업 분해·TODO·완료조건 통합
- [ ] P5.3 최초/후속/추가/복원 입력별 행동 검증 (복원은 v0.5 의존)
- [ ] P5.4 단순 업무 개입 및 토큰 비용 평가

## 후속 버전
- [ ] P6 v0.3 탐색/Context Engineering/동적 Skill
- [ ] P7 v0.4 검증 증거 및 완료 Gate, 독립 검토
- [ ] P8 v0.5 세션 영속화·복원·압축 후 상태 복구
- [ ] P9 v0.6 순차 Subagent 및 컨텍스트 격리
- [ ] P10 v0.7 권한·승인·정책
- [ ] P11 v0.8 Adaptive Workflow 완성
- [ ] P12 v0.9 Windows/Linux·Provider·로컬 LLM 호환성 및 성능
- [ ] P13 v1.0 설치 패키지 및 안정 릴리스 수용

각 후속 Task 착수 전 세부 항목과 수용 조건을 추가한다. P3~P5는 초기 기능과 후속 버전 의존 항목을 분리해 기록한다. 릴리스 범위 확장은 결정 기록 및 수용 기준 변경을 요구한다.
