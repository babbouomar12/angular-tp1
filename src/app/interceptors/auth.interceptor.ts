import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

// Course slides 280-281: clone immutable requests, then forward with next().
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let url: URL;
  try {
    url = new URL(req.url);
  } catch {
    // Relative URLs do not target the external course API.
    return next(req);
  }

  const isCourseApi = url.origin === 'https://apilb.tridevs.net'
    && url.pathname.startsWith('/api/');
  const isLogin = url.pathname.replace(/\/+$/, '') === '/api/Users/login';
  if (!isCourseApi || isLogin) return next(req);

  const token = inject(AuthService).getToken()?.trim();
  if (!token) return next(req);

  // Keep page 12's access_token mechanism from course slide 267.
  return next(req.clone({ setParams: { access_token: token } }));
};
