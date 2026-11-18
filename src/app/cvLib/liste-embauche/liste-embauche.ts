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
  protected readonly embaucheService = inject(EmbaucheService);

  protected licencier(personne: Personne): void {
    this.embaucheService.licencier(personne);
  }
}
