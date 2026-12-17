
## 2026-12-17

- Removed the saved-query lookup because the only caller already passes a query from the current list. Removed two empty report ID fallbacks. Downloads still omit the report header when the ID is absent.
- Interface changes in this pass: none. Against HEAD, the existing CSV fix had already changed `get` to accept one object with the user's sign-in and workspace information.
- Candidate for `dekart-refactor-plan`: share the repeated sign-in and workspace header logic between the download and gRPC callers. The optional `user` argument is part of the current `get` interface.
- Deferred: trimming the shared-map Cypress setup. The legacy Team test deletion was already in the snapshot.
- Coverage gap: the shared-map regression directly checks file downloads. It does not directly exercise downloads for older saved queries, the viewer list, or remote files used by browser-run queries.
- Verification: Go tests, all 183 Vitest tests, lint, and 28 Cypress tests across five Cloud specs passed.
- After removing the query guard, Vitest, lint, and the Cloud basic Cypress flow passed again.
