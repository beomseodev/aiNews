# aiNews

편하게 말하면 **지금 쓰는 AI 모델에 맞는 요청문으로 통역**해 주는 Claude Code 플러그인과 Codex 스킬. 통역 규칙은 새 모델이 나올 때마다 공식 문서를 읽고 정리한 모델별 노트에서 나온다.

## 왜 만들었나

- **모델마다 잘 듣는 말이 다르다.** 새 버전이 나오면 권장 effort와 효과적인 문구가 바뀌고, 예전 요령이 역효과를 내기도 한다.
- **매번 공식 문서를 찾아 읽기 어렵다.** 그래서 "무엇을 언제 어떻게 쓸지"만 노트로 정리한다.
- **알아도 매번 적용하기는 번거롭다.** 그래서 통역 스킬이 노트를 대신 적용하고, 다음에 더 잘 말하는 법도 알려준다.

## 사용법

설치한 뒤에는 평소처럼 말하면 된다. 어느 프로젝트에서든 동작한다.

1. 작업을 요청한다: "장바구니 합계가 가끔 이상해 고쳐줘"
2. 통역한 요청문이 나온다. 대신 채운 조건과 다음에 더 잘 말하는 법도 함께 보여준다.
3. "응"이라고 하면 작업을 시작한다. 고칠 점을 말하면 요청문을 다시 보여준다.

| 하고 싶은 것 | 말하는 법 |
|---|---|
| 통역 없이 바로 시작 | 요청에 "바로 해"를 붙인다 |
| 이 대화에서 끄기 / 켜기 | "통역 꺼" / "통역 켜" |
| 다른 AI에 붙여 넣을 요청문 받기 | "이거 코덱스용으로 통역해줘" |
| Claude Code에서 완전히 끄기 | 터미널에서 `claude plugin disable ainews@ainews` |

질문, 대화, 한 단계로 끝나는 간단한 요청은 통역하지 않는다.

## Claude Code 설치

Claude Code와 Node.js가 필요하다. 비공개 레포라서 이 레포를 읽을 수 있는 GitHub 계정으로 로그인되어 있어야 한다.

```bash
claude plugin marketplace add beomseodev/aiNews
claude plugin install ainews@ainews
```

그다음 Claude Code에서 `/plugin` → Marketplaces → ainews로 들어가 자동 업데이트를 켜고, Claude Code를 새로 켠다.

## Codex 설치 (Windows PowerShell)

저장소 루트에서 공용 스킬 폴더에 연결한다.

```powershell
New-Item -ItemType Directory -Force "$HOME/.agents/skills"
New-Item -ItemType Junction -Path "$HOME/.agents/skills/tongyeok" -Target (Resolve-Path skills/tongyeok)
```

자동 통역을 켜려면 Codex 홈(`$env:CODEX_HOME`, 미설정 시 `$HOME/.codex`)의 `AGENTS.md`에 아래 내용을 추가한다. 경로는 실제 저장소 위치에 맞춘다. 새 대화부터 모든 프로젝트에 적용된다.

```markdown
# aiNews 통역
대화형 작업에서는 기본적으로 통역 모드를 켠다. 파일 변경, 여러 단계의 새 작업, 결과물 작성 요청은 먼저 $tongyeok 스킬(C:/dev/aiNews/skills/tongyeok/SKILL.md)을 읽고 현재 모델에 맞게 요청문을 제시한다. 사용자가 승인하면 실행한다. 모델 노트는 C:/dev/aiNews/models/에서 찾는다.
질문, 간단한 단일 작업, 승인한 작업의 후속 지시, "바로 해", "그냥 해", 비대화형 실행, 예약 작업, 하위 에이전트 작업은 통역을 건너뛴다. "통역 꺼"와 "통역 켜"는 현재 대화에만 적용한다.
```

`codex debug prompt-input test`에서 스킬 목록의 `tongyeok`과 사용자 지침의 `aiNews 통역`을 확인한다. 자동 통역을 끄려면 추가한 지침을 지운다. 스킬과 노트는 연결한 저장소에서 읽으므로 업데이트할 때는 해당 저장소에서 `git pull --ff-only`를 실행한다.

모델 전환을 감지하려면 Codex 홈의 `hooks.json`에서 `hooks.UserPromptSubmit` 배열에 아래 항목을 추가한다. 기존 항목은 유지한다. 새 세션에서 [`/hooks`로 명령을 검토하고 신뢰](https://developers.openai.com/codex/hooks)하면 요청마다 현재 모델 노트가 전달된다. 훅이 꺼진 경우 스킬은 확인 가능한 모델 ID만 사용한다.

```json
{"hooks":[{"type":"command","command":"node \"C:/dev/aiNews/hooks/tongyeok.mjs\"","timeout":5}]}
```

## 모델 노트 업데이트

| 단계 | 누가 |
|---|---|
| 신규 출시와 기존 버전의 공식 문서 변경을 확인하고 변경분을 PR로 올린다 | 관리자의 개인 예약 작업이 매일 오전 9시(한국 시각)에 실행된다 |
| PR 내용을 확인하고 병합한다 | 사람 |
| 병합된 노트를 PC로 받는다 | Claude Code는 마켓플레이스 자동 업데이트를 사용한다. Codex에서는 연결한 저장소의 main을 갱신한다 |

- **기다리지 않고 노트 추가하기:** 이 폴더에서 Claude Code를 열고 "GPT-7 나왔대. 정리해줘."라고 말한다.
- **기다리지 않고 받기:** `claude plugin marketplace update ainews` 다음에 `claude plugin update ainews@ainews`를 실행한다.

## 지원 범위

| AI | 지원 |
|---|---|
| Claude Code에서 Opus 5.6·5.5, Sonnet 5.6·5.5, Fable 5.2·5.1, Haiku 5.5·4.5 | 전용 규칙으로 통역하고 승인하면 실행한다 |
| Claude Code에서 그 밖의 모델 | 공통 원칙으로 통역하고 승인하면 실행한다 |
| Codex에서 Astra 6.3·6.2, Sol 6.2·6.1, Terra 6.1·5.6 | 전용 노트로 통역하고 승인하면 실행한다. Terra 5.6은 로컬 목록에서 숨김 상태다 |
| Codex에서 전용 노트가 없는 모델 | 공통 원칙으로 통역하고 승인하면 실행한다 |
| 다른 AI에 전달할 요청문 | 전용 노트로 복사할 요청문만 만든다. 직접 실행하지 않는다 |

- 계열별로 정식 출시일 기준 최신 두 버전만 관리한다. 이전 파일은 보관하되 자동 통역에는 쓰지 않는다. 노트가 있어도 계정에 따라 모델 선택이 제한될 수 있다.
- Gemini 앱 안에서는 동작하지 않는다.
- `claude -p` 같은 비대화형 실행에서는 승인할 사람이 없어 꺼진다.
- Claude Code는 세션마다 안내문 약 6,000자를 넣으므로 그만큼 토큰을 더 쓴다.
- 통역한 요청이 원래 요청보다 결과가 좋은지는 아직 비교하지 않았다.

## 지금 뭘 쓰면 되나

가격은 100만 토큰당 USD(입력 / 출력), 표준 요금 기준. 마지막 확인: **2026-12-23**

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
| 2026-12-21 | [Claude Sonnet 5.6](models/2026-12-21-claude-sonnet-5.6.md) | 범위가 분명한 작업을 Opus의 절반 가격에 처리한다. 기본 effort가 `high`에서 `medium`으로 내려갔으니 5.5에서 옮길 때 확인한다. |
| 2026-12-21 | [Claude Opus 5.6](models/2026-12-21-claude-opus-5.6.md) | 복잡한 코딩과 긴 작업의 기본값. Opus 5.5와 가격이 같고, effort는 `medium`에서 시작하면 된다. |
| 2026-12-18 | [Gemini Helium](models/2026-12-18-gemini-helium.md) | 싸고 빠른 범용 모델. Google이 기본 시작점으로 추천하며, 영상과 PDF를 직접 다룰 때 유용하다. |
| 2026-12-11 | [GPT-6.3 Astra](models/2026-12-11-gpt-6.3-astra.md) | Codex에서 가장 어려운 작업을 맡길 모델. 일상 작업은 4분의 1 가격인 GPT-6.2 Sol로 충분한지 먼저 본다. |
| 2026-11-17 | [GPT-6.2 Sol](models/2026-11-17-gpt-6.2-sol.md) | 일상적인 코드 변경과 여러 자료를 합치는 작업 |
| 2026-11-17 | [GPT-6.2 Astra](models/2026-11-17-gpt-6.2-astra.md) | 복잡한 코드와 문서를 함께 검토할 때 |
| 2026-11-09 | [Claude Fable 5.2](models/2026-11-09-claude-fable-5.2.md) | 가장 어렵고 오래 걸리는 작업용. Opus 5.6의 effort를 올려도 부족할 때 쓴다. effort는 `high`에서 시작한다. |
| 2026-10-26 | [GPT-6.1 Terra](models/2026-10-26-gpt-6.1-terra.md) | 화면 판독과 앱 조작, 짧은 글 다듬기 |
| 2026-10-07 | [Claude Haiku 5.5](models/2026-10-07-claude-haiku-5.5.md) | 분류·추출처럼 단순하고 양이 많은 작업용. 가장 빠르고 싸다. 코드를 맡길 때는 확인 방법을 꼭 적는다. |
| 2026-09-29 | [GPT-6.1 Sol](models/2026-09-29-gpt-6.1-sol.md) | 큰 저장소에서 범위가 정해진 코딩과 문서 작업 |
| 2026-09-28 | [Claude Sonnet 5.5](models/2026-09-28-claude-sonnet-5.5.md) | 정해진 범위의 구현과 리뷰 |
| 2026-09-22 | [Claude Opus 5.5](models/2026-09-22-claude-opus-5.5.md) | 오래 걸리는 코드 변경과 지식 작업 |
| 2026-09-01 | [Claude Fable 5.1](models/2026-09-01-claude-fable-5.1.md) | 긴 조사와 여러 단계의 에이전트 작업 |
| 2026-07-09 | [GPT-5.6 Terra](models/2026-07-09-gpt-5.6-terra.md) | 기존 5.6 기반 작업을 같은 조건에서 재검증할 때 |
| 2025-10-15 | [Claude Haiku 4.5](models/2025-10-15-claude-haiku-4.5.md) | 기존의 짧은 분류·추출 작업 |

## 폴더 구조

- `models/`: 모델별 노트. 통역 규칙의 원본이다
- `skills/tongyeok/SKILL.md`: 언제, 어떻게 통역할지 정한 규칙
- `hooks/`: 세션 시작과 모델 전환 때 노트를 넣어 주는 스크립트. 고친 뒤 `node hooks/tongyeok.mjs --check`로 점검한다
- `CLAUDE.md`: 노트 작성 규칙과 매일 확인 절차
