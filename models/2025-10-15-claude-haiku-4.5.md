# Claude Haiku 4.5

> 기존의 짧은 분류·추출 작업

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2025-10-15 | `claude-haiku-4-5` | $1 / $5 | 200K / 64K | 미지원 (API 기본) |

## 언제 쓰나

기존의 짧은 분류·추출 작업. Claude Code에서 선택할 수 있는 모델은 계정에 따라 다르다.

## 설정

`claude --model claude-haiku-4-5` · API 기본값과 앱 설정을 구분한다.

## 작업별 프롬프트

| 작업 | 요청 예시 (내 판단) |
|---|---|
| 분류 | 허용 라벨과 경계 사례를 줄게. 어느 쪽도 아니면 기타로 표시해. |
| 추출 | 원문에 있는 값만 고정된 키로 반환해. |

## 프롬프트 요령

effort를 지정하지 않는다. 5.5의 effort 설정을 전달하지 않는다. 200K 문맥에 맞춰 긴 자료는 문서 단위로 나눈다.

## 주의할 점

다른 버전의 설정을 그대로 적용하기 전에 지원 여부를 확인한다.

## 출처

[모델 사양](https://platform.claude.com/docs/en/models/overview) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [출시 기록](https://platform.claude.com/docs/en/release-notes/overview)
