import { Component, inject, input } from '@angular/core';
import { Personne } from '../../Model/Personne';
// Slide 10: the service that manages hirings.
import { EmbaucheService } from '../../services/embauche.service';

@Component({
  selector: 'app-detail-cv',
  imports: [],
  templateUrl: './detail-cv.html',
  styleUrl: './detail-cv.css',
})
export class DetailCv {
  readonly personne = input.required<Personne>();

  // Slide 10: shared EmbaucheService. "protected" so the HTML can use it
  // (to know if the person is already hired and to disable the button).
  protected readonly embaucheService = inject(EmbaucheService);

  // Slide 10: called by the "Embaucher" button of the card.
  // personne() reads the input signal = the CV currently displayed.
  protected embaucher(): void {
    this.embaucheService.embaucher(this.personne());
  }
}
