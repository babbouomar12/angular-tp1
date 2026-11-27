import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function blacklistEmailValidator(blacklist: string[]): ValidatorFn {
  const normalized = blacklist.map((e) => e.trim().toLowerCase());

  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '').trim().toLowerCase();
    return value && normalized.includes(value)
      ? { blacklisted: { value } }   // invalide
      : null;                        // valide
  };
}