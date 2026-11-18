import { Injectable, signal } from '@angular/core';
import { Personne } from '../Model/Personne';

const MAX_HIRED = 3;

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private readonly hired = signal<Personne[]>([]);

  readonly hiredList = this.hired.asReadonly();

  readonly budgetExceeded = signal(false);

  private hideTimer: ReturnType<typeof setTimeout> | undefined;

  isHired(personne: Personne): boolean {
    return this.hired().some((p) => p.id === personne.id);
  }

  embaucher(personne: Personne): void {
    if (this.isHired(personne)) return;
    this.hired.update((list) => [...list, personne]);
    if (this.hired().length > MAX_HIRED) {
      this.showBudgetToast();
    }
  }

  licencier(personne: Personne): void {
    this.hired.update((list) => list.filter((p) => p.id !== personne.id));
  }

  hideBudgetToast(): void {
    clearTimeout(this.hideTimer);
    this.budgetExceeded.set(false);
  }

  private showBudgetToast(): void {
    clearTimeout(this.hideTimer);
    this.budgetExceeded.set(true);
    this.hideTimer = setTimeout(() => this.budgetExceeded.set(false), 4000);
  }
}
