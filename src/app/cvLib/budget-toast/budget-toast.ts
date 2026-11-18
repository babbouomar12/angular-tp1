import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../../services/embauche.service';

@Component({
  selector: 'app-budget-toast',
  imports: [],
  templateUrl: './budget-toast.html',
  styleUrl: './budget-toast.css',
})
export class BudgetToast {
  protected readonly embaucheService = inject(EmbaucheService);
}
