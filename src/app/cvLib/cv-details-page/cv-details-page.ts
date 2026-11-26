import { DetailCv } from '../detail-cv/detail-cv';
import { CvService } from './../../services/cv.service';
import { Component, inject, input, computed } from '@angular/core';
import { Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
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
  readonly personne = rxResource({
  params: () => ({ id: Number(this.id()) }),

  stream: ({ params }) => {
    return this.CvService.getCvByIdFromApi(params.id);
  }
});

  deleteCv() {
    this.CvService.deleteCv(Number(this.id()));
    this.router.navigate(["/cv"]) ; 
  }
}
