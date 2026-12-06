# Review plan: email-login

24 files in plan, 0 staged and already reviewed, 14 not in plan. Generated 2026-12-06.

## Contracts

- The browser changes use the existing server requests and database tables; neither changes in this uncommitted diff.

## Workflows, hardest to reverse first

### 1. Sign out or switch accounts

Change: Email sign-out revokes the current session before clearing the browser, and other open tabs follow the same sign-out; private callbacks receive their inputs explicitly.
Trigger: The user chooses Sign out or Switch account from the account menu.

1. [src/client/Header.jsx:89](../src/client/Header.jsx#L89) [+L100](../src/client/Header.jsx#L100) [+L122](../src/client/Header.jsx#L122) [+L141](../src/client/Header.jsx#L141) [+L148](../src/client/Header.jsx#L148) [+L160](../src/client/Header.jsx#L160) `User`: waits for account details, shows the email directly, and dispatches `signOut` with the selected account-switch choice.
2. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `signOut`, `revokeEmailSession` [auth]: email users request revocation and retain their saved credential when revocation fails; Google users retain their existing Google sign-out request.
3. request `SignOutEmailSession(SignOutEmailSessionRequest)`: sends the current email session as proof of its signed-in session.
4. [src/server/app/app.go:352](../src/server/app/app.go#L352) `Configure` (unchanged) [auth]: checks the request identity and workspace before passing it to the registered request handler.
5. [src/server/user/email.go:20](../src/server/user/email.go#L20) `validateBearerToken` (unchanged): resolves the email credential through `Store.SessionEmail`, which reads the unexpired session row without extending its deadline.
6. [src/server/dekart/email.go:108](../src/server/dekart/email.go#L108) `SignOutEmailSession` (unchanged) [writes]: deletes the current session through `Store.DeleteSession`, whose database statement matches the saved value derived from the session secret.
7. response `SignOutEmailSessionResponse`: success permits browser cleanup; an error leaves the account available for another attempt.
8. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `clearLogin` [auth]: cancels open streams, dispatches both storage resets, then clears account-dependent client state.
9. [src/client/actions/localStorage.js:17](../src/client/actions/localStorage.js#L17) `localStorageReset`: restores the in-memory defaults and removes the saved account from browser storage.
10. [src/client/actions/sessionStorage.js:11](../src/client/actions/sessionStorage.js#L11) [+L14](../src/client/actions/sessionStorage.js#L14) [+L18](../src/client/actions/sessionStorage.js#L18) `sessionStorageReset`: restores a separate copy of the defaults and removes this tab's workspace and pending connection information.
11. [src/client/reducers/rootReducer.js:139](../src/client/reducers/rootReducer.js#L139) `rootReducer`: resets every client state section together after `clearLogin`.
12. [src/client/App.jsx:292](../src/client/App.jsx#L292) `handleLoginStorage`: receives the storage-removal event in another tab, runs the same cleanup, and reloads that tab at the signed-out screen.
13. [src/client/App.jsx:322](../src/client/App.jsx#L322) `AppContent` storage effect: registers the private handler with the current dispatch function and removes that same listener when unmounting.
14. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `signOut` (seen): opens `/login?signed_out=1` or `/login?switch_account=1`; Google-only installations continue through their existing authentication endpoint.

### 2. Open an email link and confirm sign-in

Change: Remove the secret from the URL as soon as the page captures it, keep it only in memory for Continue and retries, and require reopening the email link after refresh.
Trigger: A user opens `/login/email#token=...&next=...` from an email.

1. [src/server/app/app.go:320](../src/server/app/app.go#L320) `configureHTTP`: serves both sign-in routes with the client page so direct mailbox visits receive a successful response.
2. [src/client/App.jsx:477](../src/client/App.jsx#L477) `App`: supplies browser navigation around the page so direct sign-in routes and URL replacement use the same navigation history.
3. [src/client/App.jsx:313](../src/client/App.jsx#L313) [+L336](../src/client/App.jsx#L336) [+L363](../src/client/App.jsx#L363) [+L368](../src/client/App.jsx#L368) [+L374](../src/client/App.jsx#L374) [+L469](../src/client/App.jsx#L469) [+L474](../src/client/App.jsx#L474) `AppContent`: loads storage and settings, shows the matching sign-in page, and avoids private streams and workspace notices while that page is open.
4. [src/client/EmailLinkPage.jsx:1](../src/client/EmailLinkPage.jsx#L1) `EmailLinkPage` [auth]: captures the secret and destination in component memory, replaces the current URL without the part after `#`, and displays confirmation without sending a sign-in request; another link opened in the same page replaces the captured values and clears the previous error.
5. [src/client/lib/emailLogin.js:1](../src/client/lib/emailLogin.js#L1) `emailFromLink`, `localNextPath`: reads an address for display only and keeps the requested destination on this site, rejecting external paths and browser path tricks.
6. [src/client/SignInLayout.jsx:1](../src/client/SignInLayout.jsx#L1) `SignInLayout`: gives confirmation, waiting and recovery states their shared page structure and title.
7. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `signInWithEmailLink` [auth]: Continue sends the captured secret in `SignInWithEmailLinkRequest.link_token`; retry uses the same in-memory secret even though the address bar no longer contains it.
8. [src/client/actions/grpc.js:34](../src/client/actions/grpc.js#L34) `grpcCall` (unchanged): supplies the current request headers and calls `unary`.
9. [src/client/actions/grpc.js:74](../src/client/actions/grpc.js#L74) `unary`: sends the request without production debug output and converts success or failure into the existing callbacks.
10. request `SignInWithEmailLink(SignInWithEmailLinkRequest)`: carries the email-link secret to the server.
11. [src/server/dekart/email.go:88](../src/server/dekart/email.go#L88) `SignInWithEmailLink` (unchanged) [auth]: requires enabled email sign-in and passes the supplied link secret to `Store.SignIn`.
12. [src/server/emailauth/emailauth.go:121](../src/server/emailauth/emailauth.go#L121) `SignIn` (unchanged) [auth] [writes]: verifies the signature, intended use and expiry, creates a random session secret, and inserts its derived value and fixed expiry into `email_sessions`.
13. [src/server/dekart/email.go:88](../src/server/dekart/email.go#L88) `SignInWithEmailLink` (seen) [writes]: inserts or updates `users` without replacing Google consent; if that write fails, deletes the new session before returning an error.
14. response `SignInWithEmailLinkResponse`: returns the session secret and verified address; a user-write failure deletes the new session before returning an error.
15. [src/client/actions/localStorage.js:7](../src/client/actions/localStorage.js#L7) [+L33](../src/client/actions/localStorage.js#L33) `updateLocalStorage`: merges with the latest browser values before saving the session, email provider choice and login hint, then the action reloads the safe destination.
16. [src/client/actions/localStorage.js:46](../src/client/actions/localStorage.js#L46) `loadLocalStorage`: reloads saved values or defaults before dispatching `localStorageInit`.
17. [src/client/reducers/tokenReducer.js:15](../src/client/reducers/tokenReducer.js#L15) `token`: restores the saved email credential for subsequent requests.
18. [src/client/reducers/userReducer.js:180](../src/client/reducers/userReducer.js#L180) [+L193](../src/client/reducers/userReducer.js#L193) `lastLoginMethod`: restores and tracks the successful provider so email users keep their provider choice.
19. [src/client/actions/env.js:12](../src/client/actions/env.js#L12) `getEnv` (unchanged): requests settings through `GetEnvRequest`; the server returns the configured methods in `GetEnvResponse` and the action dispatches `setEnv`.
20. [src/client/reducers/rootReducer.js:62](../src/client/reducers/rootReducer.js#L62) [+L68](../src/client/reducers/rootReducer.js#L68) [+L80](../src/client/reducers/rootReducer.js#L80) `env`: stores email sign-in availability alongside the existing provider settings.
21. [src/client/actions/user.js:29](../src/client/actions/user.js#L29) `subscribeUserStream` (unchanged): opens `GetUserStream` after storage and settings are ready; the server checks the restored credential and returns the account's current details.
22. [src/client/actions/user.js:19](../src/client/actions/user.js#L19) [+L24](../src/client/actions/user.js#L24) `userStreamUpdate`: updates the displayed identity and treats anonymous email-only installations like Cloud when deciding whether sign-in is needed.
23. [src/client/App.jsx:80](../src/client/App.jsx#L80) [+L108](../src/client/App.jsx#L108) [+L119](../src/client/App.jsx#L119) [+L139](../src/client/App.jsx#L139) [+L147](../src/client/App.jsx#L147) [+L170](../src/client/App.jsx#L170) [+L173](../src/client/App.jsx#L173) `AppRedirect`: preserves automatic Google login for returning Google users, sends email users and new visitors to provider choice, retains report or device destinations, and shows the requested page after successful login.

Branch from step 4, the page is refreshed or the link has no readable address:
4a. [src/client/EmailLinkPage.jsx:1](../src/client/EmailLinkPage.jsx#L1) `EmailLinkPage` (seen): shows `LoginPage` with instructions to reopen the email link or request a new one; refresh has no saved secret or destination to restore and sends no sign-in request.

Branch from step 4, another email link opens in the same page:
4b. [src/client/EmailLinkPage.jsx:1](../src/client/EmailLinkPage.jsx#L1) `EmailLinkPage` (seen): captures the new secret and destination, clears the previous error, removes the new URL fragment, and waits for Continue again.

Branch from step 12, the server rejects an invalid or expired link:
12a. [src/client/EmailLinkPage.jsx:1](../src/client/EmailLinkPage.jsx#L1) `EmailLinkPage` (seen): shows `LoginPage` with recovery instructions and the address and destination still held in memory.

Branch from step 14, sending the sign-in request fails temporarily:
14a. [src/client/EmailLinkPage.jsx:1](../src/client/EmailLinkPage.jsx#L1) `EmailLinkPage` (seen): keeps the captured secret and destination for Try again; Request a new link opens the login form with that destination.


### 3. Request or resend an email link

Change: Keep validation and delivery failures on the sign-in form and display the resend wait returned by the server; link recovery now explains reopening the email after refresh.
Trigger: A user submits their work email or clicks Resend link.

1. [src/client/LoginPage.jsx:1](../src/client/LoginPage.jsx#L1) `LoginPage`: trims and lower-cases the address, disables sending while a request is pending, and dispatches `requestEmailLink` with the safe next page.
2. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `requestEmailLink`: sends the address and next page while returning expected errors to this form.
3. request `RequestEmailLink(RequestEmailLinkRequest)`: carries `email` and `next` through the existing request helper (seen).
4. [src/server/dekart/email.go:55](../src/server/dekart/email.go#L55) `RequestEmailLink` (unchanged) [auth]: requires email sign-in, validates a company address and passes delivery to `Store.RequestLink`.
5. [src/server/emailauth/emailauth.go:41](../src/server/emailauth/emailauth.go#L41) `RequestLink` (unchanged) [writes] [concurrency]: deletes expired records, records this attempt, checks send limits, and removes refused attempts before returning a wait error.
6. [src/server/dekart/email.go:55](../src/server/dekart/email.go#L55) `RequestEmailLink` (seen): creates the fifteen-minute signed link with its secret after `#` and calls the notification service.
7. [src/server/notifications/email.go:22](../src/server/notifications/email.go#L22) [+L35](../src/server/notifications/email.go#L35) [+L41](../src/server/notifications/email.go#L41) [src/server/notifications/notifications.go:123](../src/server/notifications/notifications.go#L123) `SendEmailLoginLink`: renders the supplied email design from the embedded `email_login.html` and `email_login.txt` templates loaded at startup, with the address and URL passed as data; HTML templates escape those values, and rendering errors return before sending.
8. [src/server/notifications/resend.go:14](../src/server/notifications/resend.go#L14) `newEmailRequest` (unchanged): builds `POST https://api.resend.com/emails` with the delivery credential and JSON headers; `SendEmailLoginLink` sends it and closes the response.
9. response `RequestEmailLinkResponse`: returns the resend delay on success, or a validation, rate-limit or delivery error.
10. [src/client/LoginPage.jsx:1](../src/client/LoginPage.jsx#L1) `LoginPage` (seen): displays Check your email, updates the resend countdown from its deadline, or leaves the server error on the form for retry.

### 4. Connect Google for BigQuery

Change: Explain why an email account needs Google access and preserve the interrupted connection request while switching accounts.
Trigger: An email user opens a BigQuery map or chooses a BigQuery connection.

1. [src/client/GrantScopesPage.jsx:22](../src/client/GrantScopesPage.jsx#L22) [+L27](../src/client/GrantScopesPage.jsx#L27) [+L38](../src/client/GrantScopesPage.jsx#L38) [+L47](../src/client/GrantScopesPage.jsx#L47) `GrantScopesPage`: shows the Google explanation for email users, keeps Google consent automatic only for its existing Google path, and returns expired email sessions to login.
2. [src/client/BigQueryConnectionTypeSelectorModal.jsx:18](../src/client/BigQueryConnectionTypeSelectorModal.jsx#L18) [+L26](../src/client/BigQueryConnectionTypeSelectorModal.jsx#L26) `BigQueryConnectionTypeSelectorModal`: shows the same explanation when choosing a connection and remembers the requested BigQuery dialog before starting Google sign-in.
3. [src/client/GoogleAccessRequired.jsx:1](../src/client/GoogleAccessRequired.jsx#L1) `GoogleAccessRequired`: displays the email identity and offers configured Google access or a service-account key.
4. [src/client/GoogleSignInButton.jsx:1](../src/client/GoogleSignInButton.jsx#L1) `GoogleSignInButton`: uses the supplied artwork and invokes the caller's sign-in action.
5. [src/client/actions/emailLogin.js:1](../src/client/actions/emailLogin.js#L1) `connectGoogle` [auth]: retains the pending dialog and device approval, revokes the email session through the request in workflow 1, clears account data, then restores only that pending work.
6. [src/client/actions/redirect.js:36](../src/client/actions/redirect.js#L36) `authRedirect` (unchanged): opens `GET /api/v1/authenticate` with the return page, Google permission request, login hint and account-choice request.
7. [src/server/user/claims.go:541](../src/server/user/claims.go#L541) `Authenticate` (unchanged) [auth]: sends the browser to Google's account chooser; Google returns a code to the same endpoint.
8. [src/server/user/claims.go:455](../src/server/user/claims.go#L455) `requestToken` (unchanged) [writes]: exchanges the code and writes the lower-case user address and Google consent into `users`, then redirects back with `RedirectState`.
9. [src/client/App.jsx:42](../src/client/App.jsx#L42) `RedirectState` (unchanged): reads Google's returned state and dispatches `setRedirectState`.
10. [src/client/actions/redirect.js:7](../src/client/actions/redirect.js#L7) `setRedirectState`: installs the Google result, clears the remembered email session and records Google as the successful method.
11. [src/client/ConnectionModal.jsx:545](../src/client/ConnectionModal.jsx#L545) `ConnectionModal` (unchanged): calls `reOpenDialog` when mounted; that action reads the restored pending connection and dispatches `newConnection`, reopening the requested BigQuery form.

Branch from step 3, the user chooses a key:
3a. [src/client/BigQueryConnectionTypeSelectorModal.jsx:26](../src/client/BigQueryConnectionTypeSelectorModal.jsx#L26) `BigQueryConnectionTypeSelectorModal` (seen): closes the explanation and calls `newConnection` with the key choice; the full-page explanation opens `/connections` instead.

### 5. Open login from a public map or recover an expired session

Change: Keep report and device destinations when a user needs to sign in, with private handlers receiving their inputs explicitly.
Trigger: A public-map visitor clicks Login, or a page receives an authentication failure.

1. [src/client/Header.jsx:34](../src/client/Header.jsx#L34) `handleLoginClick`: opens the SSO prompt when unconfigured, opens `/login?next=...` when email sign-in is available, or uses the existing Google request otherwise.
2. [src/client/App.jsx:108](../src/client/App.jsx#L108) `AppRedirect` (seen): keeps the public page destination, or clears an expired email identity before reloading the sign-in form described in workflow 3.

Branch from step 2, the requested page approves a device:
2a. [src/client/DeviceAuthorizePage.jsx:106](../src/client/DeviceAuthorizePage.jsx#L106) [+L215](../src/client/DeviceAuthorizePage.jsx#L215) `DeviceAuthorizePage`: waits for either configured sign-in method before showing anonymous visitors a device-approval screen; after login, the retained ID resumes the existing approval flow.

## UI

- [src/client/WorkspacePage.jsx:525](../src/client/WorkspacePage.jsx#L525) `WelcomeScreen`: removes the old walkthrough panel from workspace onboarding.

## Not in plan

cypress/e2e/cloud/cloudBasicFlowStart.cy.js, cypress/support/commands.js, src/client/actions/sessionStorage.test.js, src/client/lib/emailLogin.test.js, src/server/app/emaillogin_test.go, src/server/notifications/email_test.go, src/server/notifications/templates/email_login.html, src/server/notifications/templates/email_login.txt, src/client/SignInLayout.module.css, src/client/WorkspacePage.module.css, src/client/google-sign-in.png, docs/implement-report-email-login.md, docs/refactor-report-email-login.md, docs/review-plan-email-login.md; import-only and closing-line changes are covered by their callers above.
