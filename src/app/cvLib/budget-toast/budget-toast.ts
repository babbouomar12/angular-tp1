// Slide 10: "if more than 3 CVs are hired, show a toast alerting the recruiter".
// A toast is a small message box that pops up on a corner of the screen.
// Bootstrap provides the look (CSS classes); we only show/hide it with @if.

import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../../services/embauche.service';

@Component({
  selector: 'app-budget-toast',
  imports: [],
  templateUrl: './budget-toast.html',
  styleUrl: './budget-toast.css',
})
export class BudgetToast {
  // The service decides WHEN the toast is visible (budgetExceeded signal) and how to close it.
  protected readonly embaucheService = inject(EmbaucheService);
}
