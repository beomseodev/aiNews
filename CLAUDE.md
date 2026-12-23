# aiNews 작성 규칙

새 AI 모델이 나올 때마다 사용법을 한국어로 정리하는 레포. 뉴스 요약이 아니라 **무엇을 언제 어떻게 쓸지**가 목적이다.

## 새 모델을 추가할 때

1. 공식 문서를 직접 읽는다. 기억이나 검색 결과 요약만으로 쓰지 않는다.
   - Claude: https://platform.claude.com/docs/en/models/overview , https://code.claude.com/docs/en/model-config
   - OpenAI: https://developers.openai.com/api/docs/guides/latest-model , https://developers.openai.com/api/docs/models , https://learn.chatgpt.com/docs/models (Codex)
   - Gemini: https://aistudio.google.com/docs/latest-model , https://aistudio.google.com/docs/changelog
2. `models/YYYY-MM-DD-모델명.md`를 아래 양식으로 만든다. 날짜는 출시일이다.
3. `README.md`를 갱신한다: "지금 뭘 쓰면 되나" 표, "모델별 노트" 표(최신이 위), 마지막 확인 날짜.
4. 이전 모델의 노트는 지우지 않는다. 후속 모델이 나왔으면 맨 위에 `> 후속: [모델명](파일)` 한 줄을 넣는다.

## 원칙

- 공식 문서에 없는 판단은 "내 판단"이라고 표시한다. 확인하지 못한 것은 확인하지 못했다고 쓴다.
- 벤치마크 점수는 나열하지 않는다. 선택이 바뀌는 차이만 쓴다.
- 한 노트는 한 화면 안팎으로 유지한다. API 세부 변경은 요점만 적고 공식 문서로 연결한다.

## 양식

```markdown
# 모델명

> 한 줄 결론

| 출시 | 모델 ID | 가격(입력 / 출력) | 컨텍스트 / 최대 출력 | effort |
|---|---|---|---|---|

## 언제 쓰나
쓸 때와 쓰지 않을 때(대신 쓸 모델 포함)

## 설정
선택 명령, effort 시작점

## 프롬프트 요령
이전 모델과 달라진 점, 그대로 복사해 쓸 문구

## 주의할 점

## 써 본 메모
(실제로 써 본 뒤에만 추가. 날짜와 작업을 함께 적는다)

## 출처
```
