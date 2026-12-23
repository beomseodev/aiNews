# Claude Opus 5.6

> 복잡한 코딩과 긴 작업의 기본값. Opus 5.5와 가격이 같고, effort는 `medium`에서 시작하면 된다.

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|
| 2026-12-21 | `claude-opus-5-6` | $4 / $20 | 1M / 128K | `low`~`max`, 기본 `medium` |

## 언제 쓰나

- **쓸 때:** 여러 파일에 걸친 구현·리팩터링, 원인을 모르는 버그, 설계, 긴 문서 작업
- **Sonnet 5.6으로 내릴 때:** 할 일과 범위가 이미 분명한 수정
- **Fable 5.2로 올릴 때:** `xhigh`나 `max`로도 부족한 어려운 문제, 몇 시간씩 이어지는 작업
- **새로 잘하는 것:** 코드로 만드는 3D 장면·시뮬레이션·애니메이션 설명 자료, 물리적 부품이 어떻게 맞물려 움직이는지에 대한 추론

## 설정

Claude Code:

```text
/model opus        # Opus 5.6 (Enterprise와 일부 클라우드는 다를 수 있음)
/model opusplan    # 계획은 Opus, 실행은 Sonnet
/effort high
```

| effort | 쓰임 |
|---|---|
| `low` | 짧은 문답, 이름 변경, 작은 수정 |
| `medium` | 일상적인 개발 작업 (시작점) |
| `high` | 버그 수정, 검증과 예외 상황이 중요한 작업 |
| `xhigh` / `max` | 어려운 문제. 토큰을 많이 쓰고 `max`는 과하게 생각할 수 있다 |

한 번만 깊게 생각하게 하려면 프롬프트에 `ultrathink`를 넣는다.

## 작업별 프롬프트

"(공식)"이 없는 문구와 effort 배정은 내 판단이다.

| 작업 | effort | 요청에 넣을 것 |
|---|---|---|
| 버그 수정 | `high` | 증상과 재현 방법. "먼저 재현하고 원인을 찾은 뒤 고쳐. 같은 원인이 있는 다른 곳도 확인하고 테스트 결과를 보여줘." |
| 기능 구현 | `medium` | 완료 조건과 재사용할 코드. "시작 전에 계획을 한두 문장으로 말해줘." (공식) |
| 설계 | `high` | 규모와 제약. "추천안 하나와 이유, 포기한 점을 알려줘. 코드는 아직 쓰지 마." |
| 문서·웹 조사 | `medium` | 답을 원하는 질문. "좁은 검색어로 필요한 부분만 읽고, 못 찾았을 때만 넓혀." (공식) |
| 웹페이지·그림·3D | `medium` | 용도와 분위기. "시각적으로 더 보기 좋게 만들어줘." (공식. 출력 토큰이 15~40% 늘고 오래 걸린다) |

## 프롬프트 요령

Opus 5.5에서 잘 되던 프롬프트는 그대로 쓰고, 아래 현상이 보일 때만 한 줄을 추가한다. 공식 가이드는 API로 만든 앱을 위한 것이라, Claude Code에 기본으로 넣어 둘 필요는 없다고 밝힌다. 영어 공식 문구를 우리말로 줄인 것이다.

| 현상 | 추가할 문구 |
|---|---|
| 계획을 말하지 않고 바로 작업한다 | "시작하기 전에 무엇을 할지 한두 문장으로 말해줘." |
| 글이 너무 짧아 내용이 빠진다 | "분량 목표를 두지 말고, 요점을 빼서 줄이지 마." |
| 조사할 때 자료를 너무 많이 읽는다 | "좁은 검색어로 필요한 부분만 읽고, 못 찾았을 때만 넓혀." (코딩에는 권장하지 않음) |
| 숫자만 물었을 때 계산이 틀린다 | "답하기 전에 단계별로 계산해." |
| 사소한 일로 자꾸 멈춘다 | "사소한 부작용은 멈추지 말고 끝낸 뒤 보고해. 심각한 피해가 날 수 있을 때만 먼저 물어봐." |

- **문체 규칙을 점검한다.** "문법을 희생해서라도 간결하게" 같은 규칙을 글자 그대로 따라서 글이 읽기 어려워진다. `CLAUDE.md`와 메모리 파일도 확인한다.
- **시간 견적은 모델이 직접 한다는 가정이다.** 사람이 할 일이면 그렇게 말하고 일정을 요청한다.

## 주의할 점

- **Fast mode:** Anthropic API와 구독 요금제에서는 아직 일반 제공되지 않는다. Claude Code에서 `/fast`를 켜면 새 세션이 Opus 5.5로 시작할 수 있고, 요금은 구독 사용량과 별도인 usage credits에서 나간다.
- **데이터 보관:** 30일 보관이 필수다. 무보관(ZDR) 계약 조직은 별도 자격이 없으면 쓸 수 없다.
- **API로 쓸 때 5.5에서 달라진 점:**
  - 대화 기록의 앞부분(시스템 프롬프트, 도구, 이전 메시지)을 고친 뒤 thinking 블록을 돌려보내면 기본적으로 400 오류가 난다. 기록은 뒤에 덧붙이기만 한다.
  - 구조화 출력이 `schema_enforcement_failed`로 끝날 수 있다. JSON을 읽기 전에 `stop_reason`을 확인한다.
  - `nullable` 같은 비표준 스키마 키워드는 400 오류가 난다.
  - 배치 300K 출력을 지원하지 않는다.
  - 기존 코드는 Claude Code에서 `/claude-api migrate`로 옮길 수 있다.

## 출처

- [What's new in Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6)
- [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)
- [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)
- [Claude Code 모델 설정](https://code.claude.com/docs/en/model-config), [Fast mode](https://code.claude.com/docs/en/fast-mode)
