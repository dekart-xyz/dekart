# Review plan: email-login

8 unstaged source files, including new files. Updated 2026-12-04. Staged changes are already reviewed and appear only where needed to follow a call.

## Flags

- [src/server/emailauth/store.go:2](../src/server/emailauth/store.go#L2) Requests arriving at the same time can each pass the send limit before any records its attempt; the earlier check delivered 12 links from 32 requests at the same time, so this still needs a separate fix.

## Review order

### 1. Sign in through an email link and sign out of one browser

Change: Let a person sign in to their existing account through email, keeping their Google permissions and other browsers signed in.
Trigger: A caller submits the code from an email link through `SignInWithEmailLink`; the login screen is planned separately.

1. request `POST /Dekart/SignInWithEmailLink`, `SignInWithEmailLinkRequest.link_token`: send the code from the emailed link.
2. [src/server/app/app.go:387](../src/server/app/app.go#L387) `Configure` request handler (unchanged): check who sent the request, attach their account and workspace details, and call the requested operation.
3. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `SignInWithEmailLink` [checks access]: reject the request when email login is off; otherwise pass the link code to `Store.SignIn`.
4. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `SignIn` [checks access] [saves data]: check that the link was created with the expected key, is meant for email login, and has not expired; remove expired sign-ins, create a random browser sign-in code, and save its email and expiry in `email_sessions` without saving the code itself.
5. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `SignInWithEmailLink` (seen): create or update the matching `users` row without replacing its Google permissions, then return the browser sign-in code and email address.
6. request a protected operation with `Authorization: Bearer <session_token>`: send that browser sign-in code with the next request.
7. [src/server/user/claims.go:340](../src/server/user/claims.go#L340) [+L33](../src/server/user/claims.go#L33) `GetContext`, `Claims.EmailSessionToken` [checks access]: check the supplied sign-in code and keep it with the person's details so a later sign-out can identify this browser.
8. [src/server/user/devicejwt.go:29](../src/server/user/devicejwt.go#L29) `validateGoogleOrDeviceAuthToken` [checks access]: recognize email sign-in codes and check them against the database; never ask Google to check them, and reject emailed link codes sent in place of browser sign-in codes.
9. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `SessionEmail` [checks access]: remove expired sign-ins and read the email saved for this browser code on every request.
10. [src/server/user/claims.go:223](../src/server/user/claims.go#L223) `NormalizeEmail`: remove extra spaces and use lower-case email addresses, keeping `UNKNOWN_EMAIL` unchanged; `GetContext` passes the person's details to the requested operation's existing access checks.
11. request `POST /Dekart/SignOutEmailSession`, `SignOutEmailSessionRequest`: check the browser's sign-in through steps 6–10, then call sign-out.
12. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `SignOutEmailSession` [saves data]: read this browser's sign-in code, call `DeleteSession` to remove its database row, and return success.
13. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `DeleteSession`: delete the row matching this browser code; its next request fails the sign-in check while other browsers remain signed in.

Branch from step 8, a code issued earlier for device access:
8a. [src/server/user/devicejwt.go:98](../src/server/user/devicejwt.go#L98) `validateDeviceAuthToken` [checks access]: keep the existing key, workspace and device checks, comparing the email in lower case with the saved email so older device sign-ins continue to work.
8b. [src/server/user/claims.go:340](../src/server/user/claims.go#L340) `GetContext` (seen): pass the accepted person's details to the requested operation.

Branch from step 4, an invalid or expired email link:
4a. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `SignInWithEmailLink` (seen): return a sign-in error without creating a browser sign-in; database failures return a server error.

### 2. Invite workspace members and share maps by email

Change: Save invitations and map access using the same email spelling used when the person signs in.
Trigger: An administrator invites a member, or a map author changes the sharing email list.

1. [src/client/MembersTab.jsx:35](../src/client/MembersTab.jsx#L35) `MembersTab.addUserCb` (unchanged): pass the typed email and selected role to `updateWorkspaceUser`.
2. [src/client/actions/workspace.js:157](../src/client/actions/workspace.js#L157) `updateWorkspaceUser` (unchanged): send `UpdateWorkspaceUserRequest` with the email, requested change and role.
3. request `POST /Dekart/UpdateWorkspaceUser`: check the caller and workspace through the request handling in workflow 1.
4. [src/server/dekart/workspace.go:639](../src/server/dekart/workspace.go#L639) `UpdateWorkspaceUser` [checks access] [saves data] [billing]: retain the administrator and write-permission checks, remove extra spaces and lower-case the email, save `workspace_log`, update paid seats, send an invitation when adding a member, and tell connected browsers that membership changed.
5. response `UpdateWorkspaceUserResponse`: the existing browser code displays `User invited` or `Role updated`; later sign-ins find the invitation under the same email address.

Branch from the trigger, direct map sharing:
1a. [src/client/ShareButton.jsx:136](../src/client/ShareButton.jsx#L136) `DirectAccess.onChange` (unchanged): pass the edited email list to `addReportDirectAccess`.
1b. [src/client/actions/report.js:685](../src/client/actions/report.js#L685) `addReportDirectAccess` (unchanged): send `AddReportDirectAccessRequest` with the map ID and email list.
1c. request `POST /Dekart/AddReportDirectAccess`: check the caller and workspace as in workflow 1.
1d. [src/server/dekart/report.go:1461](../src/server/dekart/report.go#L1461) `AddReportDirectAccess` [checks access] [saves data]: retain the author and workspace checks, remove extra spaces and lower-case the emails, save additions or removals together in `report_access_log`, then send notifications and tell connected browsers the map changed.
1e. response `AddReportDirectAccessResponse`: the existing browser code displays `Direct access updated`; the saved email addresses determine who can open the map.

### 3. Continue signing in with Google

Change: Save Google account email addresses in the same form used by email sign-in.
Trigger: Google returns a sign-in code to `/api/v1/authenticate`.

1. [src/server/app/app.go:291](../src/server/app/app.go#L291) `configureHTTP` (unchanged): pass the returned sign-in request to `ClaimsCheck.Authenticate`.
2. [src/server/user/claims.go:549](../src/server/user/claims.go#L549) `Authenticate` (unchanged): read the requested action and call `requestToken` to finish Google sign-in.
3. [src/server/user/claims.go:496](../src/server/user/claims.go#L496) `requestToken` [checks access] [saves data]: exchange the returned code with Google, read the account email, remove extra spaces and lower-case it before saving the account, and preserve the existing rules for Google permissions.
4. [src/server/user/claims.go:549](../src/server/user/claims.go#L549) `Authenticate` (seen): send the browser back to the requested page with the sign-in result.
5. [src/client/App.jsx:37](../src/client/App.jsx#L37) `RedirectState` (unchanged): read the result, call `setRedirectState`, and remove the sign-in data from the address bar.
6. [src/client/reducers/tokenReducer.js:4](../src/client/reducers/tokenReducer.js#L4) `token` (unchanged): keep the returned Google sign-in details for later requests; the existing permission checks decide whether the person must grant further Google access.

### 4. Request and deliver an email sign-in link

Change: Check company email addresses and earlier send attempts, then return the same delivery result whether or not an account already exists.
Trigger: A caller sends `RequestEmailLink`; the login screen is planned separately.

1. request `POST /Dekart/RequestEmailLink`, `RequestEmailLinkRequest`: send the email address and, optionally, the page to open after sign-in.
2. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `RequestEmailLink`: remove extra spaces and lower-case the email, require a company address, allow a return page only within this website, and call `Store.RequestLink` with the email-sending function.
3. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `RequestLink` [saves data] [requests at the same time]: remove old records, read earlier send times, check the minute/hour/day limits, create a link that expires after 15 minutes, and record the attempt before sending so delivery failures also count.
4. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `recentSends`: read send times newest first and finish using that database connection before recording the next attempt, including when a saved time cannot be read.
5. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `RequestEmailLink` (seen): put the link code and return page in the part of the address after `#`, then call `Service.SendEmailLoginLink`.
6. `Service.SendEmailLoginLink` (seen, staged): send the HTML and text email through Resend and return delivery errors without including the sign-in link in them.
7. response `RequestEmailLinkResponse.resend_after_seconds`: success allows another attempt after 60 seconds; too many attempts return a send-limit error, and failed delivery returns a retry message.

### 5. Prepare email sign-in checks when the server starts

Change: Prepare database checks for browser sign-in and share the existing device keys with email links.
Trigger: The server starts with email login enabled.

1. [src/server/main.go:254](../src/server/main.go#L254) `main` (unchanged): open the database, apply the already-reviewed database changes, load the keys and construct the server.
2. `NewServerWithRuntimeLicense` (seen, staged): call `newEmailStore` and keep the result for email sign-in operations.
3. [src/server/dekart/emaillogin.go:1](../src/server/dekart/emaillogin.go#L1) `newEmailStore`, `emailSessionLifetime`: require Cloud, Google login and email-delivery settings when email login is enabled; reject invalid numbers of sign-in days before accepting requests.
4. [src/server/deviceauth/token.go:36](../src/server/deviceauth/token.go#L36) [+L46](../src/server/deviceauth/token.go#L46) [+L48](../src/server/deviceauth/token.go#L48) `KeyPair`, `NewJWTIssuer`: use configured keys when available, otherwise the keys loaded at startup, keeping the key choice for device access unchanged.
5. [src/server/emailauth/store.go:1](../src/server/emailauth/store.go#L1) `NewStore`: keep the database, keys, sign-in duration and supplied clock for the checks described above.
6. [src/server/app/app.go:350](../src/server/app/app.go#L350) [+L365](../src/server/app/app.go#L365) `Configure`: prepare another email store from the already-checked settings and pass it to the code that checks incoming requests; sharing this setup remains a separate proposed change.
7. [src/server/user/claims.go:54](../src/server/user/claims.go#L54) `ClaimsCheckConfig.EmailAuth`: make the saved email sign-ins available to the request checks in workflow 1.
8. [src/server/app/app.go:135](../src/server/app/app.go#L135) `configureGRPC` (unchanged): connect incoming operation names to the server methods and begin serving requests.

## Not in plan

Staged changes, generated proto files, tests, email templates, and implementation/refactor reports; application behavior is unchanged by this wording update.
