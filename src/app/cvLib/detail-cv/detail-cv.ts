import { Component, inject, input } from '@angular/core';
import { Personne } from '../../Model/Personne';
import { EmbaucheService } from '../../services/embauche.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detail-cv',
  imports: [RouterLink],
  templateUrl: './detail-cv.html',
  styleUrl: './detail-cv.css',
})
export class DetailCv {
  readonly personne = input.required<Personne>();

  protected readonly embaucheService = inject(EmbaucheService);

  protected embaucher(): void {
    this.embaucheService.embaucher(this.personne());
  }
}
