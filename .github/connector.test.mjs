import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

assert.equal(process.platform, 'win32', 'Run connector tests on Windows');

function launch(t, contents, version = '0.13.0') {
  const root = mkdtempSync(join(tmpdir(), 'chatbot fixture '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const home = join(root, 'ChatBot.md');
  const cli = join(home, 'node_modules', '@sitegpt', 'cli');
  mkdirSync(join(cli, 'dist', 'bin'), { recursive: true });
  if (contents !== null) writeFileSync(join(home, 'sitegpt.env'), contents);
  writeFileSync(join(cli, 'package.json'), JSON.stringify({ name: '@sitegpt/cli', version }));
  writeFileSync(join(cli, 'dist', 'bin', 'sitegpt.js'), `
    const env = process.env;
    if (env.SITEGPT_API_TOKEN !== 'fictional' || env.SITEGPT_API_BASE ||
        process.argv.slice(2).join(' ') !== '--api-base https://sitegpt.ai mcp') process.exit(4);
    process.stdout.write('fixture-ready');
  `);
  return spawnSync(process.execPath, ['tools/sitegpt-mcp.mjs'], {
    env: { SystemRoot: process.env.SystemRoot, LOCALAPPDATA: root,
      SITEGPT_API_TOKEN: 'inherited', SITEGPT_API_BASE: 'https://example.invalid' },
    encoding: 'utf8', timeout: 10000
  });
}

const valid = 'SITEGPT_API_TOKEN=fictional\r\n';
for (const [name, contents, message, version] of [
  ['missing file', null, /Create the private/],
  ['blank token', 'SITEGPT_API_TOKEN=', /exactly one/],
  ['placeholder', 'SITEGPT_API_TOKEN=<paste-your-token-here>', /exactly one/],
  ['extra variable', valid + 'SITEGPT_API_BASE=https://example.invalid', /exactly one/],
  ['wrong CLI version', valid, /does not match/, '0.0.0']
]) {
  test(name, t => {
    const result = launch(t, contents, version);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.ok(message.test(result.stderr));
    assert.ok(!/fictional|inherited/.test(result.stderr));
  });
}

test('only the local token reaches the synthetic CLI', t => {
  const result = launch(t, valid);
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout, 'fixture-ready');
});
