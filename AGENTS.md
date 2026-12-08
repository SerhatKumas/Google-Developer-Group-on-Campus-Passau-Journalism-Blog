# Journalism Blog Agent Rules

Read the [engineering directive](docs/agents/AGENTS.md), [rules](docs/rules/README.md), and [audit playbooks](docs/audit/README.md).

1. Work on a scoped `feat/`, `fix/`, or `chore/` branch. Direct development, commits, and pushes on `main` are prohibited.
2. Locate or prepare the [eight-file use case](docs/use-cases/README.md) and obtain review before implementation. Verify official framework documentation for the version selected by the project.
3. Treat student submissions, identities, sources, and unpublished media as private. Use synthetic fixtures in Git and tests. Keep data access behind server-side services.
4. Bind publication to a human decision on the exact content revision. Check role, ownership, and revision on the server. A substantive edit requires new approval.
5. Keep editorial articles and commercial listings in distinct submission, approval, and publication flows. Identify commercial content and its sponsor wherever displayed. Enforce offer validity on public reads.
6. Use rights-cleared media, verified factual claims, localized interface labels, and accessible content. Follow the correction and withdrawal procedures.
7. Run `npm run audit && npm run lint && npm run build` and `npm test` before requesting review.
