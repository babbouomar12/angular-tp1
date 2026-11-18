// Slide 10: "an EmbaucheService that manages the hirings" (embauche = hiring).
// It keeps the list of hired people AND applies the budget rule:
// "if the number of hired CVs goes over 3, show a toast warning the recruiter".

import { Injectable, signal } from '@angular/core';
import { Personne } from '../Model/Personne';

// The budget allows 3 hired people. The 4th one exceeds it.
// A named constant is clearer than writing the bare number 3 in the code.
const MAX_HIRED = 3;

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  // The hired people. A signal so every component displaying it refreshes automatically.
  private readonly hired = signal<Personne[]>([]);

  // Read-only version for components: they can read hiredList() but not change it.
  readonly hiredList = this.hired.asReadonly();

  // true while the "budget exceeded" toast must be visible.
  // It is a signal too, so the toast component shows/hides by itself.
  readonly budgetExceeded = signal(false);

  // Id of the timer that will hide the toast (so we can cancel it if needed).
  private hideTimer: ReturnType<typeof setTimeout> | undefined;

  // Is this person already hired? Compared by id because the same CV is the same person.
  isHired(personne: Personne): boolean {
    return this.hired().some((p) => p.id === personne.id);
  }

  // Called by the "Embaucher" button of a CV.
  embaucher(personne: Personne): void {
    // Hiring the same person twice makes no sense, so we stop here.
    if (this.isHired(personne)) return;
    // Add the person to the list (new array = the signal notices the change).
    this.hired.update((list) => [...list, personne]);
    // Budget rule of the TP: more than 3 hired people -> warn the recruiter.
    if (this.hired().length > MAX_HIRED) {
      this.showBudgetToast();
    }
  }

  // Removes a person from the hired list (extra: lets us test the rule again).
  licencier(personne: Personne): void {
    this.hired.update((list) => list.filter((p) => p.id !== personne.id));
  }

  // Closes the toast (used by its close button).
  hideBudgetToast(): void {
    // Stop any pending timer so it does not fire later for nothing.
    clearTimeout(this.hideTimer);
    this.budgetExceeded.set(false);
  }

  // Shows the toast, then hides it automatically after 4 seconds.
  private showBudgetToast(): void {
    // Cancel the previous timer: a new hire must restart the 4 seconds.
    clearTimeout(this.hideTimer);
    this.budgetExceeded.set(true);
    this.hideTimer = setTimeout(() => this.budgetExceeded.set(false), 4000);
  }
}
