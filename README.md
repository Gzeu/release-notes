# Release Notes

[![CI](https://github.com/gzeu/release-notes/actions/workflows/ci.yml/badge.svg)](https://github.com/gzeu/release-notes/actions/workflows/ci.yml)
[![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Turn conventional commits into clean changelogs and semantic version recommendations — locally, with zero dependencies.

![Workbench](assets/screenshot-desktop.png)

_Interactive workbench — open `index.html` or enable GitHub Pages._

## Features


- **Conventional commit parser** for `feat`, `fix`, `perf`, `docs`, `refactor`, `chore` and `BREAKING CHANGE` footers.
- **Semantic version suggestion** (major / minor / patch) from commit history.
- **Markdown & JSON output** grouped by change type with scopes and commit hashes.
- **Interactive workbench** for pasting a git log or loading a file.

## Quick start

```bash
git clone https://github.com/gzeu/release-notes.git
cd release-notes
npm test
node cli.js --help
```

## Usage

Feed a git log into stdin or a file:

```bash
git log --pretty=format:"%h %s" | node cli.js --version 1.4.2
node cli.js commits.txt --format json
```

### CLI

```bash
node cli.js [path|->] [--version 1.0.0] [--bump auto|major|minor|patch] [--format md|json]
```

### Library API

```js
import { parseCommits, suggestBump, renderMarkdown } from "./src/core.js";

const commits = parseCommits("a1b2c3 feat(api): add retries");
console.log(suggestBump(commits, "1.0.0"), renderMarkdown(commits, { version: "1.1.0" }));
```

## Browser workbench

Open `index.html` locally (or enable GitHub Pages) for the interactive, offline workbench. No data leaves your browser.

## Development

```bash
npm test
```

## License

MIT — see [LICENSE](LICENSE). Security policy: [SECURITY.md](SECURITY.md).

---

## Related local-first tools

- [semver-check](https://github.com/Gzeu/semver-check)
- [commit-guard](https://github.com/Gzeu/commit-guard)
- [markdown-lint](https://github.com/Gzeu/markdown-lint)

Built as part of the local-first, zero-dependency toolkit family: deterministic CLI + browser workbench, no accounts or API keys.
