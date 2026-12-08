# Google Developer Group on Campus Passau Journalism Blog

A proposed Passau publication where student journalists can submit articles for editorial review. Local companies can separately submit advertisements and student deals for review. Readers should always be able to distinguish the two.

## Start here

- [Agent instructions](AGENTS.md) and [contributing guide](CONTRIBUTING.md)
- [Project rules](docs/rules/README.md) and [audit playbooks](docs/audit/README.md)
- [Eight-file use-case template](docs/use-cases/README.md)
- [Student article submissions](docs/use-cases/student-submissions/01-student-article-submission/description.md)
- [Company advertisements and deals](docs/use-cases/partnerships-and-deals/01-company-advertisements-and-deals/description.md)
- [Editorial and commercial runbooks](docs/runbooks/README.md)
- [Website AI-driven development reference](docs/reference/README.md)

## Verification

Use Node.js 24 and npm. The starter tooling has no package dependencies.

```bash
npm ci
npm run audit && npm run lint && npm run build
npm test
```

The build writes a preview index of synthetic examples to `dist/demo-preview-index.json`. GitHub CI runs the same checks. Enable the local push guard after cloning with `git config core.hooksPath .githooks`.

The use cases are proposed for review. The product framework, hosting, editor and partner onboarding, and commercial arrangements are open decisions. This repository starts with specifications, synthetic fixtures, and validation tooling.
