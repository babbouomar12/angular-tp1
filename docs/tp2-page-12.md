# TP2 page 12 - Login, token, and authenticated deletion

## Professor's references

- Assignment: `assets/Angular TP 2 RT4 2026 2027.pdf`, page 12.
- Course: `assets/RT4 Support de cours Angular 22 La maturité.pdf`.
- Slide 262: `HttpClient.post(url, body)` returns an Observable.
- Slides 264-265: HttpHeaders and HttpParams are immutable; keep the
  object returned by set/append.
- Slides 266-267: authenticate, then attach the token using access_token.
- Slide 268: an alternative uses the Authorization header. Do not copy its
  discarded append result or quoted interpolation literally.
- Slide 179: navigate with Router.navigate after successful deletion.

## Flow to remember

1. Validate the form locally (format, required fields, password length).
2. POST email/password to the login endpoint.
3. The server checks the account and returns an access token.
4. Store response.id under the localStorage key `token`.
5. Read that token and attach it to the DELETE request.
6. Return to /cv only after the server confirms deletion.

Form validation does not prove the account exists or the password is correct.
An access token is issued by the server; userId is not the token.
localStorage stores strings and survives refresh. The server still decides
whether a stored token is valid and whether deletion is authorized.

## Verified API contract

Source: https://apilb.tridevs.net/explorer/swagger.json

- `POST https://apilb.tridevs.net/api/Users/login`
  - Body: `{ email, password }`.
  - Success: AccessToken properties, including `id` (token), `userId`,
    `created`, and `ttl` (lifetime in seconds).
- `DELETE https://apilb.tridevs.net/api/Personnes/{id}`
  - Here id identifies the CV, not the access token.
- The explorer's own client defaults to the query parameter `access_token`.

Illustrative request (TOKEN is a placeholder, not a credential):

```text
DELETE /api/Personnes/7?access_token=TOKEN
```

## Angular patterns

```ts
// Login: body is the second argument.
http.post<LoginResponse>(loginUrl, { email, password });

// Save only the returned token, not the password.
localStorage.setItem('token', response.id);

// Keep the new immutable HttpParams instance returned by set().
const params = new HttpParams().set('access_token', token);
http.delete(`${cvUrl}/${id}`, { params });
```

Subscribe to execute these HttpClient requests. Update the interface in next;
show a useful message in error. Disable repeated submissions while pending.
Never treat a failed API deletion as a successful local deletion.

## Implementation status

Page 12 is implemented: login calls the API, stores response.id, and opens /cv
on success. Deletion sends the token to the API and navigates only after success.
Page 13 adds route guards; page 14 centralizes token attachment in an interceptor.

After page 14: CvService keeps the missing-session check, but authInterceptor
now constructs access_token centrally. The HttpParams example below is the
page 12 learning step; see `tp2-page-14.md` for the current request flow.

## File map

New files:

- `src/app/services/auth.service.ts`: credentials/response interfaces,
  login POST, token storage, and getToken(). Uses inject(), HttpClient, and tap.
- `scripts/page12.test.mjs`: 13 isolated checks with a fake HTTP client and fake
  localStorage. Executes the real service and submit/delete handler code.
  It never contacts the API or deletes server records. Requires Node 26.
- This document: short explanation, professor references, and test procedure.

Updated files:

- `src/app/login/login.ts`: calls AuthService; exposes submitting/loginError
  signals; blocks duplicate requests; resets password and navigates after success.
- `src/app/login/login.html`: pending/error messages and disabled submit button.
- `src/app/services/cv.service.ts`: DELETE with HttpParams access_token;
  refuses requests without a token; updates the fake array only after success.
- `src/app/cvLib/cv-details-page/cv-details-page.ts`: subscribes to DELETE;
  pending/error signals; navigates in next; stays on this page after failure.
- `src/app/cvLib/cv-details-page/cv-details-page.html`: shows deletion feedback
  and prevents repeated deletion clicks while a request is pending.

## Small pieces to remember

- `tap`: performs a side effect (here, storing the token), keeping the response
  available downstream. The professor introduces tap on slide 256.
- `finalize`: releases the pending state on completion or error.
- `next`: response received; `error`: request failed (slides 239-240).
- Invalid credentials: display an error and allow retry.
- Missing token: show a request to log in; send no DELETE.
- Rejected/expired token or denied permission: display an error; do not remove
  a local CV or navigate as though deletion succeeded.

## Test procedure

Automated checks (no account needed):

```powershell
node --test scripts/page12.test.mjs
npm run build
```

The checks cover request body, response.id storage, malformed responses,
validation, blacklist, duplicate clicks, login failures, token attachment,
successful deletion, and deletion failures (401/403/500).
These are service/handler checks, not browser rendering tests.

Manual live check:

1. Run `npm start`, then open http://127.0.0.1:4200/login.
2. Confirm invalid/blacklisted email or a password shorter than four characters
   disables submission.
3. Enter credentials for an existing API account. A valid-looking email alone
   is not enough. No real account credentials are included in this project.
4. Submit: pending message appears, token is stored under `token`, and /cv opens.
5. Refresh: the stored token should remain in localStorage. Its mere presence
   does not prove it is still accepted by the server.
6. To test live deletion, use only a disposable CV you are allowed to delete.
   On success the page returns to /cv and the deleted record is absent.
7. Rejected deletion must display an error and remain on the details page.

Do not store passwords or real tokens in this document or the test file.
