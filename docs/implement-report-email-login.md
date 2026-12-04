Plan: /Users/vladi/dev/magic/docs/cloud-email-login-spec.md

## 2026-12-03

Slice 1 is incomplete. Server implementation and tests are uncommitted on `email-login`.

- Tests: all six affected Go packages passed before adding the mixed-case regression; the initial mixed-case regression failed at an unaccepted-invite precondition (corrected during the resume below). `git diff --check` passes. Proto files were generated with `make proto`.
- Cloud Cypress on `.env.cloud`, local Postgres: six tests passed, including Google info-token login and anonymous public report access. `cloudBasicFlowEnd.cy.js` failed because the existing Google refresh-token fixture returns `invalid_grant`. Stopped during `keplerReportLoad.cy.js` after confirming the plan gap; remaining specs and device flow were not verified.
- The original Google/public-report video was replaced by the later Cypress run; current videos are linked in the resume report below.
- Plan deviation: historical email references need a migration or a canonical-identity lookup. The approved migrations only create new tables, while historical `users.email` and report author references remain exact-case even with email login off. Clean review reported this as P1; the failing regression remains in `src/server/dekart/emaillogin_test.go`.
- Files outside plan: this hand-off report only.
- Refactor candidates: duplicate store initialization and session-duration parsing in `app` and `dekart`.
- Known failures outside scope: private Google refresh-token fixture rejected with `invalid_grant`; no real mail was sent. Client and staging smoke test belong to slice 2.
- Open decision: (1) update the plan with safe normalization of stored email references and collision handling (recommended), or (2) change the lower-case identity requirement to preserve existing stored identity casing. No branch was created and nothing was staged, committed or pushed.
- Stopped under [dekart-implement](/Users/vladi/dev/magic/skills/dekart-implement/SKILL.md): “The tests reveal behavior the plan does not cover.”

## 2026-12-03 — resumed with the updated lower-case plan

Slice 1 implemented; Dekart changes remain uncommitted on `email-login`.

- Tests: all six affected Go packages pass (`emailauth`, `user`, `deviceauth`, `dekart`, `app`, `notifications`); `go vet` and `git diff --check` pass. The mixed-case account regression now checks an accepted membership, preserved role and Google scope, and one user row. The earlier fixture had failed before sign-in because its invite was unaccepted.
- Migrations: SQLite acceptance tests pass for membership, invites, unique-key collisions and `UNKNOWN_EMAIL`. Both migration copies are identical. Local Postgres applied version 58; the final normalization SQL also passed a rolled-back temporary-table check on Postgres, including multiple mixed-case collisions.
- Cloud: all 24 tracked specs except the acknowledged `cloudBasicFlowEnd.cy.js` were run on `.env.cloud` with local Postgres. Initial result: 50 passed, 6 failed, 3 performance tests pending. Both React “maximum update depth” failures (`keplerReportLoad.cy.js`, `widgetsNavigation.cy.js`) passed unchanged on a focused rerun: 52 passing unique tests after reruns, 4 blocked by the Google fixture, 3 performance tests pending. Google info-token login, anonymous public report access and device authorization passed.
- Video: [Kepler report-load rerun](/Users/vladi/dev/dekart/cypress/videos/keplerReportLoad.cy.js.mp4), [widget navigation rerun](/Users/vladi/dev/dekart/cypress/videos/widgetsNavigation.cy.js.mp4). Logs: `/tmp/email-resume-cloud.log`, `/tmp/email-ui-rerun.log`.
- Plan details: unique-key guards also preserve groups containing multiple mixed-case variants without a canonical row, after a failing regression demonstrated a startup failure. Device-token session comparison uses `NormalizeEmail` so tokens issued before migration continue to work. No extra public interfaces were added. Clean correctness review has no remaining findings.
- Files outside plan: this hand-off report only; no client application code changed.
- Refactor candidates: duplicate email-store initialization and duration parsing in `app` and `dekart`.
- Known failures outside scope: `queryParameterBigQueryRendering.cy.js` (1 test), `sharedWorkspaceEditorAccess.cy.js` (1 test), and `viewToEditQueryParameters.cy.js` (2 tests) return `invalid_grant` while exchanging the existing Google refresh-token fixture. `cloudBasicFlowEnd.cy.js` remains the previously acknowledged fixture failure and was excluded. The two initial rendering failures were intermittent and passed on rerun.
- Open questions: none. Feature remains off by default; client and staging mailbox smoke test belong to slice 2. Nothing in Dekart was staged, committed or pushed.

## 2026-12-04 — slice 1a

- Tests: concurrency regression first failed with 8 sends from 32 requests; fixed tests pass with two independent stores and no rows left by refused requests, including 10 race-enabled runs.
- Tests: all server Go tests, server `go vet`, frontend lint and 183 frontend tests (25 files) pass; final affected-package and startup tests also pass.
- Cloud: all 25 tracked specs are green after rerun: 57 passing tests, 3 existing performance tests pending. Initial run had one React maximum-update-depth failure in report-save; its unchanged 12-test rerun and the 2-test Google/public-report rerun passed on the final server started with `DEKART_REQUIRE_EMAIL=1`. Trial/device authorization passed too.
- Videos: [report-save rerun](../cypress/videos/reportSaveRegression.cy.js.mp4), [Google/public reports](../cypress/videos/cloudBasicFlowStart.cy.js.mp4), [trial/device flow](../cypress/videos/trialAcknowledgement.cy.js.mp4). Logs: `/tmp/email-1a-cloud.log`, `/tmp/email-1a-cloud-rerun.log`.
- Compatibility: real Compose rendering first reproduced the dropped legacy flag; both services now preserve required sign-in with legacy-only settings. New/legacy settings and the startup warning are covered through `app.Configure` tests.
- Implementation: count send attempts after inserting; remove refused attempts; add `RequireEmail`, retain the old environment variable for one release, separate credential checks in `GetContext`, and expose approved GetEnv values 35/36 with client/CI/Compose/license updates. Proto generated with `make proto`; clean correctness review has no remaining findings.
- Plan deviation: the requested Dekart plan path does not exist; used the current canonical Magic plan named at the top. Existing Cloud-only email links remain unchanged.
- Files outside the plan: `.env.example` now shows the new setting; this hand-off report.
- Refactor candidates: duplicate email-store setup and repeated checks of the new/legacy settings across app, public settings, connections and license startup.
- Known failures outside scope: the broad Cloud wildcard also selected ignored local reproductions; `tmpWidgetsNavigation.cy.js` failed 1 test and `tmpWorkspaceDelete.cy.js` failed 4. No Cypress spec was edited or suppressed. The initial committed report-save failure was transient; real-mail/UI smoke testing remains in slice 2.
- Open questions: none. Branch remains `email-login`; nothing was added to the index, committed or pushed by this pass.
