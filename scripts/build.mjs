import { mkdirSync, writeFileSync } from 'node:fs';
import { auditContent, readFixtures } from './audit/content.mjs';

const fixtures = readFixtures();
const problems = auditContent(fixtures);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const entries = fixtures.map(({ record }) => {
  const { kind, slug, locale, title, sponsor, disclosure, publicByline } = record;
  return { kind, slug, locale, title, sponsor, disclosure, publicByline };
});
mkdirSync('dist', { recursive: true });
writeFileSync('dist/demo-preview-index.json', `${JSON.stringify({ synthetic: true, entries }, null, 2)}\n`);
console.log(`Built synthetic preview index (${entries.length} entries)`);
