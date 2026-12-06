# Refactor report: email-login

## 2026-12-04 — Cleanup pass

- Snapshot: `email-login_snapshot_20261204_173456`; working branch unchanged.
- Deduplicated Resend URL, authorization and JSON-header construction across sign-in, sharing and cleanup emails; moved existing response handling into `notifications/resend.go`.
- Deleted duplicate Google-email normalization; `GetContext` remains the shared normalization point.
- Public interface changes introduced by cleanup: none. Existing email-login interfaces against HEAD predate this pass and remain unchanged.
- Proposed for `dekart-refactor-plan`: share email-store configuration between `app.Configure` and `dekart.configureEmailAuth` without exposing store internals.
- Verification: affected seven Go packages and Go vet passed; client lint passed. No Cypress spec or generated protocol file changed during cleanup.
- Cypress baseline: implementation report records 57 active Cloud tests green on this tree, including an isolated retry; no browser suite rerun for private email-request extraction.
- Deferred: browser email sign-in and real-mailbox proof remain slice 2; no email-sign-in Cypress spec exists yet.
- Independent Ponytail and maintainability reviewers: no remaining actionable findings.
- Review aid: `docs/review-plan-email-login.md`; 23 comments in 16 files, one flag for the pending browser sign-in page.
- No Dekart files staged, committed or pushed; only the required snapshot was pushed.

## 2026-12-05 — Cleanup pass

- Snapshot: `email-login_snapshot_20261205_093925`; working branch and staging area unchanged.
- Moved callbacks for login clicks and sign-out in another tab to private file-level functions in `Header.jsx` and `App.jsx`, passing their inputs explicitly.
- Deleted two redundant `userStream` checks after the account-details guard; no new abstraction, state or mode.
- Interface changes introduced by cleanup: none. Existing draft exports against HEAD are unchanged; no protocol or HTTP contract changed.
- Proposed for `dekart-refactor-plan`: share email-store configuration between `app.Configure` and `dekart.configureEmailAuth`; sharing login redirects would also require a cross-module interface.
- Left the request Promise wrappers separate because their success handling differs; no further deletion or extraction was justified.
- Verification: all server Go packages, client lint and 183 frontend tests passed; Cypress baseline passed 67 tests with three performance tests pending, then all 13 affected browser checks passed after cleanup.
- Logs: `/tmp/refactor-go-before.log`, `/tmp/refactor-unit-after.log`, `/tmp/refactor-cypress-before.log`, `/tmp/refactor-cypress-after.log`, `/tmp/refactor-lint-notes.log`.
- Both independent reviewers have no actionable findings. No Cypress spec, environment file or generated file changed during this pass.
- Coverage gap: full email exchange and revocation have recorded manual mailbox proof; Cypress checks their screens and redirects. Remote-scanner validation remains a release check.
- Review aid: `docs/review-plan-email-login.md`; 39 comments added in 22 files, no `REVIEW!:` flags. Workflows: sign out/switch accounts; confirm email link; request/resend link; connect Google for BigQuery; open login/recover expired sessions.
- No Dekart working changes staged, committed or pushed; only the required snapshot was pushed.
