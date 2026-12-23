# Claude Fable 5.1

> 긴 조사와 여러 단계의 에이전트 작업

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2026-09-01 | `claude-fable-5-1` | $10 / $50 | 1M / 128K | high (API 기본) |

## 언제 쓰나

긴 조사와 여러 단계의 에이전트 작업. Claude Code에서 선택할 수 있는 모델은 계정에 따라 다르다.

## 설정

`claude --model claude-fable-5-1` · API 기본값과 앱 설정을 구분한다.

## 작업별 프롬프트

| 작업 | 요청 예시 (내 판단) |
|---|---|
| 조사 | 주장마다 근거와 반례를 연결하고 결론을 바꿀 불확실성을 적어줘. |
| 장기 구현 | 단계별 통과 조건을 먼저 정하고 중단 시 재개할 위치를 기록해. |

## 프롬프트 요령

API 기본 effort은 `high`이다. 높은 effort에서는 사고와 답변이 출력 한도를 공유한다. 5.2로 옮길 때 강도를 다시 평가한다.

## 주의할 점

다른 버전의 설정을 그대로 적용하기 전에 지원 여부를 확인한다.

## 출처

[모델 사양](https://platform.claude.com/docs/en/models/overview) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [출시 기록](https://platform.claude.com/docs/en/release-notes/overview)
