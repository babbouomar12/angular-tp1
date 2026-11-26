import { Component, inject, signal } from '@angular/core';
import { Personne } from '../../Model/Personne';
import { DetailCv } from '../detail-cv/detail-cv';
import { ListeCv } from '../liste-cv/liste-cv';
import { ListeEmbauche } from '../liste-embauche/liste-embauche';
import { BudgetToast } from '../budget-toast/budget-toast';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-cv',
  imports: [DetailCv, ListeCv, ListeEmbauche, BudgetToast],
  templateUrl: './cv.html',
  styleUrl: './cv.css',
})
export class Cv {
  readonly personnes = signal<Personne[]>([]);
  readonly selection = signal<Personne | null>(null);
  private readonly cvService = inject(CvService);
  constructor() {
  this.cvService.getCvsFromApi().subscribe({
    next: (data) => {
      this.personnes.set(data);
    },
    error: (err) => {
      console.error(err);
    },
    complete: () => {
      console.log("Requete terminée")
    }
  });
  }
}
