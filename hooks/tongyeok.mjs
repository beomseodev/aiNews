// 세션 시작 때 통역 규칙과 Claude 노트를, 모델 전환 때 새 모델의 노트를 넣어준다.
// 다른 프로젝트에서는 이 폴더를 읽을 권한이 없을 수 있어, 경로가 아니라 내용을 직접 넣는다.
// 점검: node hooks/tongyeok.mjs --check
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'models');

// 노트 양식의 첫 표에서 모델 ID를 읽는다: | 2026-12-21 | `claude-opus-5-6` | ...
const notes = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().reverse().flatMap(f => {
  const text = fs.readFileSync(path.join(dir, f), 'utf8').replaceAll('\r', '');
  const id = text.match(/^\|\s*\d{4}-\d\d-\d\d\s*\|\s*`([^`]+)`/m)?.[1];
  const prompts = text.split(/^(?=## )/m).filter(s => /^## (작업별 프롬프트|프롬프트 요령)/.test(s)).join('').replace(/^## /gm, '### ');
  return id ? [{ id, prompts, old: /^> 후속:/m.test(text), file: path.join(dir, f) }] : [];
});

const clean = model => model.replace(/\[.*\]$/, '').replace(/-\d{8}$/, '');
const findNote = model => notes.find(n => n.id === clean(model));
const show = n => `## \`${n.id}\` 노트\n\n${n.prompts}`;

function output(input) {
  if (input.hook_event_name === 'PostModelSwitch') {
    const note = findNote(input.to_model ?? '');
    return `통역 기준 모델이 ${input.to_model}(으)로 바뀌었다. ` +
      (note ? `다음 통역부터 이 노트를 쓴다.\n\n${show(note)}` : '전용 노트가 없으니 공통 원칙만 쓴다.');
  }
  const rules = fs.readFileSync(path.join(root, 'skills/tongyeok/SKILL.md'), 'utf8')
    .replace(/^---[\s\S]*?---\s*/, '').replaceAll('${CLAUDE_PLUGIN_ROOT}', root);
  // 시작 시점에는 모델 이름이 안 들어올 수 있어, 모르면 후속이 없는 Claude 노트를 모두 넣는다.
  const known = findNote(input.model ?? '');
  const use = known ? [known] : notes.filter(n => n.id.startsWith('claude-') && !n.old);
  return `통역 모드가 켜져 있다.\n\n${rules}\n${use.map(show).join('\n')}\n## 전체 노트 파일\n\n` +
    notes.map(n => `- \`${n.id}\`: ${n.file}`).join('\n');
}

if (process.argv.includes('--check')) {
  assert.equal(notes.length, fs.readdirSync(dir).filter(f => f.endsWith('.md')).length, '모델 ID를 읽지 못한 노트가 있다');
  assert.ok(findNote('claude-opus-5-6[1m]')?.file.endsWith('claude-opus-5.6.md'));
  for (const n of notes) assert.ok(n.prompts.includes('### 작업별 프롬프트') && n.prompts.includes('### 프롬프트 요령'), `${n.file}: 프롬프트 칸이 없다`);
  assert.equal(findNote('없는-모델'), undefined);
  assert.match(output({ hook_event_name: 'PostModelSwitch', to_model: 'claude-sonnet-5-6' }), /`claude-sonnet-5-6` 노트/);
  const start = output({ hook_event_name: 'SessionStart' });
  assert.ok(start.includes('# 통역') && !start.includes('${') && !start.includes('description:'));
  assert.ok(start.length < 10000, `시작 안내가 너무 길다: ${start.length}자`);
  console.log(`OK: 노트 ${notes.length}개, 시작 안내 ${start.length}자`);
} else if (!process.env.CLAUDE_CODE_ENTRYPOINT?.startsWith('sdk') || process.env.TONGYEOK_TEST) {
  // 비대화형 실행(claude -p, SDK)에는 승인할 사람이 없으므로 켜지 않는다.
  console.log(output(JSON.parse(fs.readFileSync(0, 'utf8'))));
}
