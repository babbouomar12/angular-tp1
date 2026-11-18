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
  readonly personnes: Personne[] = inject(CvService).getCvs();
  readonly selection = signal<Personne | null>(null);
}
