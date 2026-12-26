import { spawn } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cliVersion = '0.13.0';

async function start() {
  if (process.platform !== 'win32' || !process.env.LOCALAPPDATA) {
    throw new Error('Use Windows ChatGPT Desktop or the browser-approved SiteGPT connection.');
  }

  const privateDir = path.join(process.env.LOCALAPPDATA, 'ChatBot.md');
  const projectDir = await realpath(fileURLToPath(new URL('../', import.meta.url)));
  let credentialFile;
  try {
    credentialFile = await realpath(path.join(privateDir, 'sitegpt.env'));
  } catch {
    throw new Error('Create the private sitegpt.env file using SETUP.md.');
  }
  const relative = path.relative(projectDir, credentialFile);
  if (!path.isAbsolute(relative) && relative.split(path.sep)[0] !== '..') {
    throw new Error('Move sitegpt.env outside the project folder.');
  }

  // Read just one value and never interpret the file as shell input.
  let contents;
  try {
    contents = await readFile(credentialFile, 'utf8');
  } catch {
    throw new Error('The private SiteGPT credential file could not be read.');
  }
  const token = contents.trim().match(/^SITEGPT_API_TOKEN=([^\s"']+)$/)?.[1];
  if (!token || token === '<paste-your-token-here>') {
    throw new Error('Set exactly one non-empty SITEGPT_API_TOKEN line in the private file.');
  }

  const cliDir = path.join(privateDir, 'node_modules', '@sitegpt', 'cli');
  let manifest;
  try {
    manifest = JSON.parse(await readFile(path.join(cliDir, 'package.json'), 'utf8'));
  } catch {
    throw new Error('Install the required SiteGPT connection component using SETUP.md.');
  }
  if (manifest.name !== '@sitegpt/cli' || manifest.version !== cliVersion) {
    throw new Error('The installed SiteGPT CLI does not match the version in SETUP.md.');
  }

  // Forward this connection's credential, independently of any saved profile.
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    !/^SITEGPT_/i.test(key) && !/^NODE_(OPTIONS|DEBUG)$/i.test(key)));
  env.SITEGPT_API_TOKEN = token;
  const cli = path.join(cliDir, 'dist', 'bin', 'sitegpt.js');
  const server = spawn(process.execPath, [cli, '--api-base', 'https://sitegpt.ai', 'mcp'], {
    env,
    stdio: 'inherit',
    windowsHide: true,
  });
  server.once('error', () => {
    console.error('The local SiteGPT server could not start. Check the CLI installation.');
    process.exitCode = 1;
  });
  server.once('exit', (code) => {
    process.exitCode = code ?? 1;
  });
  const stop = () => server.kill();
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

start().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
