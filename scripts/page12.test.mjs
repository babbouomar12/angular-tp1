// Run with Node 26: node --test scripts/page12.test.mjs
// Compile project TypeScript in memory; no browser or live API is used.
import '@angular/compiler';
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';
import { createEnvironmentInjector, Injector, runInInjectionContext, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpRequest, HttpParams, HttpHeaders } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && context.parentURL) {
      const candidate = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(candidate)) return nextResolve(candidate.href, context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.ts') && !url.includes('/node_modules/')) {
      const source = ts.transpileModule(readFileSync(fileURLToPath(url), 'utf8'), {
        compilerOptions: {
          target: ts.ScriptTarget.ES2022,
          module: ts.ModuleKind.ESNext,
          experimentalDecorators: true,
        },
      }).outputText;
      return { format: 'module', source, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { AuthService } = await import('../src/app/services/auth.service.ts');
const { CvService } = await import('../src/app/services/cv.service.ts');
const { ToastService } = await import('../src/app/services/toast.ts');
const { LoginComponent } = await import('../src/app/login/login.ts');
const { CvDetailsPage } = await import('../src/app/cvLib/cv-details-page/cv-details-page.ts');
const { authGuard } = await import('../src/app/guards/auth.guard.ts');
const { guestGuard } = await import('../src/app/guards/guest.guard.ts');
const { routes } = await import('../src/app/app.routes.ts');
const { authInterceptor } = await import('../src/app/interceptors/auth.interceptor.ts');

function setup(t) {
  const saved = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: key => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, String(value)),
    },
  });
  const requests = [];
  const request = (method, url, body, options) => {
    const response = new Subject();
    const outgoing = new HttpRequest(method, url, body ?? null, options);
    return runInInjectionContext(env, () => authInterceptor(outgoing, forwarded => {
      requests.push({
        method: forwarded.method, url: forwarded.url, body: forwarded.body,
        options: { params: forwarded.params }, response,
      });
      return response.asObservable();
    }));
  };
  const navigation = [];
  const router = {
    navigate: commands => { navigation.push(commands); return Promise.resolve(true); },
    createUrlTree: commands => ({ redirectTo: commands }),
  };
  const env = createEnvironmentInjector([
    AuthService, CvService, ToastService, FormBuilder,
    { provide: HttpClient, useValue: {
      post: (url, body) => request('POST', url, body),
      delete: (url, options) => request('DELETE', url, undefined, options),
    } },
    { provide: Router, useValue: router },
  ], Injector.NULL);
  t.after(() => env.destroy());
  const auth = env.get(AuthService);
  const cvs = env.get(CvService);
  const login = () => runInInjectionContext(env, () => new LoginComponent());
  // Exercise the actual delete handler without starting the details GET resource.
  const details = () => ({
    id: () => '2', CvService: cvs, router,
    deleting: signal(false), deleteError: signal(null),
    deleteCv: CvDetailsPage.prototype.deleteCv,
  });
  const guard = fn => runInInjectionContext(env, () => fn({}, {}));
  const intercept = req => {
    let forwarded;
    runInInjectionContext(env, () => authInterceptor(req, value => {
      forwarded = value;
      return new Subject();
    }));
    return forwarded;
  };
  return { auth, cvs, login, details, requests, saved, navigation, guard, intercept };
}

test('interceptor clones API requests and preserves body, headers and other params', t => {
  const s = setup(t);
  s.saved.set('token', 'FAKE_TOKEN');
  const body = { name: 'Example' };
  const req = new HttpRequest('POST', 'https://apilb.tridevs.net/api/Personnes', body, {
    params: new HttpParams().set('filter', 'example').set('access_token', 'OLD_TOKEN'),
    headers: new HttpHeaders().set('X-Example', 'retained'),
  });
  const result = s.intercept(req);
  assert.notEqual(result, req);
  assert.equal(result.params.get('access_token'), 'FAKE_TOKEN');
  assert.deepEqual(result.params.getAll('access_token'), ['FAKE_TOKEN']);
  assert.equal(req.params.get('access_token'), 'OLD_TOKEN');
  assert.equal(result.params.get('filter'), 'example');
  assert.equal(result.headers.get('X-Example'), 'retained');
  assert.equal(result.body, body);
  assert.equal(result.method, 'POST');
});

for (const token of [null, '', '   ']) {
  test(`interceptor forwards unchanged without a usable token: ${JSON.stringify(token)}`, t => {
    const s = setup(t);
    if (token !== null) s.saved.set('token', token);
    const req = new HttpRequest('GET', 'https://apilb.tridevs.net/api/Personnes');
    assert.equal(s.intercept(req), req);
  });
}

for (const url of [
  'https://apilb.tridevs.net/api/Users/login',
  'https://apilb.tridevs.net/api/Users/login/?include=user',
  'https://example.com/api/Personnes',
  'https://apilb.tridevs.net.example.com/api/Personnes',
  'http://apilb.tridevs.net/api/Personnes',
  'https://apilb.tridevs.net/explorer/',
  'https://apilb.tridevs.net/api-other/Personnes',
  '/assets/example.json',
]) {
  test(`interceptor does not attach credentials to ${url}`, t => {
    const s = setup(t);
    s.saved.set('token', 'FAKE_TOKEN');
    const req = new HttpRequest('GET', url);
    assert.equal(s.intercept(req), req);
  });
}

test('interceptor rereads the token for each outgoing request', t => {
  const s = setup(t);
  const req = new HttpRequest('GET', 'https://apilb.tridevs.net/api/Personnes');
  s.saved.set('token', 'FIRST');
  assert.equal(s.intercept(req).params.get('access_token'), 'FIRST');
  s.saved.set('token', 'SECOND');
  assert.equal(s.intercept(req).params.get('access_token'), 'SECOND');
});

for (const token of [null, '', '   ', 'FAKE_TOKEN']) {
  test(`guards handle token ${JSON.stringify(token)}`, t => {
    const s = setup(t);
    if (token !== null) s.saved.set('token', token);
    const connected = Boolean(token?.trim());
    assert.equal(s.auth.isAuthenticated(), connected);
    assert.deepEqual(s.guard(authGuard), connected ? true : { redirectTo: ['/login'] });
    assert.deepEqual(s.guard(guestGuard), connected ? { redirectTo: ['/cv'] } : true);
    assert.deepEqual(s.navigation, []);
    assert.equal(s.requests.length, 0);
  });
}

test('guards reread storage after login and token removal', t => {
  const s = setup(t);
  assert.equal(s.guard(guestGuard), true);
  s.saved.set('token', 'FAKE_TOKEN');
  assert.equal(s.guard(authGuard), true);
  assert.deepEqual(s.guard(guestGuard), { redirectTo: ['/cv'] });
  s.saved.delete('token');
  assert.deepEqual(s.guard(authGuard), { redirectTo: ['/login'] });
});

test('routes protect CV details, restrict Login, and keep CV list public', () => {
  assert.deepEqual(routes.find(route => route.path === 'cv/:id').canActivate, [authGuard]);
  assert.deepEqual(routes.find(route => route.path === 'login').canActivate, [guestGuard]);
  assert.equal(routes.find(route => route.path === 'cv').canActivate, undefined);
});

test('login posts credentials and stores response.id, not userId', t => {
  const s = setup(t);
  const credentials = { email: 'test@example.com', password: 'abcd' };
  s.auth.login(credentials).subscribe();
  assert.equal(s.requests[0].url, 'https://apilb.tridevs.net/api/Users/login');
  assert.deepEqual(s.requests[0].body, credentials);
  s.requests[0].response.next({ id: 'FAKE_TOKEN', userId: 99 });
  assert.equal(s.auth.getToken(), 'FAKE_TOKEN');
  assert.equal(s.saved.size, 1);
});

test('rejected login does not save a token', t => {
  const s = setup(t);
  let failed = false;
  s.auth.login({ email: 'test@example.com', password: 'wrong' }).subscribe({ error: () => { failed = true; } });
  s.requests[0].response.error(new HttpErrorResponse({ status: 401 }));
  assert.equal(failed, true);
  assert.equal(s.auth.getToken(), null);
});

test('malformed login response is rejected', t => {
  const s = setup(t);
  let failed = false;
  s.auth.login({ email: 'test@example.com', password: 'abcd' }).subscribe({ error: () => { failed = true; } });
  s.requests[0].response.next({ userId: 99 });
  assert.equal(failed, true);
  assert.equal(s.auth.getToken(), null);
});

test('invalid form prevents HTTP submission, including blacklist and short password', t => {
  const s = setup(t);
  const page = s.login();
  for (const value of [
    { email: '', password: '' },
    { email: 'abc', password: 'abcd' },
    { email: 'spam@test.com', password: 'abcd' },
    { email: '  SPAM@test.com  ', password: 'abcd' },
    { email: 'test@example.com', password: 'abc' },
  ]) {
    page.loginForm.setValue(value);
    page.onSubmit();
    assert.equal(page.loginForm.invalid, true);
  }
  assert.equal(s.requests.length, 0);
  assert.equal(page.email.touched, true);
});

test('pending login blocks duplicates; success stores token and navigates', t => {
  const s = setup(t);
  const page = s.login();
  page.loginForm.setValue({ email: 'test@example.com', password: 'abcd' });
  page.onSubmit();
  page.onSubmit();
  assert.equal(page.submitting(), true);
  assert.equal(s.requests.length, 1);
  assert.deepEqual(s.navigation, []);
  s.requests[0].response.next({ id: 'FAKE_TOKEN' });
  s.requests[0].response.complete();
  assert.equal(page.submitting(), false);
  assert.equal(page.password.value, '');
  assert.deepEqual(s.navigation, [['/cv']]);
});

test('401 login displays a useful error and allows retry', t => {
  const s = setup(t);
  const page = s.login();
  page.loginForm.setValue({ email: 'test@example.com', password: 'wrong' });
  page.onSubmit();
  s.requests[0].response.error(new HttpErrorResponse({ status: 401 }));
  assert.equal(page.loginError(), 'Email ou mot de passe incorrect.');
  assert.equal(page.submitting(), false);
  assert.deepEqual(s.navigation, []);
  page.onSubmit();
  assert.equal(page.loginError(), null);
  assert.equal(s.requests.length, 2);
});

test('network login failure displays feedback and releases pending state', t => {
  const s = setup(t);
  const page = s.login();
  page.loginForm.setValue({ email: 'test@example.com', password: 'abcd' });
  page.onSubmit();
  s.requests[0].response.error(new HttpErrorResponse({ status: 0 }));
  assert.match(page.loginError(), /Connexion impossible/);
  assert.equal(page.submitting(), false);
});

test('delete without a token makes no HTTP request and does not navigate', t => {
  const s = setup(t);
  const page = s.details();
  page.deleteCv();
  assert.equal(s.requests.length, 0);
  assert.match(page.deleteError(), /Veuillez vous connecter/);
  assert.equal(page.deleting(), false);
  assert.deepEqual(s.navigation, []);
});

test('DELETE attaches access_token and updates local data only after success', t => {
  const s = setup(t);
  s.saved.set('token', 'FAKE_TOKEN');
  s.cvs.deleteCv(2).subscribe();
  const req = s.requests[0];
  assert.equal(req.method, 'DELETE');
  assert.equal(req.url, 'https://apilb.tridevs.net/api/Personnes/2');
  assert.equal(req.options.params.get('access_token'), 'FAKE_TOKEN');
  assert.equal(s.cvs.getCvs().some(cv => cv.id === 2), true);
  req.response.next({ count: 1 });
  assert.equal(s.cvs.getCvs().some(cv => cv.id === 2), false);
});

test('details wait for DELETE success and block duplicate clicks', t => {
  const s = setup(t);
  s.saved.set('token', 'FAKE_TOKEN');
  const page = s.details();
  page.deleteCv();
  page.deleteCv();
  assert.equal(s.requests.length, 1);
  assert.equal(page.deleting(), true);
  assert.deepEqual(s.navigation, []);
  s.requests[0].response.next({ count: 1 });
  s.requests[0].response.complete();
  assert.deepEqual(s.navigation, [['/cv']]);
  assert.equal(page.deleting(), false);
});

for (const status of [401, 403, 500]) {
  test(`DELETE ${status} keeps CV and details page, and displays an error`, t => {
    const s = setup(t);
    s.saved.set('token', 'FAKE_TOKEN');
    const page = s.details();
    page.deleteCv();
    s.requests[0].response.error(new HttpErrorResponse({ status }));
    assert.equal(s.cvs.getCvs().some(cv => cv.id === 2), true);
    assert.deepEqual(s.navigation, []);
    assert.equal(page.deleting(), false);
    assert.ok(page.deleteError());
  });
}
