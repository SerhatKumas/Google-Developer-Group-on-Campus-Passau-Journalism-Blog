import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

export function auditGit() {
  const branch = git('branch', '--show-current');
  if (branch === 'main' && git('status', '--porcelain')) return ['Working tree has changes on main'];
  return [];
}

export function auditGovernance() {
  const required = [
    'AGENTS.md', 'CLAUDE.md', '.cursorrules', 'LICENSE', 'CONTRIBUTING.md',
    '.github/CODEOWNERS', '.github/copilot-instructions.md',
    '.github/pull_request_template.md', '.github/workflows/ci.yml', '.githooks/pre-push',
  ];
  const problems = required.filter((file) => !existsSync(file)).map((file) => `${file} is missing`);
  const files = git('ls-files', '--cached', '--others', '--exclude-standard', '-z').split('\0');
  for (const file of files) {
    const name = file.split('/').at(-1);
    if ((name !== '.env.example' && /^\.env(?:\.|$)/.test(name)) ||
        /\.(?:pem|key|p12|pfx|sqlite(?:3)?(?:-wal|-shm)?)$/i.test(name) ||
        /^(?:credentials|drafts|uploads|backups)\//.test(file)) {
      problems.push(`${file} is a credential or runtime path and must stay outside Git`);
    }
  }
  if (existsSync('.github/CODEOWNERS') && !/^\*\s+@\S+/m.test(readFileSync('.github/CODEOWNERS', 'utf8'))) {
    problems.push('CODEOWNERS needs a default owner');
  }
  return problems;
}
