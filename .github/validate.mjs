import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { posix as path } from 'node:path';

const git = (...args) => execFileSync('git', args, { maxBuffer: 64 * 1024 ** 2 });
const read = file => readFileSync(file, 'utf8').replaceAll('\r', '');
const refs = 'chatbot-md/references/';
const skill = 'chatbot-md/SKILL.md';
const connector = 'tools/sitegpt-mcp.mjs';
const required = ['SETUP.md', 'STATUS.md', 'INSTRUCTOR.md', 'AGENTS.md', skill,
  refs + 'GUIDE.md', refs + 'TEMPLATES.md'];
const media = ['define', 'create', 'add-knowledge', 'configure', 'test', 'deploy', 'finish']
  .map(name => refs + 'images/guide/' + name + '.png');
media.push(refs + 'media/maple-cafe-demo.mp4', refs + 'media/maple-cafe-demo-preview.jpg');
const expected = [...required, ...media, 'README.md', 'PLAN.md', 'PROMPTS.md',
  'LICENSE', 'VERSION', '.gitignore', connector, '.github/workflows/validate.yml',
  '.github/validate.mjs', '.github/connector.test.mjs'];
const files = git('ls-files', '-z').toString().split('\0').filter(Boolean);
assert.ok(files.length === expected.length && expected.every(f => files.includes(f)),
  'Missing package file or unreviewed extra file. Check the distribution manifest privately.');
for (const f of files) assert.ok(statSync(f).size > 0, f);
const version = read('VERSION').trim();
assert.match(version, /^\d+\.\d+\.\d+$/);
assert.equal(read('INSTRUCTOR.md').split('\n')[0], '# ChatBot.md — AI Instructor v' + version);
assert.match(read(skill), /^---\nname: chatbot-md\ndescription: .+\n---\n/);
for (const title of ['Workflow', 'Evidence labels', 'Live action gates', 'End each session'])
  assert.ok(read(skill).includes('\n## ' + title + '\n'), title);
for (const file of required) assert.ok(read('SETUP.md').includes('(' + file + ')'), file);
assert.ok(read('STATUS.md').includes('| [Date] |') && !/APPROVE CHANGE-/i.test(read('STATUS.md')));
execFileSync(process.execPath, ['--check', connector]);

const links = new Set();
let count = 0;
for (const file of files.filter(f => f.endsWith('.md'))) {
  const markdown = read(file).replace(/^\x60{3}[^]*?^\x60{3}/gm, '');
  for (const [, raw] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:)/i.test(raw)) continue;
    const [relative, anchor] = decodeURIComponent(raw).split('#');
    const target = relative ? path.join(path.dirname(file), relative) : file;
    assert.ok(files.includes(target), 'Broken local link in ' + file);
    if (anchor) {
      const ids = [...read(target).matchAll(/^#{1,6} (.+)$/gm)].map(m =>
        m[1].trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-'));
      assert.ok(ids.includes(anchor), 'Missing heading in ' + target);
    }
    links.add(target);
    count++;
  }
}
for (const asset of media) assert.ok(links.has(asset), asset);
const privateNames = ['.env', '.env.local', 'sitegpt.env', 'sitegpt.env.bak', '.env~',
  'credentials.json', 'account.credentials.json.bak', 'private.key', 'private.pem.bak',
  'id_rsa', 'tokens.json', 'sitegpt-token.txt', '.mcp.json', '.codex/config.toml', 'secrets.bak'];
const ignored = git('check-ignore', '--no-index', '--', ...privateNames,
  '.env.example', 'sitegpt.env.example', 'credentials.example.json', ...files)
  .toString().trim().split(/\r?\n/);
assert.deepEqual(ignored, privateNames);
console.log(files.length, 'files,', count, 'local links,', privateNames.length, 'credential exclusions verified');

// Print counts only. Never include matched text or secret-bearing filenames in logs.
const pattern = /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:gh[pousr]_|github_pat_|sk-(?:proj-)?|AKIA)[a-z0-9_-]{16,}|(?:SITEGPT_API_TOKEN|api[_-]?key|access[_-]?token|password|client_secret|private_key)["']?\s*[:=]\s*["']?[a-z0-9._-]{12,}|bearer\s+[a-z0-9._-]{16,}/i;
const suspect = buffer => pattern.test(buffer.toString('latin1'));
const objects = git('rev-list', '--objects', '--all', '--no-object-names').toString().trim().split('\n');
let hits = files.filter(file => suspect(readFileSync(file))).length;
for (const id of objects) hits += Number(suspect(git('cat-file', '-p', id)));
assert.equal(hits, 0, 'Potential credentials detected. Review privately before publishing.');
console.log('Credential patterns checked in current files and', objects.length, 'reachable Git objects.');
