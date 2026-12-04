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
