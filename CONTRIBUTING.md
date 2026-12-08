# Contributing

1. Sync `main`, create a scoped branch, and prepare or update an [eight-file use case](docs/use-cases/README.md). Get the specification reviewed first.
2. Include only synthetic editorial or commercial fixtures. Keep contributor contacts, unpublished copy, private source records, company inquiries, and credentials out of the repository.
3. Use Conventional Commits such as `docs(editorial): specify student article review` or `fix(commercial): hide expired offers from search`.
4. Run `npm run audit && npm run lint && npm run build` and `npm test`, then complete the [PR template](.github/pull_request_template.md).
5. Request chapter code-owner review. Consult the [editorial and commercial runbooks](docs/runbooks/README.md) for decisions about actual content.

After cloning, install the pre-push guard with `git config core.hooksPath .githooks`. Configure required checks and review policies in GitHub when the remote is created.
