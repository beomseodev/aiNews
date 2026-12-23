# aiNews

새 AI 모델이 나올 때마다 **"그래서 어떻게 쓰면 되나"**를 정리하는 노트.

가격은 100만 토큰당 USD(입력 / 출력), 표준 요금 기준. 마지막 확인: **2026-12-23**

## 지금 뭘 쓰면 되나

| 상황 | Claude | OpenAI | Gemini |
|---|---|---|---|
| 가장 어렵고 오래 걸리는 작업 | [Fable 5.2](models/2026-11-09-claude-fable-5.2.md) ($8 / $40) | [GPT-6.3 Astra](models/2026-12-11-gpt-6.3-astra.md) ($8 / $40) | Gemini 4 Carbon ($4 / $20) |
| 복잡한 코딩·설계 | **[Opus 5.6](models/2026-12-21-claude-opus-5.6.md)** ($4 / $20) | GPT-6.3 Astra | Gemini 4 Neon ($3 / $15) |
| 범위가 분명한 일상 작업 | [Sonnet 5.6](models/2026-12-21-claude-sonnet-5.6.md) ($2 / $10) | GPT-6.2 Sol ($2 / $10) | [Gemini Helium](models/2026-12-18-gemini-helium.md) ($1.5 / $7.5) |
| 분류·추출 같은 대량 처리 | [Haiku 5.5](models/2026-10-07-claude-haiku-5.5.md) ($0.1 / $0.5, 입력 10만 토큰 초과 시 $0.5 / $2.5) | GPT-6 Luna ($0.1 / $0.5) | Gemini 3.5 Flash-Lite ($0.3 / $2.5) |

각 회사의 공식 추천을 같은 상황끼리 묶은 표다. 회사 간 성능을 직접 비교한 결과가 아니다.

## 모델이 바뀌어도 통하는 원칙

1. **모델을 바꾸기 전에 effort(추론 강도)부터 조절한다.** 같은 이름의 단계라도 모델마다 생각하는 양이 다르므로, 새 모델에서는 다시 맞춘다.
2. **예전 모델용 지시문을 덜어낸다.** 형식·말투·"생각을 줄여라" 같은 지시는 새 모델에서 역효과가 나기 쉽다. 한 번에 하나씩 지우며 비교한다.
3. **완료 조건과 검증 방법을 적는다.** "고쳐줘"보다 "고치고 테스트를 돌려 결과를 보여줘"가 낫다.
4. **계획은 상위 모델, 실행은 하위 모델.** Claude Code의 `opusplan`이 이 방식이다.
5. **바꿀지는 내 작업으로 판단한다.** 최근에 실제로 했던 작업 2~3개를 새 모델에 그대로 시켜 본다.

## 모델별 노트

| 출시일 | 모델 | 한 줄 결론 |
|---|---|---|
| 2026-12-21 | [Claude Opus 5.6](models/2026-12-21-claude-opus-5.6.md) | 복잡한 코딩의 기본값. 5.5와 가격이 같다 |
| 2026-12-21 | [Claude Sonnet 5.6](models/2026-12-21-claude-sonnet-5.6.md) | 범위가 분명한 작업용. 기본 effort가 `medium`으로 내려갔다 |
| 2026-12-18 | [Gemini Helium](models/2026-12-18-gemini-helium.md) | 싸고 빠른 범용. 영상·PDF를 다룰 때 유용하다 |
| 2026-12-11 | [GPT-6.3 Astra](models/2026-12-11-gpt-6.3-astra.md) | Codex에서 가장 어려운 작업용. 낮은 effort부터 시작한다 |
| 2026-11-09 | [Claude Fable 5.2](models/2026-11-09-claude-fable-5.2.md) | 몇 시간씩 걸리는 가장 어려운 작업용. Opus로 부족할 때만 쓴다 |
| 2026-10-07 | [Claude Haiku 5.5](models/2026-10-07-claude-haiku-5.5.md) | 단순하고 양이 많은 작업용. 코드를 맡기면 확인 방법을 적는다 |

## 통역 스킬

평소처럼 말하면 Claude Code가 현재 모델의 노트에 맞춰 요청문을 다듬어 보여주고, 승인하면 작업을 시작한다. 질문이나 간단한 요청에는 끼어들지 않는다.

```bash
claude plugin marketplace add beomseodev/aiNews
claude plugin install ainews@ainews
```

- GitHub의 `main`을 읽는다. 자동 업데이트를 켜 두면(`/plugin` → Marketplaces → ainews) PR을 병합한 뒤 자동으로 받아 오고, 다음에 Claude Code를 켤 때 적용된다.
- 바로 받기: `claude plugin marketplace update ainews` 후 `claude plugin update ainews@ainews`
- 이번만 건너뛰기: 요청에 "바로 해"를 붙인다. 이 대화에서 끄기: "통역 꺼".
- 완전히 끄기: `claude plugin disable ainews@ainews`
- 다른 AI용: "이거 코덱스용으로 통역해줘"라고 하면 복사할 요청문만 준다.

규칙은 [SKILL.md](skills/tongyeok/SKILL.md)에 있다.

## 새 모델 추가하기

이 폴더에서 Claude Code를 열고 이렇게 말한다.

> GPT-7 나왔대. 정리해줘.

작성 규칙과 양식은 [CLAUDE.md](CLAUDE.md)에 있다.
