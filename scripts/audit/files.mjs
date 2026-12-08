import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function filesUnder(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
