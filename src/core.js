/* Release Notes — conventional commits to changelog + semver */

const TYPES = {
  feat: 'Features', fix: 'Bug Fixes', perf: 'Performance',
  docs: 'Documentation', refactor: 'Refactoring', test: 'Tests',
  build: 'Build', ci: 'CI', chore: 'Maintenance'
};
const RE = /^(?:([0-9a-f]{6,40})\s+)?(feat|fix|perf|docs|refactor|test|build|ci|chore)(?:\(([^)]+)\))?(!)?:\s*(.+)$/i;

export function parseCommits(text) {
  const out = [];
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^BREAKING CHANGE:/i.test(line)) continue;
    const m = line.match(RE);
    if (!m) continue;
    out.push({ hash: m[1] || '', type: m[2].toLowerCase(), scope: m[3] || '', breaking: !!m[4] || /BREAKING CHANGE/i.test(line), subject: m[5].trim() });
  }
  return out;
}
export function suggestBump(commits, current = '1.0.0') {
  if (!commits.length) return 'none';
  if (commits.some(c => c.breaking)) return 'major';
  if (commits.some(c => c.type === 'feat')) return 'minor';
  if (commits.some(c => c.type === 'fix' || c.type === 'perf')) return 'patch';
  return 'none';
}
export function bumpVersion(version, bump) {
  const m = String(version || '1.0.0').match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!m) throw new Error('Invalid semver: ' + version);
  const [maj, min, pat] = m.slice(1).map(Number);
  if (bump === 'major') return (maj + 1) + '.0.0';
  if (bump === 'minor') return maj + '.' + (min + 1) + '.0';
  if (bump === 'patch') return maj + '.' + min + '.' + (pat + 1);
  return maj + '.' + min + '.' + pat;
}
export function renderMarkdown(commits, opts = {}) {
  const version = opts.version || 'Unreleased', date = opts.date || new Date().toISOString().slice(0, 10);
  const lines = ['## ' + version + ' (' + date + ')', ''];
  const groups = {};
  commits.forEach(c => { (groups[c.type] ||= []).push(c); });
  for (const [type, title] of Object.entries(TYPES)) {
    if (!groups[type]) continue;
    lines.push('### ' + title, '');
    groups[type].forEach(c => {
      const scope = c.scope ? '**' + c.scope + '**: ' : '';
      const hash = c.hash ? ' (' + c.hash + ')' : '';
      lines.push('- ' + (c.breaking ? '**BREAKING** ' : '') + scope + c.subject + hash);
    });
    lines.push('');
  }
  return lines.join('\n').trim() + '\n';
}
export function renderJson(commits, opts = {}) {
  return JSON.stringify({ version: opts.version || 'Unreleased', bump: opts.bump || suggestBump(commits), commits }, null, 2);
}
