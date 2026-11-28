# TP2 page 13 - Route guards

## Professor's references

- Assignment: `assets/Angular TP 2 RT4 2026 2027.pdf`, page 13.
- Course: `assets/RT4 Support de cours Angular 22 La maturité.pdf`.
- Slides 269-270: check access before route activation; CanActivate controls
  entry, CanActivateChild controls children, CanDeactivate controls leaving.
- Slide 273: prefer a functional guard with CanActivateFn and inject().
- Slide 275: register guards in a route's canActivate array.
- Slide 276: a connected user must not access the login component.

## Implemented rules

| Route | Without a stored token | With a non-empty stored token |
| --- | --- | --- |
| /cv | Public list | Public list |
| /cv/:id | Redirect to /login | Allow details |
| /login | Allow login | Redirect to /cv |

Protecting the details page while keeping the CV list public is our route-policy
choice. The assignment does not enumerate every route to protect.

## File map and code reminders

- New `src/app/guards/auth.guard.ts`: allow the protected route when
  AuthService.isAuthenticated() is true, otherwise return /login as a UrlTree.
- New `src/app/guards/guest.guard.ts`: connected users get a /cv UrlTree;
  visitors without a token may enter Login.
- Updated `src/app/services/auth.service.ts`: isAuthenticated() returns
  Boolean(getToken()?.trim()). Missing, empty, or whitespace-only tokens are false.
- Updated `src/app/app.routes.ts`: canActivate: [authGuard] on cv/:id and
  canActivate: [guestGuard] on login. No separate guard provider is needed:
  these are functions; inject() runs in the router's injection context.
- Updated `scripts/page12.test.mjs`: shared login/deletion checks now also
  test guard decisions, route registration, and token changes.

`true` allows activation. Returning a UrlTree tells the router where to redirect.
`false` would only cancel navigation. We return a destination rather than calling
navigate() and starting a separate navigation inside the guard.

The router supplies route/state arguments to CanActivateFn; these guards do not
need to read those arguments. They only consult the stored token.

## Limits to remember

The local check only tests token presence, not expiry or server-side validity.
The API enforces permissions. A forged/expired token can pass the local guard
and still receive a 401/403 response from the API. Handling those responses is
already part of page 12. Guards run on navigation, not continuously when another
tab changes storage. Page 14 will centralize token attachment in an interceptor.

## Testing

```powershell
node --test scripts/page12.test.mjs
npm run build
```

These are automated logic checks, not browser navigation tests.

Manual browser steps:

1. With no stored token, open /login: the login page should appear.
2. Open /cv/7 without a token: you should reach /login instead.
3. Log in using an existing API account: /cv opens and the token is saved.
4. Open /login again, including by typing its URL: you should reach /cv.
5. Open /cv/7 while connected: details may load (or report a missing CV).
6. To test the visitor case again, remove only this app's `token` key in browser
   storage, then navigate again. Removing a local token does not revoke it at
   the server. A full logout flow is not implemented in this exercise.
