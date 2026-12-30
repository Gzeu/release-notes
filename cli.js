#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { parseCommits, suggestBump, bumpVersion, renderMarkdown, renderJson } from './src/core.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('release-notes — conventional commits to changelog\n\nUsage: node cli.js [path|->] [--version 1.0.0] [--bump auto|major|minor|patch] [--format md|json]');
  process.exit(0);
}
const val = (flag, dflt) => { const i = args.indexOf(flag); return i >= 0 && args[i + 1] ? args[i + 1] : dflt; };
const version = val('--version', '1.0.0'), format = val('--format', 'md'), bumpArg = val('--bump', 'auto');
const target = args.find(a => !a.startsWith('-')) || '-';
const text = target === '-' ? readFileSync(0, 'utf8') : existsSync(target) ? readFileSync(target, 'utf8') : '';
const commits = parseCommits(text);
let bump = bumpArg === 'auto' ? suggestBump(commits, version) : bumpArg;
const next = bump === 'none' ? version : bumpVersion(version, bump);
console.log(format === 'json' ? renderJson(commits, { version: next, bump }) : renderMarkdown(commits, { version: next }));
