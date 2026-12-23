// Claude는 시작과 모델 전환 때, Codex는 요청마다 현재 모델 노트를 받는다.
// 다른 프로젝트에서는 이 폴더를 읽을 권한이 없을 수 있어, 경로가 아니라 내용을 직접 넣는다.
// 점검: node hooks/tongyeok.mjs --check
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'models');

// 노트 양식의 첫 표에서 모델 ID를 읽는다: | 2026-12-21 | `claude-opus-5-6` | ...
const all = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().reverse().flatMap(f => {
  const text = fs.readFileSync(path.join(dir, f), 'utf8').replaceAll('\r', '');
  const id = text.match(/^\|\s*\d{4}-\d\d-\d\d\s*\|\s*`([^`]+)`/m)?.[1];
  const prompts = text.split(/^(?=## )/m).filter(s => /^## (작업별 프롬프트|프롬프트 요령)/.test(s)).join('').replace(/^## /gm, '### ');
  return id ? [{ id, prompts, file: path.join(dir, f) }] : [];
});

const clean = model => model.replace(/\[.*\]$/, '').replace(/-\d{8}$/, '');
// 파일명 출시일 내림차순. 계열의 세 번째부터는 보관만 한다.
function recent(sorted) {
  const counts = new Map();
  return sorted.filter(n => {
    const family = n.id.match(/^claude-([a-z]+)-/)?.[1] ?? n.id.match(/^gpt-[\d.]+-(.+)$/)?.[1];
    if (!family) return true;
    n.rank = (counts.get(family) ?? 0) + 1;
    counts.set(family, n.rank);
    return n.rank <= 2;
  });
}
const notes = recent(all);
const findNote = model => notes.find(n => n.id === clean(model));
const show = n => `## \`${n.id}\` 노트\n\n${n.prompts}`;

function output(input) {
  if (input.hook_event_name === 'UserPromptSubmit') {
    const model = input.model ?? '';
    const note = findNote(model);
    return JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: `aiNews: 현재 Codex 모델 ${model || '미확인'}. 통역할 때만 적용하고 이전 모델 규칙은 무시한다. ` +
        (note ? show(note) : '전용 노트 없이 공통 원칙만 쓴다.')
    } });
  }
  if (input.hook_event_name === 'PostModelSwitch') {
    const note = findNote(input.to_model ?? '');
    return `통역 기준 모델이 ${input.to_model}(으)로 바뀌었다. ` +
      (note ? `다음 통역부터 이 노트를 쓴다.\n\n${show(note)}` : '전용 노트가 없으니 공통 원칙만 쓴다.');
  }
  const rules = fs.readFileSync(path.join(root, 'skills/tongyeok/SKILL.md'), 'utf8')
    .replace(/^---[\s\S]*?---\s*/, '').replaceAll('${CLAUDE_PLUGIN_ROOT}', root);
  // 시작 시점에 ID가 없을 때만 계열별 최신 Claude 노트를 미리 제공한다.
  const known = findNote(input.model ?? '');
  const use = input.model ? notes.filter(n => n === known)
    : notes.filter(n => n.id.startsWith('claude-') && n.rank === 1);
  return `통역 모드가 켜져 있다.\n\n${rules}\n${use.map(show).join('\n')}\n## 전체 노트 파일\n\n` +
    notes.map(n => `- \`${n.id}\`: ${n.file}`).join('\n');
}

if (process.argv.includes('--check')) {
  assert.equal(new Set(all.map(n => n.id)).size, fs.readdirSync(dir).filter(f => f.endsWith('.md')).length, '노트 ID 중복 또는 누락');
  assert.equal(clean('claude-haiku-4-5-20251001[1m]'), 'claude-haiku-4-5');
  for (const ids of [['gpt-6.4-astra', 'gpt-6.3-astra', 'gpt-6.2-astra'], ['claude-opus-6', 'claude-opus-5-6', 'claude-opus-5-5']]) {
    assert.deepEqual(recent(ids.map(id => ({ id }))).map(n => n.id), ids.slice(0, 2));
  }
  for (const n of notes) assert.ok(n.prompts.includes('### 작업별 프롬프트') && n.prompts.includes('### 프롬프트 요령'), `${n.file}: 프롬프트 칸이 없다`);
  assert.equal(findNote('없는-모델'), undefined);
  for (const n of notes) {
    const context = n.id.startsWith('gpt-')
      ? JSON.parse(output({ hook_event_name: 'UserPromptSubmit', model: n.id })).hookSpecificOutput.additionalContext
      : output({ hook_event_name: 'PostModelSwitch', to_model: n.id });
    assert.ok(context.includes(show(n)));
    assert.equal(context.match(/ 노트\n/g)?.length, 1);
  }
  assert.match(output({ hook_event_name: 'UserPromptSubmit', model: 'gpt-unknown' }), /공통 원칙/);
  assert.doesNotMatch(output({ hook_event_name: 'SessionStart', model: 'claude-unknown' }), / 노트\n/);
  const start = output({ hook_event_name: 'SessionStart' });
  assert.ok(start.includes('# 통역') && !start.includes('${') && !start.includes('description:'));
  assert.ok(start.length < 10000, `시작 안내가 너무 길다: ${start.length}자`);
  console.log(`OK: 노트 ${notes.length}개, 시작 안내 ${start.length}자`);
} else if (!process.env.CLAUDE_CODE_ENTRYPOINT?.startsWith('sdk') || process.env.TONGYEOK_TEST) {
  // 비대화형 실행(claude -p, SDK)에는 승인할 사람이 없으므로 켜지 않는다.
  console.log(output(JSON.parse(fs.readFileSync(0, 'utf8'))));
}
