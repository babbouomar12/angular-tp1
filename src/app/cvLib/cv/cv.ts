import { Component, inject, signal } from '@angular/core';
import { Personne } from '../../Model/Personne';
import { DetailCv } from '../detail-cv/detail-cv';
import { ListeCv } from '../liste-cv/liste-cv';
// Slide 10: the new components used by the template of this page.
import { ListeEmbauche } from '../liste-embauche/liste-embauche';
import { BudgetToast } from '../budget-toast/budget-toast';
// Slide 10: the service that now provides the CV list.
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-cv',
  // We added ListeEmbauche (hired list) and BudgetToast (alert) because cv.html now uses their tags.
  imports: [DetailCv, ListeCv, ListeEmbauche, BudgetToast],
  templateUrl: './cv.html',
  styleUrl: './cv.css',
})
export class Cv {
  // Slide 10: the 4-person array that was written here was MOVED to CvService.
  // Now we ask the service for it: inject() gives us the shared instance,
  // getCvs() returns the list. The template still uses "personnes" as before.
  readonly personnes: Personne[] = inject(CvService).getCvs();
  // The selected CV (unchanged): this component keeps the "selection" state.
  readonly selection = signal<Personne | null>(null);
}
