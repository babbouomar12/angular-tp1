// Slide 10: "a component that displays the list of hired CVs".
// It does not own any data: it only displays what EmbaucheService holds.

import { Component, inject } from '@angular/core';
import { Personne } from '../../Model/Personne';
import { EmbaucheService } from '../../services/embauche.service';

@Component({
  selector: 'app-liste-embauche',
  imports: [],
  templateUrl: './liste-embauche.html',
  styleUrl: './liste-embauche.css',
})
export class ListeEmbauche {
  // The shared service. "protected" so the template can read hiredList().
  protected readonly embaucheService = inject(EmbaucheService);

  // Called by the "x" button of a line: removes that person from the hired list.
  protected licencier(personne: Personne): void {
    this.embaucheService.licencier(personne);
  }
}
