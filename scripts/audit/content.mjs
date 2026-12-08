import { filesUnder, isObject, readJson } from './files.mjs';

const kinds = ['article', 'advertisement', 'deal'];
const common = ['synthetic', 'kind', 'slug', 'locale', 'title', 'revision', 'approval', 'media'];
const commercial = ['sponsor', 'compensated', 'disclosure', 'destination', 'terms', 'startsAt', 'endsAt'];
const present = (value) => typeof value === 'string' && value.trim() !== '';

function onlyKeys(record, keys) {
  return isObject(record) && Object.keys(record).every((key) => keys.includes(key));
}

function timestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)) return NaN;
  const milliseconds = Date.parse(value);
  return Number.isFinite(milliseconds) && new Date(milliseconds).toISOString() === value.replace(/Z$/, '.000Z')
    ? milliseconds : NaN;
}

function syntheticDestination(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname.endsWith('.invalid') && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function inspectFixture(record) {
  if (!isObject(record) || !kinds.includes(record.kind)) return ['Unknown publication kind'];
  const problems = [];
  const editorial = record.kind === 'article';
  const fields = [...common, ...(editorial ? ['publicByline'] : commercial)];
  if (!onlyKeys(record, fields)) problems.push('Unexpected or private fields in the public fixture');
  if (record.synthetic !== true || typeof record.slug !== 'string' || !/^example-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) {
    problems.push('Public fixtures must be synthetic with an example slug');
  }
  if (!['en', 'de'].includes(record.locale) || !present(record.title)) problems.push('A supported locale and headline are required');
  const role = editorial ? 'editor' : 'commercial-reviewer';
  if (!Number.isSafeInteger(record.revision) || record.revision < 1 ||
      !onlyKeys(record.approval, ['role', 'revision']) || record.approval.revision !== record.revision || record.approval.role !== role) {
    problems.push('Fixture requires the correct reviewer role and exact approved revision');
  }
  if (record.media !== undefined && (!onlyKeys(record.media, ['credit', 'alt', 'rightsVerified']) ||
      !present(record.media.credit) || !present(record.media.alt) || record.media.rightsVerified !== true)) {
    problems.push('Illustrative media requires a credit, alt text, and reviewed rights');
  }

  if (editorial) {
    if (!present(record.publicByline)) problems.push('Editorial fixture requires its approved public byline');
    return problems;
  }

  const adLabel = record.kind === 'advertisement' || record.compensated === true;
  const disclosure = adLabel ? { en: 'Advertisement', de: 'Anzeige' } : { en: 'Company offer', de: 'Firmenangebot' };
  if (typeof record.compensated !== 'boolean' || !onlyKeys(record.disclosure, ['en', 'de']) ||
      record.disclosure.en !== disclosure.en || record.disclosure.de !== disclosure.de) {
    problems.push('Commercial fixture requires the correct bilingual disclosure and compensation flag');
  }
  if (!present(record.sponsor) || !present(record.terms)) problems.push('Commercial fixture requires a sponsor and offer terms');
  if (!syntheticDestination(record.destination)) problems.push('Commercial fixture requires an HTTPS .invalid destination without credentials');
  if (!(timestamp(record.endsAt) > timestamp(record.startsAt))) problems.push('Commercial fixture requires an ordered UTC visibility window');
  return problems;
}

export function readFixtures() {
  return filesUnder('fixtures').filter((file) => file.endsWith('.json')).sort().map((file) => ({ file, record: readJson(file) }));
}

export function auditContent(fixtures = readFixtures()) {
  const problems = [];
  const slugs = new Set();
  const found = new Set();
  for (const { file, record } of fixtures) {
    problems.push(...inspectFixture(record).map((problem) => `${file}: ${problem}`));
    const key = `${record?.locale}/${record?.slug}`;
    if (slugs.has(key)) problems.push(`${file}: duplicate locale and slug`);
    slugs.add(key);
    found.add(record?.kind);
  }
  for (const kind of kinds) if (!found.has(kind)) problems.push(`Missing synthetic ${kind} fixture`);
  return problems;
}
