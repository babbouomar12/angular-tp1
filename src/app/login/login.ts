import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { blacklistEmailValidator } from '../validators/blacklist-email.validator';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly submitting = signal(false);
  readonly loginError = signal<string | null>(null);

  loginForm = this.fb.nonNullable.group({
    email: ['', [
      Validators.required,
      Validators.email,
      blacklistEmailValidator(['spam@test.com', 'fake@fake.com']),
    ]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  // Getters pour écrire email.touched au lieu de loginForm.get('email')?.touched
  get email() { return this.loginForm.controls.email; }
  get password() { return this.loginForm.controls.password; }

  onSubmit() {
    if (this.submitting()) return;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loginError.set(null);
    this.submitting.set(true);
    this.authService.login(this.loginForm.getRawValue()).pipe(
      finalize(() => this.submitting.set(false)),
    ).subscribe({
      next: () => {
        this.loginForm.controls.password.reset();
        void this.router.navigate(['/cv']);
      },
      error: (error: unknown) => {
        const message = error instanceof HttpErrorResponse && error.status === 401
          ? 'Email ou mot de passe incorrect.'
          : 'Connexion impossible. Veuillez réessayer.';
        this.loginError.set(message);
      },
    });
  }
}
