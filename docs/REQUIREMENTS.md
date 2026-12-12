# PEH 요구사항

## 목표
Kilo Code의 최초 업무 접수 행동을 참고해 Pi의 경량성과 확장성을 유지하는 독립 Engineering Harness를 구성한다. 복제 자체가 목표가 아니다. 기존 공개 구현의 직접 활용, 조합, 패턴 참고, 독립 구현 여부는 P0에서 검토한다.

## 핵심 기능
의도와 신규/후속 업무 판단, 능동 탐색, 규칙 확인, 요구사항·범위·영향·제약 분석, 작업 분해·TODO·실행 계획, 진행 관리, 동적 재계획, 선택적 Skill, Subagent, 검증·회귀시험·완료조건, 세션 연속성과 영구 문서.

## 제약
- Pi Core 수정/Fork 금지. 공식 Extension, Hook, Skill, Tool, Command, UI, Session, 필요 시 SDK/RPC 활용.
- LLM은 의미 추론, Core는 결정론적 검증 및 상태 처리. 프롬프트만으로 필수 정책을 구현하지 않는다.
- 단순 질의에 계획 강제 금지. 불필요한 LLM 호출, 긴 프롬프트, 전체 Skill 로딩, Subagent 남발, 전체 세션 재주입 금지.
- Windows/Linux, 로컬/외부 LLM, OpenAI 호환 API, vLLM/Ollama 지원 목표. SW, FPGA/FW, 연구·데이터·인프라 업무에 범용적이어야 한다.
- DGX Spark GB10 단일 장비 및 Qwen 계열 로컬 모델은 주요 평가 환경이지만 제품 종속성 금지.
- 토큰·Prefill·KV Cache·도구 호출·압축 이후 복구를 평가한다.
- Subagent 향후 기본값: sequential, max_concurrent=1, max_depth=1, recursive_delegation=false, isolated_context=true. 현 기능 아님.
- 운영 변경/삭제/배포는 별도 승인. Hook은 보안 샌드박스가 아니다.
- 라이선스 미확정. 외부 코드 도입 전 해당 라이선스·의존성 확인.
- 안정 버전 도달을 무한 지연시키는 범위 확장을 피한다.

## 적응형 절차 초안
Level 0 ANALYZE → ANSWER; Level 1 DISCOVER → EXECUTE → CHECK; Level 2 DISCOVER → ANALYZE → PLAN → EXECUTE → VERIFY; Level 3 INTAKE → DISCOVER → ANALYZE → PLAN → EXECUTE → VERIFY → REVIEW → PERSIST → COMPLETE. 고위험 여부는 복잡도와 별개다.

## 향후 상태 설계
정상 단계 외 BLOCKED/FAILED/PAUSED/CANCELLED, 전이 조건, 재계획, 증거 무효화, 요구사항 변경, 재개, 압축 복원, 재시도 제한, 승인 및 실제 변경과 상태 일관성. 모든 업무에 전체 단계 강제 금지.

## 완료 기준
실제 구현, 시험 소스, 실행 결과, Mock, 실제 Pi, 실제 로컬 LLM, 운영 수용을 구분한다. TODO 완료 보고는 독립 시험 증거가 아니다.
