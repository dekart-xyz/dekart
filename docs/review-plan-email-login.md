# Review plan: email-login

21 files in plan, 0 staged and already reviewed, 13 not in plan. Generated 2026-12-04.

## Flags

- [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) Email links lead to /login/email, whose browser sign-in page must be delivered with these endpoints.

## Contracts

- [proto/dekart.proto:6](../proto/dekart.proto#L6) [+L1168](../proto/dekart.proto#L1168) `RequestEmailLink`, `SignInWithEmailLink`, `SignOutEmailSession`: adds requests for sending a sign-in link, exchanging it for a browser session, and signing out; these were present before cleanup.
- [proto/dekart.proto:594](../proto/dekart.proto#L594) `TYPE_REQUIRE_EMAIL_LINK`: appends setting number 34 so earlier client setting numbers stay unchanged.
- [migrations/000057_email_login.up.sql:1](../migrations/000057_email_login.up.sql#L1) [sqlite/migrations/000056_email_login.up.sql:1](../sqlite/migrations/000056_email_login.up.sql#L1) `email_login_sends`, `email_sessions`: stores send attempts and session hashes with expiry times.
- [migrations/000058_lowercase_emails.up.sql:1](../migrations/000058_lowercase_emails.up.sql#L1) [sqlite/migrations/000057_lowercase_emails.up.sql:1](../sqlite/migrations/000057_lowercase_emails.up.sql#L1) `users`, account history and permissions: makes addresses lower-case while leaving conflicting unique addresses unchanged.
- [src/server/notifications/notifications.go:45](../src/server/notifications/notifications.go#L45) `Service.SendEmailLoginLink`: delivery returns an error to the requesting user; this addition predates cleanup.
- [src/server/user/claims.go:39](../src/server/user/claims.go#L39) [+L54](../src/server/user/claims.go#L54) `Claims`, `ClaimsCheckConfig`: carries the current email session and supplies the store used to check it; these additions predate cleanup.
- [src/server/dekart/server.go:37](../src/server/dekart/server.go#L37) `Server`: owns the store used by email sign-in and sign-out.

## Workflows, hardest to reverse first

### 1. Start the server and update stored addresses

Change: Existing email-login migrations and settings stay unchanged; cleanup only changes private email request construction and removes a duplicate address conversion.
Trigger: The server process starts.

1. [src/server/main.go:254](../src/server/main.go#L254) `main` (unchanged): checks the license before opening the database.
2. [src/server/app/licensecheck.go:32](../src/server/app/licensecheck.go#L32) `enabledSSOEnvVars` [auth]: includes required email sign-in in methods that require a license.
3. [src/server/main.go:124](../src/server/main.go#L124) `applyMigrations` (unchanged) [migration] [writes]: applies the matching PostgreSQL or SQLite migrations listed above before starting request handling.
4. [src/server/dekart/server.go:68](../src/server/dekart/server.go#L68) `NewServerWithRuntimeLicense`: creates the server and rejects invalid email sign-in settings.
5. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `emailLinksEnabled`, `configureEmailAuth` [auth]: enables explicit email sign-in or Cloud email sign-in alongside Google, validates delivery settings and session lifetime, then opens the store.
6. [src/server/deviceauth/token.go:36](../src/server/deviceauth/token.go#L36) [+L47](../src/server/deviceauth/token.go#L47) `NewJWTIssuer`, `KeyPair`: shares configured signing keys or the existing in-memory fallback with device sign-in.
7. [src/server/app/app.go:350](../src/server/app/app.go#L350) [+L366](../src/server/app/app.go#L366) `Configure` [auth]: opens a second email store for request checks and passes it into `ClaimsCheckConfig`; deduplicating this setup needs an interface plan.
8. [src/server/user/claims.go:172](../src/server/user/claims.go#L172) [+L182](../src/server/user/claims.go#L182) `validateConfig` [auth]: permits Cloud email plus Google, and rejects other mixed sign-in settings.
9. [src/server/app/app.go:137](../src/server/app/app.go#L137) `configureGRPC` (unchanged): registers the server's request handlers, then `Configure` starts routing requests through identity and workspace checks.

### 2. Request an email link, sign in, and sign out

Change: Sign-in email requests share the same request builder as other emails; delivery failures still return the same messages and hide provider response bodies.
Trigger: A caller sends an email sign-in request; browser controls for this flow are still pending.

1. [src/server/app/app.go:391](../src/server/app/app.go#L391) `Configure` (seen): checks any supplied identity and workspace, then passes the request to the registered server handler.
2. [proto/dekart.proto:6](../proto/dekart.proto#L6) `RequestEmailLink(RequestEmailLinkRequest)`: carries the address and the requested next page.
3. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `RequestEmailLink` [auth]: requires enabled email sign-in, validates a work address, and passes sending to the store.
4. [src/server/user/email.go:1](../src/server/user/email.go#L1) `NormalizeEmail`: trims and lower-cases addresses while preserving the anonymous identity marker.
5. [src/server/emailauth/emailauth.go:1](../src/server/emailauth/emailauth.go#L1) `RequestLink`, `sendLimit` [writes] [concurrency]: deletes expired records, records the attempt, checks the minute/hour/day limits, and removes refused attempts before returning a wait error.
6. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `RequestEmailLink` (seen): builds a fifteen-minute sign-in link with its secret after `#` and retains only a local next-page path.
7. [src/server/notifications/email.go:1](../src/server/notifications/email.go#L1) `SendEmailLoginLink`: creates text and escaped HTML, retaining the caller's request cancellation and delivery error handling.
8. [src/server/notifications/resend.go:1](../src/server/notifications/resend.go#L1) `newEmailRequest`: builds `POST https://api.resend.com/emails` with the delivery key and JSON headers; the caller sends it and closes the response.
9. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `RequestEmailLink` (seen): returns the resend delay on success, a rate-limit error for excess attempts, or a delivery error when sending fails.
10. [proto/dekart.proto:1168](../proto/dekart.proto#L1168) `SignInWithEmailLink(SignInWithEmailLinkRequest)`: carries the secret from the email link.
11. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `SignInWithEmailLink` [auth] [writes]: requires enabled email sign-in and calls `Store.SignIn` to verify the link and create a session.
12. [src/server/emailauth/emailauth.go:1](../src/server/emailauth/emailauth.go#L1) `SignIn` [writes]: checks the signature, intended use and expiry, creates a random session secret, and stores its hash and fixed expiry in `email_sessions`.
13. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `SignInWithEmailLink` (seen): inserts or updates the user without replacing Google consent and returns the session secret and address; if saving fails, deletes the new session and returns an error.
14. [proto/dekart.proto:1168](../proto/dekart.proto#L1168) `SignOutEmailSession(SignOutEmailSessionRequest)`: uses the session identity already attached to the request.
15. [src/server/dekart/email.go:1](../src/server/dekart/email.go#L1) `SignOutEmailSession` [auth] [writes]: deletes only the current email session through `Store.DeleteSession` and returns an empty success response even when already signed out.
16. [src/server/emailauth/emailauth.go:1](../src/server/emailauth/emailauth.go#L1) `DeleteSession` [writes]: deletes the row matching the secret's hash, so the next request can no longer use it.

### 3. Check signed-in requests and preserve Google consent

Change: All returned identities are normalized once at the shared boundary; device credentials still normalize earlier for their stored-session comparison.
Trigger: A browser or device makes a request with an authorization header, or Google completes consent.

1. [src/server/app/app.go:391](../src/server/app/app.go#L391) `Configure` (seen): asks `ClaimsCheck.GetContext` for the request's identity before selecting a handler.
2. [src/server/user/claims.go:321](../src/server/user/claims.go#L321) [+L331](../src/server/user/claims.go#L331) [+L341](../src/server/user/claims.go#L341) `GetContext` [auth]: preserves anonymous public-report access, checks signed-in requests, and normalizes every returned address before attaching it to the request.
3. [src/server/user/email.go:1](../src/server/user/email.go#L1) `validateBearerToken` [auth]: checks email sessions locally, preserves snapshot and device handling, rejects sign-in-link credentials, and calls Google only when enabled.
4. [src/server/emailauth/emailauth.go:1](../src/server/emailauth/emailauth.go#L1) `IsSessionToken`, `SessionEmail` [auth]: recognizes email-session secrets and reads only unexpired rows matching their hashes, without extending expiry.
5. [src/server/user/devicejwt.go:21](../src/server/user/devicejwt.go#L21) [+L53](../src/server/user/devicejwt.go#L53) `validateDeviceAuthToken` [auth]: normalizes the signed device address before checking its active stored session; the previous private routing function has moved into `validateBearerToken`.
6. [src/server/user/claims.go:234](../src/server/user/claims.go#L234) `validateAuthToken` (unchanged from HEAD): returns Google's address; `GetContext` performs the shared normalization.
7. [src/server/dekart/workspace.go:414](../src/server/dekart/workspace.go#L414) `SetWorkspaceContext` (unchanged): resolves workspace access for the checked identity before the requested operation runs.

Branch from step 3, Google consent completes:
3a. [src/server/app/app.go:299](../src/server/app/app.go#L299) `configureHTTP` (unchanged): routes `/authenticate` to the Google consent handler only when Google sign-in is enabled.
3b. [src/server/user/claims.go:511](../src/server/user/claims.go#L511) [+L525](../src/server/user/claims.go#L525) `requestToken` [writes]: saves Google consent under the normalized address, preserving the existing account and its scope update rules.
3c. [src/server/user/claims.go:503](../src/server/user/claims.go#L503) `requestToken` (seen): returns the existing redirect response to the browser.

### 4. Invite or update a workspace member

Change: Member addresses match sign-in addresses; invitation emails use the shared request builder with unchanged delivery errors.
Trigger: An admin submits an invitation or changes a member from the workspace members page.

1. [src/client/MembersTab.jsx:36](../src/client/MembersTab.jsx#L36) `MembersTab` (unchanged): dispatches the entered email, member action and role.
2. [src/client/actions/workspace.js:157](../src/client/actions/workspace.js#L157) `updateWorkspaceUser` (unchanged): sends `UpdateWorkspaceUserRequest` through `grpcCall`.
3. [src/server/dekart/workspace.go:617](../src/server/dekart/workspace.go#L617) `UpdateWorkspaceUser` [auth] [writes] [billing]: normalizes the address, checks admin access, inserts the change into `workspace_log`, refreshes workspace seats and sends an invitation only for an addition.
4. [src/server/notifications/notifications.go:165](../src/server/notifications/notifications.go#L165) `SendWorkspaceInvite`, `dispatchWorkspaceInvite` (unchanged): renders the invitation and passes its payload to `dispatchEmail`.
5. [src/server/notifications/resend.go:1](../src/server/notifications/resend.go#L1) `dispatchEmail`, `isInvalidRecipientEmail`: builds the shared request, sends it, closes the response, and preserves invalid-recipient detection and bounded provider details for existing logs.
6. [src/server/notifications/resend.go:1](../src/server/notifications/resend.go#L1) `newEmailRequest` (seen): supplies the request headers.
7. [src/server/dekart/workspace.go:617](../src/server/dekart/workspace.go#L617) `UpdateWorkspaceUser` (seen): pings user streams and returns success after the member row and seat update; email sending continues independently.
8. [src/client/actions/workspace.js:157](../src/client/actions/workspace.js#L157) `updateWorkspaceUser` (unchanged): handles the success response; the user stream supplies updated workspace membership.

### 5. Share a report with an email address

Change: Report access stores normalized addresses and its email uses the same private request builder.
Trigger: A report owner updates the direct-access address list.

1. [src/client/ShareButton.jsx:136](../src/client/ShareButton.jsx#L136) `DirectAccess` (unchanged): dispatches the report ID and email list to `addReportDirectAccess`.
2. [src/client/actions/report.js:685](../src/client/actions/report.js#L685) `addReportDirectAccess` (unchanged): sends `AddReportDirectAccessRequest` through `grpcCall`.
3. [src/server/dekart/report.go:1392](../src/server/dekart/report.go#L1392) `AddReportDirectAccess` [auth] [writes]: normalizes the list, checks ownership and write access, inserts additions and removals into `report_access_log` inside a transaction, and commits before sending notifications.
4. [src/server/notifications/notifications.go:230](../src/server/notifications/notifications.go#L230) `SendReportAccessGranted`, `dispatchReportAccessGranted` (unchanged): renders sharing email and calls `dispatchEmail` (seen).
5. [src/server/dekart/report.go:1392](../src/server/dekart/report.go#L1392) `AddReportDirectAccess` (seen): pings the report stream and returns success; notification failures continue to use existing logs.
6. [src/client/actions/report.js:685](../src/client/actions/report.js#L685) `addReportDirectAccess` (unchanged): shows “Direct access updated” after the response; the persisted permission rows determine subsequent report access.

### 6. Send a workspace cleanup report

Change: Cleanup email reuses request construction while retaining the existing send and status logs.
Trigger: A Cloud admin confirms workspace deletion and file deletion fails or a connection must remain for another workspace.

1. [src/client/WorkspacePage.jsx:216](../src/client/WorkspacePage.jsx#L216) `DeleteWorkspaceSection` (unchanged): confirms deletion and dispatches `deleteWorkspace`.
2. [src/client/actions/workspace.js:252](../src/client/actions/workspace.js#L252) `deleteWorkspace` (unchanged): sends `DeleteWorkspaceRequest`.
3. [src/server/dekart/workspacedelete.go:19](../src/server/dekart/workspacedelete.go#L19) `DeleteWorkspace` (unchanged) [auth] [writes]: checks eligibility, commits workspace deletion, deletes stored files, and starts a cleanup email for failures or retained connections.
4. [src/server/notifications/workspacedelete.go:46](../src/server/notifications/workspacedelete.go#L46) [+L51](../src/server/notifications/workspacedelete.go#L51) `SendWorkspaceDeleteCleanupFailed`: renders the report, uses `newEmailRequest` (seen), sends the request, closes the response and preserves existing error/status logs.
5. [src/server/dekart/workspacedelete.go:118](../src/server/dekart/workspacedelete.go#L118) `DeleteWorkspace` (unchanged): returns success independently of email delivery; the email explains incomplete cleanup to the admin.

### 7. Load sign-in settings and choose user-supplied connections

Change: Existing clients receive an appended email-sign-in setting; email sign-in uses the same user-supplied connection rule as Google sign-in.
Trigger: The application opens and requests its settings.

1. [src/client/App.jsx:283](../src/client/App.jsx#L283) `App` (unchanged): dispatches `getEnv` when the application opens.
2. [src/client/actions/env.js:12](../src/client/actions/env.js#L12) `getEnv` (unchanged): sends `GetEnvRequest`.
3. [src/server/dekart/server.go:425](../src/server/dekart/server.go#L425) `GetEnv`: assembles settings, using `IsUserDefined` for signed-in requests, then appends `TYPE_REQUIRE_EMAIL_LINK` with value `1` when email links are enabled.
4. [src/server/conn/connctx.go:28](../src/server/conn/connctx.go#L28) [+L39](../src/server/conn/connctx.go#L39) `IsUserDefined`: returns the connection choice during step 3, including explicit email sign-in in methods that use user-supplied connections.
5. [src/client/actions/env.js:12](../src/client/actions/env.js#L12) `getEnv` (unchanged): maps setting numbers to names and dispatches `setEnv` with the server time.
6. [src/client/reducers/rootReducer.js:59](../src/client/reducers/rootReducer.js#L59) `env` (unchanged): stores settings for the client; email-sign-in controls are still pending.

## Not in plan

Four Go test files, six generated protocol files and docs/implement-report-email-login.md; review-plan-email-login.md and refactor-report-email-login.md are local review aids. Import-only edits and the moved-code deletion in notifications.go are covered by their destination steps above.
