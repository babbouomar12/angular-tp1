// Slide 10, requirement 1: "A first service CvService which manages the CVs.
// For now it is the one that contains the list of CVs we have."
// Before, the CV list lived inside the Cv component. We MOVE it here so that any
// component of the app can get the CVs, not only the Cv page.

import { Injectable } from '@angular/core';
import { Personne } from '../Model/Personne';

@Injectable({
  // One single instance for the whole app (see the explanation of @Injectable).
  providedIn: 'root',
})
export class CvService {
  // The list of CVs, copied as it was in cv.ts (same 4 people).
  // "private" = only the service touches it; "readonly" = the array variable is never replaced.
  private readonly personnes: Personne[] = [
    new Personne(1, 'Doe', 'John', 30, 'images/rotating_card_profile3.png', 123456789, 'CEO'),
    new Personne(2, 'Ben Ali', 'Amine', 28, 'images/rotating_card_profile.png', 21000002, 'Développeur web'),
    new Personne(3, 'Mansour', 'Inès', 32, 'images/rotating_card_profile2.png', 21000003, 'Designer UX'),
    new Personne(4, 'Trabelsi', 'Sarah', 29, 'images/sarah-trabelsi.svg', 21000004, 'Cheffe de projet'),
  ];

  // Gives the list to whoever asks (the Cv component).
  getCvs(): Personne[] {
    return this.personnes;
  }
}
