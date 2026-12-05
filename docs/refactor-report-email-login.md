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
