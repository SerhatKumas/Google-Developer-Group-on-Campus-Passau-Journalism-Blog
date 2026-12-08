import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const directory = 'docs/use-cases';
const categories = ['student-submissions', 'editorial-publishing', 'partnerships-and-deals'];
const required = ['description', 'requirements', 'spec', 'data-model', 'api', 'ui-ux', 'test-plan', 'tasks'];

const useCasePath = /^docs\/use-cases\/(student-submissions|editorial-publishing|partnerships-and-deals)\/\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/;

function checkFiles(folder, names) {
  const problems = [];
  for (const name of names) {
    const path = join(folder, `${name}.md`);
    try {
      if (!readFileSync(path, 'utf8').trim()) problems.push(`${path} is empty`);
    } catch {
      problems.push(`${path} is missing or unreadable`);
    }
  }
  return problems;
}

export function auditUseCases() {
  const problems = checkFiles(directory, ['README']);
  problems.push(...checkFiles(join(directory, '_template'), required));
  for (const category of categories) {
    const folder = join(directory, category);
    problems.push(...checkFiles(folder, ['README']));
    for (const entry of readdirSync(folder, { withFileTypes: true }).filter((item) => item.isDirectory())) {
      const useCase = join(folder, entry.name);
      if (!useCasePath.test(useCase)) problems.push(`${useCase} needs a numbered kebab-case directory name`);
      problems.push(...checkFiles(useCase, required));
    }
  }
  return problems;
}
