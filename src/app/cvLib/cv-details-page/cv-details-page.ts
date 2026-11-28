import { DetailCv } from '../detail-cv/detail-cv';
import { CvService } from './../../services/cv.service';
import { Component, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
@Component({
  imports: [DetailCv],
  selector: 'app-cv-details-page',
  styleUrl: './cv-details-page.css',
  templateUrl: './cv-details-page.html',
})
export class CvDetailsPage {
  readonly id = input.required<string>()
  private readonly CvService = inject(CvService) ; 
  private readonly router = inject(Router);
  readonly deleting = signal(false);
  readonly deleteError = signal<string | null>(null);
  readonly personne = rxResource({
  params: () => ({ id: Number(this.id()) }),

  stream: ({ params }) => {
    return this.CvService.getCvByIdFromApi(params.id);
  }
});

  deleteCv() {
    if (this.deleting()) return;
    this.deleteError.set(null);
    this.deleting.set(true);
    this.CvService.deleteCv(Number(this.id())).pipe(
      finalize(() => this.deleting.set(false)),
    ).subscribe({
      // Course slide 179: navigate after the API confirms deletion.
      next: () => { void this.router.navigate(['/cv']); },
      error: (error: unknown) => {
        let message = 'Suppression impossible. Veuillez réessayer.';
        if (error instanceof HttpErrorResponse) {
          if (error.status === 401) message = 'Session invalide ou expirée. Veuillez vous reconnecter.';
          if (error.status === 403) message = "Vous n'avez pas le droit de supprimer ce CV.";
        } else if (error instanceof Error) {
          message = error.message;
        }
        this.deleteError.set(message);
      },
    });
  }
}
