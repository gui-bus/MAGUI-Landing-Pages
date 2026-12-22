// @vitest-environment node
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { test } from 'vitest';

const cases = [
  ['feat(home): add real estate portal to featured projects', true],
  ['chore: enforce English conventional commits', true],
  ['fix: remove unused project assets', true],
  ['fix: update Pirâmide project link', true],
  ['feat: adiciona portal imobiliário à página inicial', false],
  ['feat: add novo projeto', false],
  ['feat: add portal\n\nAtualiza a página inicial.', false],
  ['Add real estate portal', false],
  ['unknown: add portal', false],
  ['Merge branch master', false],
];

for (const [message, valid] of cases) {
  test(`${valid ? 'accepts' : 'rejects'} ${message.split('\n')[0]}`, () => {
    const result = spawnSync(process.execPath, ['node_modules/@commitlint/cli/cli.js'], {
      input: message, encoding: 'utf8',
    });
    assert.equal(result.error, undefined);
    assert.equal(result.status, valid ? 0 : 1, result.stdout + result.stderr);
  });
}
