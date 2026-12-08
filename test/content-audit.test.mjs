import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { auditContent, inspectFixture, readFixtures } from '../scripts/audit/content.mjs';

const fixtures = readFixtures();
const fixture = (kind) => fixtures.find(({ record }) => record.kind === kind).record;

test('validates all three synthetic publication types', () => {
  assert.deepEqual(auditContent(fixtures), []);
});

test('editorial fixture denies a mismatched role or stale revision', () => {
  const article = fixture('article');
  const approval = { role: 'commercial-reviewer', revision: article.revision - 1 };
  assert.match(inspectFixture({ ...article, approval }).join(), /correct reviewer role and exact approved revision/);
});

test('private fields and unreviewed media are rejected from public fixtures', () => {
  const article = fixture('article');
  const problems = inspectFixture({
    ...article, privateNotes: 'Synthetic private input', media: { ...article.media, rightsVerified: false },
  }).join();
  assert.match(problems, /private fields/);
  assert.match(problems, /reviewed rights/);
});

test('compensated offers require advertising disclosures in both interface languages', () => {
  const deal = fixture('deal');
  assert.match(inspectFixture({ ...deal, compensated: true }).join(), /bilingual disclosure/);
  const disclosure = { en: 'Advertisement', de: 'Anzeige' };
  assert.deepEqual(inspectFixture({ ...deal, compensated: true, disclosure }), []);
});

test('commercial fixtures require safe synthetic links and a valid window', () => {
  const ad = fixture('advertisement');
  for (const destination of ['http://example.invalid', 'https://real.example.com', 'https://user@example.invalid']) {
    assert.match(inspectFixture({ ...ad, destination }).join(), /HTTPS .invalid destination/);
  }
  for (const endsAt of [ad.startsAt, '2026-12-31T18:00:00Z', '2027-02-30T18:00:00Z']) {
    assert.match(inspectFixture({ ...ad, endsAt }).join(), /ordered UTC visibility window/);
  }
});

test('duplicate locale and slug are reported', () => {
  assert.match(auditContent([...fixtures, { ...fixtures[0], file: 'fixtures/copy.json' }]).join(), /duplicate locale and slug/);
});

test('local push guard blocks main and accepts scoped branches', () => {
  const hook = fileURLToPath(new URL('../.githooks/pre-push', import.meta.url));
  for (const [remote, expected] of [['refs/heads/main', 1], ['refs/heads/feat/example', 0]]) {
    const run = spawnSync(hook, { input: `refs/heads/feat/example local ${remote} remote\n`, encoding: 'utf8' });
    assert.equal(run.status, expected);
  }
});
