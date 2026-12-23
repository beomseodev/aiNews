# Claude Opus 5.5

> 오래 걸리는 코드 변경과 지식 작업

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2026-09-22 | `claude-opus-5-5` | $4 / $20 | 1M / 128K | medium (API 기본) |

## 언제 쓰나

오래 걸리는 코드 변경과 지식 작업. Claude Code에서 선택할 수 있는 모델은 계정에 따라 다르다.

## 설정

`claude --model claude-opus-5-5` · API 기본값과 앱 설정을 구분한다.

## 작업별 프롬프트

| 작업 | 요청 예시 (내 판단) |
|---|---|
| 마이그레이션 | 외부 계약을 유지하면서 호출부를 옮기고 단계마다 호환성 테스트를 실행해. |
| 원인 분석 | 각 가설을 반증할 테스트와 실제 결과를 짝지어 줘. |

## 프롬프트 요령

API 기본 effort은 `medium`이다. 적응형 사고를 끌 수 없다. 5.6과 기본값은 같아도 같은 작업으로 다시 비교한다.

## 주의할 점

다른 버전의 설정을 그대로 적용하기 전에 지원 여부를 확인한다.

## 출처

[모델 사양](https://platform.claude.com/docs/en/models/overview) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [출시 기록](https://platform.claude.com/docs/en/release-notes/overview)
