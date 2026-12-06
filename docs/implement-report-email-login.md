Plan: /Users/vladi/dev/magic/docs/cloud-email-login-spec.md

## 2026-12-04 — Slice 1

Implemented the server slice on `email-login`; changes remain unstaged and uncommitted.

- Tests: all seven affected Go packages passed; `emailauth` passed with `-race`; 180 client tests and client lint passed. The migration collision check passed in a rolled-back local PostgreSQL transaction.
- Cypress: all 57 active tests in the 22 tracked Cloud specs passed across the full run and an isolated retry of `widgetsReportConflict.cy.js`; three performance tests were pending. The retry passed both tests. [Video](/Users/vladi/dev/dekart/cypress/videos/widgetsReportConflict.cy.js.mp4). Logs: `/tmp/email-cypress2.log`, `/tmp/email-cypress-widget-rerun.log`.
- Review: final independent correctness review had no findings; the PostgreSQL collision finding was fixed and regression-tested.
- Deviations: the migration guard also preserves conflicting mixed-case variants when neither is canonical. Enum value 34 is appended so the existing client's environment lookup keeps working. Public interfaces are unchanged from the plan.
- Files outside the plan: this required handoff report. A concurrent change to Magic `docs/ev-kwh-unknown-time-and-range-spec-20261203.md` was auto-finalized as `79372d7` under Magic's mandatory dirty-workspace rule; no Dekart files were staged or committed.
- Candidates for `dekart-refactor`: duplicate email-store setup in server/HTTP configuration; duplicate Resend request construction for sign-in email.
- Known failures outside scope: the wildcard run included three ignored temporary specs absent from the CI matrix: `tmpWorkspaceDelete.cy.js` (four assertions expect “Delete” while unchanged UI says “Delete workspace”), `tmpWidgetsNavigation.cy.js` (one `visState` assertion), and `tmpMapLayerIncidentReplay.cy.js` (one Electron renderer crash, two skipped cases). The full wildcard run therefore exited nonzero: 68 passed, seven failed, three pending, two skipped; its one tracked React update-depth failure passed on isolated retry.
- Open questions: none. Client email sign-in and the real-mailbox/browser smoke test remain slice 2; slices 1 and 2 must deploy together.

## 2026-12-05 — Slice 2

Implemented slice 2 on `email-login`; changes remain unstaged and uncommitted.

- Tests: 182 frontend tests, lint, production build, four Go packages, all 57 active tracked Cloud tests (full run plus focused retry), and eight new screen checks passed. The final focused run passed 10/10. [Login video](/Users/vladi/dev/dekart/cypress/videos/tmpEmailLogin.cy.js.mp4); [Cloud flow video](/Users/vladi/dev/dekart/cypress/videos/cloudBasicFlowStart.cy.js.mp4). Final clean correctness review: no findings.
- Local mailbox smoke: `vladi@dekart.xyz`, headless Chrome CDP, real Resend link. Opening/rendering/reloading did not sign in; Continue, protected request, Google-only action message, reload and new window passed. Sign-out cleared both windows; the revoked bearer returned gRPC Unauthenticated; no Google authentication/revocation request occurred. Log: `/tmp/dekart-slice2-smoke.log`.
- Deviations: local smoke instead of staging, as requested. A remote scanner cannot reach the local URL; staging/scanner verification remains a release check. Cypress email sign-in was not added, per the plan.
- Files outside the client plan: `src/server/app/app.go` and `emaillogin_test.go` register/prove successful production HTTP responses for both new client routes; Cypress Google-login setup/public-report expectations; this handoff report. No generated files or environment files were edited.
- Candidates for `dekart-refactor`: repeated grpcCall promise wrappers; session-expiry redirects shared by AppRedirect and GrantScopesPage.
- Known failures outside scope: ignored `tmpWidgetsNavigation.cy.js` has one existing `visState` assertion failure; ignored `tmpWorkspaceDelete.cy.js` has four existing “Delete” versus “Delete workspace” failures. The wildcard run exited nonzero with 77 passed, six failed, three pending; its tracked public-report failure was fixed and passed the final retry. Logs: `/tmp/dekart-slice2-cloud.log`, `/tmp/dekart-slice2-focused-final2.log`.
- Open questions: none. Slices 1 and 2 must release together.

## 2026-12-05 — Sign-in design update

- Applied the supplied `Downloads/Dekart sign-in email link + Google-project` designs to sign-in, email confirmation, resend, pending, recovery, error, signed-out, switch-account, Google-required views, and the notification email. Added the supplied Google logo and a shared responsive page shell.
- Preserved reusable 15-minute links and explicit confirmation. Removed inaccurate single-use/already-used wording. The revoked-session switch screen omits the mockup's current-account/Keep action. Rate limiting stays server-controlled rather than permanently disabling the form without a retry deadline.
- Fixed review findings: existing Google-auth BigQuery maps now reach the explanation for email users; its Google button requests sensitive scopes directly and preserves the destination and pending connection dialog; session reset no longer retains the previous workspace/dialog in an initially empty tab.
- Verification: lint, 183 frontend tests, notification Go tests, production build, and all 13 focused Cloud Cypress checks passed. New regressions failed before their fixes. Final independent correctness review: no findings. Production Cloud login verified at `http://localhost:8080/login` after server restart.
- Visuals: 13 supplied page states and two mobile layouts captured in `/Users/vladi/Downloads/Dekart sign-in updated design/`; `screenshots.txt` labels simulated responses and example identities. Original mockups were not modified. No real email or Google sign-in was performed during the design previews.
- Evidence: `/tmp/dekart-design-cypress-final.log`; `/tmp/dekart-design-unit-final.log`; `/tmp/dekart-design-go.log`; Cypress video `/Users/vladi/dev/dekart/cypress/videos/tmpEmailLogin.cy.js.mp4`.
- Refactor candidates: existing connection-dialog recovery and shared login redirects. No new dark library or environment variables. Changes remain unstaged and uncommitted; staging/remote-scanner validation remains the release check.

## 2026-12-06 — Remove email-link secrets from the URL

- Capture the link in component memory, then replace the current URL without its fragment before confirmation. Continue remains the sign-in trigger; retries retain the captured token and destination. Newly opened links in the same page replace the earlier captured link and clear its error.
- Refreshing the cleaned URL shows instructions to reopen the email link or request a new one. Updated the existing review-plan description to match.
- Verification: the four initial URL-removal checks failed before the fix; a same-page link regression also failed before its fix. All 13 checks in the existing temporary Cloud login spec, 183 frontend tests and lint now pass. Clean code review: no findings. No backend, generated or environment files changed; no new dependencies or persistent token storage.
- Evidence: `/tmp/email-link-url-cleanup/`; video `cypress/videos/tmpEmailLogin.cy.js.mp4`. The regression additions remain in the existing ignored feature-driving spec. No changes staged, committed or pushed.

## 2026-12-06 — Use the existing email template pattern

- Moved sign-in HTML and plain text into `notifications/templates/email_login.html` and `email_login.txt`, loaded by the existing embedded-template setup. The sender now renders template data rather than formatting inline HTML or escaping fields manually.
- Notification and Dekart server Go tests passed; the delivery test checks an address containing an apostrophe and ampersand. A standalone render comparison matched the original HTML for normal and escaped addresses, apart from the template file's trailing newline. Clean code review: no findings. No live mailbox or email-client preview was performed for this structural move.
- Updated the review plan's email-sending step. Changes remain unstaged and uncommitted. Evidence: `/tmp/email-login-templates/`.
