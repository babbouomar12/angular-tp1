# TP2 page 14 - Authentication interceptor

## Professor's references

- Assignment: `assets/Angular TP 2 RT4 2026 2027.pdf`, page 14.
- Course: `assets/RT4 Support de cours Angular 22 La maturité.pdf`.
- Slide 277: centralize repeated token attachment.
- Slide 280: functional HttpInterceptorFn receives (req, next).
- Slide 281: requests are immutable; clone before changing them.
- Slide 282: register with provideHttpClient(withInterceptors([...])).
- Slide 267: access_token query parameter, retained from our page 12.
  Slide 281 illustrates changing headers; here we clone with setParams instead.

## Files

- New `src/app/interceptors/auth.interceptor.ts`: attach the stored token to
  requests for the course API; forward everything else unchanged.
- Updated `src/app/app.config.ts`: register authInterceptor with withInterceptors.
- Updated `src/app/services/cv.service.ts`: remove manual token construction.
  Keep the local authentication check before DELETE and existing success/error
  behavior. The interceptor now owns attachment.
- Updated `scripts/page12.test.mjs`: checks interceptor decisions, cloning,
  preservation of request properties, and the existing login/guard/delete flows.

## Line-by-line reminders

1. HttpInterceptorFn describes the interceptor function.
2. req is the outgoing request; next forwards it and returns the response stream.
3. Parse req.url to inspect its origin and pathname.
4. Only the exact https://apilb.tridevs.net origin and /api/ path prefix qualify.
5. Login is excluded: it obtains a token rather than requiring an old one.
6. getToken()?.trim() reads a token or gives undefined/null for an absent value.
7. Without a non-empty token, return next(req) unchanged.
8. req.clone({ setParams: { access_token: token } }) creates a modified copy;
   it retains existing parameters, method, body, and headers.
9. Return next(clonedRequest) to continue the chain.

## Flow

Service -> HttpClient -> interceptor -> server -> subscriber

Example: DELETE /api/Personnes/7 becomes
DELETE /api/Personnes/7?access_token=TOKEN.
No stored token: forward unchanged. Relative URLs, unrelated origins, paths
outside /api/, and /api/Users/login are forwarded unchanged even with a token.
The guard controls route access; the interceptor processes HTTP requests;
the API enforces actual authentication and authorization.

## Tests

```powershell
node --test scripts/page12.test.mjs
npm run build
```

The automated tests use fake responses and do not delete live API records.
They test logic, not browser rendering or a real account's permissions.

Manual check: log in with your existing account, then inspect the Network tab
when loading CVs or deleting an authorized disposable CV. API requests should
include access_token; the login POST should not. Do not copy real tokens into
documentation or screenshots you share.
