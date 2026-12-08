# Audit playbooks

Run `npm run audit` for automated checks. Use the playbooks and record manual evidence when a change affects an author, editor, business or reader.

- [Branch isolation and Git hygiene](01-git-and-branching-audit.md) · `npm run audit:git`
- [Commits and pull requests](02-commit-and-push-audit.md) · `npm run audit:gov`
- [Editorial standards and corrections](03-editorial-integrity-audit.md) · reviewer or integration check
- [Student authors and submission access](04-student-submissions-audit.md) · reviewer or integration check
- [Advertising, sponsor labels, and company offers](05-advertising-and-deals-audit.md) · `npm run audit:content`
- [Privacy and media rights](06-privacy-and-media-rights-audit.md) · `npm run audit:gov`
- [Specification-first development](07-use-cases-and-specifications-audit.md) · `npm run audit:use-cases`
- [Localization, accessibility, and publishing UX](08-localization-and-accessibility-audit.md) · reviewer or integration check
- [Publication authorization and public reads](09-publication-architecture-audit.md) · reviewer or integration check
- [AI assistance and newsroom review](10-ai-assistance-audit.md) · reviewer or integration check

The starter audits inspect repository governance, use-case completeness, and synthetic content fixtures. Production authorization, caching, legal review and accessibility require separate evidence.
