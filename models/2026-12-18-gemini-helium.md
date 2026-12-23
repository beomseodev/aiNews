# Gemini Helium

> 싸고 빠른 범용 모델. Google이 기본 시작점으로 추천하며, 영상과 PDF를 직접 다룰 때 유용하다.

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | thinking |
|---|---|---|---|---|
| 2026-12-18 | `gemini-helium` | $1.50 / $7.50 (배치 $0.75 / $3.75) | 1M(입출력 공유) / 기본 64K, 최대 1M | `minimal`~`xhigh`, 기본 `high` |

## 언제 쓰나

- **쓸 때:** 대량 처리, 병렬 서브에이전트, 일상적인 코딩, 영상·음성·PDF·Office 문서 분석
- **Gemini 4 Neon이나 Carbon으로 올릴 때:** 복잡한 소프트웨어 개발, 과학·보안 추론
- **Gemini 3.5 Flash-Lite로 내릴 때:** 라우팅처럼 단순하고 양이 많은 작업

## 설정

| thinking | 쓰임 |
|---|---|
| `minimal` | 빠른 채팅, 추출, 분류 |
| `low` | 가벼운 추론이 필요한 대량 작업 |
| `medium` | 대화형 코딩, UI 시제품 |
| `high` | 대부분의 작업 (기본값이자 시작점) |
| `xhigh` | `high`로 부족한 여러 단계의 어려운 문제 |

단계를 비교할 때는 `max_output_tokens`를 넉넉히 두고, 품질 기준을 만족하는 가장 낮은 단계를 고른다.

## 작업별 프롬프트

읽은 공식 문서(출처 참고)에는 작업별 프롬프트 문구가 없다. thinking 단계는 공식 권장이고, 요청에 넣을 것은 내 판단이다.

| 작업 | thinking | 요청에 넣을 것 |
|---|---|---|
| 추출·분류 | `minimal` | 분류 기준과 애매할 때의 처리. 결과 형식은 구조화 출력으로 지정한다 |
| UI 시제품 | `medium` | 화면의 목적과 꼭 있어야 할 요소 |
| 복잡한 코딩 | `high` | 고칠 범위와 통과해야 할 테스트 |
| 영상·PDF 분석 | `high` | 답을 원하는 질문. "근거가 된 시각이나 쪽수를 함께 적어줘." |

## 프롬프트 요령

- 계획은 Neon이나 Carbon에, 실행은 Helium에 맡긴다.
- 도구는 function calling으로 선언한다. 프롬프트로 "JSON을 출력해 도구를 호출해"라고 시키면 `MALFORMED_FUNCTION_CALL` 오류가 날 수 있다.
- JSON 결과가 필요하면 구조화 출력을 쓴다.

## 주의할 점

- **무료 등급의 입력은 Google 제품 개선에 쓰일 수 있다.** 회사 코드나 개인정보는 유료 등급에서만 다룬다.
- **PDF는 기본적으로 페이지 이미지로만 읽는다.** 텍스트도 필요하면 `content_layers`를 `["page_image", "page_text"]`로 지정한다.
- **3.8 Flash에서 옮기면 비용이 늘 수 있다.** 기본 thinking이 `medium`에서 `high`로 올랐고 thinking 토큰도 출력 요금으로 청구된다.
- `temperature`, `top_p`, `top_k`와 명시적 캐싱(`cached_content`)은 코드에서 제거한다.

## 출처

- [What's new in Gemini Helium](https://aistudio.google.com/docs/whats-new-gemini-helium)
- [Gemini Helium 모델 페이지](https://aistudio.google.com/docs/models/gemini-helium)
- [Latest Gemini models](https://aistudio.google.com/docs/latest-model), [Changelog](https://aistudio.google.com/docs/changelog)
