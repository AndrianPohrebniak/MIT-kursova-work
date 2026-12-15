import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Works both from src/ (dev) and dist/ (production).
const backendDir = fileURLToPath(new URL('../..', import.meta.url));

function readCommit(): string {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: backendDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    // Git is not installed or this is not a repository.
    return 'unknown';
  }
}

const { version } = JSON.parse(readFileSync(`${backendDir}package.json`, 'utf8')) as {
  version: string;
};

// Read once at startup, so it matches the running code.
// Inside Docker there is no git, so the commit hash is passed in GIT_COMMIT.
export const appVersion = { version, commit: process.env.GIT_COMMIT || readCommit() };
