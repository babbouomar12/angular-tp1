import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  userId?: number;
  created?: string;
  ttl?: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly loginUrl = 'https://apilb.tridevs.net/api/Users/login';

  login(credentials: LoginCredentials) {
    // Course slide 262: POST sends credentials in the request body.
    return this.http.post<LoginResponse>(this.loginUrl, credentials).pipe(
      tap(response => {
        if (typeof response.id !== 'string' || !response.id.trim()) {
          throw new Error('La réponse de connexion ne contient pas de token.');
        }
        localStorage.setItem('token', response.id);
      }),
    );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Local route-access check; the API still validates the token on requests.
  isAuthenticated(): boolean {
    return Boolean(this.getToken()?.trim());
  }
}
