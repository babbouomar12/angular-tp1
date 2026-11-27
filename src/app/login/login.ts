import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { blacklistEmailValidator } from '../validators/blacklist-email.validator';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);

  loginForm = this.fb.group({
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
    if (this.loginForm.valid) {
      console.log(this.loginForm.value); // l'appel API viendra à l'étape 12
    }
  }
}