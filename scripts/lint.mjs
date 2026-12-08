import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { filesUnder, readJson } from './audit/files.mjs';

const docFolders = readdirSync('docs', { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== 'reference')
  .map((entry) => `docs/${entry.name}`);
const markdown = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'CONTRIBUTING.md', 'docs/reference/README.md',
  ...docFolders.flatMap(filesUnder), ...filesUnder('.github'), ...filesUnder('fixtures')];

for (const path of markdown.filter((file) => file.endsWith('.md'))) {
  const content = readFileSync(path, 'utf8').replace(/^```[^\n]*\n[\s\S]*?^```[^\n]*$/gm, '');
  for (const match of content.matchAll(/\]\(([^\s)]+)\)/g)) {
    const [target] = match[1].split('#');
    if (!target || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
    if (!existsSync(resolve(dirname(path), decodeURIComponent(target)))) {
      console.error(`${path}: unresolved Markdown link ${target}`);
      process.exitCode = 1;
    }
  }
}

for (const path of filesUnder('scripts').filter((file) => file.endsWith('.mjs'))) {
  execFileSync(process.execPath, ['--check', path], { stdio: 'inherit' });
}
for (const path of ['package.json', 'package-lock.json', ...filesUnder('fixtures')]) {
  if (path.endsWith('.json')) readJson(path);
}
if (!process.exitCode) console.log('JavaScript syntax, JSON, and local documentation links passed');
