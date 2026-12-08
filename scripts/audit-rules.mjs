import { auditContent } from './audit/content.mjs';
import { auditGit, auditGovernance } from './audit/governance.mjs';
import { auditUseCases } from './audit/use-cases.mjs';

const modules = { git: auditGit, gov: auditGovernance, 'use-cases': auditUseCases, content: auditContent };
const requested = process.argv[2];
for (const name of requested ? [requested] : Object.keys(modules)) {
  try {
    if (!Object.hasOwn(modules, name)) throw new Error('Unknown audit module');
    const problems = modules[name]();
    if (!problems.length) console.log(`PASS ${name}`);
    for (const problem of problems) console.error(`FAIL ${name}: ${problem}`);
    if (problems.length) process.exitCode = 1;
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}`);
    process.exitCode = 1;
  }
}
