# Audit branch isolation and git hygiene

Read the [rule](../rules/01-git-and-branching.md).

- Inspect the working tree and PR diff. Verify the branch, spec link, sanitized fixtures and the pre-push guard.
- Run `npm run audit:git` for the related static checks.
- Record the reviewed revision, evidence, and the file or public surface affected by each finding.
