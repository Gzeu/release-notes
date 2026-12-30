import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCommits, suggestBump, bumpVersion, renderMarkdown } from '../src/core.js';

const sample = 'a1b2c3 feat(api): add retries\nd4e5f6 fix(cli): empty input\n789abc docs: add readme\n000fff feat!: drop Node 18';
test('parses conventional commits with scope and hash', () => {
  const c = parseCommits(sample);
  assert.equal(c.length, 4);
  assert.equal(c[0].type, 'feat');
  assert.equal(c[0].scope, 'api');
  assert.equal(c[0].hash, 'a1b2c3');
});
test('suggests major for breaking change', () => {
  assert.equal(suggestBump(parseCommits(sample), '1.2.3'), 'major');
});
test('suggests minor for feature and patch for fix', () => {
  assert.equal(suggestBump(parseCommits('feat: x'), '1.0.0'), 'minor');
  assert.equal(suggestBump(parseCommits('fix: x'), '1.0.0'), 'patch');
  assert.equal(suggestBump(parseCommits('docs: x'), '1.0.0'), 'none');
});
test('bumps semver correctly', () => {
  assert.equal(bumpVersion('1.2.3', 'major'), '2.0.0');
  assert.equal(bumpVersion('1.2.3', 'minor'), '1.3.0');
  assert.equal(bumpVersion('1.2.3', 'patch'), '1.2.4');
});
test('renders grouped markdown', () => {
  const md = renderMarkdown(parseCommits(sample), { version: '2.0.0' });
  assert.match(md, /## 2\.0\.0/);
  assert.match(md, /### Features/);
  assert.match(md, /\*\*BREAKING\*\*/);
});
