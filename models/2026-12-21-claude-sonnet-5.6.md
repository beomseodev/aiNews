# Claude Sonnet 5.6

> 범위가 분명한 작업을 Opus의 절반 가격에 처리한다. 기본 effort가 `high`에서 `medium`으로 내려갔으니 5.5에서 옮길 때 확인한다.

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2026-12-21 | `claude-sonnet-5-6` | $2 / $10 | 1M / 128K | `low`~`max`, 기본 `medium` |

## 언제 쓰나

- **쓸 때:** 원인을 아는 버그 수정, 정해진 코드 생성, 데이터 분석, 글 작성, Opus가 세운 계획의 실행
- **Opus 5.6으로 올릴 때:** 할 일을 먼저 파악해야 하거나 여러 부분이 얽힌 작업
- **Haiku 5.5로 내릴 때:** 분류·추출처럼 단순하고 양이 많은 작업

## 설정

Claude Code:

```text
/model sonnet
/effort medium
```

- `medium`에서 시작한다. 5.5의 기본값과 같은 이름의 단계를 쓰려면 `high`를 직접 지정한다.
- 낮은 단계에서는 자기 결과를 덜 검증한다. 테스트 실행을 프롬프트에 명시한다.
- `max`는 토큰을 훨씬 많이 쓰고도 결과가 나아지지 않을 수 있으니 다른 단계를 먼저 시험한다.

## 프롬프트 요령

현상이 보일 때만 추가한다. 영어 공식 문구를 우리말로 줄인 것이다.

| 현상 | 추가할 문구 |
|---|---|
| 자꾸 멈춰서 묻는다 | "불분명한 세부 사항은 가장 합리적인 쪽으로 정하고 계속해. 무엇을 골랐는지만 알려줘. 위험하거나 되돌리기 어려운 단계만 먼저 물어봐." |
| 시키지 않은 것까지 고친다 | "요청을 완전히 해결하는 가장 작은 변경만 해. 다른 개선은 제안만 해." |
| 최종 보고에서 중요한 내용이 빠진다 | "변경한 것 전부와 실패한 것, 가정한 것, 테스트하지 않은 것을 보고해." |
| 웹 조사가 끝나지 않는다 | "각 질문에 좋은 출처가 하나씩 있으면 답을 써. 이미 확인한 사실을 다시 확인하지 마." |

형식 규칙을 매우 엄격하게 따른다. "마크다운을 최소화해" 같은 예전 규칙이 있으면 목록이 거의 사라질 수 있다.

## 주의할 점

- **thinking을 끌 수 없다.** 5.5의 `between_tools` 설정은 400 오류가 난다. 빠른 응답이 필요하면 `low`를 쓰고, 그래도 느리면 Sonnet 5.5나 Haiku 5.5를 검토한다.
- **Opus 5.6에서 대화 중간에 옮기면 추론 기록이 이어지지 않는다.** 반대 방향(Sonnet 5.6 → Opus 5.6)은 이어진다.
- **API 변경:** 대화 기록 수정 오류, `schema_enforcement_failed`, 비표준 스키마 키워드 오류는 [Opus 5.6](2026-12-21-claude-opus-5.6.md#주의할-점)과 같다.

## 출처

- [What's new in Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6)
- [Prompting Claude Sonnet 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6) (Claude Code 내장 `claude-api` 스킬의 요약본으로 확인)
- [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)
