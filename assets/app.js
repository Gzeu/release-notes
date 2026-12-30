import { parseCommits, suggestBump, bumpVersion, renderMarkdown, renderJson } from '../src/core.js';
const input = document.getElementById('input'), output = document.getElementById('output');
let last = null;
function render() {
  const commits = parseCommits(input.value || '');
  const bump = suggestBump(commits, '1.0.0');
  const version = bump === 'none' ? '1.0.0' : bumpVersion('1.0.0', bump);
  last = renderJson(commits, { version, bump });
  output.textContent = renderMarkdown(commits, { version });
}
input.addEventListener('input', render);
document.getElementById('clearBtn').onclick = () => { input.value = ''; render(); };
document.getElementById('exampleBtn').onclick = () => { input.value = "a1b2c3 feat(api): add retry handling\\nd4e5f6 fix(cli): handle empty input\\n789abc docs: document CLI flags\\n000fff feat!: drop Node 18 support"; render(); };
document.getElementById('loadBtn').onclick = () => document.getElementById('fileInput').click();
document.getElementById('fileInput').onchange = async e => { input.value = await e.target.files[0].text(); render(); };
document.getElementById('formatBtn').onclick = async () => { await navigator.clipboard.writeText(last); };
document.getElementById('downloadBtn').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([last], { type: 'application/json' }));
  a.download = 'release-notes.json'; a.click();
};
