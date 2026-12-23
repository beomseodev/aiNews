# Claude Sonnet 5.5

> 정해진 범위의 구현과 리뷰

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2026-09-28 | `claude-sonnet-5-5` | $2 / $10 | 1M / 128K | high (API 기본) |

## 언제 쓰나

정해진 범위의 구현과 리뷰. Claude Code에서 선택할 수 있는 모델은 계정에 따라 다르다.

## 설정

`claude --model claude-sonnet-5-5` · API 기본값과 앱 설정을 구분한다.

## 작업별 프롬프트

| 작업 | 요청 예시 (내 판단) |
|---|---|
| 기능 구현 | 이 이슈의 수용 조건별로 구현하고 해당 테스트를 연결해. |
| 리뷰 | 변경된 동작 중 재현 가능한 회귀만 위치와 함께 적어줘. |

## 프롬프트 요령

API 기본 effort은 `high`이다. 5.6은 API 기본값이 medium이다. 이전 결과를 비교할 때 effort를 명시한다.

## 주의할 점

다른 버전의 설정을 그대로 적용하기 전에 지원 여부를 확인한다.

## 출처

[모델 사양](https://platform.claude.com/docs/en/models/overview) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [출시 기록](https://platform.claude.com/docs/en/release-notes/overview)
